{
const $ = s => document.querySelector(s);
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = (v, d = 0) => Number.isFinite(+v) ? +v : d;
const sum = (a, f = x => x) => a.reduce((t, x) => t + f(x), 0);
const cents = n => Math.round(n * 100) / 100;

/* ---------- dates: local calendar days as YYYY-MM-DD ---------- */
const K = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const D = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d || 1); };
const add = (k, n) => { const d = D(k); d.setDate(d.getDate() + n); return K(d); };
const addM = (m, n) => { const d = D(m + '-01'); d.setMonth(d.getMonth() + n); return K(d).slice(0, 7); };
const monday = k => add(k, -((D(k).getDay() + 6) % 7));
const say = (k, o) => D(k).toLocaleDateString('en-US', o);
const today = () => K(new Date());
const short = k => say(k, { month: 'short', day: 'numeric' });
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* ---------- icons ---------- */
const IC = { plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5', edit: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', tune: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 5.500v5M9 13.500v5', dots: 'M6 12h.01M12 12h.01M18 12h.01', flame: 'M12 3q6 6 6 11a6 6 0 0 1-12 0q0-3 2.500-5 .5 3 2.500 3 2-3 1-9', palette: 'M12 3a9 9 0 1 0 0 18q2 0 1.500-2.500-.5-2.500 2-2.500h2.500q3 0 3-4a9 9 0 0 0-9-9M8 11h.01M12 8h.01M16 11h.01', drop: 'M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12', moon: 'M19 14A8 8 0 1 1 10 5a6.500 6.500 0 0 0 9 9', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M5 19l1.500-1.500', rise: 'M3 18h18M7 18a5 5 0 0 1 10 0M12 9V3M9 6l3-3 3 3', set: 'M3 18h18M7 18a5 5 0 0 1 10 0M12 3v6M9 6l3 3 3-3', auto: 'M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5', heart: 'M12 20Q3 13 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500Q21 13 12 20', run: 'M3 12h4l3-7 4 14 3-7h4', leaf: 'M5 19Q4 6 20 4Q20 19 8 18M5 21Q8 13 14 10', star: 'M12 4l2.400 5.200 5.600.7-4.200 3.900 1.200 5.700-5-2.900-5 2.900 1.200-5.700L4 9.900l5.600-.7z', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', home: 'M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6', cal: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M9 14h.01M12 14h.01M15 14h.01', wallet: 'M4 7h15v12H4zM4 7l11-3v3M19 11h-5a2 2 0 0 0 0 4h5', book: 'M12 6Q8 4 3 5v13q5-1 9 1 4-2 9-1V5q-5-1-9 1zM12 6v13', undo: 'M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- defaults, used until the person changes them ---------- */
const HAB = [['Read a little', 'lavender', 0], ['Move my body', 'teal', 1], ['Mindful moment', 'gold', 0], ['Evening reflection', 'rose', 3], ['Step outside', 'sky', 1], ['Stretch', 'coral', 2], ['Write a page', 'lavender', 3], ['Skin care', 'rose', 0], ['Deep work', 'gold', 2], ['Tidy up', 'teal', 0]].map(([name, color, kind], i) => ({ id: 'h' + (i + 1), name, color, kind }));
const DEF = { name: '', currency: 'PHP', look: 'plum', scene: 'auto', water: 8, sleep: 8, move: 120, habits: HAB, rituals: ['A warm drink, no phone', 'Five slow breaths', 'One kind thing for me', 'Lights out on time'].map((name, i) => ({ id: 'r' + (i + 1), name })) };
const CUR = { USD: 'US dollar', CNY: 'Chinese yuan', PHP: 'Philippine peso', EUR: 'Euro', GBP: 'British pound', HKD: 'Hong Kong dollar', SGD: 'Singapore dollar', JPY: 'Japanese yen', KRW: 'Korean won', AUD: 'Australian dollar', CAD: 'Canadian dollar', NZD: 'New Zealand dollar', INR: 'Indian rupee', MYR: 'Malaysian ringgit', THB: 'Thai baht', IDR: 'Indonesian rupiah', VND: 'Vietnamese dong', AED: 'UAE dirham' };
const CATS = [['Shopping', '#c98f1f'], ['Home', '#9b7bea'], ['Food', '#1fa588'], ['Transport', '#c05fc4'], ['Health', '#d9683c'], ['Fun', '#3f8fe0'], ['Other', '#e8709a']];
const ACTS = ['Walk', 'Run', 'Yoga', 'Strength', 'Cycling', 'Dance', 'Swim', 'Pilates', 'Stretching', 'Sport'];
const SLOTS = { breakfast: ['Breakfast', '08:00'], lunch: ['Lunch', '12:30'], dinner: ['Dinner', '18:30'], snack: ['Snack', '15:30'] };
const LOOKS = { plum: ['Plum night', '#33202b', '#f7b3c4'], midnight: ['Midnight', '#1e2542', '#c5b5f8'], evergreen: ['Evergreen', '#1a3130', '#f3c3b2'], cocoa: ['Cocoa', '#35251d', '#f2c48b'] };

/* ---------- storage: one small document per day, month, task, book and jar ---------- */
const S = { docs: {}, ready: false, base: null, state: 'Opening…', raw: null };
const dirty = new Set(), busy = new Set(), timers = {}, tries = {};
const LS = 'planner-2027';
const get = id => S.docs[id] || {};
const all = p => Object.entries(S.docs).filter(([id]) => id.startsWith(p)).map(([id, d]) => ({ ...d, id }));
const day = k => get('day-' + k);
const month = m => get('month-' + m);
const cfg = () => ({ ...DEF, ...get('settings') });
const status = t => { if (S.state !== t) { S.state = t; top(); } };

let txn = null;
function edit(id, fn) {
  if (!S.ready) { toast('Still opening your planner. Try again in a moment.'); return false; }
  if (txn && !(id in txn)) txn[id] = S.docs[id];
  if (fn === null) delete S.docs[id];
  else { const d = structuredClone(S.docs[id] || {}); fn(d); S.docs[id] = d; }
  queue(id); render(); return true;
}
const setCfg = fn => edit('settings', d => { Object.assign(d, structuredClone({ ...DEF, ...d })); fn(d); });
// Runs edits as one step that the toast can take back.
function undoable(msg, fn) {
  if (!S.ready) return edit('settings', () => {});
  txn = {}; fn(); const old = txn; txn = null;
  toast(msg, 'Undo', () => { for (const id in old) { if (old[id]) S.docs[id] = old[id]; else delete S.docs[id]; queue(id); } render(); });
}
function queue(id) {
  dirty.add(id); tries[id] = 0;
  if (!S.base) { try { localStorage.setItem(LS, JSON.stringify(S.docs)); dirty.clear(); status('Saved here'); } catch { status('Not saved'); } return; }
  status('Saving…'); clearTimeout(timers[id]); timers[id] = setTimeout(() => flush(id), 450);
}
async function flush(id) {
  if (busy.has(id) || !dirty.has(id)) return;
  busy.add(id); dirty.delete(id); clearTimeout(timers[id]);
  try {
    const ref = S.base.doc(id), d = S.docs[id];
    if (d) await ref.set(d); else await ref.delete();
    busy.delete(id); tries[id] = 0;
    if (dirty.has(id)) flush(id);
  } catch (e) {
    busy.delete(id); dirty.add(id);
    if ((tries[id] = (tries[id] || 0) + 1) < 4 && !/quota|revoked|invalid|granted/.test(e?.code)) { timers[id] = setTimeout(() => flush(id), 900 * tries[id] ** 2 + Math.random() * 500); return; }
    status('Not saved'); return;
  }
  if (!dirty.size && !busy.size) status('Saved');
}
const flushAll = () => [...dirty].forEach(flush);
addEventListener('pagehide', flushAll);

const note = t => { $('#banner').hidden = !t; $('#banner').textContent = t || ''; };
function local(msg) {
  try { S.docs = JSON.parse(localStorage.getItem(LS)) || {}; } catch { S.docs = {}; }
  S.ready = true; S.state = 'Saved here'; note(msg); opened();
}
async function connect() {
  if (!window.claude?.use) return local('');
  const slow = setTimeout(() => note('Your saved entries are taking a while to load. You can look around; editing turns on once they arrive.'), 10000);
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), me = await user?.id();
    if (!db || !me) { clearTimeout(slow); return local('You’re not signed in to Claude here, so entries stay in this browser only. Sign in to Claude and reload to use your saved planner.'); }
    S.base = db.collection('data/users/' + me);
    S.base.onSnapshot(snap => {
      const next = {}; snap.docs.forEach(d => next[d.id] = d.data());
      for (const id of new Set([...dirty, ...busy])) { if (S.docs[id]) next[id] = S.docs[id]; else delete next[id]; }
      S.docs = next;
      if (!snap.metadata.fromCache && !S.ready) { clearTimeout(slow); note(''); S.ready = true; S.state = 'Saved'; opened(); } else render();
    }, () => { clearTimeout(slow); S.ready = false; S.state = 'Offline'; note('The connection to your saved entries was lost. Reload the page to keep editing.'); render(); });
  } catch { clearTimeout(slow); local('Your account storage could not be opened, so entries made here stay in this browser only.'); }
}

/* ---------- figures ---------- */
const PAGES = { home: 'Home', plan: 'Plan', budget: 'Budget', body: 'Body', wellbeing: 'Wellbeing', reading: 'Reading' };
const NAV = { home: 'home', plan: 'cal', budget: 'wallet', body: 'run', wellbeing: 'heart', reading: 'book' };
// On a phone each page shows one of these panels at a time, so no page is a long scroll.
const TABS = { home: ['Habits', 'Water & sleep', 'Tasks', 'Growth'], plan: ['Calendar', 'Lists'], budget: ['Overview', 'Spending', 'Jars', 'Entries'], body: ['Week', 'Target', 'Log'], wellbeing: ['Check-in', 'Food', 'Self care'] };
const U = { view: PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'home', sel: today(), mon: today().slice(0, 7), tab: Object.fromEntries(Object.entries(TABS).map(([k, t]) => [k, t[0]])), weeks: 12, dlg: null, now: today() };
const tasks = () => all('task-').sort((a, b) => (a.time || '99').localeCompare(b.time || '99') || a.made - b.made);
const books = () => all('book-').sort((a, b) => a.made - b.made);
const jars = () => all('jar-').sort((a, b) => a.made - b.made);
const doneOn = k => { const d = day(k).habits || {}; return cfg().habits.filter(x => d[x.id]).length; };
const streak = id => { let k = day(U.sel).habits?.[id] ? U.sel : add(U.sel, -1), n = 0; while (day(k).habits?.[id]) { n++; k = add(k, -1); } return n; };
function xp() {
  const t = tasks().filter(x => x.done).length * 10, b = sum(books(), x => Math.floor(num(x.read) / 2)), hb = sum(all('day-'), d => Object.values(d.habits || {}).filter(Boolean).length) * 10, total = t + b + hb;
  return { t, b, hb, total, level: Math.floor(total / 100) + 1, into: total % 100 };
}
const stage = l => l >= 200 ? 'Ancient blossom' : l >= 100 ? 'Full bloom' : l >= 50 ? 'In blossom' : l >= 25 ? 'First blossom' : l >= 12 ? 'Young tree' : l >= 5 ? 'Sapling' : 'Seedling';
const money = n => { try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: cfg().currency, currencyDisplay: 'narrowSymbol' }).format(n); } catch { return n.toFixed(2); } };
const pct = (a, b) => b > 0 ? Math.min(100, Math.round(a / b * 100)) : 0;
const moves = k => day(k).moves || [];
const mins = k => sum(moves(k), m => num(m.min));
const week = k => Array.from({ length: 7 }, (_, i) => add(monday(k), i));
const scene = () => { const s = cfg().scene; if (s !== 'auto') return s; const t = new Date().getHours(); return t >= 5 && t < 8 ? 'dawn' : t >= 8 && t < 17 ? 'day' : t >= 17 && t < 20 ? 'dusk' : 'night'; };
function budgetOf(m) {
  if (month(m).budget != null) return { v: num(month(m).budget) };
  const prev = all('month-').filter(x => x.budget != null && x.id.slice(6) < m).sort((a, b) => b.id.localeCompare(a.id))[0];
  return prev ? { v: num(prev.budget), from: prev.id.slice(6) } : { v: 0, none: true };
}
const editDay = (fn, k = U.sel) => { if (k > today()) { toast(`${short(k)} hasn’t started yet. You can fill it in when it arrives.`); render(); return false; } return edit('day-' + k, fn); };

/* ---------- shared pieces ---------- */
const btn = (a, label, cls = '', extra = '') => `<button type="button" class="b ${cls}" data-a="${a}" ${extra}>${label}</button>`;
const ib = (a, icon, label, cls = '') => btn(a, ic(icon), 'i ' + cls, `aria-label="${h(label)}" data-tip="${h(label)}"`);
const bar = (p, x = '') => `<div class="bar" ${x}><i style="width:${p}%"></i></div>`;
const taskRow = (t, when) => `<li data-k="${h(t.id)}"><button type="button" class="t" role="checkbox" aria-checked="${!!t.done}" data-a="task:${h(t.id)}"><span class="tick">${ic('check')}</span><span>${t.time ? `<small>${h(t.time)}</small> ` : ''}${h(t.title)}${when && t.date ? ` <small>${short(t.date)}</small>` : ''}</span></button>${ib('dlg:task:' + h(t.id), 'edit', 'Edit task', 'q')}</li>`;
const quick = id => `<form class="add" data-f="quick" data-id="${id}"><input id="q-${id}" name="title" maxlength="140" autocomplete="off" placeholder="Add a task" aria-label="Add a task">${`<button class="b i" aria-label="Add">${ic('plus')}</button>`}</form>`;

function heat() {
  const c = cfg(), n = Math.max(1, c.habits.length), last = monday(U.now), start = add(last, -7 * (U.weeks - 1));
  let out = '<span></span>' + WD.map((d, i) => `<span>${i % 2 ? '' : d}</span>`).join(''), pm = '';
  for (let w = 0; w < U.weeks; w++) {
    const s = add(start, w * 7), m = say(s, { month: 'short' }); out += `<span>${m !== pm && w < U.weeks - 1 ? m : ''}</span>`; pm = m;
    for (let i = 0; i < 7; i++) { const k = add(s, i), v = doneOn(k), f = k > U.now; out += `<i class="${f ? 'f' : ''}" ${f ? '' : `data-a="day:${k}" data-tip="${say(k, { weekday: 'short', month: 'short', day: 'numeric' })}: ${v} of ${n} habits"`} style="${v ? `background:color-mix(in srgb,var(--pri) ${25 + Math.round(v / n * 75)}%,var(--bg2))` : ''}"></i>`; }
  }
  return `<div class="heat" role="img" aria-label="Habits completed per day over ${U.weeks} weeks" style="grid-template-columns:34px repeat(${U.weeks},minmax(0,1fr))${U.weeks > 12 ? ';gap:3px' : ''}">${out}</div>`;
}
const glassCard = () => { const c = cfg(), w = num(day(U.sel).water); return `<section class="card c3${hid('Water & sleep')}"><div class="row sp"><h2>Water</h2>${ib('dlg:goal:water', 'tune', 'Daily water goal', 'q')}</div><div class="glass">${glassArt(Math.min(1, w / c.water))}</div><p class="ctr"><span class="big">${w}</span> <small>of ${c.water} glasses</small></p><div class="row" style="gap:8px">${ib('water:-1', 'minus', 'Take one glass away')}${btn('water:1', ic('plus') + 'Pour a glass', 'p pour')}</div></section>`; };
const sleepCard = () => { const c = cfg(), s = day(U.sel).sleep, v = num(s); return `<section class="card c3${hid('Water & sleep')}"><div class="row sp"><h2>Sleep</h2>${ib('dlg:goal:sleep', 'tune', 'Sleep goal', 'q')}</div><div style="flex:1;display:grid;place-items:center"><div class="dial" id="dial">${dialArt(v, c.sleep)}<div class="val"><span class="big">${s == null ? '–' : v + ' h'}</span></div><div class="grip" style="left:${dialPt(v)[0] / 2}%;top:${dialPt(v)[1] / 1.12}%"></div></div></div><p class="ctr s">${s == null ? `Goal ${c.sleep} h. Drag the moon to log it.` : v >= c.sleep ? `Goal of ${c.sleep} h reached` : `Goal ${c.sleep} h, ${c.sleep - v} h to go`}</p><input type="range" id="sleep" min="0" max="12" step="0.5" value="${v}" style="--p:${v / .12}%" data-i="sleep" aria-label="Hours slept"></section>`; };

const phone = () => matchMedia('(max-width:620px)').matches;
const hid = n => U.tab[U.view] === n ? '' : ' off';
const tabs = () => `<div class="ptabs" role="group" aria-label="Sections">${TABS[U.view].map(n => `<button type="button" data-a="tab:${n}" aria-pressed="${U.tab[U.view] === n}">${n.replace('&', '&amp;')}</button>`).join('')}</div>`;

/* ---------- pages ---------- */
const V = {
  home() {
    const c = cfg(), d = day(U.sel), n = doneOn(U.sel), tot = c.habits.length, x = xp(), td = tasks(), T = td.filter(t => t.date === U.sel), hr = new Date().getHours(), left = Math.round((D('2027-01-01') - D(U.now)) / 864e5), wins = n + T.filter(t => t.done).length, sc = c.scene;
    const hi = hr >= 5 && hr < 12 ? 'Good morning' : hr >= 12 && hr < 18 ? 'Good afternoon' : 'Good evening';
    return `<section class="hero"><canvas id="sky" data-keep data-d="${scene()}"></canvas><div class="txt"><p class="date">${say(U.sel, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p><h1>${hi}${c.name ? ', ' + h(c.name) : ''}.</h1><div class="prog"><span>${n} of ${tot} habits in bloom</span>${bar(pct(n, tot))}<span>${pct(n, tot)}%</span></div><div class="row" style="gap:8px"><span class="chip">${ic('star')}${wins} small win${wins === 1 ? '' : 's'} ${U.sel === U.now ? 'today' : 'that day'}</span><span class="chip">${ic('leaf')}Level ${x.level}</span>${left > 0 ? `<span class="chip">${left} day${left > 1 ? 's' : ''} until 2027</span>` : ''}</div></div>
<div class="sky" role="group" aria-label="Garden light">${[['auto', 'auto', 'Follow my clock'], ['dawn', 'rise', 'Dawn'], ['day', 'sun', 'Day'], ['dusk', 'set', 'Dusk'], ['night', 'moon', 'Night']].map(([k, i, l]) => `<button type="button" data-a="scene:${k}" aria-pressed="${sc === k}" aria-label="${l}" data-tip="${l}">${ic(i)}</button>`).join('')}</div>
<div class="bed">${c.habits.slice(0, 16).map((q, i) => `<button type="button" data-k="${h(q.id)}" data-a="habit:${h(q.id)}" data-tip="${h(q.name)}" aria-label="${h(q.name)}" aria-pressed="${!!d.habits?.[q.id]}" style="margin-bottom:${[-6, 12, 0, 20, 5][i % 5]}px">${flower(q.color, q.kind, d.habits?.[q.id], 'sway')}</button>`).join('')}</div></section>${tabs()}
<div class="grid"><section class="card c6${hid('Habits')}"><div class="row sp"><div class="row"><h2>Habits</h2><small>${n} of ${tot} in bloom</small></div><div class="row" style="gap:4px">${btn('dlg:garden', ic('leaf') + 'Garden', 'q')}</div></div>
<div class="habits">${c.habits.map(q => { const on = !!d.habits?.[q.id], s = streak(q.id); return `<div class="hab ${on ? 'on' : ''}" data-k="${h(q.id)}" style="--c:${COLORS[q.color] || COLORS.rose}">${flower(q.color, q.kind, on)}<button type="button" class="main" role="checkbox" aria-checked="${on}" aria-label="${h(q.name)}, ${s} day streak" data-a="habit:${h(q.id)}"><span class="st"><span class="tick">${ic('check')}</span>${ic('flame')}${s}</span><b>${h(q.name)}</b></button><button type="button" class="more" data-a="dlg:habit:${h(q.id)}" aria-label="Edit ${h(q.name)}">${ic('dots')}</button></div>`; }).join('')}<button type="button" class="hab new" data-a="dlg:habit:">${ic('plus')}Plant a habit</button></div></section>
${glassCard()}${sleepCard()}
<section class="card c4${hid('Growth')}"><div class="row sp"><h2>Your growth tree</h2><small>Level ${x.level}</small></div><button type="button" class="tree" data-a="dlg:tree" aria-label="Open your growth tree"><canvas id="tree1" data-keep data-d="${x.level}"></canvas></button><div>${bar(x.into)}<p class="row sp s" style="margin-top:6px"><span>${stage(x.level)}</span><span>${100 - x.into} XP to level ${x.level + 1}</span></p></div></section>
<section class="card c4${hid('Growth')}"><div class="row sp"><h2>Your rhythm</h2><div class="seg">${[12, 24].map(w => `<button type="button" data-a="weeks:${w}" aria-pressed="${U.weeks === w}">${w}w</button>`).join('')}</div></div>${heat()}<p class="key"><span>Fewer</span>${[0, 30, 55, 78, 100].map(p => `<i style="background:color-mix(in srgb,var(--pri) ${p}%,var(--bg2))"></i>`).join('')}<span>More habits done</span></p></section>
<section class="card c4 day${hid('Tasks')}"><div class="row sp"><h2>${U.sel === U.now ? 'Today' : short(U.sel)}</h2><small>${T.length ? `${T.filter(t => t.done).length} of ${T.length} done` : ''}</small></div><ul class="tasks" style="flex:1">${T.map(t => taskRow(t)).join('') || '<li class="empty" style="border:0">Nothing planned. Add one thing that would make the day feel good.</li>'}</ul>${quick('home')}</section>
<section class="card rooms-card"><h2>Rooms of your year</h2><div class="rooms">${[
      ['wellbeing', lotusArt((c.rituals.filter(r => d.rit?.[r.id]).length) / (c.rituals.length || 1)), 'Self care', `${c.rituals.filter(r => d.rit?.[r.id]).length} of ${c.rituals.length} rituals`],
      ['body', runnerArt(pct(sum(week(U.sel), mins), c.move) / 100), 'Body', `${sum(week(U.sel), mins)} min this week`],
      ['budget', jarArt(jars().length ? sum(jars(), j => Math.min(1, num(j.saved) / (num(j.goal) || 1))) / jars().length : .3), 'Budget', jars().length ? `${money(sum(jars(), j => num(j.saved)))} in jars` : 'Start a savings jar'],
      ['reading', bookArt, 'Reading', books().length ? `${sum(books(), b => num(b.read))} pages read` : 'Add your first book'],
      ['plan', calArt, 'Plan', `${td.filter(t => !t.done).length} open task${td.filter(t => !t.done).length === 1 ? '' : 's'}`]].map(([v, a, t, s]) => `<a class="room" href="#${v}">${a}<div><b>${t}</b><small>${s}</small></div></a>`).join('')}</div></section></div>`;
  },

  plan() {
    const m = U.sel.slice(0, 7), s = monday(m + '-01'), ts = tasks(), by = k => ts.filter(t => t.date === k), late = ts.filter(t => t.date && t.date < U.now && !t.done), some = ts.filter(t => !t.date), rows = add(s, 35).slice(0, 7) === m ? 42 : 35, T = by(U.sel);
    return `${tabs()}<div class="grid"><section class="card c8${hid('Calendar')}"><div class="row sp"><h1>${say(m, { month: 'long', year: 'numeric' })}</h1><div class="row" style="gap:6px">${ib('monthsel:-1', 'left', 'Previous month')}${btn('today', 'Today')}${ib('monthsel:1', 'right', 'Next month')}</div></div>
<div class="cal">${WD.map(d => `<span class="w">${d}</span>`).join('')}${Array.from({ length: rows }, (_, i) => { const k = add(s, i), l = by(k), full = cfg().habits.length && doneOn(k) === cfg().habits.length; return `<button type="button" data-a="day:${k}" class="${k.slice(0, 7) !== m ? 'out' : ''} ${k === U.sel ? 'sel' : ''} ${k === U.now ? 'now' : ''}" aria-pressed="${k === U.sel}" aria-label="${say(k, { weekday: 'long', month: 'long', day: 'numeric' })}, ${l.length} tasks"><span class="d"><span>${+k.slice(8)}</span>${full ? '<i data-tip="Every habit done"></i>' : ''}</span>${l.slice(0, l.length > 3 ? 2 : 3).map(t => `<span class="e ${t.done ? 'x' : ''}">${h(t.title)}</span>`).join('')}${l.length > 3 ? `<span class="e">${l.length - 2} more</span>` : ''}</button>`; }).join('')}</div></section>
<div class="c4 side" style="display:grid;gap:16px;align-content:start"><section class="card${hid('Calendar')}"><div class="row sp"><h2>${say(U.sel, { weekday: 'long', month: 'short', day: 'numeric' })}</h2></div><ul class="tasks">${T.map(t => taskRow(t)).join('') || '<li class="empty">No tasks on this day yet.</li>'}</ul>${quick('plan')}</section>
${late.length ? `<section class="card${hid('Lists')}"><div class="row sp"><h2>Carried over</h2>${btn('late', 'Move to today', 'q')}</div><ul class="tasks">${late.map(t => taskRow(t, 1)).join('')}</ul></section>` : ''}
<section class="card${hid('Lists')}"><h2>Someday</h2><ul class="tasks">${some.map(t => taskRow(t)).join('') || '<li class="empty">Ideas without a date live here.</li>'}</ul>${quick('someday')}</section></div></div>`;
  },

  budget() {
    const m = U.mon, tx = month(m).tx || [], inc = cents(sum(tx.filter(t => t.type === 'in'), t => t.amt)), out = cents(sum(tx.filter(t => t.type === 'out'), t => t.amt)), b = budgetOf(m), left = cents(b.v - out), cat = CATS.map(([n, c]) => ({ n, c, v: sum(tx.filter(t => t.type === 'out' && t.cat === n), t => t.amt) })).filter(x => x.v > 0), J = jars();
    let off = 0; const L = 2 * Math.PI * 42;
    return `<div class="row sp" style="margin-bottom:16px"><h1>${say(m, { month: 'long', year: 'numeric' })}</h1><div class="row acts" style="gap:8px">${ib('mon:-1', 'left', 'Previous month')}${ib('mon:1', 'right', 'Next month')}${btn('dlg:tx:in', ic('plus') + 'Add income')}${btn('dlg:tx:out', ic('plus') + 'Add expense', 'p')}</div></div>
${tabs()}<div class="grid"><section class="card c7 money${hid('Overview')}"><div class="row sp"><span>${b.none ? 'Spent so far' : left < 0 ? 'Over budget by' : 'Left to spend'}</span>${btn('dlg:budget', ic('tune') + 'Set budget')}</div><p class="num">${money(b.none ? out : Math.abs(left))}</p><div>${bar(b.none ? 0 : pct(out, b.v))}<p class="row sp s" style="margin-top:7px;color:var(--ink)"><span>${b.none ? 'Set a budget to see what is left' : money(out) + ' spent'}</span><span>${b.none ? '' : `${money(b.v)} budget${b.from ? `, kept from ${say(b.from, { month: 'long' })}` : ''}`}</span></p></div><div class="two"><div><small>Income</small><b>${money(inc)}</b></div><div><small>Net balance</small><b>${money(cents(inc - out))}</b></div></div></section>
<section class="card c5${hid('Spending')}"><h2>Where it went</h2><div class="donut" style="flex:1"><svg viewBox="0 0 110 110" role="img" aria-label="Spending by category"><circle cx="55" cy="55" r="42" fill="none" stroke="var(--bg2)" stroke-width="14"/><g transform="rotate(-90 55 55)">${cat.map(x => { const l = x.v / out * L, g = cat.length > 1 ? 1.3 : 0, s = `<circle class="sl" data-k="${x.n}" cx="55" cy="55" r="42" fill="none" stroke="${x.c}" stroke-width="14" stroke-dasharray="${Math.max(.6, l - g)} ${L}" stroke-dashoffset="${-off}" data-tip="${x.n}: ${h(money(x.v))}, ${Math.round(x.v / out * 100)}%"/>`; off += l; return s; }).join('')}</g><text x="55" y="50" text-anchor="middle" font-size="7.5" fill="var(--mut)">Spending</text><text x="55" y="63" text-anchor="middle" font-size="${money(out).length > 10 ? 8 : 11}" font-weight="600" fill="var(--ink)">${h(money(out))}</text></svg><ul class="leg">${cat.slice().sort((a, b) => b.v - a.v).map(x => `<li><i style="background:${x.c}"></i><span>${x.n}</span><b>${money(x.v)}</b></li>`).join('') || '<li class="empty" style="display:block">Add an expense and its share appears here.</li>'}</ul></div></section>
<section class="card${hid('Jars')}"><div class="row sp"><div><h2>Savings jars</h2><small>${J.length ? money(sum(J, j => num(j.saved))) + ' saved across your goals' : 'Give each goal a jar and watch it fill'}</small></div>${btn('dlg:jar:', ic('plus') + 'New jar', 'p')}</div>${J.length ? `<div class="jars">${J.map(j => { const p = pct(j.saved, j.goal), to = cents(j.goal - j.saved); return `<article class="jar" data-k="${h(j.id)}">${jarArt(j.saved / j.goal)}<div style="display:grid;gap:8px"><div class="row sp" style="flex-wrap:nowrap"><h3 style="overflow-wrap:anywhere">${h(j.name)}</h3>${ib('dlg:jar:' + h(j.id), 'edit', 'Edit jar', 'q')}</div><p><span class="big" style="font-size:26px">${money(num(j.saved))}</span> <small>of ${money(num(j.goal))}</small></p>${bar(p)}<p class="row sp s"><span>${to > 0 ? money(to) + ' to go' : 'Goal reached'}</span><b style="color:var(--ink)">${p}%</b></p><div class="row" style="gap:8px">${btn('dlg:jarmove:' + h(j.id) + ':out', 'Withdraw', '', num(j.saved) > 0 ? '' : 'disabled')}${btn('dlg:jarmove:' + h(j.id) + ':in', ic('plus') + 'Deposit', 'p')}</div></div></article>`; }).join('')}</div><small>Jars are your own record. Moving money in or out here doesn’t change your income, expenses or bank account.</small>` : ''}</section>
<section class="card${hid('Entries')}"><h2>Entries</h2><ul class="list">${tx.slice().sort((a, b) => b.date.localeCompare(a.date) || b.made - a.made).map(t => `<li data-k="${h(t.id)}"><span class="dot" style="background:${t.type === 'in' ? 'var(--ink)' : CATS.find(c => c[0] === t.cat)?.[1] || '#e8709a'}"></span><div><b>${h(t.note || (t.type === 'in' ? 'Income' : t.cat))}</b><br><small>${short(t.date)}, ${t.type === 'in' ? 'income' : h(t.cat)}</small></div><b>${t.type === 'in' ? '+' : '−'}${money(t.amt)}</b>${ib(`dlg:tx:${t.type}:${h(t.id)}`, 'edit', 'Edit entry', 'q')}</li>`).join('') || `<li class="empty" style="display:block">No entries in ${say(m, { month: 'long' })} yet. Add income or an expense to begin.</li>`}</ul></section></div>`;
  },

  body() {
    const W = week(U.sel), c = cfg(), v = W.map(mins), tot = sum(v), mx = Math.max(30, ...v), ses = W.flatMap(k => moves(k).map(m => ({ ...m, k }))), act = {}; ses.forEach(s => act[s.act] = (act[s.act] || 0) + s.min);
    const A = Object.entries(act).sort((a, b) => b[1] - a[1]), am = A[0]?.[1] || 1, r = `${short(W[0])} to ${short(W[6])}`, ad = v.filter(Boolean).length;
    return `<section class="lead"><div><h1>Movement studio</h1><p class="s" style="margin-top:8px">${r}. ${ad} active day${ad === 1 ? '' : 's'}, ${ses.length} session${ses.length === 1 ? '' : 's'}.</p><div class="row">${btn('dlg:move:', ic('plus') + 'Log movement', 'p')}${btn('dlg:goal:move', 'Weekly target', 'hide')}</div></div><div class="run"><div class="ring">${runnerArt(tot / c.move)}</div><div><p class="num">${tot}</p><p class="s">minutes<br>this week</p></div></div></section>
${tabs()}<div class="grid"><section class="card c7${hid('Week')}"><div class="row sp"><div><h2>Movement this week</h2><small>${r}</small></div><div class="row" style="gap:6px">${ib('step:-7', 'left', 'Previous week')}${ib('step:7', 'right', 'Next week')}</div></div><div class="cols">${W.map((k, i) => `<div data-tip="${say(k, { weekday: 'long' })}, ${short(k)}: ${v[i]} min"><b>${v[i]}</b><div class="tr"><i style="height:${v[i] / mx * 100}%"></i></div><span style="${k === U.now ? 'font-weight:700' : 'color:var(--mut)'}">${WD[i]}</span></div>`).join('')}</div></section>
<section class="card c5${hid('Target')}"><div class="row sp"><h2>Weekly target</h2>${ib('dlg:goal:move', 'tune', 'Change target', 'q')}</div><p class="row sp"><span><span class="big">${tot}</span> <small>of ${c.move} min</small></span><b>${Math.round(tot / c.move * 100)}%</b></p>${bar(pct(tot, c.move))}<div style="display:grid;gap:14px;margin-top:8px">${A.map(([n, x]) => `<div class="act"><span style="overflow-wrap:anywhere">${h(n)}</span>${bar(x / am * 100)}<small>${x} min</small></div>`).join('') || '<p class="empty">Each activity you log gets its own line here.</p>'}</div></section>
<section class="card${hid('Log')}"><div class="row sp"><h2>Movement log</h2>${btn('dlg:move:', ic('plus') + 'Add session')}</div><ul class="list">${ses.reverse().map(s => `<li data-k="${h(s.id)}"><span class="tick on" style="--c:var(--teal)">${ic('run')}</span><div><b>${h(s.act)}</b><br><small>${say(s.k, { weekday: 'long', month: 'short', day: 'numeric' })}${s.note ? '. ' + h(s.note) : ''}</small></div><b>${s.min} min</b>${ib(`dlg:move:${s.k}:${h(s.id)}`, 'edit', 'Edit session', 'q')}</li>`).join('') || '<li class="empty" style="display:block">Nothing logged this week. Even ten minutes counts.</li>'}</ul></section></div>`;
  },

  wellbeing() {
    const d = day(U.sel), c = cfg(), e = d.energy, R = c.rituals.filter(r => d.rit?.[r.id]).length, ml = Object.keys(SLOTS).filter(s => d.meals?.[s]).length;
    const word = e == null ? 'Not logged yet' : e >= 9 ? 'Glowing' : e >= 7 ? 'Good' : e >= 5 ? 'Steady' : e >= 3 ? 'Low' : 'Running on empty';
    return `<section class="lead rose"><div><h1>Your wellbeing<span class="hide">, in one place</span></h1><p class="s hide" style="margin-top:8px;max-width:54ch">Meals, water, sleep, energy and a few kind words about the day.</p><div class="row" style="gap:6px">${ib('step:-1', 'left', 'Previous day')}${btn('today', U.sel === U.now ? 'Today' : 'Back to today')}${ib('step:1', 'right', 'Next day')}</div></div><div class="ctr"><p class="num">${short(U.sel)}</p><p class="s">${say(U.sel, { weekday: 'long' })}</p></div></section>
${tabs()}<div class="stats${hid('Check-in')}"><section class="card stat"><p class="row">${ic('drop')}Water</p><p class="big">${num(d.water)} <small>of ${c.water}</small></p><div class="row" style="gap:6px;margin-top:auto">${ib('water:-1', 'minus', 'Take one glass away')}${ib('water:1', 'plus', 'Pour a glass')}</div></section>
<section class="card stat"><p class="row">${ic('moon')}Sleep</p><p class="big">${d.sleep == null ? '–' : d.sleep + ' h'}</p><input type="range" id="sleep2" min="0" max="12" step="0.5" value="${num(d.sleep)}" style="margin-top:auto;--p:${num(d.sleep) / .12}%" data-i="sleep" aria-label="Hours slept"></section>
<section class="card stat"><p class="row">${ic('run')}Movement</p><p class="big">${mins(U.sel)} min</p><div style="margin-top:auto">${btn('dlg:move:', ic('plus') + 'Log')}</div></section>
<section class="card stat"><p class="row">${ic('heart')}Energy</p><p><span class="big">${e == null ? '–' : e + '/10'}</span> <small>${word}</small></p><input type="range" id="energy" min="1" max="10" value="${e ?? 5}" style="margin-top:auto;--p:${e == null ? 0 : (e - 1) / .09}%" data-i="energy" aria-label="Energy from 1 to 10"></section></div>
<div class="grid"><section class="card${hid('Food')}"><div class="row sp"><div><h2>Food journal</h2><small>${ml} of 4 recorded</small></div>${btn('dlg:meal:' + (Object.keys(SLOTS).find(s => !d.meals?.[s]) || 'snack'), ic('plus') + 'Log a meal', 'p')}</div><div class="meals">${Object.entries(SLOTS).map(([s, [n]]) => { const q = d.meals?.[s]; return `<button type="button" class="meal ${q ? 'on' : ''}" data-a="dlg:meal:${s}">${dishArt(s)}<span class="pill tag">${n}</span><div class="txt">${q ? `<small>${h(q.time)}</small><b>${h(q.name)}</b>${q.note ? `<small>${h(q.note)}</small>` : ''}` : `<b>Add ${n.toLowerCase()}</b><small>Not logged</small>`}<p style="margin-top:8px"><span class="pill ${q ? 'ok' : ''}">${ic(q ? 'check' : 'plus')}${q ? 'Logged' : 'Add'}</span></p></div></button>`; }).join('')}</div></section>
<section class="card c7${hid('Self care')}"><div class="row sp"><div><h2>Self care</h2><small>${R} of ${c.rituals.length} rituals</small></div>${ib('dlg:rituals', 'edit', 'Edit rituals', 'q')}</div><div class="care"><div class="lotus">${lotusArt(R / (c.rituals.length || 1))}</div><ul class="tasks">${c.rituals.map(r => `<li data-k="${h(r.id)}"><button type="button" class="t" role="checkbox" aria-checked="${!!d.rit?.[r.id]}" data-a="rit:${h(r.id)}"><span class="tick">${ic('check')}</span><span style="text-decoration:none;color:var(--ink)">${h(r.name)}</span></button></li>`).join('')}</ul></div></section>
<section class="card c5${hid('Check-in')}"><label for="note" style="flex:1;grid-template-rows:auto 1fr;gap:12px"><h2>A few words about the day</h2><textarea id="note" data-i="note" rows="6" maxlength="5000" placeholder="What felt good? What can wait until tomorrow?">${h(d.note)}</textarea></label></section></div>`;
  },

  reading() {
    const B = books(), p = sum(B, b => num(b.read)), f = B.filter(b => b.pages > 0 && b.read >= b.pages).length;
    return `<section class="lead"><div><h1>Reading journal</h1><p class="s" style="margin-top:8px">${B.length ? `${p} pages read, ${f} book${f === 1 ? '' : 's'} finished. Every two pages earn 1 XP for your tree.` : 'Keep your books, pages and thoughts together. Every two pages earn 1 XP for your tree.'}</p><div class="row">${btn('dlg:book:', ic('plus') + 'Add a book', 'p')}</div></div><div class="ring" style="width:230px">${bookArt}</div></section>
<section class="card"><h2>Your shelf</h2>${B.length ? `<div class="shelf">${B.map(b => `<button type="button" class="book" data-k="${h(b.id)}" data-a="dlg:read:${h(b.id)}"><div class="cover">${coverArt(b.color, b.made % 997)}<strong>${h(b.title)}</strong><em>${h(b.author)}</em></div>${b.pages ? bar(pct(b.read, b.pages)) : ''}<small>${b.pages > 0 && b.read >= b.pages ? 'Finished' : `${num(b.read)}${b.pages ? ' of ' + b.pages : ''} pages`}</small></button>`).join('')}</div>` : '<p class="empty">Your shelf is empty. Add the book on your bedside table first.</p>'}</section>`;
  }
};

/* ---------- dialogs ---------- */
const fld = (id, label, type, val, x = '') => `<label for="f-${id}">${label}<input id="f-${id}" name="${id}" type="${type}" value="${h(val)}" ${x}></label>`;
const pick = (id, label, opts, val) => `<label for="f-${id}">${label}<select id="f-${id}" name="${id}">${opts.map(([v, t]) => `<option value="${h(v)}" ${v === val ? 'selected' : ''}>${h(t)}</option>`).join('')}</select></label>`;
const swatch = val => `<div class="lab"><span>Colour</span><div class="sw">${Object.keys(COLORS).map(c => `<label><input type="radio" name="color" id="f-c-${c}" value="${c}" ${c === val ? 'checked' : ''} aria-label="${c}"><span style="--c:${COLORS[c]}"></span></label>`).join('')}</div></div>`;
const foot = (label, del) => `<p class="err" role="alert"></p><div class="row sp"><div>${del ? btn(del, ic('trash') + 'Delete', 'q') : ''}</div><div class="row" style="gap:8px">${btn('close', 'Cancel')}<button class="b p">${label}</button></div></div>`;
const amt = 'inputmode="decimal" min="0.01" max="999999999" step="0.01" required';
const dayMax = () => U.sel > U.now ? U.now : U.sel;
const G = {
  water: ['Daily water goal', 'Glasses a day', 1, 20, 1], sleep: ['Sleep goal', 'Hours a night', 1, 12, .5], move: ['Weekly movement target', 'Minutes a week', 10, 3000, 5] };
const DL = {
  task(id) { const t = id ? get(id) : { date: U.sel }; return [id ? 'Edit task' : 'New task', `<form data-f="task" data-id="${h(id || '')}">${fld('title', 'What needs doing?', 'text', t.title, 'required maxlength="140" autocomplete="off"')}<div class="f2">${fld('date', 'Day (empty for someday)', 'date', t.date)}${fld('time', 'Time (optional)', 'time', t.time)}</div>${foot(id ? 'Save task' : 'Add task', id && 'del:' + h(id) + ':task')}</form>`]; },
  habit(id) { const q = cfg().habits.find(x => x.id === id) || { color: 'rose', kind: 0 }; return [id ? 'Edit habit' : 'New habit', `<form data-f="habit" data-id="${h(id || '')}">${fld('name', 'Habit', 'text', q.name, 'required maxlength="40" autocomplete="off"')}${swatch(q.color)}${pick('kind', 'Flower', FLOWERS.map((n, i) => [String(i), n]), String(q.kind))}${id ? `<div class="row">${btn('order:' + h(id) + ':-1', 'Move earlier')}${btn('order:' + h(id) + ':1', 'Move later')}</div>` : ''}${foot(id ? 'Save habit' : 'Plant habit', id && 'delhabit:' + h(id))}</form>`]; },
  goal(k) { const [t, l, a, b, s] = G[k]; return [t, `<form data-f="goal" data-id="${k}">${fld('v', l, 'number', cfg()[k], `required min="${a}" max="${b}" step="${s}"`)}${foot('Save')}</form>`]; },
  budget() { const b = budgetOf(U.mon); return [`Budget for ${say(U.mon, { month: 'long', year: 'numeric' })}`, `<form data-f="budget">${fld('v', `Amount to spend (${cfg().currency})`, 'number', b.none ? '' : b.v, amt)}<small>Later months keep this amount until you set a new one.</small>${foot('Save budget')}</form>`]; },
  tx(type, id) { const t = (month(U.mon).tx || []).find(x => x.id === id) || { date: U.mon === U.now.slice(0, 7) ? U.now : U.mon + '-01', cat: 'Food' }; return [(id ? 'Edit ' : 'Add ') + (type === 'in' ? 'income' : 'expense'), `<form data-f="tx" data-id="${h(id || '')}" data-type="${type}">${fld('amt', `Amount (${cfg().currency})`, 'number', t.amt, amt)}${type === 'out' ? pick('cat', 'Category', CATS.map(c => [c[0], c[0]]), t.cat) : ''}<div class="f2">${fld('date', 'Date', 'date', t.date, 'required')}${fld('note', 'Note (optional)', 'text', t.note, 'maxlength="80" autocomplete="off"')}</div>${foot('Save', id && 'deltx:' + h(id))}</form>`]; },
  jar(id) { const j = id ? get(id) : {}; return [id ? 'Edit jar' : 'New savings jar', `<form data-f="jar" data-id="${h(id || '')}">${fld('name', 'What are you saving for?', 'text', j.name, 'required maxlength="50" autocomplete="off"')}<div class="f2">${fld('goal', `Goal (${cfg().currency})`, 'number', j.goal, amt)}${id ? '' : fld('saved', 'Already saved', 'number', 0, 'min="0" step="0.01" inputmode="decimal" max="999999999"')}</div>${foot(id ? 'Save jar' : 'Add jar', id && 'del:' + h(id) + ':jar')}</form>`]; },
  jarmove(id, dir) { const j = get(id); return [`${dir === 'in' ? 'Deposit to' : 'Withdraw from'} ${h(j.name)}`, `<form data-f="jarmove" data-id="${h(id)}" data-type="${dir}">${fld('v', `Amount (${cfg().currency})`, 'number', '', amt)}<small>${money(num(j.saved))} in this jar now</small>${foot(dir === 'in' ? 'Deposit' : 'Withdraw')}</form>`]; },
  move(k, id) { const m = moves(k || '').find(x => x.id === id) || { act: 'Walk', min: 20 }; return [id ? 'Edit session' : 'Log movement', `<form data-f="move" data-id="${h(id || '')}" data-day="${h(k || '')}"><div class="f2"><label for="f-act">Activity<input id="f-act" name="act" list="acts" value="${h(m.act)}" required maxlength="30" autocomplete="off"><datalist id="acts">${ACTS.map(a => `<option value="${a}"></option>`).join('')}</datalist></label>${fld('min', 'Minutes', 'number', m.min, 'required min="1" max="1440" step="1"')}</div>${fld('date', 'Day', 'date', k || dayMax(), `required max="${U.now}"`)}${fld('note', 'Note (optional)', 'text', m.note, 'maxlength="120" autocomplete="off"')}${foot(id ? 'Save session' : 'Log it', id && `delmove:${h(k)}:${h(id)}`)}</form>`]; },
  meal(s) { const q = day(U.sel).meals?.[s]; return [q ? 'Edit ' + SLOTS[s][0].toLowerCase() : 'Log a meal', `<form data-f="meal" data-id="${s}">${q ? '' : pick('slot', 'Meal', Object.entries(SLOTS).map(([v, [t]]) => [v, t]), s)}${fld('name', 'What did you have?', 'text', q?.name, 'required maxlength="80" autocomplete="off"')}<div class="f2">${fld('time', 'Time', 'time', q?.time || SLOTS[s][1], 'required')}${fld('note', 'How it felt (optional)', 'text', q?.note, 'maxlength="120" autocomplete="off"')}</div>${foot('Save meal', q && 'delmeal:' + s)}</form>`]; },
  rituals() { return ['Your rituals', `<form data-f="rituals"><label for="f-list">One ritual per line<textarea id="f-list" name="list" rows="7" maxlength="900">${h(cfg().rituals.map(r => r.name).join('\n'))}</textarea></label>${foot('Save rituals')}</form>`]; },
  book(id) { const b = id ? get(id) : { color: 'lavender' }; return [id ? 'Edit book' : 'Add a book', `<form data-f="book" data-id="${h(id || '')}">${fld('title', 'Title', 'text', b.title, 'required maxlength="120" autocomplete="off"')}<div class="f2">${fld('author', 'Author', 'text', b.author, 'maxlength="80" autocomplete="off"')}${fld('pages', 'Total pages', 'number', b.pages || '', 'min="1" max="20000" step="1"')}</div>${swatch(b.color)}${foot(id ? 'Save book' : 'Add to shelf', id && 'del:' + h(id) + ':book')}</form>`]; },
  read(id) {
    const b = get(id), r = num(b.read);
    return ['Reading journal', `<div class="dl"><div class="open"><div class="pages" style="--c:${COLORS[b.color] || COLORS.lavender}"><div><h3>${h(b.title)}</h3><p class="s">${h(b.author)}</p>${b.pages ? bar(pct(r, b.pages)) : '<span style="margin-top:auto"></span>'}<p class="s">${b.pages > 0 && r >= b.pages ? 'Finished' : `Page ${r}${b.pages ? ' of ' + b.pages : ''}`}</p></div><div class="rule">${h(b.notes) || 'Your notes will appear on this page.'}</div></div></div>
<form class="row" data-f="page" data-id="${h(id)}" style="display:flex;align-items:flex-end">${[-1, 1, 10].map(n => btn(`page:${h(id)}:${n}`, n > 0 ? `+${n} page${n > 1 ? 's' : ''}` : '−1', n === 10 ? 'p' : '')).join('')}<label for="f-read" style="width:120px">Pages read<input id="f-read" name="read" type="number" min="0" max="${b.pages || 20000}" step="1" required value="${r}"></label><button class="b">Update</button></form>
<form data-f="notes" data-id="${h(id)}"><label for="f-notes">Your thoughts and notes<textarea id="f-notes" name="notes" rows="4" maxlength="20000" placeholder="A line you loved, a question, a feeling">${h(b.notes)}</textarea></label><div class="row" style="justify-content:flex-end;gap:8px">${btn('dlg:book:' + h(id), ic('edit') + 'Edit book')}<button class="b p">${ic('check')}Save notes</button></div></form></div>`, 'w'];
  },
  tree() { const x = xp(); return ['Your growth tree', `<div class="dl"><div class="tree" style="aspect-ratio:1.25"><canvas id="tree2" data-keep data-d="${x.level}"></canvas></div><div><p class="row sp" style="margin-bottom:8px"><b>Level ${x.level}, ${stage(x.level).toLowerCase()}</b><span>${x.total.toLocaleString('en-US')} XP</span></p>${bar(x.into)}<p class="s" style="margin-top:7px">${100 - x.into} XP to level ${x.level + 1}</p></div><div class="xp"><div><small>Tasks</small><br><b>${x.t} XP</b></div><div><small>Habits</small><br><b>${x.hb.toLocaleString('en-US')} XP</b></div><div><small>Books</small><br><b>${x.b} XP</b></div></div><small>A habit or a finished task earns 10 XP, and every two pages earn 1. New boughs and blossom appear as the level rises.</small></div>`]; },
  garden() {
    const m = U.sel.slice(0, 7), n = new Date(+m.slice(0, 4), +m.slice(5), 0).getDate(), days = Array.from({ length: n }, (_, i) => `${m}-${String(i + 1).padStart(2, '0')}`);
    return ['Your garden', `<div class="dl"><div class="row sp"><h2>${say(m, { month: 'long', year: 'numeric' })}</h2><div class="row" style="gap:6px">${ib('monthsel:-1', 'left', 'Previous month')}${ib('monthsel:1', 'right', 'Next month')}</div></div><div class="scroll"><table class="gt"><thead><tr><th class="name">Habit</th>${days.map(k => `<th ${k === U.now ? 'data-now' : ''} style="${k === U.now ? 'color:var(--pri);font-weight:700' : ''}">${+k.slice(8)}</th>`).join('')}<th>Total</th></tr></thead><tbody>${cfg().habits.map(q => `<tr style="--c:${COLORS[q.color]}"><th class="name" scope="row">${h(q.name)}</th>${days.map(k => `<td><button type="button" data-a="habit:${h(q.id)}:${k}" ${k > U.now ? 'disabled' : ''} aria-pressed="${!!day(k).habits?.[q.id]}" aria-label="${h(q.name)}, ${short(k)}"></button></td>`).join('')}<th>${days.filter(k => day(k).habits?.[q.id]).length}</th></tr>`).join('')}</tbody></table></div><small>Tap a square to fill in a day you missed.</small></div>`, 'w'];
  },
  look() { const c = cfg(); const [who, st] = acct(); return ['Account and settings', `<div class="dl"><div class="acct"><span class="face ${bad() ? 'bad' : ''}">${h((c.name || 'Me').trim()[0].toUpperCase())}</span><div><b>${who}</b><br><small>${S.base ? st + '. Open the planner on any device where you’re signed in to Claude and your entries will be there.' : st + '. Entries here don’t appear on your other devices.'}</small></div></div><div class="looks">${Object.entries(LOOKS).map(([k, [n, a, b]]) => `<button type="button" data-a="look:${k}" aria-pressed="${c.look === k}"><i style="background:linear-gradient(120deg,${a} 62%,${b} 62%)"></i>${n}</button>`).join('')}</div><form data-f="settings">${fld('name', 'What should the planner call you?', 'text', c.name, 'maxlength="40" autocomplete="off"')}${pick('currency', 'Currency', Object.entries(CUR).map(([k, n]) => [k, `${n} (${k})`]), c.currency)}<small>Changing the currency changes the symbol only. Amounts stay as you typed them.</small>${foot('Save')}</form></div>`]; }
};

/* ---------- what the forms do ---------- */
const F = {
  quick(v, f) { if (!v.title.trim()) return 'stay'; const id = f.dataset.id; if (edit('task-' + uid(), d => Object.assign(d, { title: v.title.trim(), date: id === 'someday' ? '' : U.sel, time: '', done: false, made: Date.now() }))) f.reset(); return 'stay'; },
  task(v, f) { return edit(f.dataset.id || 'task-' + uid(), d => { Object.assign(d, { title: v.title.trim(), date: v.date, time: v.time }); d.made ??= Date.now(); d.done ??= false; }); },
  habit(v, f) { const id = f.dataset.id; return setCfg(s => { const q = { name: v.name.trim(), color: v.color, kind: +v.kind }, o = s.habits.find(x => x.id === id); if (o) Object.assign(o, q); else s.habits.push({ id: 'h' + uid(), ...q }); }); },
  goal(v, f) { return setCfg(s => s[f.dataset.id] = num(v.v, DEF[f.dataset.id])); },
  budget(v) { return edit('month-' + U.mon, d => d.budget = cents(+v.v)); },
  tx(v, f) {
    const { id, type } = f.dataset, m = v.date.slice(0, 7), old = (month(U.mon).tx || []).find(x => x.id === id), t = { id: id || uid(), made: old?.made || Date.now(), type, amt: cents(+v.amt), cat: v.cat || '', note: v.note.trim(), date: v.date };
    if (old && m !== U.mon && !edit('month-' + U.mon, d => d.tx = d.tx.filter(x => x.id !== id))) return false;
    const ok = edit('month-' + m, d => d.tx = [...(d.tx || []).filter(x => x.id !== t.id), t]); if (ok && m !== U.mon) { U.mon = m; toast(`Saved in ${say(m, { month: 'long', year: 'numeric' })}`); } return ok;
  },
  jar(v, f) { return edit(f.dataset.id || 'jar-' + uid(), d => { d.name = v.name.trim(); d.goal = cents(+v.goal); d.saved ??= cents(num(v.saved)); d.made ??= Date.now(); }); },
  jarmove(v, f) { const { id, type } = f.dataset, a = cents(+v.v), j = get(id); if (type === 'out' && a > j.saved) return `This jar holds ${money(j.saved)}. Enter that amount or less.`; const ok = edit(id, d => d.saved = cents(num(d.saved) + (type === 'in' ? a : -a))); if (ok && type === 'in' && j.saved < j.goal && get(id).saved >= j.goal) toast(`${j.name} is full. You did it.`); return ok; },
  move(v, f) { const { id, day: k } = f.dataset; if (v.date > U.now) return 'Pick today or an earlier day.'; const m = { id: id || uid(), act: v.act.trim(), min: Math.round(+v.min), note: v.note.trim() }; if (id && k !== v.date && !edit('day-' + k, d => d.moves = d.moves.filter(x => x.id !== id))) return false; const ok = edit('day-' + v.date, d => { const l = d.moves || (d.moves = []), i = l.findIndex(x => x.id === m.id); i < 0 ? l.push(m) : l[i] = m; }); if (ok && U.view === 'body') U.sel = v.date; return ok; },
  meal(v, f) { const s = v.slot || f.dataset.id; if (v.slot && day(U.sel).meals?.[s]) return `${SLOTS[s][0]} is already logged for this day. Open its card to change it.`; return edit('day-' + U.sel, d => (d.meals ??= {})[s] = { name: v.name.trim(), time: v.time, note: v.note.trim() }); },
  rituals(v) { const n = v.list.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 12); if (!n.length) return 'Keep at least one ritual.'; return setCfg(s => { const old = s.rituals, used = new Set(); s.rituals = n.map((name, i) => { const same = old.find(r => r.name === name && !used.has(r.id)) || (old[i] && !n.includes(old[i].name) && !used.has(old[i].id) ? old[i] : null), id = same?.id || 'r' + uid() + i; used.add(id); return { id, name }; }); }); },
  book(v, f) { const id = f.dataset.id || 'book-' + uid(), was = !!f.dataset.id, ok = edit(id, d => { d.title = v.title.trim(); d.author = v.author.trim(); d.pages = Math.round(num(v.pages)); d.color = v.color; d.read ??= 0; if (d.pages) d.read = Math.min(d.read, d.pages); d.notes ??= ''; d.made ??= Date.now(); }); if (ok) { U.dlg = ['read', id]; render(); return 'stay'; } return ok; },
  page(v, f) { edit(f.dataset.id, d => d.read = clampRead(d, Math.round(num(v.read)))); return 'stay'; },
  notes(v, f) { if (edit(f.dataset.id, d => d.notes = v.notes)) toast('Notes saved'); return 'stay'; },
  settings(v) { return setCfg(s => { s.name = v.name.trim(); s.currency = v.currency; }); }
};
const clampRead = (d, n) => Math.max(0, d.pages ? Math.min(d.pages, n) : n);
const nice = { task: 'Task deleted', jar: 'Jar deleted', book: 'Book removed' };

/* ---------- what the buttons do ---------- */
const A = {
  dlg(...a) { U.dlg = a; render(); const e = $('#dlg [required], #dlg textarea'); if (e && matchMedia('(hover:hover)').matches && a[0] !== 'read') e.focus(); const n = $('#dlg th[data-now]'); if (n) { const s = n.closest('.scroll'); s.scrollLeft = n.offsetLeft - s.clientWidth + 90; } },
  close() { U.dlg = null; render(); },
  day(k) { U.sel = k; render(); },
  today() { U.sel = U.now = today(); render(); },
  step(n) { U.sel = add(U.sel, +n); render(); },
  monthsel(n) { const m = addM(U.sel.slice(0, 7), +n); U.sel = m === U.now.slice(0, 7) ? U.now : m + '-01'; render(); },
  mon(n) { U.mon = addM(U.mon, +n); render(); },
  weeks(n) { U.weeks = +n; render(); },
  tab(n) { U.tab[U.view] = n; render(); },
  // On a phone one button stands in for the five, and steps through them.
  scene(k) { if (phone()) { const l = ['auto', 'dawn', 'day', 'dusk', 'night']; k = l[(l.indexOf(cfg().scene) + 1) % 5]; toast({ auto: 'Garden follows your clock', dawn: 'Dawn', day: 'Day', dusk: 'Dusk', night: 'Night' }[k]); } setCfg(s => s.scene = k); },
  look(k) { setCfg(s => s.look = k); },
  habit(id, k) { const day0 = k || U.sel, all0 = doneOn(day0); if (editDay(d => { d.habits ??= {}; if (d.habits[id]) delete d.habits[id]; else d.habits[id] = true; }, day0) && doneOn(day0) > all0 && doneOn(day0) === cfg().habits.length) toast('Every flower is open. What a day.'); },
  rit(id) { editDay(d => { d.rit ??= {}; if (d.rit[id]) delete d.rit[id]; else d.rit[id] = true; }); },
  water(n) { editDay(d => d.water = Math.max(0, Math.min(40, num(d.water) + +n))); },
  task(id) { edit(id, d => { d.done = !d.done; d.doneOn = d.done ? today() : ''; }); },
  late() { undoable('Moved to today', () => tasks().filter(t => t.date && t.date < U.now && !t.done).forEach(t => edit(t.id, d => d.date = U.now))); },
  page(id, n) { edit(id, d => d.read = clampRead(d, num(d.read) + +n)); },
  order(id, n) { setCfg(s => { const i = s.habits.findIndex(x => x.id === id), j = Math.max(0, Math.min(s.habits.length - 1, i + +n)); s.habits.splice(j, 0, s.habits.splice(i, 1)[0]); }); },
  del(id, what) { U.dlg = null; undoable(nice[what], () => edit(id, null)); },
  delhabit(id) { U.dlg = null; undoable('Habit removed. Its past XP stays.', () => setCfg(s => s.habits = s.habits.filter(x => x.id !== id))); },
  deltx(id) { U.dlg = null; undoable('Entry deleted', () => edit('month-' + U.mon, d => d.tx = d.tx.filter(x => x.id !== id))); },
  delmove(k, id) { U.dlg = null; undoable('Session deleted', () => edit('day-' + k, d => d.moves = d.moves.filter(x => x.id !== id))); },
  delmeal(s) { U.dlg = null; undoable('Meal removed', () => edit('day-' + U.sel, d => delete d.meals[s])); },
  retry() { [...dirty].forEach(id => { tries[id] = 0; }); if (S.base) { status('Saving…'); flushAll(); } else if (dirty.size) queue([...dirty][0]); }
};
const I = { // fields that save as they change
  sleep: v => editDay(d => d.sleep = +v), energy: v => editDay(d => d.energy = +v), note: v => edit('day-' + U.sel, d => d.note = v), date: v => { if (v) { U.sel = v; render(); } } };

/* ---------- drawing the page ---------- */
// Updates the live DOM in place, so focus, typing and transitions survive.
function morph(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || a.dataset?.k !== b.dataset?.k) return a.replaceWith(b);
  if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
  if (a.nodeType !== 1) return;
  const typing = a === document.activeElement, was = a.getAttribute('value'), txt = a.nodeName === 'TEXTAREA' && a.textContent !== b.textContent, sel = a.nodeName === 'SELECT' && a.innerHTML !== b.innerHTML;
  for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && !b.hasAttribute('data-keep')) a.removeAttribute(name);
  if (a.nodeName === 'INPUT' && was !== b.getAttribute('value') && (!typing || a.type === 'range')) a.value = b.getAttribute('value') || '';
  if (b.hasAttribute('data-keep')) return;
  if (a.nodeName === 'TEXTAREA') { if (txt) { a.textContent = b.textContent; if (!typing) a.value = b.value; } return; }
  if (sel) { a.innerHTML = b.innerHTML; return; }
  kids(a, b);
}
function kids(a, b) { const x = [...a.childNodes], y = [...b.childNodes]; y.forEach((n, i) => x[i] ? morph(x[i], n) : a.append(n)); x.slice(y.length).forEach(n => n.remove()); }
const paint = (el, html) => { const t = document.createElement('template'); t.innerHTML = html; kids(el, t.content); };

const bad = () => /Not|Offline/.test(S.state);
const acct = () => S.base ? ['Signed in with Claude', bad() ? S.state : S.state === 'Saved' ? 'Everything is saved' : S.state] : S.ready ? ['This browser only', /Not/.test(S.state) ? 'Not saved' : 'Saved on this device'] : ['Signing in…', 'Opening your entries'];
function top() {
  const c = cfg(), x = xp(), [who, st] = acct(), face = `<span class="face ${bad() ? 'bad' : ''}">${h((c.name || 'Me').trim()[0].toUpperCase())}</span>`;
  paint($('#side'), `<a class="brand" href="#home" aria-label="Home"><img src="icon.svg" alt=""><span>2027</span></a><nav aria-label="Pages">${Object.entries(PAGES).map(([k, n]) => `<a href="#${k}" aria-label="${n}" ${U.view === k ? 'aria-current="page"' : ''}>${ic(NAV[k])}${n}</a>`).join('')}</nav><button type="button" class="grow" data-a="dlg:tree"><p><span>Level ${x.level}</span><small>${stage(x.level)}</small></p>${bar(x.into)}</button><button type="button" class="me" data-a="dlg:look" aria-label="Account and settings">${face}<span><b>${h(c.name || 'My planner')}</b><small>${who}</small></span></button>`);
  paint($('#top'), `<button type="button" class="logo" data-a="dlg:look" aria-label="Account and settings">${face}</button>${ib('step:-1', 'left', 'Previous day', 'step')}<input type="date" id="date" data-i="date" value="${U.sel}" aria-label="Selected day" style="max-width:168px;min-height:44px;background:var(--card2)">${ib('step:1', 'right', 'Next day', 'step')}<span class="gr"></span><button type="button" class="save ${bad() ? 'bad' : ''}" data-a="retry" ${bad() ? '' : 'disabled style="opacity:1"'} aria-live="polite">${bad() ? S.state + ', retry' : S.state}</button>${btn('dlg:look', ic('palette') + '<span>Themes</span>', 'th', 'aria-label="Themes and settings"')}${btn('dlg:task:', ic('plus') + '<span>New task</span>', 'p new', 'aria-label="New task"')}`);
}
const drawn = new WeakMap();
function art() {
  for (const [id, fn] of [['sky', drawScene], ['tree1', drawTree], ['tree2', drawTree]]) {
    const cv = document.getElementById(id); if (!cv) continue;
    const key = cv.dataset.d + '|' + cv.clientWidth + '|' + cv.clientHeight; if (drawn.get(cv) === key || !cv.clientWidth) continue;
    drawn.set(cv, key); fn(cv, id === 'sky' ? cv.dataset.d : +cv.dataset.d);
  }
}
let shown = '';
function render() {
  if (!S.ready && !Object.keys(S.docs).length) { top(); return; }
  document.documentElement.dataset.look = cfg().look;
  top();
  const v = $('#view');
  if (shown !== U.view) { v.innerHTML = V[U.view](); if (shown) scrollTo(0, 0); shown = U.view; } else paint(v, V[U.view]());
  const box = $('#dlg'); let d = U.dlg;
  if (d && /^(read|book|jar|jarmove|task)$/.test(d[0]) && d[1] && !S.docs[d[1]]) d = U.dlg = null;
  if (d) {
    const [t, html, cls = ''] = DL[d[0]](...d.slice(1)), key = d.join(':'), full = `<div class="dh"><h2 id="dlgT">${t}</h2>${ib('close', 'x', 'Close', 'q')}</div>${html}`;
    box.className = cls; if (box.dataset.key !== key) { $('#sheet').innerHTML = full; box.dataset.key = key; box.scrollTop = 0; } else paint($('#sheet'), full);
    if (!box.open) box.showModal();
  } else { box.dataset.key = ''; if (box.open) box.close(); }
  art();
}
let tt;
function toast(msg, act, fn) {
  const t = $('#toast'), s = document.createElement('span'); s.textContent = msg; t.replaceChildren(s);
  if (act) { const b = document.createElement('button'); b.type = 'button'; b.textContent = act; b.onclick = () => { fn(); t.classList.remove('on'); }; t.append(b); }
  // an open dialog covers everything outside it, so the message moves inside
  (U.dlg && $('#dlg').open ? $('#dlg') : document.body).append(t);
  requestAnimationFrame(() => t.classList.add('on')); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), act ? 7000 : 3200);
}

/* ---------- events ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const [n, ...a] = b.dataset.a.split(':'); A[n](...a); });
document.addEventListener('input', e => { const n = e.target.dataset?.i; if (n && n !== 'date') I[n](e.target.value); });
document.addEventListener('change', e => { if (e.target.dataset?.i === 'date') I.date(e.target.value); });
document.addEventListener('submit', e => {
  const f = e.target; if (!f.dataset.f) return; e.preventDefault();
  for (const i of f.querySelectorAll('input[required]')) if (!i.value.trim()) { i.value = ''; i.reportValidity(); return; }
  const r = F[f.dataset.f](Object.fromEntries(new FormData(f)), f);
  if (r === true) { U.dlg = null; render(); } else if (typeof r === 'string' && r !== 'stay') f.querySelector('.err').textContent = r;
});
$('#dlg').addEventListener('close', () => { if ($('#toast').parentNode === $('#dlg')) document.body.append($('#toast')); if (U.dlg) { U.dlg = null; render(); } });
addEventListener('hashchange', () => { const v = location.hash.slice(1) || 'home'; if (PAGES[v]) { U.view = v; render(); } });
let drag = false;
const spin = e => { const r = $('#dial svg')?.getBoundingClientRect(); if (!r) return; const x = e.clientX - r.left - r.width / 2, y = r.top + r.height * 100 / 112 - e.clientY; let t = Math.atan2(Math.max(0, y), x); const v = Math.round((1 - t / Math.PI) * 24) / 2; if (v !== day(U.sel).sleep && editDay(d => d.sleep = v) === false) drag = false; };
document.addEventListener('pointerdown', e => { // A finger has to start on the moon, so scrolling past the dial never changes the hours.
  if (e.target.closest?.(e.pointerType === 'mouse' ? '#dial' : '.grip') && e.button === 0) { drag = true; spin(e); e.preventDefault(); } });
document.addEventListener('pointermove', e => { if (drag) spin(e); });
for (const x of ['pointerup', 'pointercancel']) document.addEventListener(x, () => { drag = false; });
let keyed = false; addEventListener('keydown', e => { keyed = e.key === 'Tab'; }, true); addEventListener('pointerdown', () => { keyed = false; }, true);
const tip = $('#tip'), hint = e => { const t = e.target.closest?.('[data-tip]'); if (!t || (e.type === 'focusin' && (!keyed || !t.matches(':focus-visible')))) { tip.style.visibility = 'hidden'; return; } tip.textContent = t.dataset.tip; ($('#dlg').open ? $('#dlg') : document.body).append(tip); const r = t.getBoundingClientRect(), w = tip.offsetWidth, y = r.top - tip.offsetHeight - 8; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (y < 6 ? r.bottom + 8 : y) + 'px'; tip.style.visibility = 'visible'; };
document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') hint(e); }); document.addEventListener('focusin', hint);
addEventListener('scroll', () => { tip.style.visibility = 'hidden'; }, true);
const fit = new ResizeObserver(() => art()); fit.observe($('#view')); fit.observe($('#dlg'));
// A tab left open overnight moves on to the new day, and the garden light follows the clock.
const tock = () => { const t = today(); if (t !== U.now) { if (U.sel === U.now) U.sel = t; if (U.mon === U.now.slice(0, 7)) U.mon = t.slice(0, 7); U.now = t; render(); } else if (U.view === 'home' && $('#sky') && $('#sky').dataset.d !== scene()) render(); };
setInterval(tock, 60000); document.addEventListener('visibilitychange', () => document.hidden ? flushAll() : tock());

/* ---------- start, and carry on where the page left off after an update ---------- */
let back = null;
const vals = () => [...document.querySelectorAll('#dlg input,#dlg textarea,#dlg select,form.add input')].filter(e => e.id).map(e => [e.id, e.type === 'radio' ? e.checked : e.value]);
function opened() {
  if (back) { Object.assign(U, back.U); if (U.sel === U.now) U.sel = today(); U.now = today(); }
  render();
  back?.vals?.forEach(([id, v]) => { const e = document.getElementById(id); if (e) e.type === 'radio' ? e.checked = v : e.value = v; }); back = null;
}
window.claude?.hot?.snapshot?.(() => ({ U: { ...U }, vals: vals() }));
const start = d => { if (d?.U) back = d; top(); connect(); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
