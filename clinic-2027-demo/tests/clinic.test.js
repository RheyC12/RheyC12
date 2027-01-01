import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createClinic } from '../clinic.js';
import { start } from '../server.js';

const example = { person: 2, reason: 'Headache', outcome: 'Rested', follow: true };
function setup(t) {
  const db = createClinic();
  t.after(() => db.close());
  const instance = db.state().epoch;
  const req = (body = example, role = 'Nurse') => ({ instance, role, key: randomUUID(), body });
  return { db, req };
}
const failure = (status) => (err) => err.status === status;
test('a new store reproduces the same synthetic dataset', (t) => {
  const { db } = setup(t);
  const { db: other } = setup(t);
  const a = db.state();
  assert.deepEqual(a.visits, other.state().visits);
  assert.equal(a.staff.length, 48);
  assert.equal(new Set(a.staff.map((p) => p.name)).size, 48);
  assert.equal(a.visits.length, 409);
  assert.equal(a.visits.filter((v) => v.day === a.today).length, 12);
  assert.equal(a.visits.filter((v) => v.due && !v.done).length, 9);
  assert.equal(a.stock.filter((l) => l.usable <= l.minimum).length, 3);
});
test('July totals use unique people, not row counts, and the slices add up', (t) => {
  const a = setup(t).db.state();
  const [july, june] = a.reports.map((r) => r.data);
  assert.equal(july.people, 36);
  assert.equal(july.visits, 169);
  assert.equal(june.visits, 240);
  assert.equal(july.homePercent, 10.7);
  assert.deepEqual(
    july.categories.map((c) => c.count),
    [58, 42, 31, 23, 15],
  );
  for (const m of [july, june])
    for (const group of [m.outcomes, m.categories])
      assert.equal(
        group.reduce((s, c) => s + c.count, 0),
        m.visits,
      );
});
test('a lost acknowledgement can be retried without a duplicate', (t) => {
  const { db, req } = setup(t);
  const ticket = req();
  const first = db.execute('visit', ticket);
  const again = db.execute('visit', {
    ...ticket,
    body: Object.fromEntries(Object.entries(example).reverse()),
  });
  assert.equal(first.replayed, false);
  assert.equal(again.replayed, true);
  assert.deepEqual(again.result, first.result);
  assert.equal(first.result.id, 410);
  assert.equal(db.state().visits.length, 410);
  assert.equal(db.state().visits[0].due, '2027-07-22');
  assert.equal(db.state().issues.length, 0);
});
test('one key cannot change payload, action or role', (t) => {
  const { db, req } = setup(t);
  const ticket = req();
  db.execute('visit', ticket);
  assert.throws(
    () => db.execute('visit', { ...ticket, body: { ...example, person: 1 } }),
    failure(409),
  );
  assert.throws(() => db.execute('issue', ticket), failure(409));
  assert.throws(() => db.execute('visit', { ...ticket, role: 'Lead' }), failure(409));
  assert.equal(db.state().visits.length, 410);
});
test('unlisted people, free text, extra fields and invalid booleans fail closed', (t) => {
  const { db, req } = setup(t);
  for (const bad of [
    { person: 0 },
    { person: '2' },
    { notes: 'sample' },
    { reason: 'unknown' },
    { follow: 1 },
    { outcome: null },
  ]) {
    assert.throws(() => db.execute('visit', req({ ...example, ...bad })), failure(422));
  }
  assert.equal(db.state().visits.length, 409);
});
test('an open follow-up is completed once, even when retried', (t) => {
  const { db, req } = setup(t);
  const ticket = req({ id: 406 });
  db.execute('complete', ticket);
  assert.equal(db.execute('complete', ticket).replayed, true);
  assert.throws(() => db.execute('complete', req({ id: 406 })), failure(409));
  assert.throws(() => db.execute('complete', req({ id: 409 })), failure(409));
  assert.equal(db.state().visits.filter((v) => v.due && !v.done).length, 8);
});
test('issue reduces the lot once and references the intended visit', (t) => {
  const { db, req } = setup(t);
  const ticket = req({ visit: 409, product: 1 });
  db.execute('issue', ticket);
  db.execute('issue', ticket);
  const a = db.state();
  assert.equal(a.stock[0].qty, 15);
  assert.equal(a.issues.length, 1);
  assert.equal(a.issues[0].visit, 409);
});
test('expired stock remains physical, never usable', (t) => {
  const { db, req } = setup(t);
  assert.throws(() => db.execute('issue', req({ visit: 409, product: 3 })), failure(409));
  assert.equal(db.state().stock[2].qty, 5);
  assert.equal(db.state().stock[2].usable, 0);
  assert.equal(db.state().issues.length, 0);
});
test('a historical or missing visit cannot consume current stock', (t) => {
  const { db, req } = setup(t);
  for (const visit of [1, 1000])
    assert.throws(() => db.execute('issue', req({ visit, product: 1 })), failure(422));
  assert.equal(db.state().stock[0].qty, 16);
});
test('only the simulated Lead can release, and only June is closed', (t) => {
  const { db, req } = setup(t);
  assert.throws(() => db.execute('release', req({ month: '2027-06' })), failure(403));
  assert.throws(() => db.execute('release', req({ month: '2027-07' }, 'Lead')), failure(409));
  assert.throws(() => db.csv('2027-06'), failure(403));
});
test('released CSV contains only fixed aggregate labels and measures', (t) => {
  const { db, req } = setup(t);
  db.execute('release', req({ month: '2027-06' }, 'Lead'));
  const csv = db.csv('2027-06');
  assert.match(csv, /Synthetic,2027-06,Visits,240\r\n/);
  for (const p of db.state().staff) assert.ok(!csv.includes(p.name));
  assert.equal(csv.trim().split('\r\n').length, 13);
  db.execute('visit', req());
  assert.equal(db.csv('2027-06'), csv);
  assert.equal(db.state().reports[0].data.visits, 170);
});
async function api(t) {
  const app = start(0);
  await new Promise((resolve) => app.once('listening', resolve));
  t.after(() => new Promise((resolve) => app.close(resolve)));
  const base = 'http://127.0.0.1:' + app.address().port;
  const get = (path) => fetch(base + path);
  const post = (path, body, headers = {}) =>
    fetch(base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
    });
  const { epoch: instance } = await (await get('/api/state')).json();
  return { get, post, instance };
}
test('two simultaneous HTTP issues cannot take the last unit twice', async (t) => {
  const { get, post, instance } = await api(t);
  const replies = await Promise.all(
    [408, 409].map((visit) =>
      post('/api/issue', {
        instance,
        key: randomUUID(),
        role: 'Nurse',
        body: { visit, product: 4 },
      }),
    ),
  );
  assert.deepEqual(replies.map((r) => r.status).sort(), [200, 409]);
  const s = await (await get('/api/state')).json();
  assert.equal(s.stock[3].qty, 0);
  assert.equal(s.issues.length, 1);
});
test('HTTP reset invalidates old receipts and restores the original sample', async (t) => {
  const { get, post, instance } = await api(t);
  const ticket = { instance, key: randomUUID(), role: 'Nurse', body: example };
  assert.equal((await post('/api/visit', ticket)).status, 200);
  assert.equal((await post('/api/reset', { instance })).status, 200);
  assert.equal((await post('/api/visit', ticket)).status, 409);
  assert.equal((await post('/api/reset', { instance })).status, 409);
  assert.equal((await (await get('/api/state')).json()).visits.length, 409);
});
test('HTTP boundaries reject other origins, unsupported media and oversize payloads', async (t) => {
  const { get, post, instance } = await api(t);
  assert.equal(
    (await post('/api/reset', { instance }, { Origin: 'https://example.invalid' })).status,
    403,
  );
  assert.equal((await post('/api/reset', { instance }, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await post('/api/visit', 'a'.repeat(3000))).status, 413);
  assert.equal((await get('/server.js')).status, 404);
  assert.equal((await get('/api/summary.csv')).status, 403);
  assert.equal((await get('/api/state')).headers.get('Cache-Control'), 'no-store');
});
