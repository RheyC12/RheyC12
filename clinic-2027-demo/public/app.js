const $ = (s) => document.querySelector(s);
const dialog = $('dialog');
const icons = {
  logo: 'M3 12h5l2-5 4 10 2-5h5',
  overview: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  visits: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8m-8 4h6',
  tasks: 'M21 12a9 9 0 1 1-5-8M9 11l3 3 9-10',
  stock: 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10M7 5l9 5',
  reports: 'M5 3h10l4 4v14H5zM14 3v5h5M9 17v-3m3 3v-6m3 6v-2',
  plus: 'M5 12h14M12 5v14',
  right: 'M5 12h14m-6-6 6 6-6 6',
  close: 'M6 6l12 12M6 18L18 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  calendar: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
  reset: 'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  clinic: 'M5 21V3h14v18M2 21h20M10 21v-6h4v6M12 6v6M9 9h6',
  down: 'M6 9l6 6 6-6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  flask: 'M9 3h6m-5 0v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8',
  info: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.5',
  person: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  pulse: 'M2 12h5l3-9 4 18 3-9h5',
};
const icon = (k) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`;
const nav = {
  overview: 'Overview',
  visits: 'Visit log',
  tasks: 'Follow-ups',
  stock: 'Inventory',
  reports: 'Reports',
};
const bands = ['#2964e7', '#18afa1', '#f3b649', '#8973db', '#b6c6df'];
const date = (d) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
const code = (id) => 'V-' + String(id).padStart(4, '0');
const person = (v) => db.staff[v.person - 1];
const openTasks = () =>
  db.visits.filter((v) => v.due && !v.done).sort((a, b) => a.due.localeCompare(b.due));
let db,
  page = 'overview',
  role = 'Nurse',
  range = 14,
  month = 0,
  visitLimit = 15,
  activeSearch = '',
  toastTimer;
function notify(msg) {
  $('#toast').textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('#toast').textContent = ''), 3800);
}
async function request(path, body) {
  const r = await fetch(
    '/api/' + path,
    body
      ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
      : {},
  );
  const data = await r.json();
  if (!r.ok) throw Object.assign(new Error(data.error), { status: r.status });
  return data;
}
async function load() {
  db = await request('state');
  render();
}
function render() {
  const count = openTasks().length;
  $('#app').innerHTML = `
    <aside>
      <div class="brand"><b>${icon('logo')}</b>CLINIC<span>2027</span></div>
      <nav><small>Workspace</small>${Object.entries(nav)
        .map(
          ([k, v]) =>
            `<button data-page="${k}" ${page === k ? 'aria-current="page"' : ''}>${icon(k)}${v}${k === 'tasks' ? `<em>${count}</em>` : ''}</button>`,
        )
        .join('')}</nav>
      <div class="tools"><button data-action="help">${icon('info')}Demo guide</button>
      <button data-action="reset">${icon('reset')}Reset demo</button></div>
      <button class="account" data-action="role"><span class="avatar">${role === 'Nurse' ? 'RN' : 'CL'}</span><span>${role === 'Lead' ? 'Clinic lead' : 'Nurse'}<small>Switch demo role</small></span>${icon('down')}</button>
    </aside>
    <button class="veil" aria-label="Close menu" data-action="menu"></button>
    <div class="workspace">
    <header><button class="menu" aria-label="Menu" data-action="menu">${icon('menu')}</button>
    ${icon('clinic')}<b>Juniper Bay Clinic</b><span class="demo">${icon('flask')}Synthetic demo</span></header>
    <main><div class="heading"><div><h1>${page === 'overview' ? 'Clinic overview' : nav[page]}</h1>
    <p>${{ overview: 'Wednesday, 21 July 2027', visits: 'All visits · June and July 2027', tasks: 'Open tasks · 21 July 2027', stock: 'Six supply lots · 21 July 2027', reports: 'Monthly summaries · Synthetic data' }[page]}</p></div>
    ${
      page === 'reports'
        ? `<button data-action="role">${icon('person')} ${role} view ${icon('down')}</button>`
        : `<button class="primary" data-action="visit">${icon('plus')} New visit</button>`
    }</div>
    ${{ overview, visits, tasks, stock, reports }[page]()}</main></div>`;
  if (page === 'visits') {
    $('#search').value = activeSearch;
    showRows();
  }
}
function chart() {
  const days = Array.from({ length: range }, (_, i) => {
    const day = db.today.slice(0, 8) + String(22 - range + i).padStart(2, '0');
    return { day, count: db.visits.filter((v) => v.day === day).length };
  });
  const top = Math.max(16, Math.ceil(Math.max(...days.map((v) => v.count)) / 4) * 4);
  const pts = days.map((v, i) => [35 + i * (520 / (range - 1)), 192 - (172 * v.count) / top]);
  let line = `M${pts[0]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i],
      [a, b] = pts[i - 1],
      h = (x - a) * 0.43;
    line += ` C${a + h},${b} ${x - h},${y} ${x},${y}`;
  }
  const last = pts.at(-1);
  return `<section class="panel activity"><div class="title"><h2>Daily visits</h2>
  <div class="toggle">${[7, 14].map((n) => `<button data-range="${n}" aria-pressed="${n === range}">${n} days</button>`).join('')}</div></div>
  <svg class="trend" viewBox="0 0 577 228" role="img" aria-label="Daily visits in July. ${days.map((v) => date(v.day) + ' ' + v.count + ' visits').join(', ')}">
  <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#417eff" stop-opacity=".23"/><stop offset="100%" stop-color="#417eff" stop-opacity=".01"/></linearGradient></defs>
  ${[0, 1, 2, 3, 4].map((i) => `<path d="M35 ${192 - i * 43}H555" stroke="#dfe6ef" stroke-dasharray="4 4"/><text x="20" y="${196 - i * 43}">${(i * top) / 4}</text>`).join('')}
  <path d="${line} V192 H35Z" fill="url(#fade)"/><path d="${line}" fill="none" stroke="#2964e7" stroke-width="3.3"/>
  <circle cx="${last[0]}" cy="${last[1]}" r="10" fill="#dfeaff"/>
  ${pts
    .map(
      (
        [x, y],
        i,
      ) => `<g><circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#2964e7" stroke-width="2.6"/>
  ${range === 7 || i % 2 === 0 || i === range - 1 ? `<text x="${x}" y="217">${date(days[i].day).split(' ')[0]}${i === 0 ? ' Jul' : ''}</text>` : ''}
  <rect x="${x - 15}" y="0" width="30" height="195" fill="transparent"><title>${date(days[i].day)} · ${days[i].count} visits</title></rect></g>`,
    )
    .join('')}</svg></section>`;
}
function mix(data) {
  let start = 0;
  return `<section class="panel mix"><div class="title"><h2>Visit reasons</h2><small>July to date</small></div><div class="split">
    <svg class="donut" viewBox="0 0 174 174" role="img" aria-label="${data.visits} visits in July">
    ${data.categories
      .map(({ count }, i) => {
        const length = (100 * count) / data.visits;
        const circle = `<circle cx="87" cy="87" r="69" fill="none" stroke="${bands[i]}" stroke-width="22" pathLength="100" stroke-dasharray="${Math.max(0, length - 0.6)} 100" stroke-dashoffset="${-start}" transform="rotate(-90 87 87)"/>`;
        start += length;
        return circle;
      })
      .join('')}
    <text x="87" y="89" class="big">${data.visits}</text><text x="87" y="109">Visits</text></svg>
    <div class="legend">${data.categories.map(({ label, count }, i) => `<div><svg width="10" height="10"><circle cx="5" cy="5" r="5" fill="${bands[i]}"/></svg>${label}<b>${count}</b></div>`).join('')}</div>
  </div></section>`;
}
function overview() {
  const open = openTasks();
  const cards = [
    [
      'pulse',
      'Visits today',
      db.visits.filter((v) => v.day === db.today).length,
      'All departments',
      'visits',
    ],
    ['calendar', 'Visits this month', db.reports[0].data.visits, '1–21 July 2027', 'reports'],
    [
      'tasks',
      'Open follow-ups',
      open.length,
      open.filter((v) => v.due <= db.today).length + ' due or overdue',
      'tasks',
    ],
    [
      'stock',
      'Stock alerts',
      db.stock.filter((v) => v.usable <= v.minimum).length,
      'Low or expired lots',
      'stock',
    ],
  ];
  return `<div class="stats">${cards.map(([i, k, n, t, p]) => `<button data-page="${p}" class="metric"><span>${icon(i)}</span>${k}<strong>${n}</strong><small>${t}</small></button>`).join('')}</div>
  <div class="charts">${chart()}${mix(db.reports[0].data)}</div>
  <section class="panel log"><div class="title"><h2>Recent visits</h2><button class="link" data-page="visits">View all ${icon('right')}</button></div>${rows(db.visits.slice(0, 5))}</section>`;
}
function rows(list) {
  return (
    `<div class="row labels"><span>Employee</span><span>Department</span><span>Reason</span><span>Outcome</span><span>Time</span><span></span></div>` +
    (list
      .map((v) => {
        const p = person(v);
        return `<button class="row entry" data-detail="${v.id}"><span class="who"><span class="avatar shade${v.person % 4}">${p.name
          .split(' ')
          .map((w) => w[0])
          .join('')}</span>
      <span>${p.name}<small>${code(v.id)}</small></span></span><span>${p.unit}</span><span>${v.reason}</span>
      <span class="tag t${db.outcomes.indexOf(v.outcome)}">${v.outcome}</span><span>${v.time}${v.day !== db.today ? '<small>' + date(v.day) + '</small>' : ''}</span>${icon('right')}</button>`;
      })
      .join('') || '<p class="pad">No visits match. Try another name or visit code.</p>')
  );
}
function visits() {
  return `<section class="panel log"><div class="title"><input id="search" aria-label="Find a visit" placeholder="Search employee, reason or visit code" type="search"><small id="hits"></small></div><div id="entries"></div></section>`;
}
function showRows() {
  const list = db.visits.filter((v) =>
    [person(v).name, person(v).unit, v.reason, code(v.id)]
      .join(' ')
      .toLowerCase()
      .includes(activeSearch.trim().toLowerCase()),
  );
  $('#hits').textContent = list.length + (list.length === 1 ? ' visit' : ' visits');
  $('#entries').innerHTML =
    rows(list.slice(0, visitLimit)) +
    (list.length > visitLimit ? '<button class="more" data-action="more">Show more</button>' : '');
}
function tasks() {
  const list = openTasks();
  return `<section class="panel"><div class="title"><h2>Follow-up queue</h2><small>${list.length} open</small></div>${
    list
      .map(
        (
          v,
        ) => `<div class="item"><div><b>${person(v).name}</b><small>${code(v.id)} · ${v.reason}</small></div>
    <span class="tag t${v.due < db.today ? 2 : v.due === db.today ? 1 : 3}">${v.due < db.today ? 'Overdue · ' + date(v.due) : v.due === db.today ? 'Due today' : 'Due ' + date(v.due)}</span>
    <button data-detail="${v.id}">Review ${icon('right')}</button></div>`,
      )
      .join('') || '<p class="pad">All caught up.</p>'
  }</section>`;
}
function stock() {
  return `<section class="panel"><div class="title"><h2>Supply lots</h2><small>One unit per issue</small></div>${db.stock
    .map(
      (
        s,
      ) => `<div class="item"><div><b>${s.item}</b><small>${s.lot} · Expires ${date(s.expires)} ${s.expires.slice(0, 4)}</small></div><div>${s.qty} on hand<small>${s.usable} usable</small></div>
    <span class="tag t${s.usable === 0 ? 2 : s.usable <= s.minimum ? 1 : 0}">${s.expires < db.today ? 'Expired' : !s.qty ? 'Depleted' : s.qty <= s.minimum ? 'Low stock' : 'Available'}</span>
    <button data-issue="${s.id}" ${s.usable ? '' : 'disabled'}>Issue unit</button></div>`,
    )
    .join('')}</section>`;
}
function reports() {
  const { data: d, status } = db.reports[month];
  return `<section class="panel report"><div class="title"><h2>Monthly activity</h2><div class="toggle">${['July', 'June'].map((n, i) => `<button aria-pressed="${i === month}" data-month="${i}">${n}</button>`).join('')}</div></div>
    <div class="pad"><b>${month ? '1–30 June' : '1–21 July'} 2027</b> <span class="tag t${month ? 0 : 1}">${status}</span>
    <p>${!month ? 'July is still open. Select June to review a closed month.' : status === 'Released' ? 'This aggregate snapshot is frozen. No employee details are included.' : role === 'Nurse' ? 'Switch to the Lead preview to release this closed report.' : 'Review the totals before releasing this synthetic report.'}</p>
    <div class="summary">${[
      ['Visits', d.visits],
      ['Unique visitors', d.people],
      ['Sent home', d.home],
      ['Sent-home rate', d.homePercent + '%'],
    ]
      .map(([k, n]) => `<div>${k}<strong>${n}</strong></div>`)
      .join('')}</div>
    <div class="groups">${[d.categories, d.outcomes].map((a, i) => `<div><h2>${i ? 'Outcomes' : 'Reasons'}</h2>${a.map((v) => `<div>${v.label}<b>${v.count}</b></div>`).join('')}</div>`).join('')}</div>
    ${!month ? '' : status === 'Released' ? `<a class="primary" href="/api/summary.csv">${icon('download')} Download CSV</a>` : role === 'Lead' ? '<button class="primary" data-action="release">Release report</button>' : '<button data-action="role">Switch demo role</button>'}</div></section>`;
}
function modal(title, content) {
  dialog.innerHTML = `<div class="title"><h2 id="modal-title">${title}</h2><button aria-label="Close" data-action="close">${icon('close')}</button></div><div class="pad">${content}</div>`;
  if (!dialog.open) dialog.showModal();
  else dialog.querySelector('button').focus();
}
const options = (list) => list.map((v) => `<option>${v}</option>`).join('');
function visitForm() {
  modal(
    'New visit',
    `<form id="visit"><p>21 July 2027 · 16:00 · Synthetic records only</p>
  <label>Employee<select name="person" required><option value="">Choose a fictional employee</option>${db.staff.map((p) => `<option value="${p.id}">${p.name} · ${p.unit}</option>`).join('')}</select></label>
  <label>Visit reason<select name="reason">${options(db.reasons)}</select></label>
  <label>Outcome<select name="outcome">${options(db.outcomes)}</select></label>
  <label class="check"><input type="checkbox" name="follow">Follow up tomorrow, 22 July</label>
  <div class="lab"><label class="check"><input type="checkbox" name="drop">Simulate lost confirmation</label>
  <small>Hide the first receipt after saving. Retry to see duplicate prevention in action.</small></div>
  <button class="primary">Save visit</button></form>`,
  );
}
function detail(id) {
  const v = db.visits.find((x) => x.id === id);
  modal(
    code(id),
    `<h2>${person(v).name}</h2><p>${person(v).unit} · ${date(v.day)} · ${v.time}</p>
  <p>${v.reason} · ${v.outcome}</p><p>Follow-up · ${v.due ? (v.done ? 'Completed' : date(v.due)) : 'None'}</p>
  <p>Supplies issued · ${db.issues.filter((i) => i.visit === id).length}</p>
  ${v.due && !v.done ? `<button class="primary" data-complete="${id}">Complete follow-up</button>` : ''}`,
  );
}
let pending;
async function submit(action, body, simulate = false) {
  if (pending) {
    modal(
      'Confirmation pending',
      '<p>Resolve the previous request first.</p><button class="primary" data-action="retry">Retry same request</button>',
    );
    return;
  }
  pending = { action, payload: { body, role, instance: db.epoch, key: crypto.randomUUID() } };
  await sendAttempt(simulate);
}
async function sendAttempt(simulate = false) {
  const { action, payload } = pending;
  modal('Saving…', '<p>Waiting for the local server.</p>');
  const close = dialog.querySelector('button');
  close.disabled = true;
  dialog.oncancel = (e) => e.preventDefault();
  try {
    const response = await request(action, payload);
    if (simulate) throw Error('Simulated lost confirmation');
    await load();
    if (action === 'visit') {
      modal(
        'Visit saved',
        `<h2>${code(response.result.id)}</h2><p>${response.replayed ? 'Original receipt recovered. No duplicate visit was created.' : 'Your visit has been recorded.'}</p><button data-detail="${response.result.id}" class="primary">View record</button>`,
      );
    } else {
      dialog.close();
      notify(
        { complete: 'Follow-up completed', issue: 'One unit issued', release: 'June report released' }[
          action
        ],
      );
    }
    pending = null;
  } catch (err) {
    if (err.status && err.status < 500) {
      pending = null;
      modal(
        'Change declined',
        '<p id="message"></p><button data-action="refresh">Refresh data</button>',
      );
      $('#message').textContent = err.message;
    } else {
      modal(
        'Confirmation missing',
        `<p>${simulate ? 'Simulation · The first receipt was hidden.' : 'The service could not confirm this change.'} Retry the same request to recover a saved receipt.</p><button class="primary" data-action="retry">Retry same request</button>`,
      );
    }
  } finally {
    close.disabled = false;
    dialog.oncancel = null;
  }
}
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (e.target.id === 'visit')
    submit(
      'visit',
      { person: +f.person, reason: f.reason, outcome: f.outcome, follow: !!f.follow },
      !!f.drop,
    );
  else submit('issue', { visit: +f.visit, product: +f.product });
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    activeSearch = e.target.value;
    visitLimit = 15;
    showRows();
  }
});
document.addEventListener('click', async (e) => {
  const el = e.target.closest('button');
  if (!el) return;
  const d = el.dataset;
  if (d.page) {
    page = d.page;
    activeSearch = '';
    visitLimit = 15;
    document.body.classList.remove('expanded');
    render();
    window.scrollTo(0, 0);
  }
  if (d.range) {
    range = +d.range;
    render();
  }
  if (d.month) {
    month = +d.month;
    render();
  }
  if (d.detail) detail(+d.detail);
  if (d.complete) submit('complete', { id: +d.complete });
  if (d.issue) {
    const s = db.stock.find((l) => l.id === +d.issue);
    modal(
      'Issue one unit',
      `<form><p>${s.item} · ${s.lot} · ${s.usable} usable</p><input type="hidden" name="product" value="${s.id}">
      <label>Today's visit<select name="visit" required><option value="">Select visit</option>${db.visits
        .filter((v) => v.day === db.today)
        .map((v) => `<option value="${v.id}">${code(v.id)} · ${person(v).name}</option>`)
        .join('')}</select></label>
      <button class="primary">Confirm issue</button></form>`,
    );
  }
  if (d.role) {
    role = d.role;
    dialog.close();
    render();
    notify('Viewing as ' + role);
  }
  switch (d.action) {
    case 'close':
      dialog.close();
      break;
    case 'menu':
      if (document.body.classList.toggle('expanded')) $('nav button').focus();
      else $('.menu').focus();
      break;
    case 'more':
      visitLimit += 15;
      showRows();
      break;
    case 'visit':
      if (pending)
        modal(
          'Confirmation pending',
          '<p>Recover the previous receipt before making another change.</p><button class="primary" data-action="retry">Retry same request</button>',
        );
      else visitForm();
      break;
    case 'retry':
      sendAttempt();
      break;
    case 'release':
      submit('release', { month: '2027-06' });
      break;
    case 'role':
      modal(
        'Switch demo role',
        '<p>Role previews simulate permissions. All records are fictional and shared across local tabs.</p><button data-role="Nurse">Nurse</button> <button data-role="Lead">Clinic lead</button>',
      );
      break;
    case 'help':
      modal(
        'Demo guide',
        '<h2>Try a lost receipt</h2><p>Choose New visit, pick a fictional employee and turn on Simulate lost confirmation. Save once, then retry. The same visit code comes back.</p><h2>Explore monthly reports</h2><p>Choose Reports → June. Switch to Clinic lead, release the summary and download the CSV.</p><p>The demo clock is fixed. Reset demo restores all sample data for this local server.</p>',
      );
      break;
    case 'reset':
      modal(
        'Reset demo?',
        '<p>This replaces all practice changes for everyone using this local demo. The original fictional dataset will be restored.</p><button class="primary" data-action="confirm-reset">Restore sample data</button>',
      );
      break;
    case 'confirm-reset':
      try {
        await request('reset', { instance: db.epoch });
        page = 'overview';
        month = 0;
        role = 'Nurse';
        pending = null;
      } catch {
        notify('Could not reset. Refresh this page.');
      }
    // Refresh even if a second tab has already reset the demo.
    case 'refresh':
      dialog.close();
      load().catch(() => notify('Local server unavailable. Reload to retry.'));
      break;
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') document.body.classList.remove('expanded');
});
load().catch(() => ($('#app').textContent = 'Start the local server and refresh this page.'));
