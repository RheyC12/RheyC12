import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { start } from '../server.js';

const capture = process.argv.includes('--capture');
import { preview } from './preview.js';
const staticBuild = process.argv.includes('--static');
const server = staticBuild ? preview() : start(0);
await new Promise((resolve) => server.once('listening', resolve));
const url = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1024 } });
  const page = await context.newPage();
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (!r.url().startsWith(url + '/') && !r.url().startsWith('data:')) errors.push(r.url());
  });
  const button = (name) => page.getByRole('button', { name, exact: true });
  const click = async (name) => button(name).click();
  const heading = (name) => page.getByRole('heading', { name, exact: true }).waitFor();
  const visible = (name) => page.getByText(name, { exact: true }).first().waitFor();
  const state = async () =>
    staticBuild
      ? page.evaluate(async () => (await import('/transport.js')).request('state'))
      : await (await page.request.get(url + '/api/state')).json();
  async function fit() {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  async function shot(name) {
    await fit();
    if (!capture) return;
    await mkdir('docs/screenshots', { recursive: true });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: 'docs/screenshots/' + name + '.png', animations: 'disabled' });
  }
  await page.goto(url);
  await heading('Clinic overview');
  if (staticBuild) {
    page.on('request', (r) => {
      if (r.method() !== 'GET' || r.url().includes('/api/')) errors.push(r.url());
    });
  }
  await shot('overview');
  await click('7 days');
  assert.equal(await button('7 days').getAttribute('aria-pressed'), 'true');
  await click('14 days');
  await click('New visit');
  await page.getByLabel('Employee').selectOption('2');
  await page.getByLabel('Outcome').selectOption('Rested');
  await page.getByLabel('Follow up tomorrow', { exact: false }).check();
  await page.getByLabel('Simulate lost confirmation').check();
  await shot('visit');
  await click('Save visit');
  await heading('Confirmation missing');
  assert.equal((await state()).visits.length, 410);
  await click('Retry same request');
  await heading('Visit saved');
  await visible('Original receipt recovered. No duplicate visit was created.');
  assert.equal((await state()).visits.length, 410);
  await shot('receipt');
  await click('View record');
  await heading('V-0410');
  await click('Close');
  console.log('PASS · lost confirmation, retry and receipt');
  await click('Visit log');
  await page.getByLabel('Find a visit').fill('V-0410');
  await visible('1 visit');
  await page.locator('nav [data-page=tasks]').click();
  await page.locator('[data-detail="410"]').click();
  await click('Complete follow-up');
  await visible('9 open');
  await click('Inventory');
  assert.equal(await page.locator('[data-issue="3"]').isDisabled(), true);
  await page.locator('[data-issue="4"]').click();
  await page.getByLabel("Today's visit").selectOption('410');
  await click('Confirm issue');
  await visible('Depleted');
  assert.equal((await state()).issues.length, 1);
  console.log('PASS · visit lookup, follow-up and inventory');
  await click('Reports');
  await visible('Provisional');
  await click('June');
  await click('Switch demo role');
  await click('Clinic lead');
  await click('Release report');
  await visible('Released');
  const download = page.waitForEvent('download');
  await page.getByText('Download CSV').click();
  const csv = await readFile(await (await download).path(), 'utf8');
  assert.ok(csv.includes('Visits,240'));
  await page.reload();
  await heading('Clinic overview');
  await click('Reports');
  await click('June');
  await visible('Released');
  await shot('report');
  if (staticBuild) {
    const other = await page.context().newPage();
    await other.goto(url);
    await other.getByRole('heading', { name: 'Clinic overview' }).waitFor({ timeout: 7000 });
    const baseline = await other.evaluate(async () => (await import('/transport.js')).request('state'));
    assert.equal(baseline.visits.length, 409);
    assert.equal(baseline.reports[1].status, 'Closed');
    assert.equal(baseline.issues.length, 0);
    assert.equal((await state()).visits.length, 410);
    await other.close();
    console.log('PASS · isolated browser sessions and persistence through refresh');
  }
  console.log('PASS · lead release and real CSV download');
  await click('Reset demo');
  await click('Restore sample data');
  await heading('Clinic overview');
  await page.reload();
  await heading('Clinic overview');
  for (const width of [1366, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width === 320 ? 680 : 860 });
    await fit();
    if (width === 390) await shot('phone');
    for (const dest of ['visits', 'tasks', 'stock', 'reports', 'overview']) {
      if (width < 1081) await click('Menu');
      await page.locator('nav [data-page=' + dest + ']').click();
      await fit();
    }
    await click('New visit');
    await heading('New visit');
    await fit();
    await page.keyboard.press('Escape');
  }
  assert.equal((await state()).visits.length, 409);
  assert.deepEqual(errors, []);
  console.log('PASS · reset, keyboard and four responsive sizes');
} finally {
  await browser.close();
  server.close();
}
