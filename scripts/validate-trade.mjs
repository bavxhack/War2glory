import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import { WorldStorage } from '../apps/server/storage.js';
import { parseConfiguration } from '../apps/server/config.js';

const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE ?? '../work/browser/node_modules/playwright/index.mjs'
);
const sandbox = await mkdtemp(join(tmpdir(), 'trade-browser-'));
const root = fileURLToPath(new URL('../', import.meta.url));
const artifacts = join(root, 'docs/screenshots/trade');
await mkdir(artifacts, { recursive: true });
const failure = process.argv.includes('--failure');
const clockFile = join(sandbox, 'clock');
const epoch = Date.now();
await writeFile(clockFile, String(epoch));
const preloader = join(sandbox, 'clock.cjs');
await writeFile(
  preloader,
  "const {readFileSync}=require('node:fs');Date.now=()=>Number(readFileSync(process.env.TRADE_VALIDATION_CLOCK,'utf8'));",
);
const config = parseConfiguration({ UPKEEP_TRUCK_PER_HOUR: '0' });
const storage = await new WorldStorage(
  join(sandbox, 'data/trade'),
  'trade',
  () => epoch,
  config,
).initialize();
for (const [index, name] of ['TestAnna', 'TestBruno'].entries()) {
  const { player } = await storage.register(name, 'trade-browser-password', `Teststadt ${name}`);
  const city = player.cities[0];
  Object.assign(city.resources, { wood: 500, food: failure && index === 0 ? 1998 : 500, oil: 500 });
  city.military.units.truck = 8;
  const site = storage.world.map.entities.find((e) => e.id === city.id);
  Object.assign(site, { x: 10 + index, y: 10 });
  await storage.savePlayer(player);
}
await storage.saveWorld();
const port = failure ? '18722' : '18721';
await writeFile(
  join(sandbox, 'package.json'),
  JSON.stringify({ scripts: { start: `node ${join(root, 'apps/server/index.js')}` } }),
);
const server = spawn('npm', ['start', '--', '--world', 'trade', '--port', port], {
  cwd: sandbox,
  detached: true,
  env: {
    ...process.env,
    UPKEEP_TRUCK_PER_HOUR: '0',
    NODE_OPTIONS: `--require=${preloader}`,
    TRADE_VALIDATION_CLOCK: clockFile,
  },
});
let browser;
try {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Serverstart überschritten')), 15000);
    server.stdout.on('data', (chunk) => {
      if (chunk.toString().includes(`http://localhost:${port}`)) {
        clearTimeout(timeout);
        resolve();
      }
    });
    server.stderr.on('data', (chunk) => process.stderr.write(chunk));
    server.once('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error(`Server beendet: ${code}`));
    });
  });
  browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  const errors = [];
  async function login(name, viewport) {
    const page = await browser.newPage({ viewport, locale: 'de-DE' });
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`http://localhost:${port}`);
    await page.getByLabel('Kommandantenname', { exact: true }).fill(name);
    await page.getByLabel('Passwort', { exact: true }).fill('trade-browser-password');
    await page.getByRole('button', { name: 'Anmelden', exact: true }).click();
    const nav =
      viewport.width < 1280
        ? page.getByRole('navigation', { name: 'Mobile Navigation' })
        : page.getByRole('navigation', { name: 'Hauptnavigation' });
    await nav.getByRole('button', { name: /^Logistik/ }).click();
    await page.getByRole('button', { name: 'Handel', exact: true }).click();
    return page;
  }
  const anna = await login('TestAnna', { width: 1440, height: 900 });
  const bruno = await login('TestBruno', { width: 390, height: 844 });
  if (!failure) {
    await anna.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('button', { name: 'Weltkarte' }).click();
    const frame = anna.locator('.iso-map-frame');
    const target = anna.locator('.iso-city[data-map-coordinate="11:10"][data-entity-type="player-city"]');
    await target.press('Enter');
    const x = await frame.getAttribute('data-camera-x'), y = await frame.getAttribute('data-camera-y');
    await anna.getByRole('button', { name: 'Handel anbieten', exact: true }).click();
    assert.match(await anna.getByLabel('Zielstadt').locator('option:checked').textContent(), /TestBruno/);
    await anna.getByRole('button', { name: 'Zurück zur Weltkarte', exact: true }).click();
    assert.equal(await frame.getAttribute('data-camera-x'), x);
    assert.equal(await frame.getAttribute('data-camera-y'), y);
    await anna.getByRole('button', { name: 'Handel anbieten', exact: true }).click();
    console.log('Kartenstart übernimmt die Zielstadt und erhält die Kameraposition.');
  }
  async function offer(give, food) {
    await anna.getByLabel('Zielstadt').selectOption({ label: 'Teststadt TestBruno (11, 10) · TestBruno' });
    await anna.getByLabel('Du gibst: Holz', { exact: true }).fill(String(give));
    await anna.getByLabel('Du erhältst: Nahrung', { exact: true }).fill(String(food));
    await anna.getByLabel('LKW für das Angebot').fill('2');
    const button = anna.getByRole('button', { name: 'Verbindlich anbieten' });
    await button.click({ trial: true });
    await button.focus();
    await anna.waitForFunction(() => document.activeElement?.textContent === 'Verbindlich anbieten');
    if (!failure) await anna.screenshot({ path: join(artifacts, 'angebot-desktop.jpg'), quality: 87 });
    await button.press('Enter');
    await bruno.getByRole('button', { name: 'Ablehnen', exact: true }).waitFor();
  }
  if (!failure) {
    await offer(300, 1);
    await bruno.getByRole('button', { name: 'Ablehnen', exact: true }).click();
    await bruno.getByRole('heading', { name: 'Eingang (0)' }).waitFor();
  }
  await offer(300, 1);
  await bruno.getByLabel('LKW zur Annahme').fill('2');
  const accept = bruno.getByRole('button', { name: 'Annehmen und beide Fahrten starten' });
  await accept.click({ trial: true });
  await accept.scrollIntoViewIfNeeded();
  if (!failure) await bruno.screenshot({ path: join(artifacts, 'annahme-mobil.jpg'), quality: 87 });
  assert.equal(await bruno.evaluate(() => document.documentElement.scrollWidth), 390);
  await accept.click();
  await bruno.getByText('Hinfahrt', { exact: true }).waitFor();
  await writeFile(clockFile, String(epoch + 5000));
  await bruno.getByText('Rückfahrt', { exact: true }).waitFor();
  await writeFile(clockFile, String(epoch + 10000));
  const reports = bruno.getByText('Handelsberichte (1)', { exact: true });
  await reports.waitFor();
  await reports.click();
  await bruno
    .getByRole('heading', { name: failure ? /Tausch fehlgeschlagen/ : /Tausch erfolgreich/ })
    .waitFor();
  console.log(
    await bruno
      .getByRole('heading', { name: failure ? /Tausch fehlgeschlagen/ : /Tausch erfolgreich/ })
      .textContent(),
  );
  await bruno
    .getByRole('heading', { name: failure ? /Tausch fehlgeschlagen/ : /Tausch erfolgreich/ })
    .scrollIntoViewIfNeeded();
  await bruno.screenshot({
    path: join(artifacts, failure ? 'fehlgeschlagen-mobil.jpg' : 'bericht-mobil.jpg'),
    quality: 87,
  });
  assert.deepEqual(errors, []);
  console.log(
    failure
      ? 'Volles Ziellager: kein Tausch, Rückfahrt und Abschlussbericht.'
      : 'Zwei unabhängige Browserkontexte: Angebot per Enter, Ablehnung, Annahme, Rückfahrt und Abschlussbericht.',
  );
} finally {
  await browser?.close();
  try {
    process.kill(-server.pid, 'SIGTERM');
  } catch (error) {
    if (error.code !== 'ESRCH') throw error;
  }
  if (server.exitCode === null && server.signalCode === null) await once(server, 'exit');
  await rm(sandbox, { recursive: true, force: true });
}
