import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, mkdir, rename, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { WorldStorage } from '../apps/server/storage.js';
import { parseConfiguration } from '../apps/server/config.js';
import { tradeRequest } from '../apps/server/trade.js';
import { tradeView } from '../packages/game-core/trade.js';

async function fixture(t, env = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'trade-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  let now = 100000000;
  const config = parseConfiguration({ UPKEEP_TRUCK_PER_HOUR: '0', ...env });
  const create = () => new WorldStorage(dir, 'trade', () => now, config).initialize();
  let db = await create();
  const peers = [];
  for (const name of ['Anna', 'Bruno', 'Carla']) {
    const { player } = await db.register(name, 'trade-test-password', `Stadt-${name}`);
    const city = player.cities[0];
    Object.assign(city.resources, { wood: 500, food: 500, oil: 500 });
    city.military.units.truck = 8;
    await db.savePlayer(player);
    peers.push({ playerId: player.playerId, cityId: city.id });
  }
  // Controlled, adjacent coordinates for exact fuel arithmetic.
  db.world.map.entities.find((e) => e.id === peers[0].cityId).x = 0;
  db.world.map.entities.find((e) => e.id === peers[0].cityId).y = 0;
  db.world.map.entities.find((e) => e.id === peers[1].cityId).x = 1;
  db.world.map.entities.find((e) => e.id === peers[1].cityId).y = 0;
  await db.saveWorld();
  const call = (side, action, payload, requestId = randomUUID()) =>
    db.exclusive(() =>
      tradeRequest(
        db,
        peers[side],
        { type: `trade.${action}`, requestId, payload: { cityId: peers[side].cityId, ...payload } },
        now,
      ),
    );
  const offer = async (data = {}) => {
    const p = {
      targetCityId: peers[1].cityId,
      give: { wood: 300 },
      receive: { food: 200 },
      truck: 2,
      ...data,
    };
    const q = await call(0, 'offer.preview', p);
    return call(0, 'offer', { ...p, confirmation: q.confirmation });
  };
  const acceptPayload = async (id, truck = 2) => {
    const p = { id, version: 1, truck };
    const quote = await call(1, 'accept.preview', p);
    return { ...p, confirmation: quote.confirmation };
  };
  return {
    peers,
    call,
    offer,
    acceptPayload,
    config,
    db: () => db,
    now: () => now,
    setNow: (at) => {
      now = at;
    },
    restart: async () => {
      db = await create();
    },
    city: async (side) => (await db.loadPlayer(peers[side].playerId)).cities[0],
    save: async (side, change) => {
      const player = await db.loadPlayer(peers[side].playerId);
      change(player.cities[0]);
      await db.savePlayer(player);
    },
    order: (id) => db.world.trade.orders.find((o) => o.id === id),
  };
}

test('Direkthandel ohne Bündnis: gemeinsame Ankunft, private Ansichten, Replay und zwei Neustarts', async (t) => {
  const f = await fixture(t);
  const { id } = await f.offer();
  assert.equal((await f.city(0)).resources.wood, 500);
  assert.deepEqual(tradeView(f.db().world, f.peers[2].playerId), []);
  await assert.rejects(f.call(2, 'accept.preview', { id, version: 1, truck: 2 }), /zurzeit/);
  const p = await f.acceptPayload(id);
  const request = randomUUID();
  await f.call(1, 'accept', p, request);
  assert.equal((await f.call(1, 'accept', p, request)).duplicate, true);
  await assert.rejects(f.call(1, 'accept', { ...p, truck: 3 }, request), /Befehls-ID/);
  assert.equal((await f.city(0)).resources.wood, 200);
  assert.equal((await f.city(0)).resources.food, 500);
  assert.equal((await f.city(1)).resources.wood, 500);
  assert.equal((await f.city(0)).military.units.truck, 6);
  assert.equal(tradeView(f.db().world, f.peers[1].playerId)[0].flight.truck, 2);
  assert.equal(Object.hasOwn(tradeView(f.db().world, f.peers[1].playerId)[0], 'flights'), false);
  await f.restart();
  f.setNow(f.order(id).arrivesAt);
  await f.db().advanceWorld(f.now());
  assert.equal(f.order(id).exchanged, true);
  assert.equal((await f.city(0)).military.units.truck, 6);
  assert.equal((await f.city(0)).resources.food, 705);
  assert.equal((await f.city(1)).resources.wood, 805);
  f.setNow(f.order(id).returnsAt + 1);
  await f.restart();
  await f.db().advanceWorld(f.now());
  assert.equal((await f.city(0)).military.units.truck, 8);
  assert.equal((await f.city(1)).military.units.truck, 8);
  assert.equal(f.order(id).status, 'completed');
});

test('Vorschau: Mischladung, Handelsöl, einmalige Rundung, exakte Traglast und Mengenvalidierung', async (t) => {
  const f = await fixture(t, { OIL_TRUCK_PER_FIELD: '1.2' });
  const data = {
    targetCityId: f.peers[1].cityId,
    give: { wood: 187, oil: 10 },
    receive: { food: 1 },
    truck: 1,
  };
  const q = await f.call(0, 'offer.preview', data);
  assert.equal(q.capacity, 200);
  assert.equal(q.occupied, 200);
  assert.equal(q.oil, 3);
  for (const bad of [
    { give: { wood: 188, oil: 10 } },
    { give: { wood: -1 } },
    { give: { wood: 1.5 } },
    { give: { wood: Number.MAX_SAFE_INTEGER, oil: 1 } },
    { receive: { wood: 1 } },
    { cityId: f.peers[1].cityId },
    { truck: 1.5 },
    { result: true },
  ]) {
    await assert.rejects(f.call(0, 'offer.preview', { ...data, ...bad }));
  }
  await f.save(0, (city) => {
    city.resources.oil = 12;
  });
  await assert.rejects(f.call(0, 'offer.preview', data), /Öl/);
});

test('Vollgelaufenes Ziel: niemand erhält Gegenware, Rückfracht teilweise verloren, Öl vollständig bezahlt', async (t) => {
  const f = await fixture(t);
  const { id } = await f.offer();
  const { oil } = f.order(id).flights[0];
  await f.call(1, 'accept', await f.acceptPayload(id));
  await f.save(0, (city) => {
    city.resources.food = 2000;
    city.resources.wood = 1900;
  });
  f.setNow(f.order(id).returnsAt);
  await f.restart();
  const order = f.order(id);
  assert.equal(order.exchanged, false);
  assert.equal(order.status, 'completed');
  assert.equal((await f.city(0)).resources.oil, 500 - oil);
  assert.equal((await f.city(1)).resources.wood, 510);
  assert.equal(order.returns[1].stored.food, 200);
  assert.ok(order.returns[0].remaining.wood > 0);
});

test('Rücknahme, Ablehnung, Limit, fehlende Mittel, veraltete Bestätigung und exakter Ablauf', async (t) => {
  const f = await fixture(t, { TRADE_MAX_OPEN_PER_PLAYER: '1' });
  let { id } = await f.offer();
  await assert.rejects(f.offer({ targetCityId: f.peers[2].cityId }), /Limit/);
  await f.call(0, 'withdraw', { id, version: 1 });
  ({ id } = await f.offer());
  await f.call(1, 'reject', { id, version: 1 });
  ({ id } = await f.offer());
  const p = await f.acceptPayload(id);
  await assert.rejects(f.call(1, 'accept', { ...p, truck: 3 }), /Fahrtwerte/);
  await f.save(0, (city) => {
    city.military.units.truck = 0;
  });
  await assert.rejects(f.call(1, 'accept', p), /zurzeit/);
  assert.equal(f.order(id).status, 'open');
  assert.equal((await f.city(1)).resources.food, 500);
  f.setNow(f.order(id).expiresAt);
  await assert.rejects(f.call(1, 'accept', p), /zurzeit/);
  assert.equal(f.order(id).status, 'expired');
});

test('Konkurrenz und Journal: nach Weltdateifehler genau ein Start', async (t) => {
  const f = await fixture(t);
  const { id } = await f.offer();
  const p = await f.acceptPayload(id);
  const storage = f.db(),
    path = storage.worldFile;
  const commit = storage.commitPlayers.bind(storage);
  storage.commitPlayers = async (...args) => {
    await rename(path, path + '.saved');
    await mkdir(path);
    return commit(...args);
  };
  const request = randomUUID();
  await assert.rejects(f.call(1, 'accept', p, request));
  await rm(path, { recursive: true });
  await rename(path + '.saved', path);
  await f.restart();
  const results = await Promise.allSettled([
    f.call(1, 'accept', p, request),
    f.call(1, 'accept', p),
    f.call(0, 'withdraw', { id, version: 1 }),
  ]);
  assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1);
  assert.equal((await f.city(0)).military.units.truck, 6);
});

test('Welt 6 migriert Unterstützung und Karte unverändert', async (t) => {
  const f = await fixture(t);
  const path = f.db().worldFile;
  const world = JSON.parse(await readFile(path, 'utf8'));
  world.schemaVersion = 6;
  delete world.trade;
  await writeFile(path, JSON.stringify(world));
  await f.restart();
  assert.equal(f.db().world.schemaVersion, 7);
  assert.deepEqual(f.db().world.support, world.support);
  assert.deepEqual(f.db().world.map, world.map);
  assert.deepEqual(f.db().world.trade.orders, []);
});

test('Geänderte Absenderforschung schließt das Angebot ohne Buchung', async (t) => {
  const f = await fixture(t);
  const { id } = await f.offer();
  const p = await f.acceptPayload(id);
  const sender = await f.db().loadPlayer(f.peers[0].playerId);
  sender.research.levels.loadingTechniques = 1;
  await f.db().savePlayer(sender);
  assert.equal((await f.call(1, 'accept', p)).status, 'obsolete');
  assert.equal((await f.city(0)).military.units.truck, 8);
  assert.equal((await f.city(1)).resources.food, 500);
});

test('WebSocket: Absender offline, getrennte Zweitstadt, private Ansichten bei Wiederanmeldung', async (t) => {
  const { start, close, websocket, authenticate } = await import('./support/socket.js');
  const { foundedCity } = await import('../packages/game-core/multicity.js');
  const dir = await mkdtemp(join(tmpdir(), 'trade-ws-'));
  let now = 100000000;
  const { server, port } = await start(
    dir,
    () => now,
    'trade',
    parseConfiguration({ UPKEEP_TRUCK_PER_HOUR: '0', ALLIANCE_CREATE_WOOD: '0', ALLIANCE_CREATE_STONE: '0' }),
  );
  const clients = [];
  t.after(async () => {
    clients.forEach((client) => client.close());
    await close(server);
    await server.storage.exclusive(async () => {});
    await rm(dir, { recursive: true, force: true });
  });
  const connect = async () => {
    const client = await websocket(port);
    clients.push(client);
    return client;
  };
  const [anna, bruno, third] = await Promise.all([connect(), connect(), connect()]);
  const people = await Promise.all(
    [anna, bruno, third].map((client, index) =>
      authenticate(client, 'register', ['TradeAnna', 'TradeBruno', 'TradeThird'][index]),
    ),
  );
  const [a, b, outsider] = people.map((result) => result.snapshot);
  const ids = await server.storage.exclusive(async () => {
    const ids = [];
    for (const [index, account] of [a, b].entries()) {
      const player = await server.storage.loadPlayer(account.player.id);
      const city = foundedCity(`trade-second-${index}`, `Zweitstadt ${index}`, now);
      Object.assign(city.resources, { wood: 500, food: 500, oil: 500 });
      city.military.units.truck = 4;
      player.cities.push(city);
      server.storage.world.map.entities.push({
        id: city.id,
        playerId: player.playerId,
        kind: 'player',
        name: city.name,
        x: index,
        y: 1,
      });
      await server.storage.savePlayer(player);
      ids.push(city.id);
    }
    await server.storage.saveWorld();
    return ids;
  });
  async function send(client, type, data, event = 'command.ok') {
    const id = client.send(type, data);
    return (await client.next(event, id)).payload;
  }
  const alliance = { cityId: outsider.cityId, name: 'Trade Outsiders', tag: 'OUT' };
  const creation = await send(third, 'alliance.create.preview', alliance, 'alliance.create.preview');
  await send(third, 'alliance.create', { ...alliance, rulesVersion: creation.rulesVersion });
  assert.equal(server.storage.world.alliances.items[0].members[0].role, 'leader');
  await send(anna, 'city.sync', { cityId: ids[0] }, 'city.snapshot');
  await send(bruno, 'city.sync', { cityId: ids[1] }, 'city.snapshot');
  const draft = {
    cityId: ids[0],
    targetCityId: ids[1],
    give: { wood: 300 },
    receive: { food: 200 },
    truck: 2,
  };
  const quote = await send(anna, 'trade.offer.preview', draft, 'trade.offer.preview');
  const { id } = await send(anna, 'trade.offer', { ...draft, confirmation: quote.confirmation });
  anna.close();
  assert.deepEqual((await send(third, 'city.sync', { cityId: outsider.cityId }, 'city.snapshot')).trade, []);
  await send(
    third,
    'trade.accept.preview',
    { cityId: outsider.cityId, id, version: 1, truck: 3 },
    'command.error',
  );
  const p = { cityId: ids[1], id, version: 1, truck: 3 };
  const confirmation = await send(bruno, 'trade.accept.preview', p, 'trade.accept.preview');
  await send(bruno, 'trade.accept', { ...p, confirmation: confirmation.confirmation });
  bruno.close();
  const order = server.storage.world.trade.orders.find((order) => order.id === id);
  now = order.returnsAt;
  const reconnect = await Promise.all([connect(), connect()]);
  const restored = await Promise.all(
    reconnect.map((client, index) => authenticate(client, 'login', ['TradeAnna', 'TradeBruno'][index])),
  );
  assert.deepEqual(
    restored.map((result) => result.snapshot.trade[0].flight.truck),
    [2, 3],
  );
  assert.ok(restored.every((result) => result.snapshot.trade[0].status === 'completed'));
  assert.ok(restored.every((result) => result.snapshot.military.units.truck === 0));
});

test('Zeitgleiche Konvois: Startreihenfolge entscheidet identisch online und offline', async (t) => {
  const { cp } = await import('node:fs/promises');
  const f = await fixture(t);
  const a = f.peers[0].cityId,
    c = f.peers[2].cityId;
  const site = f.db().world.map.entities.find((e) => e.id === c);
  Object.assign(site, { x: 0, y: 1 });
  await f.db().saveWorld();
  await f.save(0, (city) => {
    city.resources.food = 1900;
  });
  const first = await f.offer({ give: { wood: 200 }, receive: { food: 55 } });
  const second = await f.offer({ targetCityId: c, give: { wood: 200 }, receive: { food: 45 } });
  await f.call(1, 'accept', await f.acceptPayload(first.id));
  const p = { id: second.id, version: 1, truck: 1 };
  const quote = await f.call(2, 'accept.preview', p);
  await f.call(2, 'accept', { ...p, confirmation: quote.confirmation });
  const initial = f.order(first.id);
  const finalAt = initial.returnsAt;
  const dir = await mkdtemp(join(tmpdir(), 'trade-offline-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await cp(dirname(f.db().worldFile), dir, { recursive: true });
  const offline = await new WorldStorage(dir, 'trade', () => finalAt, f.config).initialize();
  f.setNow(initial.arrivesAt);
  await f.db().advanceWorld(f.now());
  assert.equal(f.order(first.id).exchanged, true);
  assert.equal(f.order(second.id).exchanged, false);
  f.setNow(finalAt);
  await f.db().advanceWorld(f.now());
  assert.deepEqual(offline.world.trade.orders, f.db().world.trade.orders);
  assert.deepEqual(
    (await offline.loadPlayer(f.peers[0].playerId)).cities.find((city) => city.id === a).resources,
    (await f.city(0)).resources,
  );
});
