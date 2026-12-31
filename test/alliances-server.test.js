import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { WorldStorage } from '../apps/server/storage.js';
import { allianceRequest } from '../apps/server/alliances.js';
import { membership } from '../packages/game-core/alliances.js';
import { parseConfiguration } from '../apps/server/config.js';
import { start, close, websocket, authenticate } from './support/socket.js';

async function fixture(t, env={}) {
  const dir=await mkdtemp(join(tmpdir(),'alliances-'));t.after(()=>rm(dir,{recursive:true,force:true}));
  let now=100000000;const clock=()=>now;const config=parseConfiguration({ALLIANCE_MAX_MEMBERS:'2',...env});
  let storage=await new WorldStorage(dir,'test',clock,config).initialize();
  const peers={};
  for(const name of ['Alpha','Bravo','Charlie','Delta']) {const r=await storage.register(name,'password-1234',`${name}burg`);peers[name]={playerId:r.player.playerId,account:r.account,cityId:r.player.cities[0].id};}
  const call=(name,type,p={},id=randomUUID())=>storage.exclusive(()=>allianceRequest(storage,peers[name],{type:`alliance.${type}`,payload:{cityId:peers[name].cityId,...p},requestId:id},now));
  const ctx=name=>{const o=membership(storage.world,peers[name].playerId);return {allianceId:o.alliance.id,membershipId:o.member.membershipId,adminVersion:o.alliance.adminVersion};};
  const create=async(name,tag=name.slice(0,3),id=randomUUID())=>{const p={name:`${name} league`,tag};const q=await call(name,'create.preview',p);await call(name,'create',{...p,rulesVersion:q.rulesVersion},id);return {...p,rulesVersion:q.rulesVersion};};
  const invite=async(from,to)=>{await call(from,'invite',{...ctx(from),recipientName:to});return (await call(to,'invitations')).items.find(i=>i.allianceId===ctx(from).allianceId);};
  return {dir,config,clock,peers,call,ctx,create,invite,setNow:n=>now=n,storage:()=>storage,restart:async()=>storage=await new WorldStorage(dir,'test',clock,config).initialize()};
}
test('Speicher: konkurrierende Gründung, einmalige Stadtzahlung, dauerhafter Beleg nach Auflösung/Pruning/Neustart',async t=>{
  const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'100',ALLIANCE_CREATE_STONE:'100'}), s=f.storage();
  const before=await s.loadPlayer(f.peers.Alpha.playerId), wood=before.cities[0].resources.wood;
  const quote=await f.call('Alpha','create.preview',{name:'Shared Name',tag:'SHR'}), id='durable-create';
  const payload={name:'Shared Name',tag:'SHR',rulesVersion:quote.rulesVersion};
  const results=await Promise.allSettled([f.call('Alpha','create',payload,id),f.call('Bravo','create',payload)]);
  assert.equal(results.filter(r=>r.status==='fulfilled').length,1);assert.equal(s.world.alliances.items.length,1);
  assert.equal((await s.loadPlayer(f.peers.Alpha.playerId)).cities[0].resources.wood,wood-100);
  assert.equal((await s.loadPlayer(f.peers.Bravo.playerId)).cities[0].resources.wood,wood);
  assert.equal((await f.call('Alpha','create',payload,id)).duplicate,true);
  await assert.rejects(f.call('Alpha','create',{...payload,name:'different'},id),/anderem Inhalt/);
  await f.call('Alpha','dissolve',f.ctx('Alpha'));f.setNow(f.clock()+31*86400000);await f.restart();
  assert.equal((await f.call('Alpha','create',payload,id)).duplicate,true);assert.equal(f.storage().world.alliances.items.length,0);
  await assert.rejects(f.call('Alpha','create.preview',{name:'Foreign City',tag:'FOR',cityId:f.peers.Bravo.cityId}),/eigene|gehört|Stadt|fremde/i);
  await assert.rejects(f.call('Alpha','create.preview',{name:'Poor City',tag:'POR'}).then(q=>f.call('Alpha','create',{name:q.name,tag:q.tag,rulesVersion:'old'})),/regeln/i);
});
test('Konkurrenz: letzter Platz und zwei Bündnisse für denselben Empfänger, Offline-Login und private Projektionen',async t=>{
  const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0'});await f.create('Alpha');await f.create('Bravo');
  const one=await f.invite('Alpha','Charlie'),two=await f.invite('Bravo','Charlie'),last=await f.invite('Alpha','Delta');
  const login=await f.storage().login('Charlie','password-1234');assert.equal(login.player.playerId,f.peers.Charlie.playerId);assert.equal((await f.call('Charlie','invitations')).items.length,2);
  const joined=await Promise.allSettled([f.call('Charlie','invitation.respond',{invitationId:one.id,response:'accept'}),f.call('Delta','invitation.respond',{invitationId:last.id,response:'accept'}),f.call('Charlie','invitation.respond',{invitationId:two.id,response:'accept'})]);
  assert.equal(joined.filter(x=>x.status==='fulfilled').length,1);
  assert.equal(f.storage().world.alliances.items.reduce((n,a)=>n+a.members.filter(m=>m.playerId===f.peers.Charlie.playerId).length,0),1);
  const pub=await f.call('Bravo','get',{allianceId:f.ctx('Alpha').allianceId});assert.equal(pub.notice,undefined);assert.equal(pub.membershipId,undefined);assert.equal(pub.members[0].membershipId,undefined);
  await assert.rejects(f.call('Bravo','chat.list',{...f.ctx('Alpha')}),/Mitgliedschaft/);
});
test('Recovery: Journal-/Welt-/Spielerwrite-Fehler, keine Phantomgründung, nach Recovery genau einmal bezahlt',async t=>{
  for(const stage of ['journal','world','player']) {
    const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'10',ALLIANCE_CREATE_STONE:'10'}),s=f.storage();
    const before=(await s.loadPlayer(f.peers.Alpha.playerId)).cities[0].resources.wood;
    const q=await f.call('Alpha','create.preview',{name:'Recovery League',tag:'REC'}),p={name:q.name,tag:q.tag,rulesVersion:q.rulesVersion},id=`failure-${stage}`;
    const path=stage==='journal'?s.journalFile:stage==='world'?s.worldFile:s.playerFile(f.peers.Alpha.playerId);
    // For a player-write failure, inject only after advanceWorld/loadPlayer have run.
    const original=s.commitPlayers.bind(s);
    s.commitPlayers=async(...args)=>{if(stage!=='journal')await rename(path,`${path}.saved`);await mkdir(path);return original(...args);};
    await assert.rejects(f.call('Alpha','create',p,id));assert.equal(s.world.alliances.items.length,0);assert.equal(s.needsRecovery,true);
    await rm(path,{recursive:true,force:true});if(stage!=='journal')await rename(`${path}.saved`,path);s.commitPlayers=original;
    const retry=await f.call('Alpha','create',p,id);
    assert.equal(s.world.alliances.items.length,1);assert.equal((await s.loadPlayer(f.peers.Alpha.playerId)).cities[0].resources.wood,before-10);
    assert.equal(!!retry.duplicate,stage!=='journal');await f.restart();assert.equal(f.storage().world.alliances.items.length,1);
  }
});
test('Migration 4→7 bewahrt Karte, Spieler und Missionen; beschädigte Rollen werden abgelehnt',async t=>{
  const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0'});await f.storage().advanceWorld(f.clock());const world=structuredClone(f.storage().world),players=await Promise.all(Object.values(f.peers).map(p=>readFile(f.storage().playerFile(p.playerId),'utf8')));
  world.schemaVersion=4;delete world.alliances;await writeFile(f.storage().worldFile,JSON.stringify(world));await f.restart();assert.equal(f.storage().world.schemaVersion,7);assert.deepEqual(f.storage().world.map,world.map);
  assert.deepEqual(await Promise.all(Object.values(f.peers).map(p=>readFile(f.storage().playerFile(p.playerId),'utf8'))),players);
  await f.create('Alpha');const bad=structuredClone(f.storage().world);bad.alliances.items[0].members[0].role='member';await writeFile(f.storage().worldFile,JSON.stringify(bad));await assert.rejects(f.restart(),/Bündnisbestand/);
});

test('WebSocket: Live-Chat, mehrere Tabs, Moderation, Rechteentzug ohne private Pushes und Replay nach Kick',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'alliance-ws-'));const config=parseConfiguration({ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0'});let running=await start(dir,()=>100000000,'alpha',config);const clients=[];
  t.after(async()=>{clients.forEach(c=>c.close());await close(running.server);await rm(dir,{recursive:true,force:true});});
  const a=await websocket(running.port),b=await websocket(running.port),c=await websocket(running.port),tab=await websocket(running.port);clients.push(a,b,c,tab);
  const aa=await authenticate(a,'register','Alpha'),bb=await authenticate(b,'register','Bravo');await authenticate(c,'register','Charlie');await authenticate(tab,'login','Bravo');
  const req=async(client,type,p={},result='command.ok',id)=>{const rid=client.send(`alliance.${type}`,p,id);return (await client.next(result,rid)).payload;};
  const quote=await req(a,'create.preview',{name:'Live League',tag:'LIV'},'alliance.create.preview');await req(a,'create',{...quote});
  const ctx=async(client)=>{const p=await req(client,'get',{},'alliance.get');return {allianceId:p.id,membershipId:p.membershipId,adminVersion:p.adminVersion};};
  await req(a,'invite',{...await ctx(a),recipientName:'Bravo'});const inv=(await req(b,'invitations',{},'alliance.invitations')).items[0];await req(b,'invitation.respond',{invitationId:inv.id,response:'accept'});
  const bc=await ctx(b),ac=await ctx(a);const pushed=tab.next('alliance.changed');await req(b,'chat.send',{...bc,text:'<script>no execution</script>'},'command.ok','chat-replay');assert.equal((await pushed).payload.allianceId,ac.allianceId);
  const messages=await req(tab,'chat.list',bc,'alliance.chat.list');assert.equal(messages.items[0].text,'<script>no execution</script>');
  await req(a,'chat.remove',{...ac,messageId:messages.items[0].id});assert.equal((await req(b,'chat.list',bc,'alliance.chat.list')).items[0].text,undefined);
  const profile=await req(a,'get',{},'alliance.get');const target=profile.members.find(m=>m.playerId===bb.snapshot.player.id);
  const removal=tab.next('alliance.changed');await req(a,'member.remove',{...await ctx(a),targetMembershipId:target.membershipId});assert.equal((await removal).payload.membershipId,null);
  await req(b,'chat.list',bc,'command.error');assert.equal((await req(b,'chat.send',{...bc,text:'<script>no execution</script>'},'command.ok','chat-replay')).duplicate,true);
  assert.equal((await req(c,'get',{allianceId:ac.allianceId},'alliance.get')).notice,undefined);
  clients.forEach(x=>x.close());await close(running.server);running=await start(dir,()=>100000000,'alpha',config);const resume=await websocket(running.port);clients.push(resume);await authenticate(resume,'login','Alpha');const saved=await req(resume,'chat.list',await ctx(resume),'alliance.chat.list');assert.equal(saved.items[0].removed,true);assert.equal(saved.items[0].text,undefined);
});
test('ENV-Wechsel: alte Angebote ungültig, bestehendes Limit/Einladung unverändert, Ratelimits nach Neustart',async t=>{
  const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0'});await f.create('Alpha');const invitation=await f.invite('Alpha','Bravo');
  const oldQuote=await f.call('Charlie','create.preview',{name:'Future League',tag:'FUT'});
  f.storage().config.alliances=parseConfiguration({ALLIANCE_CREATE_WOOD:'1',ALLIANCE_MAX_MEMBERS:'30',ALLIANCE_INVITE_TTL_HOURS:'1'}).alliances;
  await assert.rejects(f.call('Charlie','create',{name:oldQuote.name,tag:oldQuote.tag,rulesVersion:oldQuote.rulesVersion}),/regeln/);
  assert.equal(membership(f.storage().world,f.peers.Alpha.playerId).alliance.maxMembers,2);
  assert.equal((await f.call('Bravo','invitations')).items[0].expiresAt,invitation.expiresAt);
  await f.call('Alpha','chat.send',{...f.ctx('Alpha'),text:'saved'});await f.restart();assert.equal(f.storage().world.alliances.chatRates[f.peers.Alpha.playerId].length,1);
  const ctx=f.ctx('Alpha');for(let n=0;n<4;n++)await f.call('Alpha','chat.send',{...ctx,text:'more'});await assert.rejects(f.call('Alpha','chat.send',{...ctx,text:'six'}),/limit/);
});
test('Unzureichende Ressourcen, zukünftige Lesemarke und deduplizierter Chat nach Retention/Neustart',async t=>{
  const poor=await fixture(t);await assert.rejects(poor.create('Alpha'),/genügend/);assert.equal(poor.storage().world.alliances.items.length,0);
  const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0'});await f.create('Alpha');let ctx=f.ctx('Alpha');const old={...ctx,text:'original'};await f.call('Alpha','chat.send',old,'retained-replay');
  for(let n=0;n<201;n++){f.setNow(f.clock()+60001);await f.call('Alpha','chat.send',{...ctx,text:'new'});}
  assert.equal(membership(f.storage().world,f.peers.Alpha.playerId).alliance.chat.some(c=>c.text==='original'),false);await f.restart();assert.equal((await f.call('Alpha','chat.send',old,'retained-replay')).duplicate,true);assert.equal(membership(f.storage().world,f.peers.Alpha.playerId).alliance.sequence,202);
  ctx=f.ctx('Alpha');await assert.rejects(f.call('Alpha','chat.read',{...ctx,sequence:202}),/Lesemarke/);const page=await f.call('Alpha','chat.list',ctx);assert.ok(Buffer.byteLength(JSON.stringify(page))<16384);await f.call('Alpha','chat.read',{...ctx,sequence:page.items[0].sequence});
});
test('Alte Weltschemata 1/2/3 erreichen 7; Migration wird beim zweiten Start nicht wiederholt',async t=>{
  for(const version of [1,2,3]){
    const f=await fixture(t),world=structuredClone(f.storage().world);world.schemaVersion=version;delete world.alliances;
    if(version===1)delete world.map;await writeFile(f.storage().worldFile,JSON.stringify(world));await f.restart();assert.equal(f.storage().world.schemaVersion,7);assert.deepEqual(f.storage().world.alliances.items,[]);const map=structuredClone(f.storage().world.map);await f.restart();assert.deepEqual(f.storage().world.map,map);
  }
});

import {supportRequest} from '../apps/server/support.js';
import {supportView} from '../packages/game-core/support.js';
async function setupSupport(t,env={}) {
  const f=await fixture(t,{ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0',SUPPORT_MAX_STATION_HOURS:'1',UPKEEP_INFANTRY_PER_HOUR:'36',...env});
  await f.create('Alpha');
  const i=await f.invite('Alpha','Bravo');
  await f.call('Bravo','invitation.respond',{invitationId:i.id,response:'accept'});
  const {Alpha:a,Bravo:b}=f.peers;
  const get=async peer=>f.storage().loadPlayer(peer.playerId);
  const player=await get(a);
  player.military.units.infantry=20; player.city.resources.oil=1000;
  await f.storage().savePlayer(player);
  const call=(peer,action,p={},requestId=randomUUID())=>f.storage().exclusive(()=>supportRequest(f.storage(),peer,{type:'support.'+action,requestId,payload:{cityId:peer.cityId,...p}},f.clock()));
  const draft={targetCityId:b.cityId,amount:10};
  const group=()=>f.storage().world.support.groups.at(-1);
  const ref=()=>({id:group().id,version:group().version});
  const advance=at=>{f.setNow(at);return f.storage().advanceWorld(at)};
  const start=async()=>{
    await call(a,'offer',draft);await call(b,'accept',{...ref(),upkeep:group().upkeep});
    await call(a,'start',{...ref(),oil:group().oil});
  };
  return {...f,a,b,get,callSupport:call,draft,group,ref,advance,start};
}
test('Unterstützung: private Vorschau, getrennte Buchung, Konkurrenz, Replay, Neustart und Heimkehr',async t=>{
  const {a,b,get,callSupport:call,draft,group,ref,advance,restart,peers,storage,config}=await setupSupport(t);
  const q=await call(a,'preview',draft);
  assert.equal(q.upkeep,360);assert.ok(q.oil>0);assert.equal(q.oil,Math.ceil(q.reserveMilli/500));
  await call(a,'offer',draft);
  await assert.rejects(call(a,'offer',draft));
  await assert.rejects(call(peers.Charlie,'accept',{...ref(),upkeep:360}));
  assert.deepEqual(supportView(storage().world,await get(peers.Charlie),config).orders,[]);
  await call(b,'accept',{...ref(),upkeep:360});
  assert.equal((await get(a)).military.units.infantry,20);
  assert.equal((await get(a)).city.resources.oil,1000);
  await assert.rejects(call(a,'start',{...ref(),oil:q.oil+1}));
  const request=randomUUID(),p={...ref(),oil:q.oil};
  const results=await Promise.allSettled([call(a,'start',p,request),call(a,'start',p),call(b,'reject',ref())]);
  assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
  await restart();
  assert.ok((await call(a,'start',p,request)).duplicate);
  await assert.rejects(call(a,'start',{...p,oil:1+q.oil},request));
  assert.equal((await get(a)).city.resources.oil,1000-q.oil);
  await advance(group().arrivesAt);
  assert.equal(group().status,'stationed');
  assert.equal((await get(b)).military.units.infantry,0);
  assert.equal((await get(b)).military.guests[0].amount,10);
  assert.ok(!(await readFile(storage().playerFile(b.playerId),'utf8')).includes('"guests"'));
  await call(b,'sendback',ref());
  await advance(group().returnsAt);
  await restart();await advance(group().returnsAt+1);
  assert.equal((await get(a)).military.units.infantry,20);
  assert.equal(group().status,'returned');
});
test('Unterstützung: Abbruch, Frist, unmittelbare Rückfahrt nach Austritt und automatische Heimkehr offline',async t=>{
  const {a,b,callSupport:call,call:alliance,draft,group,ref,advance,start,get,ctx}=await setupSupport(t);
  for(const [who,action,status] of [[a,'cancel','cancelled'],[b,'reject','rejected']]) {
    await call(a,'offer',draft); await call(who,action,ref()); assert.equal(group().status,status);
  }
  await call(a,'offer',draft);await call(b,'accept',{...ref(),upkeep:360});
  await advance(group().expiresAt);assert.equal(group().status,'expired');
  await start();await advance(group().autoAt+group().travelMs);assert.equal(group().status,'returned');
  await start();await alliance('Bravo','leave',ctx('Bravo'));assert.ok(group().direct);
  await advance(group().arrivesAt+group().travelMs);
  assert.equal(group().status,'returned');assert.equal(group().stationedAt,undefined);
  assert.equal((await get(a)).military.units.infantry,20);
});
test('Unterstützung: gemeinsamer Hunger beendet Gruppe ohne Geisterreise',async t=>{
  const {a,b,start,get,group,storage,advance}=await setupSupport(t,{UPKEEP_INFANTRY_PER_HOUR:'36000',SUPPLY_GRACE_SECONDS:'1',SUPPLY_LOSS_INTERVAL_SECONDS:'1',SUPPLY_LOSS_PERCENT:'50'});
  await start();await advance(group().arrivesAt);
  const host=await get(b);host.city.resources.food=0;host.military.units.infantry=10;await storage().savePlayer(host);
  await advance(group().arrivesAt+1000);
  assert.equal(group().alive,5);assert.equal((await get(b)).military.units.infantry,5);
  await advance(group().autoAt+group().travelMs);
  assert.equal(group().status,'lost');assert.equal(group().lostMilli,group().reserveMilli);
});
test('Unterstützung: Grenzen, Regelwechsel und exakt ausgeschöpfte Traglast',async t=>{
  for(const [key,value] of [['SUPPORT_OFFER_TTL_HOURS','169'],['SUPPORT_MAX_STATION_HOURS','0'],['SUPPORT_MAX_STATION_HOURS','1.5']])assert.throws(()=>parseConfiguration({[key]:value}));
  const {a,b,callSupport:call,group,draft,ref,config,storage,get}=await setupSupport(t);
  const target=storage().world.map.entities.find(e=>e.id===b.cityId);
  const origin=storage().world.map.entities.find(e=>e.id===a.cityId);
  Object.assign(target,{x:origin.x+1,y:origin.y});
  for(const amount of [0,-1,1.4,10001])await assert.rejects(call(a,'offer',{...draft,amount}));
  await assert.rejects(call(a,'offer',{...draft,scout:1}));
  config.logistics.oilMilliPerField.infantry=240;
  const q=await call(a,'preview',draft);
  assert.equal(q.oil,5);assert.equal(q.reserveMilli,2400);
  config.logistics.oilMilliPerField.infantry=10000;
  assert.equal((await call(a,'preview',draft)).oil,200);
  config.logistics.oilMilliPerField.infantry++;
  await assert.rejects(call(a,'preview',draft),/Traglast/);
  config.logistics.oilMilliPerField.infantry=240;
  await call(a,'offer',draft);await call(b,'accept',{...ref(),upkeep:360});
  config.supply.upkeepPerSecond.infantry*=2;
  await assert.rejects(call(a,'start',{...ref(),oil:5}),/Unterhalt/);
  config.supply.upkeepPerSecond.infantry/=2;
  config.logistics.oilMilliPerField.infantry=300;
  await assert.rejects(call(a,'start',{...ref(),oil:5}),/Ölkosten/);
  const player=await get(a);player.military.units.infantry=9;await storage().savePlayer(player);
  await assert.rejects(call(a,'start',{...ref(),oil:6}),/Infanterie/);
  player.military.units.infantry=10;player.city.resources.oil=5;await storage().savePlayer(player);
  await assert.rejects(call(a,'start',{...ref(),oil:6}),/Öl/);
  await call(b,'reject',ref());assert.equal(group().status,'revoked');
});
test('Unterstützung: 5→6, Rollenwechsel, Ausschluss, Wiedereintritt und Auflösung',async t=>{
  const f=await setupSupport(t);
  const {a,b,get,storage,restart,callSupport:call,draft,ref,group,ctx,advance,start}=f;
  const world=structuredClone(storage().world);
  world.schemaVersion=5;delete world.support;
  await writeFile(storage().worldFile,JSON.stringify(world));await restart();await restart();
  assert.deepEqual(storage().world.alliances,world.alliances);
  await call(a,'offer',draft);await call(b,'accept',{...ref(),upkeep:360});
  const old=ctx('Bravo').membershipId;
  await f.call('Alpha','role.change',{...ctx('Alpha'),targetMembershipId:old,role:'officer'});
  assert.equal(group().status,'accepted');
  await f.call('Alpha','member.remove',{...ctx('Alpha'),targetMembershipId:old});
  assert.equal(group().status,'cancelled');
  const i=await f.invite('Alpha','Bravo');
  await f.call('Bravo','invitation.respond',{invitationId:i.id,response:'accept'});
  assert.notEqual(ctx('Bravo').membershipId,old);
  await assert.rejects(call(a,'start',{...ref(),oil:group().oil}));
  await start();await advance(group().arrivesAt);
  await f.call('Alpha','member.remove',{...ctx('Alpha'),targetMembershipId:ctx('Bravo').membershipId});
  assert.equal(group().status,'returning');
  const at=group().returnsAt;
  await f.call('Alpha','dissolve',ctx('Alpha'));await restart();
  assert.equal(group().returnsAt,at);await advance(at);
  assert.equal((await get(a)).military.units.infantry,20);
});
test('Unterstützung: Recovery nach Journal vor Weltwrite an Ankunft und Heimkehr',async t=>{
  const {start,advance,storage,group,restart,get,a,b}=await setupSupport(t);
  await start();
  for(const phase of ['stationed','returned']){
    const at=phase==='stationed'?group().arrivesAt:group().autoAt+group().travelMs;
    const file=storage().worldFile;
    await rename(file,file+'.saved');await mkdir(file);
    await assert.rejects(advance(at));
    assert.ok(storage().needsRecovery);
    await rm(file,{recursive:true});await rename(file+'.saved',file);
    await restart();await advance(at);
    assert.equal(group().status,phase);
    assert.equal((await get(a)).military.units.infantry,phase==='stationed'?10:20);
    assert.equal((await get(b)).military.guests?.length??0,phase==='stationed'?1:0);
  }
});
test('Unterstützung: Rückruf an Hungergrenze führt nur Überlebende heim und bilanziert Milliöl',async t=>{
  const f=await setupSupport(t,{UPKEEP_INFANTRY_PER_HOUR:'36000',SUPPLY_GRACE_SECONDS:'1',SUPPLY_LOSS_INTERVAL_SECONDS:'1',SUPPLY_LOSS_PERCENT:'50'});
  const {a,b,start,get,group,storage,advance,callSupport:call,ref}=f;
  await start();await advance(group().arrivesAt);
  const host=await get(b);host.city.resources.food=0;await storage().savePlayer(host);
  f.setNow(group().arrivesAt+1000);
  await assert.rejects(call(a,'recall',ref()));
  assert.equal(group().alive,5);
  await call(a,'recall',ref());
  assert.equal(group().remainingMilli,group().reserveMilli/2);
  await advance(group().returnsAt);
  assert.equal(group().alive,5);
  assert.equal(group().remainingMilli,0);
  assert.equal(group().consumedMilli+group().lostMilli,group().oil*1000);
});
test('Unterstützung: zwei Gäste teilen Schonfrist, Offline-Aufholung gleicht Einzelschritten',async t=>{
  const f=await setupSupport(t,{UPKEEP_INFANTRY_PER_HOUR:'36000',UPKEEP_SCOUT_PER_HOUR:'0',SUPPLY_GRACE_SECONDS:'4',SUPPLY_LOSS_INTERVAL_SECONDS:'2',SUPPLY_LOSS_PERCENT:'10'});
  const {a,b,start,advance,storage,group,get}=f;
  await start();await start();
  await advance(group().arrivesAt-2000);
  const host=await get(b);
  host.military.units.infantry=10;host.military.units.scout=30;
  host.city.resources.food=0;await storage().savePlayer(host);
  const end=group().autoAt+group().travelMs;
  const {cp}=await import('node:fs/promises');
  const copy=await mkdtemp(join(tmpdir(),'guest-copy-'));t.after(()=>rm(copy,{recursive:true,force:true}));
  await cp(f.dir,copy,{recursive:true});
  const offline=await new WorldStorage(copy,'test',()=>end,f.config).initialize();
  await advance(group().arrivesAt);
  const groups=storage().world.support.groups;
  const next=(await get(b)).supply.nextLossAt;
  assert.equal(next,group().arrivesAt+2000);
  {
    await advance(next);
    const count=groups.reduce((sum,g)=>sum+g.alive,0)+(await get(b)).military.units.infantry;
    assert.equal(count,27);assert.deepEqual(groups.map(g=>g.alive),[9,9]);
  }
  await advance(end);
  assert.deepEqual(groups,offline.world.support.groups);
  for(const peer of [a,b]){
    const p=await get(peer),o=await offline.loadPlayer(peer.playerId);
    assert.deepEqual(p.military.units,o.military.units);
    assert.equal(p.city.resources.food,o.city.resources.food);
  }
  assert.equal((await get(b)).military.units.scout,30);
});

test('Migration Welt 6 → 7 erhält eine stationierte Bündnisgruppe', async t => {
  const f = await setupSupport(t);
  await f.start();
  await f.advance(f.group().arrivesAt);
  const before = structuredClone(f.group());
  const world = structuredClone(f.storage().world);
  world.schemaVersion = 6;
  delete world.trade;
  await writeFile(f.storage().worldFile, JSON.stringify(world));
  await f.restart();
  assert.equal(f.storage().world.schemaVersion, 7);
  assert.deepEqual(f.group(), before);
  assert.deepEqual(f.storage().world.trade.orders, []);
});
