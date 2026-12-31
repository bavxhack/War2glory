const {chromium}=await import(process.env.PLAYWRIGHT_MODULE ?? '../work/browser/node_modules/playwright/index.mjs');
import assert from 'node:assert/strict';
import {mkdir,rm,writeFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {createGameServer} from '../apps/server/server.js';
import {parseConfiguration} from '../apps/server/config.js';
import {allianceRequest} from '../apps/server/alliances.js';
import {membership} from '../packages/game-core/alliances.js';
const root=new URL('../work/visual20/',import.meta.url).pathname,artifacts=new URL('../docs/screenshots/20/',import.meta.url).pathname;
const phase=process.argv[2]; await rm(root,{recursive:true,force:true});await mkdir(root,{recursive:true});await mkdir(artifacts,{recursive:true});
const {cp}=await import('node:fs/promises');
if(phase!=='vor')await cp(root+'../seed20',root,{recursive:true});
const epoch=Date.now();
const server=createGameServer({worldDir:root,worldName:'overview',clock:phase==='vor'?Date.now:()=>epoch,config:parseConfiguration({ALLIANCE_CREATE_WOOD:'0',ALLIANCE_CREATE_STONE:'0'})});await server.ready;
if(phase==="vor"){const people=[];for(const name of ['ModernOwner','MitgliedZwei','MitgliedDrei','MitgliedVier','MitgliedFuenf','MitgliedSechs']){const r=await server.storage.register(name,'overview-test-password',`${name}stadt`);people.push({playerId:r.player.playerId,account:r.account,cityId:r.player.cities[0].id});}
const call=(peer,type,p)=>server.storage.exclusive(()=>allianceRequest(server.storage,peer,{type:`alliance.${type}`,payload:{cityId:peer.cityId,...p},requestId:randomUUID()},Date.now()));
const q=await call(people[0],'create.preview',{name:'Nordlicht',tag:'NORD'});await call(people[0],'create',q);
for(const peer of people.slice(1)){const own=membership(server.storage.world,people[0].playerId);await call(people[0],'invite',{allianceId:own.alliance.id,membershipId:own.member.membershipId,adminVersion:own.alliance.adminVersion,recipientName:peer.account.displayName});const inv=(await call(peer,'invitations',{})).items[0];await call(peer,'invitation.respond',{invitationId:inv.id,response:'accept'});}
await cp(root,root+'../seed20',{recursive:true});}
await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});const page=await browser.newPage({viewport:{width:1440,height:900},locale:'de-DE',timezoneId:'Europe/Berlin'});const errors=[],checks=[];page.on('pageerror',e=>errors.push(e.message));
const area=async name=>page.getByRole('navigation',{name:'Bündnisbereiche'}).getByRole('button',{name:new RegExp('^'+name)}).click();
try{
 await page.goto(`http://127.0.0.1:${server.address().port}`);await page.getByLabel('Kommandantenname',{exact:true}).fill('ModernOwner');await page.getByLabel('Passwort',{exact:true}).fill('overview-test-password');await page.getByRole('button',{name:'Anmelden',exact:true}).click();await page.locator('.game-shell').waitFor();page.setDefaultTimeout(45000);
for(const [width,height] of [[1440,900],[390,844],[320,844],[768,1024],[1280,800],[720,450]].slice(0,phase==='nach'?6:2)){
await page.setViewportSize({width,height});
await page.waitForTimeout(200);
for(const name of ['Stadt','Weltkarte','Logistik','Bündnis','Militär','Generäle','Forschung','Postbox'].slice(0,phase==='vor'?4:phase==='plan'?1:8)){
const nav=page.getByRole('navigation',{name:'Hauptnavigation'});
if(!await nav.isVisible())await page.locator('.menu-toggle').click();
await nav.getByRole('button',{name:new RegExp('^'+name)}).click();
await page.waitForTimeout(350);
console.log(width,name,await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
await page.screenshot({path:artifacts+phase+width+name+'.jpg',quality:85});
}}
console.log(errors);
}finally{await browser.close();server.closeAllConnections();server.close()}
