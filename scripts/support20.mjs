const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ?? '../work/browser/node_modules/playwright/index.mjs'
);
import assert from 'node:assert/strict';
import { mkdir, rm } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { createGameServer } from '../apps/server/server.js';
import { parseConfiguration } from '../apps/server/config.js';
import { allianceRequest } from '../apps/server/alliances.js';
import { membership } from '../packages/game-core/alliances.js';
const root = new URL('../work/support20/', import.meta.url).pathname,
  artifacts = new URL('../docs/screenshots/20/', import.meta.url).pathname;
await rm(root, { recursive: true, force: true });
await mkdir(root, { recursive: true });
await mkdir(artifacts, { recursive: true });
let epoch = Date.now();
const server = createGameServer({
  worldDir: root,
  worldName: 'overview',
  clock: () => epoch,
  config: parseConfiguration({ ALLIANCE_CREATE_WOOD: '0', ALLIANCE_CREATE_STONE: '0' }),
});
await server.ready;
const people = [];
for (const name of ['ModernOwner', 'MitgliedZwei', 'MitgliedDrei']) {
  const r = await server.storage.register(name, 'overview-test-password', `${name}stadt`);
  people.push({ playerId: r.player.playerId, account: r.account, cityId: r.player.cities[0].id });
}
const call = (peer, type, p) =>
  server.storage.exclusive(() =>
    allianceRequest(
      server.storage,
      peer,
      { type: `alliance.${type}`, payload: { cityId: peer.cityId, ...p }, requestId: randomUUID() },
      epoch,
    ),
  );
const q = await call(people[0], 'create.preview', { name: 'Nordlicht', tag: 'NORD' });
await call(people[0], 'create', q);
for (const peer of people.slice(1, 2)) {
  const own = membership(server.storage.world, people[0].playerId);
  await call(people[0], 'invite', {
    allianceId: own.alliance.id,
    membershipId: own.member.membershipId,
    adminVersion: own.alliance.adminVersion,
    recipientName: peer.account.displayName,
  });
  const inv = (await call(peer, 'invitations', {})).items[0];
  await call(peer, 'invitation.respond', { invitationId: inv.id, response: 'accept' });
}
const owner = await server.storage.loadPlayer(people[0].playerId);
owner.city.resources.oil = 1000;
owner.military.units.infantry = 20;
await server.storage.savePlayer(owner);
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox'],
});
const button = (p, name) => p.getByRole('button', { name, exact: typeof name === 'string' });
async function nav(p, name) {
  if (await p.locator('.menu-toggle').isVisible()) await p.locator('.menu-toggle').click();
  await p.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('button', { name }).click();
}
const errors = [];
async function login(name, width) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 900 },
    locale: 'de-DE',
  });
  page.setDefaultTimeout(20000);
  page.on('pageerror', (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  await page.addInitScript(() => {
    const Socket = WebSocket;
    window.WebSocket = class extends Socket {
      constructor(...args) {
        super(...args);
        window.activeSocket = this;
      }
    };
  });
  await page.goto('http://127.0.0.1:' + server.address().port);
  await page.getByLabel('Kommandantenname', { exact: true }).fill(name);
  await page.getByLabel('Passwort', { exact: true }).fill('overview-test-password');
  await button(page, 'Anmelden').click();
  await page.locator('.game-shell').waitFor();
  return page;
}
const logistics = async (p) => {
  await nav(p, 'Logistik');
  await button(p, 'Unterstützung').click();
};
const latest = () => server.storage.world.support.groups.at(-1);
try {
  const [a, b, tab, c] = await Promise.all([
    login('ModernOwner', 1440),
    login('MitgliedZwei', 390),
    login('MitgliedZwei', 1440),
    login('MitgliedDrei', 1440),
  ]);
  await Promise.all([logistics(b), logistics(tab), logistics(c)]);
  for (let run = 1; run <= 2; run++) {
    await nav(a, 'Bündnis');
    await button(a, 'Unterstützung anbieten').click();
    await a.getByLabel(/^Infanterie ·/).fill('10');
    if (run === 1) {
      await nav(a, 'Stadt');
      await button(a, 'Bleiben').click();
      assert.equal(await a.getByLabel(/^Infanterie ·/).inputValue(), '10');
      await a.evaluate(() => window.activeSocket.close());
      await a.waitForFunction(() => window.activeSocket.readyState === 1);
      assert.equal(await a.getByLabel(/^Infanterie ·/).inputValue(), '10');
    }
    await button(a, 'Angebot senden').waitFor();
    await a
      .locator('.support .card p')
      .filter({ hasText: /einmalig/ })
      .first()
      .waitFor();
    await button(a, 'Angebot senden').press('Enter');
    await button(b, 'Aufnahme erlauben').waitFor();
    await button(tab, 'Aufnahme erlauben').waitFor();
    assert.equal(await c.locator('.support article').count(), 0);
    await b
      .locator('.support article')
      .first()
      .evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await b.screenshot({ path: artifacts + 'aufnahme390.jpg' });
    await button(b, 'Aufnahme erlauben').click();
    await button(a, /Öl entsenden/).click();
    await button(tab, 'Bei Ankunft direkt zurück').waitFor();
    epoch = latest().arrivesAt;
    await button(a, 'Zurückrufen').waitFor();
    await button(b, 'Nach Hause schicken').waitFor();
    await a.screenshot({ path: artifacts + 'stationiert1440.jpg' });
    if (run === 1) await button(a, 'Zurückrufen').click();
    else {
      await nav(tab, 'Bündnis');
      await button(tab, 'Austreten').click();
      await button(tab, 'Ausdrücklich bestätigen').click();
    }
    await a.locator('.support .kicker').filter({ hasText: 'Rückreise' }).waitFor();
    epoch = latest().returnsAt;
    await a
      .locator('.support .support-summary summary')
      .filter({ hasText: '(' + run + ')' })
      .click();
    await a.getByText('Zurückgekehrt', { exact: false }).first().waitFor();
    assert.equal(latest().status, 'returned');
    console.log('Heimkehr', run, latest().reason);
    if (run === 1) await a.reload().then(() => a.locator('.game-shell').waitFor());
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
}
