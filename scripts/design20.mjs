const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ?? '../work/browser/node_modules/playwright/index.mjs'
);
import { enqueueConstruction } from '../packages/game-core/index.js';
import assert from 'node:assert/strict';
import { mkdir, rm, readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { createGameServer } from '../apps/server/server.js';
import { parseConfiguration } from '../apps/server/config.js';
import { allianceRequest } from '../apps/server/alliances.js';
import { membership } from '../packages/game-core/alliances.js';
const root = new URL('../work/visual20/', import.meta.url).pathname,
  artifacts = new URL('../docs/screenshots/20/', import.meta.url).pathname;
const phase = process.argv[2];
assert.ok(['vor', 'plan', 'nach', 'stress'].includes(phase));
await rm(root, { recursive: true, force: true });
await mkdir(root, { recursive: true });
await mkdir(artifacts, { recursive: true });
const { cp } = await import('node:fs/promises');
if (phase !== 'vor') await cp(root + '../seed20', root, { recursive: true });
const epoch =
  phase === 'vor' ? Date.now() : JSON.parse(await readFile(root + 'world.json')).alliances.receipts.at(-1).at;
let started = Date.now();
let hold = phase === 'stress';
const server = createGameServer({
  worldDir: root,
  worldName: 'overview',
  clock: phase === 'vor' ? Date.now : () => (hold ? epoch + 1000 : epoch + Date.now() - started),
  config: parseConfiguration({ ALLIANCE_CREATE_WOOD: '0', ALLIANCE_CREATE_STONE: '0' }),
});
await server.ready;
if (phase === 'stress') {
  await server.storage.exclusive(async () => {
    const store = server.storage;
    const owner = store.accounts.accounts.find((a) => a.displayName === 'ModernOwner');
    const p = await store.loadPlayer(owner.playerId);
    p.city.name = 'Nordostgrenzkommandantur';
    store.world.map.entities.find((e) => e.id === p.cityId).name = p.city.name;
    p.city = enqueueConstruction(
      p.city,
      { slotId: 'plot-1', building: 'sawmill', id: randomUUID() },
      p.city.updatedAt,
    );
    p.city.resources = { wood: 2000, stone: 2000, oil: 2000, food: 0 };
    p.military.units.infantry = 100;
    await store.commitPlayers([p], true);
  });
}
if (phase === 'vor') {
  const people = [];
  for (const name of [
    'ModernOwner',
    'MitgliedZwei',
    'MitgliedDrei',
    'MitgliedVier',
    'MitgliedFuenf',
    'MitgliedSechs',
  ]) {
    const r = await server.storage.register(name, 'overview-test-password', `${name}stadt`);
    people.push({ playerId: r.player.playerId, account: r.account, cityId: r.player.cities[0].id });
  }
  const call = (peer, type, p) =>
    server.storage.exclusive(() =>
      allianceRequest(
        server.storage,
        peer,
        { type: `alliance.${type}`, payload: { cityId: peer.cityId, ...p }, requestId: randomUUID() },
        Date.now(),
      ),
    );
  const q = await call(people[0], 'create.preview', { name: 'Nordlicht', tag: 'NORD' });
  await call(people[0], 'create', q);
  for (const peer of people.slice(1)) {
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
  await rm(root + '../seed20', { recursive: true, force: true });
  await cp(root, root + '../seed20', { recursive: true });
}
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox'],
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  locale: 'de-DE',
  timezoneId: 'Europe/Berlin',
});
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
try {
  await page.goto(`http://127.0.0.1:${server.address().port}`);
  await page.getByLabel('Kommandantenname', { exact: true }).fill('ModernOwner');
  await page.getByLabel('Passwort', { exact: true }).fill('overview-test-password');
  await page.getByRole('button', { name: 'Anmelden', exact: true }).click();
  await page.locator('.game-shell').waitFor();
  page.setDefaultTimeout(45000);
  for (const [width, height] of phase === 'stress'
    ? [
        [320, 844],
        [1440, 900],
      ]
    : [
        [1440, 900],
        [390, 844],
        [320, 844],
        [768, 1024],
        [1280, 800],
        [720, 450],
      ].slice(0, phase === 'nach' ? 6 : 2)) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(200);
    for (const name of [
      'Stadt',
      'Weltkarte',
      'Logistik',
      'Bündnis',
      'Militär',
      'Generäle',
      'Forschung',
      'Postbox',
    ].slice(0, phase === 'vor' ? 4 : phase === 'plan' ? 1 : 8)) {
      const nav = page.getByRole('navigation', { name: 'Hauptnavigation' });
      if (!(await nav.isVisible())) await page.locator('.menu-toggle').click();
      await nav.getByRole('button', { name: new RegExp('^' + name) }).click();
      await page.waitForTimeout(650);
      assert.equal(await page.getByText('Kartenanfragen erfolgen zu schnell.').count(), 0);
      if (phase === 'stress' && name === 'Stadt') await page.locator('.compact-warning').first().waitFor();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      console.log(width, name, overflow);
      assert.equal(overflow, 0);
      if (phase === 'nach' && name === 'Stadt' && width === 390) {
        const box = await page.locator('.upgrade').first().boundingBox();
        assert.ok(
          box.y >= 0 && box.y + box.height < (await page.locator('.mobile-bottom-nav').boundingBox()).y,
        );
      }
      await page.screenshot({ path: artifacts + phase + width + name + '.jpg', quality: 85 });
      if (hold) {
        assert.ok(await page.locator('.building-card progress').count());
        started = Date.now() - 1000;
        hold = false;
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(errors);
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
}
