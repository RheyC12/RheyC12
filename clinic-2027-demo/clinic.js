import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';

export const today = '2027-07-21';
export const months = ['2027-07', '2027-06'];
const reasons = ['Headache', 'Respiratory', 'Digestive', 'Muscle pain', 'Other'];
const outcomes = ['Returned to work', 'Rested', 'Sent home', 'Referred'];
const first = [
  'Nico',
  'Cleo',
  'Lara',
  'Enzo',
  'Isla',
  'Marco',
  'Pia',
  'Theo',
  'Mika',
  'Elio',
  'Ava',
  'Luca',
];
const last = [
  'Solano',
  'Reyes',
  'Tan',
  'Lim',
  'Vega',
  'Cruz',
  'Santos',
  'Ramos',
  'Chua',
  'Valdez',
  'Flores',
  'Roque',
];
const units = ['Operations', 'Logistics', 'Design', 'Finance', 'Facilities', 'Support'];
const staff = Array.from({ length: 48 }, (_, i) => ({
  id: i + 1,
  name: first[i % 12] + ' ' + last[(i * 7 + Math.floor(i / 12)) % 12],
  unit: units[(i * 5 + Math.floor(i / 12)) % 6],
}));
export class Failure extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
function check(ok, message = 'Invalid selection', status = 422) {
  if (!ok) throw new Failure(status, message);
}
export function createClinic() {
  const db = new DatabaseSync(':memory:');
  const run = (sql, ...args) => db.prepare(sql).run(...args);
  const all = (sql, ...args) => db.prepare(sql).all(...args);
  const one = (sql, ...args) => db.prepare(sql).get(...args);
  db.exec(`
    PRAGMA foreign_keys=ON;
    CREATE TABLE visits (
      id INTEGER PRIMARY KEY, day TEXT NOT NULL, time TEXT NOT NULL,
      person INTEGER NOT NULL, reason TEXT NOT NULL, outcome TEXT NOT NULL,
      due TEXT, done INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE stock (
      id INTEGER PRIMARY KEY, item TEXT NOT NULL, lot TEXT NOT NULL UNIQUE, expires TEXT NOT NULL,
      qty INTEGER NOT NULL CHECK(qty >= 0), minimum INTEGER NOT NULL
    );
    CREATE TABLE issues (
      id INTEGER PRIMARY KEY, visit INTEGER REFERENCES visits, product INTEGER REFERENCES stock
    );
    CREATE TABLE receipts (token TEXT PRIMARY KEY, request TEXT NOT NULL, result TEXT NOT NULL);
    CREATE TABLE releases (month TEXT PRIMARY KEY, summary TEXT NOT NULL);
  `);
  const epoch = randomUUID();
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result = fn();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }
  // Every run starts with the same imaginary cohort. The clock is fixed for comparison.
  transaction(() => {
    let i = 0;
    for (const month of [...months].reverse()) {
      const counts =
        month === months[0]
          ? [4, 7, 10, 6, 5, 9, 7, 5, 8, 6, 11, 7, 9, 6, 8, 13, 7, 10, 11, 8, 12]
          : Array.from({ length: 30 }, (_, d) => 4 + ((d * 7) % 9));
      counts.forEach((count, d) => {
        const day = month + '-' + String(d + 1).padStart(2, '0');
        for (let j = 0; j < count; j++) {
          const hour = 8 + Math.floor(j / 2);
          const time = String(hour).padStart(2, '0') + ':' + (j % 2 ? '43' : '15');
          const r = (i * 31 + 7) % 100,
            o = (i * 13 + 3) % 25;
          const due =
            i % 5 === 0 ? new Date(Date.parse(day) + 2 * 86400000).toISOString().slice(0, 10) : null;
          run(
            'INSERT INTO visits(day,time,person,reason,outcome,due,done) VALUES(?,?,?,?,?,?,?)',
            day,
            time,
            1 + ((i * 17 + Math.floor(i / 12) * 4) % 48),
            reasons[r < 34 ? 0 : r < 59 ? 1 : r < 77 ? 2 : r < 91 ? 3 : 4],
            outcomes[o < 14 ? 0 : o < 20 ? 1 : o < 23 ? 2 : 3],
            due,
            Number(!!due && due < '2027-07-19'),
          );
          i++;
        }
      });
    }
    for (const v of [
      ['Cold pack', 'CB-71', '2028-04-01', 16, 8],
      ['Gauze pad', 'GB-15', '2027-12-10', 4, 6],
      ['Adhesive strip', 'AS-08', '2027-06-12', 5, 4],
      ['Paper tape', 'PT-35', '2028-01-31', 1, 2],
      ['Elastic wrap', 'EW-09', '2028-11-30', 23, 5],
      ['Face mask', 'FM-20', '2028-02-04', 62, 15],
    ])
      run('INSERT INTO stock(item,lot,expires,qty,minimum) VALUES(?,?,?,?,?)', ...v);
  });

  function summary(month) {
    check(months.includes(month));
    const rows = all('SELECT * FROM visits WHERE substr(day,1,7)=?', month);
    const count = (field, value) => rows.filter((v) => v[field] === value).length;
    const people = new Set(rows.map((v) => v.person));
    const home = count('outcome', 'Sent home');
    return {
      month,
      visits: rows.length,
      people: people.size,
      home,
      homePercent: rows.length ? Number(((100 * home) / rows.length).toFixed(1)) : null,
      categories: reasons.map((label) => ({ label, count: count('reason', label) })),
      outcomes: outcomes.map((label) => ({ label, count: count('outcome', label) })),
    };
  }
  function state() {
    return {
      epoch,
      today,
      staff,
      reasons,
      outcomes,
      visits: all('SELECT * FROM visits ORDER BY day DESC,time DESC,id DESC'),
      issues: all('SELECT * FROM issues'),
      stock: all('SELECT * FROM stock ORDER BY id').map((row) => ({
        ...row,
        usable: row.expires < today ? 0 : row.qty,
      })),
      reports: months.map((month) => {
        const frozen = one('SELECT summary FROM releases WHERE month=?', month);
        return {
          data: frozen ? JSON.parse(frozen.summary) : summary(month),
          status: frozen ? 'Released' : month === months[0] ? 'Provisional' : 'Closed',
        };
      }),
    };
  }
  function apply(action, body, role) {
    const exact = (...keys) =>
      check(Object.keys(body).length === keys.length && keys.every((k) => Object.hasOwn(body, k)));
    if (action === 'visit') {
      exact('person', 'reason', 'outcome', 'follow');
      check(
        staff.some((p) => p.id === body.person) &&
          reasons.includes(body.reason) &&
          outcomes.includes(body.outcome) &&
          typeof body.follow === 'boolean',
      );
      const { lastInsertRowid: id } = run(
        `INSERT INTO visits(day,time,person,reason,outcome,due)
        VALUES(?,?,?,?,?,?)`,
        today,
        '16:00',
        body.person,
        body.reason,
        body.outcome,
        body.follow ? '2027-07-22' : null,
      );
      return { id };
    }
    if (action === 'complete') {
      exact('id');
      check(Number.isSafeInteger(body.id));
      check(
        run('UPDATE visits SET done=1 WHERE id=? AND due IS NOT NULL AND done=0', body.id).changes,
        'This task is missing or already complete.',
        409,
      );
      return { id: body.id };
    }
    if (action === 'issue') {
      exact('visit', 'product');
      check(Number.isSafeInteger(body.visit) && Number.isSafeInteger(body.product));
      check(
        one('SELECT id FROM visits WHERE id=? AND day=?', body.visit, today),
        'Choose a visit from today.',
      );
      check(
        run('UPDATE stock SET qty=qty-1 WHERE id=? AND qty>0 AND expires>=?', body.product, today)
          .changes,
        'Lot unavailable or expired.',
        409,
      );
      const { lastInsertRowid: id } = run(
        'INSERT INTO issues(visit,product) VALUES(?,?)',
        body.visit,
        body.product,
      );
      return { id };
    }
    if (action === 'release') {
      exact('month');
      check(role === 'Lead', 'Switch to the Lead preview to release.', 403);
      check(body.month === months[1], 'Only a closed month can be released.', 409);
      const data = summary(body.month);
      run('INSERT OR IGNORE INTO releases VALUES(?,?)', body.month, JSON.stringify(data));
      return { month: body.month };
    }
    throw new Failure(404, 'Unknown action');
  }
  function execute(action, req) {
    check(req && typeof req === 'object' && Object.keys(req).length === 4);
    const { key, role, body, instance } = req;
    check(instance === epoch, 'Demo restarted. Reload this page.', 409);
    check(typeof key === 'string' && /^[a-zA-Z0-9-]{8,80}$/.test(key));
    check(['Lead', 'Nurse'].includes(role) && body && typeof body === 'object' && !Array.isArray(body));
    const request = JSON.stringify([
      action,
      role,
      Object.entries(body).sort(([a], [b]) => a.localeCompare(b)),
    ]);
    return transaction(() => {
      const hit = one('SELECT * FROM receipts WHERE token=?', key);
      if (hit) {
        check(hit.request === request, 'This request key belongs to a different action.', 409);
        return { result: JSON.parse(hit.result), replayed: true };
      }
      const result = apply(action, body, role);
      run('INSERT INTO receipts VALUES(?,?,?)', key, request, JSON.stringify(result));
      return { result, replayed: false };
    });
  }
  function csv(month) {
    check(months.includes(month));
    const row = one('SELECT summary FROM releases WHERE month=?', month);
    check(row, 'Release the closed report first.', 403);
    const s = JSON.parse(row.summary);
    const metrics = [
      ['Visits', s.visits],
      ['People', s.people],
      ['Sent home (%)', s.homePercent],
      ...[...s.categories, ...s.outcomes].map((v) => [v.label, v.count]),
    ];
    return (
      'dataset,month,metric,value\r\n' +
      metrics.map(([k, v]) => `Synthetic,${s.month},${k},${v}\r\n`).join('')
    );
  }
  return { state, execute, csv, close: () => db.close() };
}
