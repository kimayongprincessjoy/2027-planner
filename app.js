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
const IC = { plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7', x: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5', edit: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', tune: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 5.500v5M9 13.500v5', dots: 'M6 12h.01M12 12h.01M18 12h.01', flame: 'M12 3q6 6 6 11a6 6 0 0 1-12 0q0-3 2.500-5 .5 3 2.500 3 2-3 1-9', palette: 'M12 3a9 9 0 1 0 0 18q2 0 1.500-2.500-.5-2.500 2-2.500h2.500q3 0 3-4a9 9 0 0 0-9-9M8 11h.01M12 8h.01M16 11h.01', drop: 'M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12', moon: 'M19 14A8 8 0 1 1 10 5a6.500 6.500 0 0 0 9 9', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M5 19l1.500-1.500', rise: 'M3 18h18M7 18a5 5 0 0 1 10 0M12 9V3M9 6l3-3 3 3', set: 'M3 18h18M7 18a5 5 0 0 1 10 0M12 3v6M9 6l3 3 3-3', auto: 'M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5', heart: 'M12 20Q3 13 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500Q21 13 12 20', run: 'M3 12h4l3-7 4 14 3-7h4', leaf: 'M5 19Q4 6 20 4Q20 19 8 18M5 21Q8 13 14 10', star: 'M12 4l2.400 5.200 5.600.7-4.200 3.900 1.200 5.700-5-2.900-5 2.900 1.200-5.700L4 9.900l5.600-.7z', trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13', home: 'M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-6h4v6', cal: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M9 14h.01M12 14h.01M15 14h.01', wallet: 'M4 7h15v12H4zM4 7l11-3v3M19 11h-5a2 2 0 0 0 0 4h5', book: 'M12 6Q8 4 3 5v13q5-1 9 1 4-2 9-1V5q-5-1-9 1zM12 6v13', undo: 'M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10', list: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01', repeat: 'M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3', clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4.500l3 2', inbox: 'M4 13l3-8h10l3 8v6H4zM4 13h5l1 2.500h4l1-2.500h5', expand: 'M9 5H5v14h14v-4M13 5h6v6M19 5l-8 8', print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z', grid: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z', pixels: 'M4 5h16v14H4zM4 9.700h16M4 14.300h16M9.300 5v14M14.700 5v14', target: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M12 12h.01', year: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2', bulb: 'M9 17h6M10 20h4M12 4a5.500 5.500 0 0 0-3.500 9.700Q9 14.500 9 17h6q0-2.500.5-3.300A5.500 5.500 0 0 0 12 4', text: 'M5 7V5h14v2M12 5v14M9 19h6', marker: 'M5 19h5M7 19l-1-5 9-9 4 4-9 9zM12 8l4 4', eraser: 'M8 19l-4-4L14 5l6 6-8 8zM9 10l6 6M8 19h12', smile: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M9 10h.01M15 10h.01M8.500 14q3.500 3 7 0', photo: 'M4 6h16v13H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9.500h.01', journal: 'M7 4h11v16H7zM7 4H5v16h2M10 9h5M10 12.500h5' };
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]}"/></svg>`;

/* ---------- defaults, used until the person changes them ---------- */
const HAB = [['Read a little', 'lavender', 0], ['Move my body', 'teal', 1], ['Mindful moment', 'gold', 0], ['Evening reflection', 'rose', 3], ['Step outside', 'sky', 1], ['Stretch', 'coral', 2], ['Write a page', 'lavender', 3], ['Skin care', 'rose', 0], ['Deep work', 'gold', 2], ['Tidy up', 'teal', 0]].map(([name, color, kind], i) => ({ id: 'h' + (i + 1), name, color, kind }));
const DEF = { name: '', currency: 'PHP', theme: 'blush', hol: 'PH', scene: 'auto', water: 8, sleep: 8, move: 120, habits: HAB, rituals: ['A warm drink, no phone', 'Five slow breaths', 'One kind thing for me', 'Lights out on time'].map((name, i) => ({ id: 'r' + (i + 1), name })) };
const CUR = { USD: 'US dollar', CNY: 'Chinese yuan', PHP: 'Philippine peso', EUR: 'Euro', GBP: 'British pound', HKD: 'Hong Kong dollar', SGD: 'Singapore dollar', JPY: 'Japanese yen', KRW: 'Korean won', AUD: 'Australian dollar', CAD: 'Canadian dollar', NZD: 'New Zealand dollar', INR: 'Indian rupee', MYR: 'Malaysian ringgit', THB: 'Thai baht', IDR: 'Indonesian rupiah', VND: 'Vietnamese dong', AED: 'UAE dirham' };
// Name, colour on the dark themes, colour on the light ones.
const CATS2 = [['Shopping', '#c98f1f', '#b8791a'], ['Home', '#9b7bea', '#7c5cd6'], ['Food', '#1fa588', '#12876e'], ['Transport', '#c05fc4', '#a83fae'], ['Health', '#d9683c', '#cf5423'], ['Fun', '#3f8fe0', '#2b74c9'], ['Other', '#e8709a', '#dd4f82']];
const cats = () => CATS2.map(c => [c[0], c[LOOKS[theme()][3] ? 1 : 2]]);
const ACTS = ['Walk', 'Run', 'Yoga', 'Strength', 'Cycling', 'Dance', 'Swim', 'Pilates', 'Stretching', 'Sport'];
const SLOTS = { breakfast: ['Breakfast', '08:00'], lunch: ['Lunch', '12:30'], dinner: ['Dinner', '18:30'], snack: ['Snack', '15:30'] };
// Name, surface, accent, and whether it is dark.
const LOOKS = { blush: ['Blush', '#fbe4e8', '#a8193d'], sage: ['Sage', '#e3eee2', '#2f6249'], lilac: ['Lilac', '#ebe4f7', '#5b3f9e'], sand: ['Sand', '#f5e9da', '#8a4a1f'], plum: ['Plum night', '#33202b', '#f7b3c4', 1], midnight: ['Midnight', '#1e2542', '#c5b5f8', 1], evergreen: ['Evergreen', '#1a3130', '#f3c3b2', 1], cocoa: ['Cocoa', '#35251d', '#f2c48b', 1] };

/* ---------- storage: one small document per day, month, task, book and jar ---------- */
const S = { docs: {}, ready: false, base: null, state: 'Opening…', raw: null };
const dirty = new Set(), busy = new Set(), timers = {}, tries = {};
const LS = 'planner-2027';
const get = id => S.docs[id] || {};
const all = p => Object.entries(S.docs).filter(([id]) => id.startsWith(p)).map(([id, d]) => ({ ...d, id }));
const day = k => get('day-' + k);
const month = m => get('month-' + m);
const cfg = () => ({ ...DEF, ...get('settings') });
const theme = () => LOOKS[cfg().theme] ? cfg().theme : 'blush';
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
  if (!window.claude?.use) return web();
  const slow = setTimeout(() => note('Your saved entries are taking a while to load. You can look around; editing turns on once they arrive.'), 10000);
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]), me = await user?.id();
    if (!db || !me) { clearTimeout(slow); return local('You’re not signed in to Claude here, so entries stay in this browser only. Sign in to Claude and reload to use your saved planner.'); }
    S.files = { url: id => '/_blob/' + id, async put(b) { const st = await claude.use('assets'); if (!st) throw new Error('Photos can’t be saved in this view. Open the planner in Claude and try again.'); return { asset: (await st.upload(b)).id }; }, drop: async id => (await claude.use('assets'))?.delete(id) };
    follow(db.collection('data/users/' + me), slow);
  } catch { clearTimeout(slow); local('Your account storage could not be opened, so entries made here stay in this browser only.'); }
}
function follow(base, slow) {
    S.base = base;
    S.base.onSnapshot(snap => {
      const next = {}; snap.docs.forEach(d => next[d.id] = d.data());
      for (const id of new Set([...dirty, ...busy])) { if (S.docs[id]) next[id] = S.docs[id]; else delete next[id]; }
      S.docs = next;
      if (!snap.metadata.fromCache && !S.ready) { clearTimeout(slow); note(''); S.ready = true; S.state = 'Saved'; opened(); if (S.me) welcome(); } else render();
      if (S.me) S.files.sign(photosIn(S.docs)).then(x => { if (x) render(); });
    }, () => { clearTimeout(slow); S.ready = false; S.state = 'Offline'; note(S.me ? 'Your account can’t be reached. Check your internet, then reload the page.' : 'The connection to your saved entries was lost. Reload the page to keep editing.'); render(); });
}

/* ---------- the web version: accounts, or this browser only ---------- */
const kept = k => { try { return localStorage.getItem(k); } catch { return null; } }, keep = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };
const script = src => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); });
async function web() {
  try {
    await script('config.js'); if (window.PLANNER?.apiKey && window.PLANNER?.projectId) await script('firebase.js').catch(() => {}); await script('account.js');
    S.acc = PlannerAccount({ h, waiting: saved, choseLocal: () => local(''),
      done(me) { S.ready = false; S.docs = {}; dirty.clear(); shown = ''; $('#view').innerHTML = '<p class="boot">Opening your planner…</p>'; S.me = me; S.files = me.files; note(''); top(); follow(me.base, setTimeout(() => note('Your entries are taking a while to load. Editing turns on once they arrive.'), 8000)); } });
  } catch { return local('Logging in couldn’t load, so entries made here stay in this browser for now. Check your internet, then refresh.'); }
  S.acc.start();
}
const photosIn = docs => Object.values(docs).flatMap(d => [d, ...(d.stickers || [])]).map(x => x.photo).filter(Boolean);
const saved = () => { try { return Object.keys(JSON.parse(kept(LS)) || {}).length; } catch { return 0; } };
function welcome() {
  if (S.me.name && !S.docs.settings) edit('settings', d => d.name = S.me.name);
  if (saved()) { $('#banner').hidden = false; $('#banner').innerHTML = `<div class="row sp"><span>This browser has planner entries from before you logged in.</span><span class="row" style="gap:8px"><button type="button" class="b sm p" data-a="takelocal">Add them to my account</button><button type="button" class="b sm" data-a="skiplocal">Leave them</button></span></div>`; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.me && S.ready) S.base.refresh(); });

// Entries copied out as text, and read back in. Anything already here is kept.
const outText = () => { const d = structuredClone(S.docs); let lost = 0; for (const id in d) { if (d[id].asset || d[id].photo) { delete d[id]; lost++; continue; } if (d[id].stickers) { const n = d[id].stickers.length; d[id].stickers = d[id].stickers.filter(x => !x.asset && !x.photo); lost += n - d[id].stickers.length; } } return [JSON.stringify({ planner: 2027, docs: d }), Object.keys(d).length, lost]; };
const NUMS = new Set('water sleep energy mood fstart min amt goal saved pages read made move kind x y z r w b dur budget total paid'.split(' '));
const tidy = v => { if (Array.isArray(v)) return v.map(tidy); if (!v || typeof v !== 'object') return v; const o = {}; for (const [k, x] of Object.entries(v)) { if (/^(__proto__|asset|photo)$/.test(k)) continue; if (NUMS.has(k)) { if (x != null && Number.isFinite(+x)) o[k] = +x; } else o[k] = tidy(x); } return o; };
const blank = v => v == null || v === '' || v === 0 || (typeof v === 'object' && !Object.keys(v).length);
async function bringIn(docs) {
  const good = Object.entries(docs || {}).filter(([id, d]) => /^(settings|day-\d{4}-\d\d-\d\d|month-\d{4}-\d\d|(task|book|jar|debt|goal|vis|page)-[\w-]{1,60})$/.test(id) && d && typeof d === 'object' && !Array.isArray(d)).map(([id, d]) => [id, tidy(d)]);
  if (S.me) for (const [, d] of good) for (const x of [d, ...(Array.isArray(d.stickers) ? d.stickers : [])]) if (pic(x)) { Object.assign(x, await S.files.put(await (await fetch(x.src)).blob())); delete x.src; }
  const old = {}; let n = 0;
  for (const [id, d] of good) { const now = S.docs[id], next = { ...d }; if (now) for (const k in now) if (!blank(now[k]) || !(k in next)) next[k] = now[k]; if (JSON.stringify(next) === JSON.stringify(now)) continue; old[id] = now; S.docs[id] = next; queue(id); n++; }
  render(); toast(n ? `${n} ${n === 1 ? 'entry' : 'entries'} added` : 'Everything there is already here', n ? 'Undo' : '', n ? () => { for (const id in old) { if (old[id]) S.docs[id] = old[id]; else delete S.docs[id]; queue(id); } render(); } : null); return n;
}
const settled = async () => { flushAll(); for (let i = 0; i < 40 && (dirty.size || busy.size); i++) await new Promise(r => setTimeout(r, 150)); return !dirty.size && !busy.size; };

/* ---------- figures ---------- */
const PAGES = { home: 'Today', plan: 'Planner', year: '2027', pixels: 'Year in pixels', habits: 'Habits', journal: 'Journal', goals: 'Goals & vision', garden: 'Garden', budget: 'Budget', body: 'Movement', wellbeing: 'Wellbeing', reading: 'Reading' };
const NAV = { home: 'sun', plan: 'cal', year: 'year', pixels: 'pixels', habits: 'repeat', journal: 'journal', goals: 'target', garden: 'leaf', budget: 'wallet', body: 'run', wellbeing: 'heart', reading: 'book' };
const DOCK = ['home', 'plan', 'habits', 'journal']; // the phone's bottom bar; the rest open from More
// On a phone each page shows one of these panels at a time, so no page is a long scroll.
const TABS = { home: ['Plan', 'Habits', 'Mood', 'Month'], plan: ['Schedule', 'To-dos'], year: ['January to June', 'July to December'], habits: ['This week', 'Last 5 weeks'], journal: ['Write', 'Pages'], goals: ['Goals', 'Vision board'], garden: ['Flowers', 'Growth'], budget: ['Overview', 'Spending', 'Jars', 'Debts', 'Entries'], body: ['Week', 'Target', 'Log'], wellbeing: ['Water & sleep', 'Check-in', 'Food', 'Self care'] };
const U = { view: PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'home', sel: today(), mon: today().slice(0, 7), tab: Object.fromEntries(Object.entries(TABS).map(([k, t]) => [k, t[0]])), weeks: 12, dlg: null, now: today(), pv: 'week', year: Math.max(2027, new Date().getFullYear()), px: 'prod', aff: 0, page: '', tool: 'type', ink: '#a8193d', stk: '' };
const tasks = () => all('task-').sort((a, b) => (a.time || '99').localeCompare(b.time || '99') || a.made - b.made);
const books = () => all('book-').sort((a, b) => a.made - b.made);
const jars = () => all('jar-').sort((a, b) => a.made - b.made);
// What is left of a debt: the total, less anything paid before it was added here, less each payment.
const owed = d => Math.max(0, cents(num(d.total) - num(d.paid) - sum(d.pays || [], p => num(p.amt))));
const debts = () => all('debt-').sort((a, b) => !owed(a) - !owed(b) || (a.due || '9').localeCompare(b.due || '9') || a.made - b.made);
const doneOn = k => { const d = day(k).habits || {}; return cfg().habits.filter(x => d[x.id]).length; };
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

/* ---------- planner helpers ---------- */
const MOODS = [['Rough'], ['Low'], ['Okay'], ['Good'], ['Glowing']];
const PAST = ['pink', 'cream', 'mint', 'lilac', 'sky'];
const INKS = ['#2a1218', '#a8193d', '#e4527f', '#d9860f', '#2f8f63', '#2f74c9', '#7a56cc'];
const AFF = ['Small steps still move me forward.', 'I can do hard things, gently.', 'One thing at a time is enough.', 'I am allowed to go slowly.', 'Today gets my best, not my all.', 'Rest is part of the plan.', 'I make room for what matters.', 'Progress looks like showing up.', 'I choose calm over hurry.', 'My pace is a good pace.', 'I keep the promises I make to me.', 'Something good is on its way.', 'I can begin again at any hour.', 'Soft heart, steady hands.'];
const PROMPTS = ['Three things I’m grateful for', 'What felt light today?', 'A small win nobody saw', 'What I want more of in 2027', 'Something I’m ready to let go of', 'A letter to me, one year from now', 'The best part of this week', 'What does a good ordinary day look like?', 'Who made me smile lately, and how?', 'If I weren’t afraid, I would…', 'What my body is asking for', 'A place I want to stand in next year'];
const clock = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const mi = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const t12 = t => { const [H, M] = t.split(':').map(Number); return `${H % 12 || 12}${M ? ':' + String(M).padStart(2, '0') : ''} ${H < 12 ? 'AM' : 'PM'}`; };
const when = k => k === U.now ? 'Today' : k === add(U.now, 1) ? 'Tomorrow' : say(k, { weekday: 'short', month: 'short', day: 'numeric' });
const monthDays = m => Array.from({ length: new Date(+m.slice(0, 4), +m.slice(5), 0).getDate() }, (_, i) => `${m}-${String(i + 1).padStart(2, '0')}`);
const goals = () => all('goal-').sort((a, b) => a.made - b.made);
const vision = () => all('vis-').sort((a, b) => a.made - b.made);
const pages = () => all('page-').sort((a, b) => b.date.localeCompare(a.date) || b.made - a.made);
const pageNow = () => { const P = pages(); return P.find(x => x.id === U.page) || P[0]; };
const canPrint = !window.claude?.use;

// A habit can rest on some weekdays. Rest days neither count against the day nor break a streak.
const due = (q, k) => !q.days || q.days.includes((D(k).getDay() + 6) % 7);
const habOn = k => cfg().habits.filter(q => due(q, k) || day(k).habits?.[q.id]);
const streak = (id, from = U.sel) => { const q = cfg().habits.find(x => x.id === id); let k = day(from).habits?.[id] ? from : add(from, -1), n = 0, i = 0; while (i++ < 1500) { if (day(k).habits?.[id]) n++; else if (due(q, k)) break; k = add(k, -1); } return n; };

// One point for each finished plan, ticked habit and 25 minutes of focus.
const doneMap = () => { const m = {}; tasks().forEach(t => { const k = t.done && (t.doneOn || t.date); if (k) m[k] = (m[k] || 0) + 1; }); return m; };
const score = (k, m) => (m[k] || 0) + doneOn(k) + Math.floor(num(day(k).focus) / 25);
const level = n => n >= 9 ? 4 : n >= 6 ? 3 : n >= 3 ? 2 : n ? 1 : 0;
const greenKey = () => `<p class="key"><span>Less</span>${[0, 1, 2, 3, 4].map(i => `<i class="g${i}"></i>`).join('')}<span>More</span></p>`;

/* holidays: fixed dates, plus the ones that follow Easter or a weekday */
const HOL = {};
function holiday(k) {
  const set = cfg().hol; if (set === 'none') return '';
  const y = +k.slice(0, 4), key = set + y;
  if (!HOL[key]) {
    const m = HOL[key] = { '01-01': 'New Year’s Day', '12-25': 'Christmas Day' };
    if (set === 'PH') {
      Object.assign(m, { '04-09': 'Araw ng Kagitingan', '05-01': 'Labor Day', '06-12': 'Independence Day', '08-21': 'Ninoy Aquino Day', '11-01': 'All Saints’ Day', '11-30': 'Bonifacio Day', '12-08': 'Immaculate Conception', '12-30': 'Rizal Day', '12-31': 'New Year’s Eve' });
      const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), q = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), l = (32 + 2 * e + 2 * i - q - c % 4) % 7, n = Math.floor((a + 11 * q + 22 * l) / 451), mo = Math.floor((q + l - 7 * n + 114) / 31), da = (q + l - 7 * n + 114) % 31 + 1, east = K(new Date(y, mo - 1, da));
      m[add(east, -3).slice(5)] = 'Maundy Thursday'; m[add(east, -2).slice(5)] = 'Good Friday'; m[add(east, -1).slice(5)] = 'Black Saturday'; m[east.slice(5)] = 'Easter Sunday';
      m[monday(y + '-08-31').slice(5)] = 'National Heroes Day';
    }
  }
  return HOL[key][k.slice(5)] || '';
}

// Reads a day and a time off the end of a line, as in "Lunch with Mia tomorrow 1pm".
function parse(text, date = '') {
  let t = text.trim(), time = '', x;
  for (let i = 0; i < 2; i++) {
    if (!time && (x = t.match(/\s(?:at\s+)?(\d{1,2})(?::([0-5]\d))?\s*(am|pm)$/i)) && +x[1] >= 1 && +x[1] <= 12) { time = String(+x[1] % 12 + (/p/i.test(x[3]) ? 12 : 0)).padStart(2, '0') + ':' + (x[2] || '00'); t = t.slice(0, x.index); }
    else if (!time && (x = t.match(/\s(?:at\s+)?([01]?\d|2[0-3]):([0-5]\d)$/))) { time = x[1].padStart(2, '0') + ':' + x[2]; t = t.slice(0, x.index); }
    else if ((x = t.match(/\s(?:on\s+)?(today|tonight|tomorrow|mon|tue|wed|thu|fri|sat|sun|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/i))) { const w = x[1].toLowerCase(), j = WD.findIndex(d => w.startsWith(d.toLowerCase())); date = /^to(day|night)/.test(w) ? U.now : w === 'tomorrow' ? add(U.now, 1) : add(U.now, (j - (D(U.now).getDay() + 6) % 7 + 7) % 7); t = t.slice(0, x.index); }
  }
  return { title: t.trim(), date: time && !date ? U.now : date, time };
}

/* ---------- pieces of the new pages ---------- */
const ph = (t, s, right = '', cls = '') => `<header class="ph ${cls}"><div><h1>${t}</h1><p class="s">${s}</p></div>${right}</header>`;
const moodRow = d => `<div class="moods">${MOODS.map(([n], i) => `<button type="button" data-a="mood:${i + 1}" aria-pressed="${d.mood === i + 1}"><i class="m${i + 1}"></i>${n}</button>`).join('')}</div>`;
const energyRow = d => `<div class="moods en">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-a="energy:${i}" aria-pressed="${d.energy != null && Math.ceil(d.energy / 2) === i}" aria-label="Energy ${i} of 5">${i}</button>`).join('')}</div>`;
const dayPick = q => `<div class="wds" role="group" aria-label="Days for ${h(q.name)}">${WD.map((d, i) => `<button type="button" data-a="hday:${h(q.id)}:${i}" aria-pressed="${!q.days || q.days.includes(i)}" aria-label="${d}">${d[0]}</button>`).join('')}</div>`;
const focusLeft = () => { const s = day(U.now).fstart; return s ? Math.max(0, 25 * 60 - Math.floor((Date.now() - s) / 1000)) : null; };
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const focusBtn = () => { if (U.sel !== U.now) return ''; const l = focusLeft(); return l == null ? btn('focus', ic('clock') + 'Focus 25', 'sm') : btn('focus', `<span id="ftime">${mmss(l)}</span> Stop`, 'sm dk', 'aria-label="Stop the focus timer"'); };
function timeline(T, now) {
  const lo = Math.min(360, ...T.map(t => mi(t.time))), hi = Math.max(1380, ...T.map(t => mi(t.time))), a = Math.floor(lo / 60) * 60, b = Math.ceil(hi / 60) * 60, x = v => (v - a) / (b - a) * 100, n = mi(clock()), last = [-99, -99], marks = [];
  for (let v = Math.ceil(a / 180) * 180; v <= b; v += 180) marks.push(v);
  return `<div class="tln"><div class="ln">${now && n > a ? `<i class="past" style="width:${Math.min(100, x(n))}%"></i>` : ''}${T.map((t, i) => { const p = x(mi(t.time)), s = i % 2, show = p - last[s] > (phone() ? 40 : 21); if (show) last[s] = p + (p < 10 ? 10 : 0); return `<button type="button" class="${t.done ? 'done' : ''}" data-k="${h(t.id)}" data-a="dlg:task:${h(t.id)}" style="left:${p}%;--c:${COLORS[t.color] || COLORS.rose}" data-tip="${t12(t.time)} ${h(t.title)}" aria-label="${t12(t.time)} ${h(t.title)}"></button>${show ? `<span class="lb ${s ? 'dn' : ''} ${p > 86 ? 'r' : p < 10 ? 'l' : ''}" style="left:${p}%">${t12(t.time)} ${h(t.title)}</span>` : ''}`; }).join('')}${now && n >= a && n <= b ? `<b class="nw" style="left:${x(n)}%"></b>` : ''}</div><div class="hrs">${marks.map(v => `<span style="left:${x(v)}%">${t12(String(v / 60 % 24).padStart(2, '0') + ':00').replace(' ', '').toLowerCase()}</span>`).join('')}</div></div>`;
}
function schedule(T) {
  const a = Math.min(6, ...T.map(t => +t.time.slice(0, 2))), b = Math.max(23, ...T.map(t => +t.time.slice(0, 2) + 1)), P = 54, ends = [];
  const L = T.map(t => { const s = mi(t.time), e = s + Math.max(30, num(t.dur, 60)); let i = ends.findIndex(x => x <= s); if (i < 0) i = ends.length; ends[i] = e; return { t, s, e, i }; }), n = Math.max(1, ends.length), now = mi(clock());
  return `<div class="sched" id="sched"><div class="si" style="height:${(b - a) * P}px">${Array.from({ length: b - a }, (_, i) => `<button type="button" class="hrow" style="top:${i * P}px" data-a="dlg:task::${String(a + i).padStart(2, '0')}" aria-label="Add something at ${t12(String(a + i).padStart(2, '0') + ':00')}"><small>${t12(String(a + i).padStart(2, '0') + ':00').toLowerCase()}</small></button>`).join('')}${U.sel === U.now && now >= a * 60 && now < b * 60 ? `<i class="nl" style="top:${(now - a * 60) / 60 * P}px"></i>` : ''}${L.map(({ t, s, e, i }) => `<div class="blk ${t.done ? 'x' : ''}" data-k="${h(t.id)}" style="--c:${COLORS[t.color] || COLORS.rose};top:${(s - a * 60) / 60 * P + 2}px;height:${(e - s) / 60 * P - 4}px;left:calc(58px + (100% - 58px) * ${i / n});width:calc((100% - 58px) / ${n} - 4px)"><button type="button" role="checkbox" aria-checked="${!!t.done}" data-a="task:${h(t.id)}" aria-label="Done: ${h(t.title)}"><span class="tick">${ic('check')}</span></button><button type="button" class="bt" data-a="dlg:task:${h(t.id)}"><b>${h(t.title)}</b> <small>${t12(t.time)}</small></button></div>`).join('')}</div></div>`;
}

/* ---------- photos: kept with the person's account, or in this browser when there is none ---------- */
const pic = v => { const id = v.asset || v.photo; return id && /^[\w-]+$/.test(id) ? S.files?.url(id) || '' : /^data:image\/jpeg;base64,/.test(v.src || '') ? v.src : ''; };
async function keepPhoto(file) {
  let bmp; try { bmp = await createImageBitmap(file); } catch { throw new Error('That file couldn’t be opened as a photo. Try a JPG or PNG.'); }
  const max = S.base ? 1500 : 640, k = Math.min(1, max / Math.max(bmp.width, bmp.height)), cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height); c.drawImage(bmp, 0, 0, cv.width, cv.height);
  if (!S.base) return { src: cv.toDataURL('image/jpeg', .72) };
  return S.files.put(await new Promise(r => cv.toBlob(r, 'image/jpeg', .85)));
}
// A deleted photo's file goes once Undo has passed and nothing shows it any more.
const dropPhoto = id => { if (id && S.base) setTimeout(async () => { if (JSON.stringify(S.docs).includes(id)) return; try { await S.files.drop(id); } catch {} }, 9000); };

/* ---------- journal ink ---------- */
const inkCtx = () => { const cv = $('#ink'); return cv ? [cv, cv.getContext('2d'), cv.clientWidth / 1000] : []; };
function strokeOn(c, u, s) {
  const p = s.p.split(' ').map(q => q.split(',').map(Number)); c.save(); c.scale(u, u); c.strokeStyle = c.fillStyle = s.c; c.globalAlpha = s.w > 10 ? .32 : 1; c.lineWidth = s.w; c.lineCap = c.lineJoin = 'round'; c.beginPath();
  if (p.length < 2) { c.arc(p[0][0], p[0][1], s.w / 2, 0, 7); c.fill(); } else { c.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(...p.at(-1)); c.stroke(); } c.restore();
}
let inkKey = '';
function fitPage() {
  const el = $('#paper'); if (!el || !el.clientWidth) { inkKey = ''; return; }
  const g = pageNow(), t = $('#jbody'), w = el.clientWidth, low = Math.max(0, ...(g.strokes || []).map(s => num(s.b)), ...(g.stickers || []).map(s => num(s.y) + num(s.z, 140) / 2)) * w / 1000 + 30;
  t.style.height = 'auto'; const need = Math.max(t.scrollHeight, low - t.offsetTop, phone() ? innerHeight - 430 : 460); t.style.height = need + 'px';
  const cv = $('#ink'), hh = el.clientHeight, k = Math.min(2, devicePixelRatio || 1), key = [g.id, w, hh, (g.strokes || []).length, (g.strokes || []).at(-1)?.p.length].join('|');
  if (key === inkKey && cv.width) return; inkKey = key; cv.width = w * k; cv.height = hh * k; const c = cv.getContext('2d'); c.scale(k, k); (g.strokes || []).forEach(s => strokeOn(c, w / 1000, s));
}

/* ---------- shared pieces ---------- */
const btn = (a, label, cls = '', extra = '') => `<button type="button" class="b ${cls}" data-a="${a}" ${extra}>${label}</button>`;
const ib = (a, icon, label, cls = '') => btn(a, ic(icon), 'i ' + cls, `aria-label="${h(label)}" data-tip="${h(label)}"`);
const bar = (p, x = '') => `<div class="bar" ${x}><i style="width:${p}%"></i></div>`;
const taskRow = t => `<li data-k="${h(t.id)}" style="--c:${COLORS[t.color] || COLORS.rose}"><button type="button" class="t" role="checkbox" aria-checked="${!!t.done}" data-a="task:${h(t.id)}"><span class="tick">${ic('check')}</span><i class="dt"></i><span>${h(t.title)}${t.time ? `<small>${t12(t.time)}</small>` : ''}</span></button>${ib('dlg:task:' + h(t.id), 'edit', 'Edit ' + t.title, 'q')}</li>`;
const quick = (id, hint) => `<form class="add" data-f="quick" data-id="${id}">${ic('plus')}<input id="q-${id}" name="title" maxlength="140" autocomplete="off" placeholder="${hint}" aria-label="${hint}" enterkeyhint="done"></form>`;

function heat() {
  const last = monday(U.now), start = add(last, -7 * (U.weeks - 1));
  let out = '<span></span>' + WD.map((d, i) => `<span>${i % 2 ? '' : d}</span>`).join(''), pm = '';
  for (let w = 0; w < U.weeks; w++) {
    const s = add(start, w * 7), m = say(s, { month: 'short' }); out += `<span>${m !== pm && w < U.weeks - 1 ? m : ''}</span>`; pm = m;
    for (let i = 0; i < 7; i++) { const k = add(s, i), v = doneOn(k), n = Math.max(1, habOn(k).length), f = k > U.now; out += `<i class="${f ? 'f' : ''}" ${f ? '' : `data-a="day:${k}" data-tip="${say(k, { weekday: 'short', month: 'short', day: 'numeric' })}: ${v} of ${n} habits"`} style="${v ? `background:color-mix(in srgb,var(--pri) ${25 + Math.round(v / n * 75)}%,var(--bg2))` : ''}"></i>`; }
  }
  return `<div class="heat" role="img" aria-label="Habits completed per day over ${U.weeks} weeks" style="grid-template-columns:34px repeat(${U.weeks},minmax(0,1fr))${U.weeks > 12 ? ';gap:3px' : ''}">${out}</div>`;
}
const glassCard = () => { const c = cfg(), w = num(day(U.sel).water); return `<section class="card c3${hid('Water & sleep')}"><div class="row sp"><h2>Water</h2>${ib('dlg:goal:water', 'tune', 'Daily water goal', 'q')}</div><div class="glass">${glassArt(Math.min(1, w / c.water))}</div><p class="ctr"><span class="big">${w}</span> <small>of ${c.water} glasses</small></p><div class="row" style="gap:8px">${ib('water:-1', 'minus', 'Take one glass away')}${btn('water:1', ic('plus') + 'Pour a glass', 'p pour')}</div></section>`; };
const sleepCard = () => { const c = cfg(), s = day(U.sel).sleep, v = num(s); return `<section class="card c3${hid('Water & sleep')}"><div class="row sp"><h2>Sleep</h2>${ib('dlg:goal:sleep', 'tune', 'Sleep goal', 'q')}</div><div style="flex:1;display:grid;place-items:center"><div class="dial" id="dial">${dialArt(v, c.sleep)}<div class="val"><span class="big">${s == null ? '–' : v + ' h'}</span></div><div class="grip" style="left:${dialPt(v)[0] / 2}%;top:${dialPt(v)[1] / 1.12}%"></div></div></div><p class="ctr s">${s == null ? `Goal ${c.sleep} h. Drag the moon to log it.` : v >= c.sleep ? `Goal of ${c.sleep} h reached` : `Goal ${c.sleep} h, ${c.sleep - v} h to go`}</p><input type="range" id="sleep" min="0" max="12" step="0.5" value="${v}" style="--p:${v / .12}%" data-i="sleep" aria-label="Hours slept"></section>`; };

const phone = () => matchMedia('(max-width:620px)').matches;
function debtCard() {
  const l = debts(), mine = l.filter(d => d.dir !== 'lent' && owed(d)), lent = l.filter(d => d.dir === 'lent' && owed(d)), L = 2 * Math.PI * 41;
  const line = [mine.length ? money(cents(sum(mine, owed))) + ' left to pay' : l.some(d => d.dir !== 'lent') ? 'All your debts are paid' : '', lent.length ? money(cents(sum(lent, owed))) + ' owed to you' : ''].filter(Boolean).join(' · ');
  return `<section class="card${hid('Debts')}"><div class="row sp"><div><h2>Debts</h2><small>${line || 'Keep track of what is left and every payment'}</small></div>${btn('dlg:debt:', ic('plus') + 'New debt', 'p')}</div>${l.length ? `<div class="jars">${l.map(d => {
    const left = owed(d), them = d.dir === 'lent', p = left ? Math.min(99, pct(d.total - left, d.total)) : 100, late = left && d.due && d.due < U.now, n = (d.pays || []).length;
    return `<article class="jar debt" data-k="${h(d.id)}"><svg viewBox="0 0 100 100" role="img" aria-label="${p}% paid"><circle cx="50" cy="50" r="41" fill="none" stroke="var(--card)" stroke-width="11"/>${p ? `<circle cx="50" cy="50" r="41" fill="none" stroke="var(--${left ? 'pri' : 'teal'})" stroke-width="11" stroke-linecap="round" stroke-dasharray="${p / 100 * L} ${L}" transform="rotate(-90 50 50)"/>` : ''}<text x="50" y="52" text-anchor="middle" font-size="21" font-weight="600" fill="var(--ink)">${p}%</text><text x="50" y="66" text-anchor="middle" font-size="11" fill="var(--mut)">paid</text></svg><div style="display:grid;gap:8px"><div class="row sp" style="flex-wrap:nowrap"><h3 style="overflow-wrap:anywhere">${h(d.name)}</h3>${ib('dlg:debt:' + h(d.id), 'edit', 'Edit debt', 'q')}</div><p><span class="big" style="font-size:26px">${money(left)}</span> <small>left of ${money(num(d.total))}</small></p><p class="s">${them ? 'Owed to you' : 'You owe this'}${!left ? '. Paid off' : d.due ? `. <b class="${late ? 'od' : ''}">${late ? 'Was due' : 'Due'} ${say(d.due, { month: 'short', day: 'numeric', year: 'numeric' })}</b>` : ''}</p><div class="row" style="gap:8px">${btn('dlg:debtlog:' + h(d.id), `History${n ? ` (${n})` : ''}`)}${left ? btn('dlg:debtpay:' + h(d.id), ic('plus') + 'Payment', 'p') : ''}</div></div></article>`; }).join('')}</div><small>This is your own record. It doesn’t send money or add interest, so change the total if your balance grows.</small>` : ''}</section>`;
}
const hid = n => U.tab[U.view] === n ? '' : ' off';
const tabs = () => `<div class="ptabs" role="group" aria-label="Sections">${TABS[U.view].map(n => `<button type="button" data-a="tab:${n}" aria-pressed="${U.tab[U.view] === n}">${n.replace('&', '&amp;')}</button>`).join('')}</div>`;

/* ---------- pages ---------- */
const V = {
  home() {
    const c = cfg(), d = day(U.sel), H = habOn(U.sel), n = H.filter(q => d.habits?.[q.id]).length, now = U.sel === U.now, T = tasks().filter(t => t.date === U.sel), tim = T.filter(t => t.time), todo = T.filter(t => !t.time), open = T.filter(t => !t.done).length, hr = new Date().getHours(), W = week(U.sel);
    const hi = hr >= 5 && hr < 12 ? 'Good morning' : hr >= 12 && hr < 18 ? 'Good afternoon' : 'Good evening', w = num(d.water), parts = [pct(n, H.length), T.length ? pct(T.length - open, T.length) : null, pct(w, c.water)].filter(x => x != null), p = Math.round(sum(parts) / parts.length), wait = open + (H.length - n);
    const line = U.sel > U.now ? (T.length ? `${T.length} thing${T.length > 1 ? 's' : ''} planned so far` : 'A blank page, ready for plans') : !wait ? 'All done. Rest well.' : now ? (open ? `${open} thing${open > 1 ? 's' : ''} left to do. One at a time.` : 'Plans done. A few habits to go.') : `${T.length - open + n} things done that day`;
    const nx = now ? tim.find(t => !t.done && t.time >= clock()) : null, m = U.sel.slice(0, 7), s0 = monday(m + '-01'), dm = doneMap(), act = monthDays(m).filter(k => score(k, dm)).length;
    const soon = tasks().filter(t => t.date > U.sel && !t.done).sort((a, b) => a.date.localeCompare(b.date) || (a.time || '99').localeCompare(b.time || '99')).slice(0, 4);
    return `<div class="grid"><section class="ban c8"><div class="bn"><p class="huge">${+U.sel.slice(8)}</p><div><p class="bd">${say(U.sel, { weekday: 'long' })}, ${say(U.sel, { month: 'long', year: 'numeric' })}${holiday(U.sel) ? `, ${holiday(U.sel)}` : ''}</p><h1>${now ? hi + (c.name ? ', ' + h(c.name) : '') : say(U.sel, { weekday: 'long' })}</h1><p class="hand">${line}</p></div>${now ? '' : btn('today', 'Back to today', 'gl')}</div>
<div class="strip"><button type="button" data-a="step:-7" aria-label="Previous week">${ic('left')}</button>${W.map((k, i) => `<button type="button" class="${k === U.now ? 'now' : ''}" data-a="day:${k}" aria-pressed="${k === U.sel}" aria-label="${say(k, { weekday: 'long', month: 'long', day: 'numeric' })}"><small>${WD[i]}</small><b>${+k.slice(8)}</b></button>`).join('')}<button type="button" data-a="step:7" aria-label="Next week">${ic('right')}</button></div></section>
${tabs()}
<section class="card c4 sofar${hid('Plan')}"><div class="row sp"><h2>${now ? 'Today so far' : 'That day'}</h2>${focusBtn()}</div><div class="so"><div class="pring" style="--v:${p}"><b>${p}%</b><small>done</small></div><div class="tri"><div><b>${n}/${H.length}</b><small>Habits</small></div><div><b>${w}/${c.water}</b><small>Water</small></div><div><b>${num(d.focus)}</b><small>Focus min</small></div></div></div></section>
<section class="card yd${hid('Month')}"><div class="row sp"><h2>Your day</h2><small>${nx ? `Next: ${h(nx.title)} at ${t12(nx.time)}` : tim.length ? `${tim.length} on the schedule` : 'Nothing scheduled yet'}</small></div>${timeline(tim, now)}</section>
<div class="col"><section class="card${hid('Month')}"><div class="row sp"><h2>${say(m, { month: 'long' })}</h2><div class="row" style="gap:0"><small>${act} active day${act === 1 ? '' : 's'}</small>${ib('monthsel:-1', 'left', 'Previous month', 'q')}${ib('monthsel:1', 'right', 'Next month', 'q')}</div></div>
<div class="mini big-mini">${WD.map(x => `<span>${x[0]}</span>`).join('')}${Array.from({ length: 42 }, (_, i) => add(s0, i)).filter((k, i) => i < 35 || add(s0, 35).slice(0, 7) === m).map(k => k.slice(0, 7) !== m ? '<i></i>' : `<button type="button" data-a="day:${k}" class="g${level(score(k, dm))} ${k === U.now ? 'now' : ''}" aria-pressed="${k === U.sel}" aria-label="${short(k)}, ${score(k, dm)} done">${+k.slice(8)}</button>`).join('')}</div><div class="row sp">${greenKey()}<a class="b sm" href="#pixels">Year ${ic('right')}</a></div></section>
<section class="card o2${hid('Plan')}"><div class="row sp"><h2>${ic('list')}To-dos</h2><small>${todo.length ? `${todo.filter(t => t.done).length}/${todo.length}` : ''}</small></div><ul class="tasks">${todo.map(t => taskRow(t)).join('') || '<li class="empty">A clear list. Add one small thing.</li>'}</ul>${quick('home', 'Add a to-do')}</section>
<section class="card${hid('Mood')}"><h2>${ic('heart')}Mood &amp; energy</h2>${moodRow(d)}<small>Energy</small>${energyRow(d)}</section>
<section class="card tape t2${hid('Month')}"><h2>${ic('cal')}Coming up</h2><ul class="soon">${soon.map(t => `<li data-k="${h(t.id)}"><button type="button" data-a="dlg:task:${h(t.id)}"><i class="dt" style="--c:${COLORS[t.color] || COLORS.rose}"></i><span>${h(t.title)}<small>${when(t.date)}${t.time ? ', ' + t12(t.time) : ''}</small></span></button></li>`).join('') || '<li class="empty">Nothing ahead yet.</li>'}</ul></section></div>
<div class="col"><section class="card tape t1 o3${hid('Plan')}"><div class="row sp"><h2>${ic('star')}Intention</h2>${ib('aff', 'auto', 'Another line', 'q')}</div><p class="hand big-hand">${AFF[(D(U.sel).getDate() * 7 + D(U.sel).getMonth() * 3 + U.aff) % AFF.length]}</p><input id="intent" data-i="intent" maxlength="160" autocomplete="off" value="${h(d.intent)}" placeholder="Today I want to feel…" aria-label="Your intention for the day"></section>
<section class="card${hid('Habits')}"><div class="row sp"><h2>${ic('repeat')}Habits</h2><small>${n} of ${H.length}</small></div><ul class="tasks hl">${H.map(q => { const on = !!d.habits?.[q.id], s = streak(q.id); return `<li data-k="${h(q.id)}" style="--c:${COLORS[q.color] || COLORS.rose}"><button type="button" class="t" role="checkbox" aria-checked="${on}" data-a="habit:${h(q.id)}"><span class="tick">${ic('check')}</span><i class="dt"></i><span>${h(q.name)}</span></button>${s > 1 ? `<small class="fl-s">${ic('flame')}${s}</small>` : ''}</li>`; }).join('') || '<li class="empty">No habits set for this day.</li>'}</ul><div class="row">${btn('dlg:habit:', ic('plus') + 'New habit', 'sm')}<a class="b sm" href="#habits">Whole week</a></div></section>
</div>
<div class="col"><section class="card o1${hid('Plan')}"><div class="row sp"><h2>${ic('clock')}Schedule</h2><small>${tim.length ? `${tim.filter(t => t.done).length}/${tim.length}` : ''}</small></div><ul class="tasks">${tim.map(t => taskRow(t)).join('') || '<li class="empty">Nothing at a set time. Try “Lunch with Mia 1pm”.</li>'}</ul>${quick('sched', 'Add to schedule, like “Gym 6pm”')}</section>
<section class="card${hid('Habits')}"><div class="row sp"><h2>${ic('drop')}Water</h2>${ib('dlg:goal:water', 'tune', 'Daily water goal', 'q')}</div><div class="drops">${Array.from({ length: Math.max(c.water, w) }, (_, i) => `<button type="button" data-a="glass:${i + 1}" class="${i < w ? 'on' : ''}" aria-label="${i + 1} glass${i ? 'es' : ''}" aria-pressed="${i < w}">${ic('drop')}</button>`).join('')}</div><small>${w} of ${c.water} glasses</small></section>
<section class="card tape t3${hid('Mood')}"><label for="note" style="gap:12px"><h2>${ic('edit')}Day note</h2><textarea id="note" class="soft hand" data-i="note" rows="5" maxlength="5000" placeholder="Thoughts, reminders, little wins…">${h(d.note)}</textarea></label></section></div></div>`;
  },

  plan() {
    const v = U.pv, m = U.sel.slice(0, 7), W = week(U.sel), ts = tasks(), by = k => ts.filter(t => t.date === k), late = ts.filter(t => t.date && t.date < U.now && !t.done), inbox = ts.filter(t => !t.date);
    const [title, sub, n] = v === 'day' ? [say(U.sel, { weekday: 'long', month: 'long', day: 'numeric' }), holiday(U.sel), 'step:1'] : v === 'week' ? [`${short(W[0])} – ${W[0].slice(0, 7) === W[6].slice(0, 7) ? +W[6].slice(8) : short(W[6])}, ${W[6].slice(0, 4)}`, '', 'step:7'] : [say(m, { month: 'long', year: 'numeric' }), '', 'monthsel:1'];
    const head = `${ph('Planner', 'Plan by day, week or month. Everything stays in sync.', `<div class="seg" role="group" aria-label="View">${['day', 'week', 'month'].map(k => `<button type="button" data-a="pv:${k}" aria-pressed="${v === k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>`)}
<div class="row sp pbar"><div class="row" style="gap:2px">${ib(n.replace(':', ':-'), 'left', 'Previous', 'q')}${ib(n, 'right', 'Next', 'q')}<h2>${title}</h2>${sub ? `<small class="hol">${sub}</small>` : ''}</div><div class="row" style="gap:8px">${btn('today', 'Today', 'sm wh')}${v === 'week' ? btn('dlg:reset', ic('sun') + '<span>Weekly reset</span>', 'sm wh rst', 'aria-label="Weekly reset"') : ''}${canPrint ? btn('print', ic('print') + 'Print', 'sm wh hide') : ''}</div></div>`;
    const box = `<section class="card pc p3 inbox"><div class="row sp"><h2>${ic('inbox')}Inbox</h2><small>${inbox.length || ''}</small></div><ul class="tasks">${inbox.map(t => taskRow(t)).join('') || '<li class="empty">Ideas without a date live here.</li>'}</ul>${quick('someday', 'Add an idea')}</section>`;
    const lateRow = late.length ? `<div class="late"><span>${late.length} unfinished from earlier days</span>${btn('late', 'Move to today', 'sm wh')}</div>` : '';
    if (v === 'week') return `${head}${lateRow}<div class="wk" id="wk">${W.map((k, i) => { const l = by(k); return `<section class="card pc p${i % 3} ${i % 3 === 0 ? 'tape t' + (i % 2 + 1) : ''} ${k === U.now ? 'now' : ''}" data-k="${k}"><div class="row sp"><h2><b>${+k.slice(8)}</b> ${WD[i]}</h2>${ib('open:' + k, 'expand', 'Open ' + say(k, { weekday: 'long' }), 'q')}</div>${holiday(k) ? `<small class="hol">${holiday(k)}</small>` : ''}<ul class="tasks">${l.map(t => taskRow(t)).join('')}</ul>${quick('wk-' + k, 'Add a plan')}</section>`; }).join('')}${box}</div>`;
    if (v === 'day') {
      const T = by(U.sel), tim = T.filter(t => t.time), todo = T.filter(t => !t.time), d = day(U.sel);
      return `${head}${tabs()}<div class="grid"><section class="card c7${hid('Schedule')}"><h2>Schedule</h2>${schedule(tim)}</section><div class="c5 col"><section class="card tape t1${hid('To-dos')}"><h2>Intention</h2><input id="intent" class="hand" data-i="intent" maxlength="160" autocomplete="off" value="${h(d.intent)}" placeholder="Today I want to feel…" aria-label="Your intention for the day"></section><section class="card${hid('To-dos')}"><div class="row sp"><h2>To-dos</h2><small>${todo.length ? `${todo.filter(t => t.done).length}/${todo.length}` : ''}</small></div><ul class="tasks">${todo.map(t => taskRow(t)).join('') || '<li class="empty">A clear list. Add one small thing.</li>'}</ul>${quick('plan', 'Add a to-do')}</section><section class="card${hid('To-dos')}"><label for="note" style="gap:12px"><h2>Notes</h2><textarea id="note" class="soft hand" data-i="note" rows="4" maxlength="5000" placeholder="Anything on your mind…">${h(d.note)}</textarea></label></section></div></div>`;
    }
    const s = monday(m + '-01'), rows = add(s, 35).slice(0, 7) === m ? 42 : 35, T = by(U.sel), st = goals().flatMap(g => (g.steps || []).filter(x => x.month === m).map(x => ({ ...x, g })));
    return `${head}<section class="card foc"><label for="mfocus"><small>This month I’m focusing on</small><input id="mfocus" class="hand" data-i="mfocus" maxlength="140" autocomplete="off" value="${h(month(m).focus)}" placeholder="One line for the month"></label>${st.length ? `<div class="steps">${st.map(x => `<button type="button" class="stp" role="checkbox" aria-checked="${!!x.done}" data-k="${h(x.id)}" data-a="step1:${h(x.g.id)}:${h(x.id)}"><span class="tick">${ic('check')}</span>${h(x.name)}</button>`).join('')}</div>` : ''}</section>
<div class="cal">${WD.map(d => `<span class="w">${d}</span>`).join('')}${Array.from({ length: rows }, (_, i) => { const k = add(s, i), l = by(k), hd = holiday(k); return `<button type="button" data-a="${k === U.sel ? 'open' : 'day'}:${k}" class="${k.slice(0, 7) !== m ? 'out' : ''} ${k === U.sel ? 'sel' : ''} ${k === U.now ? 'now' : ''}" aria-pressed="${k === U.sel}" aria-label="${say(k, { weekday: 'long', month: 'long', day: 'numeric' })}${hd ? ', ' + hd : ''}, ${l.length} tasks"><span class="d"><span>${+k.slice(8)}</span></span>${hd ? `<span class="e hol">${hd}</span>` : ''}${l.slice(0, l.length > 3 ? 2 : 3).map(t => `<span class="e ${t.done ? 'x' : ''}" style="--c:${COLORS[t.color] || COLORS.rose}">${h(t.title)}</span>`).join('')}${l.length > 3 ? `<span class="more-n">${l.length - 2} more</span>` : ''}</button>`; }).join('')}</div>
<div class="grid" style="margin-top:16px"><section class="card c6"><div class="row sp"><h2>${say(U.sel, { weekday: 'long', month: 'short', day: 'numeric' })}</h2>${ib('open:' + U.sel, 'expand', 'Open this day', 'q')}</div>${holiday(U.sel) ? `<small class="hol">${holiday(U.sel)}</small>` : ''}<ul class="tasks">${T.map(t => taskRow(t)).join('') || '<li class="empty">Nothing planned on this day.</li>'}</ul>${quick('plan', 'Add a plan')}</section><div class="c6" style="display:grid">${box}</div></div>`;
  },

  year() {
    const y = U.year, dm = {}; tasks().forEach(t => { if (t.date) dm[t.date] = (dm[t.date] || 0) + 1; });
    return `${ph(y, 'The whole year on one page. Tap any day to plan it.', `<div class="row" style="gap:6px">${ib('yr:-1', 'left', 'Previous year', 'wh')}${ib('yr:1', 'right', 'Next year', 'wh')}<a class="b sm wh" href="#pixels">Year in pixels</a>${canPrint ? btn('print', ic('print') + 'Print', 'sm wh hide') : ''}</div>`, 'xl')}${tabs()}
<div class="yr">${Array.from({ length: 12 }, (_, i) => { const m = `${y}-${String(i + 1).padStart(2, '0')}`, off = (D(m + '-01').getDay() + 6) % 7; return `<section class="card mo${hid(i < 6 ? 'January to June' : 'July to December')}"><button type="button" class="mt" data-a="openm:${m}">${say(m, { month: 'long' })}</button><div class="mini">${WD.map(x => `<span>${x[0]}</span>`).join('')}${'<i></i>'.repeat(off)}${monthDays(m).map(k => `<button type="button" data-a="open:${k}" class="${k === U.now ? 'now' : ''} ${dm[k] ? 'has' : ''} ${holiday(k) ? 'hd' : ''}" ${holiday(k) || dm[k] ? `data-tip="${[holiday(k), dm[k] ? dm[k] + ' planned' : ''].filter(Boolean).join(', ')}"` : ''} aria-label="${short(k)}${holiday(k) ? ', ' + holiday(k) : ''}${dm[k] ? ', ' + dm[k] + ' planned' : ''}">${+k.slice(8)}</button>`).join('')}</div></section>`; }).join('')}</div>`;
  },

  pixels() {
    const y = U.year, mood = U.px === 'mood', dm = doneMap(), days = Array.from({ length: 366 }, (_, i) => add(y + '-01-01', i)).filter(k => k.startsWith(y + '')), first = monday(y + '-01-01');
    const val = k => mood ? num(day(k).mood) : score(k, dm), wk = k => Math.floor((D(k) - D(first)) / 864e5 / 7 + .01) + 1, V1 = days.map(val), on = V1.filter(Boolean).length;
    let run = 0, best = 0; V1.forEach(x => { run = x ? run + 1 : 0; best = Math.max(best, run); });
    let cur = 0, k0 = val(U.now) ? U.now : add(U.now, -1); while (val(k0) && cur < 3000) { cur++; k0 = add(k0, -1); }
    const top1 = Math.max(0, ...V1), avg = on ? sum(V1) / on : 0, cnt = MOODS.map((_, i) => V1.filter(x => x === i + 1).length), fav = on ? MOODS[cnt.indexOf(Math.max(...cnt))][0] : '–';
    const st = mood ? [[on, 'days logged'], [avg ? avg.toFixed(1) : '–', 'average out of 5'], [fav, 'most common mood'], [best, 'longest run of check-ins']] : [[on, 'active days'], [cur, 'day streak right now'], [best, 'longest streak'], [top1, 'points on your best day']];
    return `${ph('Year in pixels', !on && U.now < y + '-01-01' ? `Your ${y} starts on January 1. Finish plans, tick habits and focus, and the days turn green.` : mood ? 'One square a day, coloured by how it felt.' : 'Each finished plan, habit and 25 focus minutes earns the day a point.', `<div class="row" style="gap:8px"><div class="seg" role="group" aria-label="Show">${[['prod', 'Productivity'], ['mood', 'Mood']].map(([k, n]) => `<button type="button" data-a="px:${k}" aria-pressed="${U.px === k}">${n}</button>`).join('')}</div><div class="row" style="gap:2px">${ib('yr:-1', 'left', 'Previous year', 'q')}<b>${y}</b>${ib('yr:1', 'right', 'Next year', 'q')}</div></div>`)}
<section class="card"><div class="px">${WD.map((d, i) => i % 2 ? '' : `<span class="wd" style="grid-area:${i + 2}/1">${d}</span>`).join('')}${[1, 5, 10, 15, 20, 25, 30].map(n => `<span class="dn" style="grid-area:${n + 1}/1">${n}</span>`).join('')}${Array.from({ length: 12 }, (_, i) => { const k = `${y}-${String(i + 1).padStart(2, '0')}-01`; return `<span class="mn" style="--w:${wk(k) + 1};--m:${i + 2}">${say(k, { month: 'short' })}</span>`; }).join('')}${days.map((k, i) => { const x = V1[i], f = k > U.now; return `<button type="button" data-a="day2:${k}" class="${mood ? 'm' + x : 'g' + level(x)} ${k === U.now ? 'now' : ''}" style="--w:${wk(k) + 1};--d:${(D(k).getDay() + 6) % 7 + 2};--m:${+k.slice(5, 7) + 1};--n:${+k.slice(8) + 1}" tabindex="${k === U.now || (i === 0 && !U.now.startsWith(y + '')) ? 0 : -1}" data-tip="${say(k, { weekday: 'short', month: 'short', day: 'numeric' })}: ${f ? 'still ahead' : mood ? (x ? MOODS[x - 1][0] : 'not logged') : `${x} point${x === 1 ? '' : 's'}`}" aria-label="${short(k)}, ${mood ? (x ? MOODS[x - 1][0] : 'not logged') : x + ' points'}"></button>`; }).join('')}</div>${mood ? `<p class="key wrapk">${MOODS.map(([n], i) => `<i class="m${i + 1}"></i><span>${n}</span>`).join('')}</p>` : `<div class="row sp"><small>${on ? `${on} active day${on === 1 ? '' : 's'} in ${y}` : 'Every square is waiting.'}</small>${greenKey()}</div>`}</section>
<div class="stats" style="margin-top:16px">${st.map(([a, b]) => `<section class="card stat"><p class="big">${a}</p><small>${b}</small></section>`).join('')}</div>`;
  },

  habits() {
    const W = week(U.sel), c = cfg(), S5 = Array.from({ length: 35 }, (_, i) => add(monday(U.now), i - 28));
    return `${ph('Habits', 'Gentle streaks. Missing a day never resets how far you’ve come.', `<div class="row" style="gap:2px">${ib('step:-7', 'left', 'Previous week', 'q')}<b>${W.includes(U.now) ? 'This week' : short(W[0]) + ' – ' + short(W[6])}</b>${ib('step:7', 'right', 'Next week', 'q')}</div>`)}${tabs()}
<section class="card${hid('This week')}"><div class="hw"><div class="hr0"><span></span>${W.map((k, i) => `<span class="${k === U.now ? 'now' : ''}">${WD[i]}<small>${+k.slice(8)}</small></span>`).join('')}<span class="str">Streak</span></div>${c.habits.map(q => `<div class="hr1" data-k="${h(q.id)}" style="--c:${COLORS[q.color] || COLORS.rose}"><button type="button" class="nm" data-a="dlg:habit:${h(q.id)}" aria-label="Edit ${h(q.name)}"><i class="dt"></i><span>${h(q.name)}</span></button>${W.map(k => { const on = !!day(k).habits?.[q.id]; return `<button type="button" class="hc ${due(q, k) ? '' : 'rest'}" role="checkbox" aria-checked="${on}" ${k > U.now ? 'disabled' : ''} data-a="habit:${h(q.id)}:${k}" aria-label="${h(q.name)}, ${short(k)}"><span>${ic('check')}</span></button>`; }).join('')}<span class="str">${ic('flame')}${streak(q.id, U.now)}</span></div>`).join('')}</div>
<form class="addh" data-f="qhabit"><input id="q-habit" name="name" maxlength="40" autocomplete="off" placeholder="New habit, e.g. stretch for 10 minutes" aria-label="New habit"><div class="sw dots">${Object.keys(COLORS).map((k, i) => `<label><input type="radio" name="color" id="qh-${k}" value="${k}" ${i === 1 ? 'checked' : ''} aria-label="${k}"><span style="--c:${COLORS[k]}"></span></label>`).join('')}</div><button class="b dk">${ic('plus')}Add habit</button></form></section>
<div class="hcards${hid('Last 5 weeks')}">${c.habits.map(q => { const t = S5.filter(k => day(k).habits?.[q.id]).length; return `<section class="card" data-k="${h(q.id)}" style="--c:${COLORS[q.color] || COLORS.rose}"><div class="row sp" style="flex-wrap:nowrap"><h3><i class="dt"></i> ${h(q.name)}</h3>${ib('dlg:habit:' + h(q.id), 'edit', 'Edit ' + q.name, 'q')}</div><div class="d35" role="img" aria-label="${t} times in the last 5 weeks">${S5.map(k => `<i class="${day(k).habits?.[q.id] ? 'on' : ''} ${k > U.now ? 'f' : ''}" data-tip="${short(k)}"></i>`).join('')}</div><small>${t} time${t === 1 ? '' : 's'} in the last 5 weeks</small>${dayPick(q)}</section>`; }).join('')}</div>`;
  },

  journal() {
    const P = pages(), g = P.find(x => x.id === U.page) || P[0], tl = U.tool;
    return `${ph('Journal', 'Write, doodle, decorate. Each page saves as you go.', `<div class="row" style="gap:8px">${btn('dlg:prompts', ic('bulb') + 'Prompt', 'wh')}${btn('newpage', ic('plus') + 'New page', 'dk')}</div>`)}${tabs()}
<div class="jr"><div class="jl${hid('Pages')}">${P.map(x => `<button type="button" data-k="${h(x.id)}" data-a="openp:${h(x.id)}" aria-pressed="${g?.id === x.id}"><b>${h(x.title) || 'Untitled page'}</b><small>${say(x.date, { weekday: 'short', month: 'short', day: 'numeric' })}</small></button>`).join('') || '<p class="empty">Your pages will be listed here.</p>'}</div>
${g ? `<section class="card jp${hid('Write')}" data-k="${h(g.id)}"><div class="row jt"><div class="row" role="group" aria-label="Tool" style="gap:4px">${[['type', 'text', 'Type'], ['pencil', 'edit', 'Pencil'], ['marker', 'marker', 'Marker'], ['eraser', 'eraser', 'Eraser']].map(([k, i, n]) => `<button type="button" class="tl" data-a="tool:${k}" aria-pressed="${tl === k}" aria-label="${n}">${ic(i)}<span>${n}</span></button>`).join('')}</div><div class="row" style="gap:2px">${btn('dlg:stickers', ic('smile') + '<span>Stickers</span>', 'sm', 'aria-label="Stickers"')}<label class="b sm i" data-tip="Add a photo">${ic('photo')}<input type="file" accept="image/*" data-up="page" aria-label="Add a photo to this page"></label>${ib('delpage', 'trash', 'Delete page', 'q')}</div></div>
${tl === 'pencil' || tl === 'marker' ? `<div class="row jt"><div class="sw dots">${INKS.map(x => `<button type="button" class="inkb" data-a="ink:${x.slice(1)}" aria-pressed="${U.ink === x}" style="--c:${x}" aria-label="Ink colour ${x}"></button>`).join('')}</div>${btn('unstroke', ic('undo') + 'Undo', 'sm', (g.strokes || []).length ? '' : 'disabled')}</div>` : ''}${U.stk && (g.stickers || []).some(s => s.id === U.stk) ? `<div class="row jt"><small>Sticker</small>${ib('stk:small', 'minus', 'Smaller')}${ib('stk:big', 'plus', 'Bigger')}${ib('stk:turn', 'auto', 'Turn')}${ib('stk:del', 'trash', 'Remove sticker')}${btn('stk:done', 'Done', 'sm')}</div>` : ''}
<div class="paper tool-${tl}" id="paper"><small>${say(g.date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</small><input id="jtitle" data-i="jtitle" maxlength="120" autocomplete="off" value="${h(g.title)}" placeholder="Give this page a title" aria-label="Page title"><textarea id="jbody" class="hand" data-i="jbody" maxlength="40000" placeholder="Start writing…" aria-label="Page text">${h(g.body)}</textarea><canvas id="ink" data-keep aria-hidden="true"></canvas><div class="stks">${(g.stickers || []).map(s => `<div class="stk ${U.stk === s.id ? 'sel' : ''}" data-k="${h(s.id)}" data-st="${h(s.id)}" style="left:${num(s.x) / 10}cqw;top:${num(s.y) / 10}cqw;width:${num(s.z, 140) / 10}cqw;transform:translate(-50%,-50%) rotate(${num(s.r)}deg)">${s.s ? STICK[s.s] || '' : `<img src="${h(pic(s))}" alt="Your photo" draggable="false">`}</div>`).join('')}</div></div></section>` : `<section class="card jp blank${hid('Write')}"><p class="hand big-hand">A fresh page is waiting.</p><div class="row" style="justify-content:center">${btn('newpage', ic('plus') + 'New page', 'dk')}${btn('dlg:prompts', ic('bulb') + 'Start from a prompt')}</div></section>`}</div>`;
  },

  goals() {
    const G1 = goals(), Vb = vision();
    return `<div class="${hid('Goals').trim()}">${ph('Goals for 2027', 'Big dreams, broken into steps you can put on a month.')}<form class="addg" data-f="qgoal"><input id="q-goal" name="title" maxlength="80" autocomplete="off" placeholder="A goal for 2027, e.g. learn to swim" aria-label="New goal"><button class="b dk">${ic('plus')}Add goal</button></form></div>${tabs()}
<div class="gls${hid('Goals')}">${G1.map((g, i) => { const S1 = g.steps || [], dn = S1.filter(x => x.done).length, p = pct(dn, S1.length), ci = Math.max(0, PAST.indexOf(g.color)); return `<section class="card pc p${ci}" data-k="${h(g.id)}"><div class="row sp" style="flex-wrap:nowrap"><h2>${h(g.title)}</h2>${ib('dlg:goalx:' + h(g.id), 'edit', 'Edit goal', 'q')}</div>${g.why ? `<small>${h(g.why)}</small>` : ''}<div class="row" style="flex-wrap:nowrap"><div class="gr">${bar(p)}</div><small>${p}%</small></div><ul class="tasks">${S1.map(s => `<li data-k="${h(s.id)}"><button type="button" class="t" role="checkbox" aria-checked="${!!s.done}" data-a="step1:${h(g.id)}:${h(s.id)}"><span class="tick">${ic('check')}</span><span>${h(s.name)}</span></button>${s.month ? `<span class="mch">${say(s.month, { month: 'short' })}</span>` : ''}${ib(`delstep:${h(g.id)}:${h(s.id)}`, 'x', 'Remove step', 'q')}</li>`).join('')}</ul><form class="adds" data-f="qstep" data-id="${h(g.id)}"><input id="qs-${h(g.id)}" name="name" maxlength="90" autocomplete="off" placeholder="Add a step" aria-label="Add a step"><select name="month" id="qm-${h(g.id)}" aria-label="Month for this step"><option value="">Month</option>${Array.from({ length: 12 }, (_, j) => `<option value="2027-${String(j + 1).padStart(2, '0')}">${say(`2027-${String(j + 1).padStart(2, '0')}`, { month: 'short' })}</option>`).join('')}</select><button class="b i" aria-label="Add step">${ic('plus')}</button></form></section>`; }).join('') || `<section class="card wide1"><p class="hand big-hand">What would make 2027 feel like yours?</p><p class="s">Add a goal above, then give it a few steps and the months you’d like to do them in.</p></section>`}</div>
<section class="vb${hid('Vision board')}"><div class="row sp"><div><h1 class="h1b">Vision board</h1><p class="s">Photos and words that pull you forward.</p></div><div class="row" style="gap:8px">${btn('dlg:words:', ic('text') + 'Add words', 'wh')}<label class="b dk">${ic('photo')}Add photo<input type="file" accept="image/*" data-up="vis" aria-label="Add a photo to the vision board"></label></div></div>${Vb.length ? `<div class="vg">${Vb.map((v, i) => `<button type="button" class="vi tape t${i % 3 + 1} ${v.kind === 'words' ? 'pc p' + Math.max(0, PAST.indexOf(v.color)) : ''}" data-k="${h(v.id)}" data-a="dlg:words:${h(v.id)}" aria-label="Edit ${h(v.text || 'photo')}">${v.kind === 'words' ? `<span class="hand">${h(v.text)}</span>` : `<img src="${h(pic(v))}" alt="${h(v.text)}">${v.text ? `<span class="cap hand">${h(v.text)}</span>` : ''}`}</button>`).join('')}</div>` : '<div class="card blank"><p class="hand big-hand">Places, people, feelings, a word for the year.</p><p class="s">Your photos stay private to your planner.</p></div>'}</section>`;
  },

  garden() {
    const c = cfg(), d = day(U.sel), n = doneOn(U.sel), tot = c.habits.length, x = xp(), sc = c.scene;
    return `<section class="hero"><canvas id="sky" data-keep data-d="${scene()}"></canvas><div class="txt"><h1>Your garden</h1><div class="prog"><span>${n} of ${tot} in bloom</span>${bar(pct(n, tot))}</div><div class="row" style="gap:8px"><span class="chip">${ic('leaf')}Level ${x.level}</span><span class="chip">${short(U.sel)}</span></div></div>
<div class="sky" role="group" aria-label="Garden light">${[['auto', 'auto', 'Follow my clock'], ['dawn', 'rise', 'Dawn'], ['day', 'sun', 'Day'], ['dusk', 'set', 'Dusk'], ['night', 'moon', 'Night']].map(([k, i, l]) => `<button type="button" data-a="scene:${k}" aria-pressed="${sc === k}" aria-label="${l}" data-tip="${l}">${ic(i)}</button>`).join('')}</div>
<div class="bed">${c.habits.slice(0, 16).map((q, i) => `<button type="button" data-k="${h(q.id)}" data-a="habit:${h(q.id)}" data-tip="${h(q.name)}" aria-label="${h(q.name)}" aria-pressed="${!!d.habits?.[q.id]}" style="margin-bottom:${[-6, 12, 0, 20, 5][i % 5]}px">${flower(q.color, q.kind, d.habits?.[q.id], 'sway')}</button>`).join('')}</div></section>${tabs()}
<div class="grid"><section class="card${hid('Flowers')}"><div class="row sp"><div><h2>Habits</h2><small>Tick one and its flower opens</small></div>${btn('dlg:garden', ic('cal') + 'Whole month', 'sm')}</div>
<div class="habits">${c.habits.map(q => { const on = !!d.habits?.[q.id], s = streak(q.id); return `<div class="hab ${on ? 'on' : ''}" data-k="${h(q.id)}" style="--c:${COLORS[q.color] || COLORS.rose}">${flower(q.color, q.kind, on)}<button type="button" class="main" role="checkbox" aria-checked="${on}" aria-label="${h(q.name)}, ${s} day streak" data-a="habit:${h(q.id)}"><span class="st"><span class="tick">${ic('check')}</span>${ic('flame')}${s}</span><b>${h(q.name)}</b></button><button type="button" class="more" data-a="dlg:habit:${h(q.id)}" aria-label="Edit ${h(q.name)}">${ic('dots')}</button></div>`; }).join('')}<button type="button" class="hab new" data-a="dlg:habit:">${ic('plus')}Plant a habit</button></div></section>
<section class="card c6${hid('Growth')}"><div class="row sp"><h2>Your growth tree</h2><small>Level ${x.level}</small></div><button type="button" class="tree" data-a="dlg:tree" aria-label="Open your growth tree"><canvas id="tree1" data-keep data-d="${x.level}"></canvas></button><div>${bar(x.into)}<p class="row sp s" style="margin-top:6px"><span>${stage(x.level)}</span><span>${100 - x.into} XP to level ${x.level + 1}</span></p></div></section>
<section class="card c6${hid('Growth')}"><div class="row sp"><h2>Your rhythm</h2><div class="seg">${[12, 24].map(w => `<button type="button" data-a="weeks:${w}" aria-pressed="${U.weeks === w}">${w}w</button>`).join('')}</div></div>${heat()}<p class="key"><span>Fewer</span>${[0, 30, 55, 78, 100].map(p => `<i style="background:color-mix(in srgb,var(--pri) ${p}%,var(--bg2))"></i>`).join('')}<span>More habits done</span></p></section></div>`;
  },

  budget() {
    const m = U.mon, tx = month(m).tx || [], inc = cents(sum(tx.filter(t => t.type === 'in'), t => t.amt)), out = cents(sum(tx.filter(t => t.type === 'out'), t => t.amt)), b = budgetOf(m), left = cents(b.v - out), cat = cats().map(([n, c]) => ({ n, c, v: sum(tx.filter(t => t.type === 'out' && t.cat === n), t => t.amt) })).filter(x => x.v > 0), J = jars();
    let off = 0; const L = 2 * Math.PI * 42;
    return `<div class="row sp" style="margin-bottom:16px"><h1>${say(m, { month: 'long', year: 'numeric' })}</h1><div class="row acts" style="gap:8px">${ib('mon:-1', 'left', 'Previous month')}${ib('mon:1', 'right', 'Next month')}${btn('dlg:tx:in', ic('plus') + 'Add income')}${btn('dlg:tx:out', ic('plus') + 'Add expense', 'p')}</div></div>
${tabs()}<div class="grid"><section class="card c7 money${hid('Overview')}"><div class="row sp"><span>${b.none ? 'Spent so far' : left < 0 ? 'Over budget by' : 'Left to spend'}</span>${btn('dlg:budget', ic('tune') + 'Set budget')}</div><p class="num">${money(b.none ? out : Math.abs(left))}</p><div>${bar(b.none ? 0 : pct(out, b.v))}<p class="row sp s" style="margin-top:7px;color:var(--ink)"><span>${b.none ? 'Set a budget to see what is left' : money(out) + ' spent'}</span><span>${b.none ? '' : `${money(b.v)} budget${b.from ? `, kept from ${say(b.from, { month: 'long' })}` : ''}`}</span></p></div><div class="two"><div><small>Income</small><b>${money(inc)}</b></div><div><small>Net balance</small><b>${money(cents(inc - out))}</b></div></div></section>
<section class="card c5${hid('Spending')}"><h2>Where it went</h2><div class="donut" style="flex:1"><svg viewBox="0 0 110 110" role="img" aria-label="Spending by category"><circle cx="55" cy="55" r="42" fill="none" stroke="var(--bg2)" stroke-width="14"/><g transform="rotate(-90 55 55)">${cat.map(x => { const l = x.v / out * L, g = cat.length > 1 ? 1.3 : 0, s = `<circle class="sl" data-k="${x.n}" cx="55" cy="55" r="42" fill="none" stroke="${x.c}" stroke-width="14" stroke-dasharray="${Math.max(.6, l - g)} ${L}" stroke-dashoffset="${-off}" data-tip="${x.n}: ${h(money(x.v))}, ${Math.round(x.v / out * 100)}%"/>`; off += l; return s; }).join('')}</g><text x="55" y="50" text-anchor="middle" font-size="7.5" fill="var(--mut)">Spending</text><text x="55" y="63" text-anchor="middle" font-size="${money(out).length > 10 ? 8 : 11}" font-weight="600" fill="var(--ink)">${h(money(out))}</text></svg><ul class="leg">${cat.slice().sort((a, b) => b.v - a.v).map(x => `<li><i style="background:${x.c}"></i><span>${x.n}</span><b>${money(x.v)}</b></li>`).join('') || '<li class="empty" style="display:block">Add an expense and its share appears here.</li>'}</ul></div></section>
<section class="card${hid('Jars')}"><div class="row sp"><div><h2>Savings jars</h2><small>${J.length ? money(sum(J, j => num(j.saved))) + ' saved across your goals' : 'Give each goal a jar and watch it fill'}</small></div>${btn('dlg:jar:', ic('plus') + 'New jar', 'p')}</div>${J.length ? `<div class="jars">${J.map(j => { const p = pct(j.saved, j.goal), to = cents(j.goal - j.saved); return `<article class="jar" data-k="${h(j.id)}">${jarArt(j.saved / j.goal)}<div style="display:grid;gap:8px"><div class="row sp" style="flex-wrap:nowrap"><h3 style="overflow-wrap:anywhere">${h(j.name)}</h3>${ib('dlg:jar:' + h(j.id), 'edit', 'Edit jar', 'q')}</div><p><span class="big" style="font-size:26px">${money(num(j.saved))}</span> <small>of ${money(num(j.goal))}</small></p>${bar(p)}<p class="row sp s"><span>${to > 0 ? money(to) + ' to go' : 'Goal reached'}</span><b style="color:var(--ink)">${p}%</b></p><div class="row" style="gap:8px">${btn('dlg:jarmove:' + h(j.id) + ':out', 'Withdraw', '', num(j.saved) > 0 ? '' : 'disabled')}${btn('dlg:jarmove:' + h(j.id) + ':in', ic('plus') + 'Deposit', 'p')}</div></div></article>`; }).join('')}</div><small>Jars are your own record. Moving money in or out here doesn’t change your income, expenses or bank account.</small>` : ''}</section>
${debtCard()}
<section class="card${hid('Entries')}"><h2>Entries</h2><ul class="list">${tx.slice().sort((a, b) => b.date.localeCompare(a.date) || b.made - a.made).map(t => `<li data-k="${h(t.id)}"><span class="dot" style="background:${t.type === 'in' ? 'var(--ink)' : cats().find(c => c[0] === t.cat)?.[1] || '#e8709a'}"></span><div><b>${h(t.note || (t.type === 'in' ? 'Income' : t.cat))}</b><br><small>${short(t.date)}, ${t.type === 'in' ? 'income' : h(t.cat)}</small></div><b>${t.type === 'in' ? '+' : '−'}${money(t.amt)}</b>${ib(`dlg:tx:${t.type}:${h(t.id)}`, 'edit', 'Edit entry', 'q')}</li>`).join('') || `<li class="empty" style="display:block">No entries in ${say(m, { month: 'long' })} yet. Add income or an expense to begin.</li>`}</ul></section></div>`;
  },

  body() {
    const W = week(U.sel), c = cfg(), v = W.map(mins), tot = sum(v), mx = Math.max(30, ...v), ses = W.flatMap(k => moves(k).map(m => ({ ...m, k }))), act = {}; ses.forEach(s => act[s.act] = (act[s.act] || 0) + s.min);
    const A = Object.entries(act).sort((a, b) => b[1] - a[1]), am = A[0]?.[1] || 1, r = `${short(W[0])} to ${short(W[6])}`, ad = v.filter(Boolean).length;
    return `<section class="lead"><div><h1>Movement</h1><p class="s" style="margin-top:8px">${r}. ${ad} active day${ad === 1 ? '' : 's'}, ${ses.length} session${ses.length === 1 ? '' : 's'}.</p><div class="row">${btn('dlg:move:', ic('plus') + 'Log movement', 'p')}${btn('dlg:goal:move', 'Weekly target', 'hide')}</div></div><div class="run"><div class="ring">${runnerArt(tot / c.move)}</div><div><p class="num">${tot}</p><p class="s">minutes<br>this week</p></div></div></section>
${tabs()}<div class="grid"><section class="card c7${hid('Week')}"><div class="row sp"><div><h2>Movement this week</h2><small>${r}</small></div><div class="row" style="gap:6px">${ib('step:-7', 'left', 'Previous week')}${ib('step:7', 'right', 'Next week')}</div></div><div class="cols">${W.map((k, i) => `<div data-tip="${say(k, { weekday: 'long' })}, ${short(k)}: ${v[i]} min"><b>${v[i]}</b><div class="tr"><i style="height:${v[i] / mx * 100}%"></i></div><span style="${k === U.now ? 'font-weight:700' : 'color:var(--mut)'}">${WD[i]}</span></div>`).join('')}</div></section>
<section class="card c5${hid('Target')}"><div class="row sp"><h2>Weekly target</h2>${ib('dlg:goal:move', 'tune', 'Change target', 'q')}</div><p class="row sp"><span><span class="big">${tot}</span> <small>of ${c.move} min</small></span><b>${Math.round(tot / c.move * 100)}%</b></p>${bar(pct(tot, c.move))}<div style="display:grid;gap:14px;margin-top:8px">${A.map(([n, x]) => `<div class="act"><span style="overflow-wrap:anywhere">${h(n)}</span>${bar(x / am * 100)}<small>${x} min</small></div>`).join('') || '<p class="empty">Each activity you log gets its own line here.</p>'}</div></section>
<section class="card${hid('Log')}"><div class="row sp"><h2>Movement log</h2>${btn('dlg:move:', ic('plus') + 'Add session')}</div><ul class="list">${ses.reverse().map(s => `<li data-k="${h(s.id)}"><span class="tick on" style="--c:var(--teal)">${ic('run')}</span><div><b>${h(s.act)}</b><br><small>${say(s.k, { weekday: 'long', month: 'short', day: 'numeric' })}${s.note ? '. ' + h(s.note) : ''}</small></div><b>${s.min} min</b>${ib(`dlg:move:${s.k}:${h(s.id)}`, 'edit', 'Edit session', 'q')}</li>`).join('') || '<li class="empty" style="display:block">Nothing logged this week. Even ten minutes counts.</li>'}</ul></section></div>`;
  },

  wellbeing() {
    const d = day(U.sel), c = cfg(), e = d.energy, R = c.rituals.filter(r => d.rit?.[r.id]).length, ml = Object.keys(SLOTS).filter(s => d.meals?.[s]).length;
    const word = e == null ? 'Energy not logged yet' : e >= 9 ? 'Full of energy' : e >= 7 ? 'Good energy' : e >= 5 ? 'Steady energy' : e >= 3 ? 'Low energy' : 'Running on empty';
    return `<section class="lead rose"><div><h1>Your wellbeing<span class="hide">, in one place</span></h1><p class="s hide" style="margin-top:8px;max-width:54ch">Water, sleep, mood, meals and a few kind words about the day.</p><div class="row" style="gap:6px">${ib('step:-1', 'left', 'Previous day')}${btn('today', U.sel === U.now ? 'Today' : 'Back to today')}${ib('step:1', 'right', 'Next day')}</div></div><div class="ctr"><p class="num">${short(U.sel)}</p><p class="s">${say(U.sel, { weekday: 'long' })}</p></div></section>
${tabs()}<div class="grid">${glassCard()}${sleepCard()}<div class="c6 col"><section class="card${hid('Check-in')}"><div class="row sp"><h2>Mood &amp; energy</h2><small>${word}</small></div>${moodRow(d)}<small>Energy</small>${energyRow(d)}</section><section class="card${hid('Check-in')}"><div class="row sp"><div><h2>Movement</h2><small>${mins(U.sel)} min</small></div>${btn('dlg:move:', ic('plus') + 'Log', 'sm')}</div></section><section class="card${hid('Check-in')}"><label for="note" style="gap:12px"><h2>A few words about the day</h2><textarea id="note" class="soft hand" data-i="note" rows="3" maxlength="5000" placeholder="What felt good? What can wait until tomorrow?">${h(d.note)}</textarea></label></section></div>
<section class="card${hid('Food')}"><div class="row sp"><div><h2>Food journal</h2><small>${ml} of 4 recorded</small></div>${btn('dlg:meal:' + (Object.keys(SLOTS).find(s => !d.meals?.[s]) || 'snack'), ic('plus') + 'Log a meal', 'p')}</div><div class="meals">${Object.entries(SLOTS).map(([s, [n]]) => { const q = d.meals?.[s]; return `<button type="button" class="meal ${q ? 'on' : ''}" data-a="dlg:meal:${s}">${dishArt(s)}<span class="pill tag">${n}</span><div class="txt">${q ? `<small>${h(q.time)}</small><b>${h(q.name)}</b>${q.note ? `<small>${h(q.note)}</small>` : ''}` : `<b>Add ${n.toLowerCase()}</b><small>Not logged</small>`}<p style="margin-top:8px"><span class="pill ${q ? 'ok' : ''}">${ic(q ? 'check' : 'plus')}${q ? 'Logged' : 'Add'}</span></p></div></button>`; }).join('')}</div></section>
<section class="card${hid('Self care')}"><div class="row sp"><div><h2>Self care</h2><small>${R} of ${c.rituals.length} rituals</small></div>${ib('dlg:rituals', 'edit', 'Edit rituals', 'q')}</div><div class="care"><div class="lotus">${lotusArt(R / (c.rituals.length || 1))}</div><ul class="tasks">${c.rituals.map(r => `<li data-k="${h(r.id)}"><button type="button" class="t" role="checkbox" aria-checked="${!!d.rit?.[r.id]}" data-a="rit:${h(r.id)}"><span class="tick">${ic('check')}</span><span style="text-decoration:none;color:var(--ink)">${h(r.name)}</span></button></li>`).join('')}</ul></div></section></div>`;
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
const pastel = val => `<div class="lab"><span>Colour</span><div class="sw">${PAST.map((c, i) => `<label><input type="radio" name="color" id="f-p-${c}" value="${c}" ${c === (val || 'pink') ? 'checked' : ''} aria-label="${c}"><span class="p${i}" style="--c:var(--pc)"></span></label>`).join('')}</div></div>`;
const foot = (label, del) => `<p class="err" role="alert"></p><div class="row sp"><div>${del ? btn(del, ic('trash') + 'Delete', 'q') : ''}</div><div class="row" style="gap:8px">${btn('close', 'Cancel')}<button class="b p">${label}</button></div></div>`;
const amt = 'inputmode="decimal" min="0.01" max="999999999" step="0.01" required';
const dayMax = () => U.sel > U.now ? U.now : U.sel;
const G = {
  water: ['Daily water goal', 'Glasses a day', 1, 20, 1], sleep: ['Sleep goal', 'Hours a night', 1, 12, .5], move: ['Weekly movement target', 'Minutes a week', 10, 3000, 5] };
const DL = {
  task(id, hr) { const t = id ? get(id) : { date: U.sel, time: hr ? hr + ':00' : '' }; return [id ? 'Edit plan' : 'New plan', `<form data-f="task" data-id="${h(id || '')}">${fld('title', 'What needs doing?', 'text', t.title, 'required maxlength="140" autocomplete="off"')}<div class="f2">${fld('date', 'Day (empty for inbox)', 'date', t.date)}${fld('time', 'Time (optional)', 'time', t.time)}</div>${pick('dur', 'Length, when it has a time', [['30', '30 minutes'], ['60', '1 hour'], ['90', '1.5 hours'], ['120', '2 hours'], ['180', '3 hours'], ['240', '4 hours']], String(t.dur || 60))}${swatch(t.color || 'rose')}${foot(id ? 'Save plan' : 'Add plan', id && 'del:' + h(id) + ':task')}</form>`]; },
  habit(id) { const q = cfg().habits.find(x => x.id === id) || { color: 'rose', kind: 0 }; return [id ? 'Edit habit' : 'New habit', `<form data-f="habit" data-id="${h(id || '')}">${fld('name', 'Habit', 'text', q.name, 'required maxlength="40" autocomplete="off"')}${swatch(q.color)}${pick('kind', 'Flower', FLOWERS.map((n, i) => [String(i), n]), String(q.kind))}${id ? `<div class="lab"><span>Days for this habit</span>${dayPick(q)}</div><div class="row">${btn('order:' + h(id) + ':-1', 'Move earlier')}${btn('order:' + h(id) + ':1', 'Move later')}</div>` : ''}${foot(id ? 'Save habit' : 'Plant habit', id && 'delhabit:' + h(id))}</form>`]; },
  goal(k) { const [t, l, a, b, s] = G[k]; return [t, `<form data-f="goal" data-id="${k}">${fld('v', l, 'number', cfg()[k], `required min="${a}" max="${b}" step="${s}"`)}${foot('Save')}</form>`]; },
  budget() { const b = budgetOf(U.mon); return [`Budget for ${say(U.mon, { month: 'long', year: 'numeric' })}`, `<form data-f="budget">${fld('v', `Amount to spend (${cfg().currency})`, 'number', b.none ? '' : b.v, amt)}<small>Later months keep this amount until you set a new one.</small>${foot('Save budget')}</form>`]; },
  tx(type, id) { const t = (month(U.mon).tx || []).find(x => x.id === id) || { date: U.mon === U.now.slice(0, 7) ? U.now : U.mon + '-01', cat: 'Food' }; return [(id ? 'Edit ' : 'Add ') + (type === 'in' ? 'income' : 'expense'), `<form data-f="tx" data-id="${h(id || '')}" data-type="${type}">${fld('amt', `Amount (${cfg().currency})`, 'number', t.amt, amt)}${type === 'out' ? pick('cat', 'Category', cats().map(c => [c[0], c[0]]), t.cat) : ''}<div class="f2">${fld('date', 'Date', 'date', t.date, 'required')}${fld('note', 'Note (optional)', 'text', t.note, 'maxlength="80" autocomplete="off"')}</div>${foot('Save', id && 'deltx:' + h(id))}</form>`]; },
  jar(id) { const j = id ? get(id) : {}; return [id ? 'Edit jar' : 'New savings jar', `<form data-f="jar" data-id="${h(id || '')}">${fld('name', 'What are you saving for?', 'text', j.name, 'required maxlength="50" autocomplete="off"')}<div class="f2">${fld('goal', `Goal (${cfg().currency})`, 'number', j.goal, amt)}${id ? '' : fld('saved', 'Already saved', 'number', 0, 'min="0" step="0.01" inputmode="decimal" max="999999999"')}</div>${foot(id ? 'Save jar' : 'Add jar', id && 'del:' + h(id) + ':jar')}</form>`]; },
  debt(id) { const d = id ? get(id) : {}; return [id ? 'Edit debt' : 'New debt', `<form data-f="debt" data-id="${h(id || '')}">${pick('dir', 'Who owes the money?', [['owe', 'I owe it'], ['lent', 'Someone owes me']], d.dir || 'owe')}${fld('name', 'Name, like a person, card or loan', 'text', d.name, 'required maxlength="50" autocomplete="off"')}<div class="f2">${fld('total', `Total (${cfg().currency})`, 'number', d.total, amt)}${fld('paid', id ? 'Paid earlier' : 'Already paid', 'number', num(d.paid), 'min="0" step="0.01" inputmode="decimal" max="999999999"')}</div>${fld('due', 'Due date (optional)', 'date', d.due || '')}${foot(id ? 'Save debt' : 'Add debt', id && 'del:' + h(id) + ':debt')}</form>`]; },
  debtpay(id) { const d = get(id), me = d.dir !== 'lent'; return [`${me ? 'Pay' : 'Payment from'} ${h(d.name)}`, `<form data-f="debtpay" data-id="${h(id)}"><div class="f2">${fld('amt', `Amount (${cfg().currency})`, 'number', '', amt)}${fld('date', 'Date', 'date', U.now, 'required')}</div><small>${money(owed(d))} left now</small><label class="ck"><input type="checkbox" name="log" id="f-log" checked><span>Also add this to my ${me ? 'expenses' : 'income'}</span></label>${foot('Record payment')}</form>`]; },
  debtlog(id) { const d = get(id), l = (d.pays || []).slice().sort((a, b) => b.date.localeCompare(a.date) || b.made - a.made); return [`Payments: ${h(d.name)}`, `<div class="dl"><ul class="list">${l.map(p => `<li><span class="dot" style="background:var(--teal)"></span><div><b>${money(num(p.amt))}</b><br><small>${say(p.date, { month: 'long', day: 'numeric', year: 'numeric' })}${p.log ? `, in your ${d.dir === 'lent' ? 'income' : 'expenses'}` : ''}</small></div>${ib(`delpay:${h(id)}:${h(p.id)}`, 'trash', 'Delete payment of ' + money(num(p.amt)), 'q')}</li>`).join('') || '<li class="empty" style="display:block">No payments recorded yet.</li>'}</ul>${num(d.paid) ? `<small>${money(num(d.paid))} was already paid before you added this debt.</small>` : ''}</div>`]; },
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
  add() { return ['Quick add', `<form data-f="add"><label for="f-t">What’s on your mind?<input id="f-t" name="t" required maxlength="140" autocomplete="off" placeholder="Lunch with Mia tomorrow 1pm"></label><small>End with a day or a time to put it on the calendar. Without one it goes to today’s to-dos.</small><p class="err" role="alert"></p><div class="row sp" style="flex-direction:row-reverse"><button class="b p" name="to" value="plan">${ic('plus')}Add</button><button class="b" name="to" value="inbox">${ic('inbox')}To inbox</button></div></form><div class="qa">${[['dlg:task:', 'cal', 'Plan'], ['newpage', 'journal', 'Journal page'], ['dlg:tx:out', 'wallet', 'Expense'], ['dlg:move:', 'run', 'Movement'], ['dlg:habit:', 'repeat', 'Habit'], ['dlg:book:', 'book', 'Book']].map(([a, i, n]) => `<button type="button" data-a="${a}">${ic(i)}${n}</button>`).join('')}</div>`]; },
  more() { const c = cfg(); return ['Your planner', `<div class="qa pg">${Object.entries(PAGES).map(([k, n]) => `<a href="#${k}" data-a="close" ${U.view === k ? 'aria-current="page"' : ''}>${ic(NAV[k])}${n.replace('&', '&amp;')}</a>`).join('')}</div><button type="button" class="acct wide" data-a="dlg:look"><span class="face">${h((c.name || 'Me').trim()[0].toUpperCase())}</span><span><b>Account, themes and settings</b><br><small>${acct()[1]}</small></span></button>`]; },
  prompts() { return ['Pick a prompt', `<div class="prs">${PROMPTS.map((p, i) => `<button type="button" class="pc p${i % 5}" data-a="newpage:${i}">${p}</button>`).join('')}</div>`, 'w']; },
  stickers() { return ['Stickers', `<div class="stg">${Object.keys(STICK).map(k => `<button type="button" data-a="stick:${k}" aria-label="${k}">${STICK[k]}</button>`).join('')}</div><small>Tap one to place it, then drag it where you like.</small>`]; },
  goalx(id) { const g = get(id); return ['Edit goal', `<form data-f="goalx" data-id="${h(id)}">${fld('title', 'Goal', 'text', g.title, 'required maxlength="80" autocomplete="off"')}${fld('why', 'Why it matters (optional)', 'text', g.why, 'maxlength="120" autocomplete="off"')}${pastel(g.color)}${foot('Save goal', 'del:' + h(id) + ':goal')}</form>`]; },
  words(id) { const v = id ? get(id) : { kind: 'words', color: 'pink' }, w = v.kind === 'words'; return [id ? (w ? 'Edit words' : 'Edit photo') : 'Add words', `<form data-f="words" data-id="${h(id || '')}">${w ? '' : `<img class="vp" src="${h(pic(v))}" alt="">`}${fld('text', w ? 'Words' : 'Caption (optional)', 'text', v.text, `${w ? 'required ' : ''}maxlength="120" autocomplete="off"`)}${w ? pastel(v.color) : ''}${id ? `<div class="row">${btn('vmove:' + h(id) + ':-1', 'Move earlier')}${btn('vmove:' + h(id) + ':1', 'Move later')}</div>` : ''}${foot(id ? 'Save' : 'Add to board', id && 'del:' + h(id) + ':vis')}</form>`]; },
  reset() { const W = week(U.sel), l = tasks().filter(t => W.includes(t.date) && !t.done), dn = tasks().filter(t => W.includes(t.date) && t.done).length; return ['Weekly reset', `<div class="dl"><p>${dn} plan${dn === 1 ? '' : 's'} finished this week, ${l.length} still open.</p>${l.length ? `<ul class="tasks rs">${l.map(t => taskRow(t)).join('')}</ul><small>Carry what still matters, and let the rest wait in your inbox.</small><div class="row">${btn('carry:in', ic('inbox') + 'Move open to inbox')}${btn('carry:next', 'Move open to next Monday', 'p')}</div>` : '<p class="hand big-hand">Nothing to carry. Enjoy your rest.</p>'}</div>`]; },
  move2() {
    const [t, n, lost] = outText(), cl = S.base && !S.me;
    return ['Move my entries', `<div class="dl"><div class="lab"><h3>${cl ? 'Copy them to the web version' : 'Copy them out'}</h3><small>${n} ${n === 1 ? 'entry' : 'entries'} in one block of text. Nothing here is removed.${lost ? ` ${lost} photo${lost === 1 ? '' : 's'} won’t come along, so add ${lost === 1 ? 'it' : 'them'} again by hand.` : ''}</small><textarea id="f-out" rows="3" readonly aria-label="Your entries as text">${h(t)}</textarea><div>${btn('copyout', 'Copy my entries', 'p')}</div></div>${cl ? '<small>Then log in to the web version, open Settings, choose Move my entries, and paste.</small>' : `<form data-f="paste"><label for="f-in"><h3>Bring entries in</h3><small>Paste the text you copied from your other planner. What’s already here is kept.</small><textarea id="f-in" name="t" rows="3" required></textarea></label>${foot('Bring them in')}</form>`}</div>`]; },
  look() { const c = cfg(); const [who, st] = acct(); return ['Account and settings', `<div class="dl"><div class="acct"><span class="face ${bad() ? 'bad' : ''}">${h((c.name || 'Me').trim()[0].toUpperCase())}</span><div><b>${who}</b><br><small>${S.base ? st + (S.me ? '. Log in on any device and your entries will be there.' : '. Open the planner on any device where you’re signed in to Claude and your entries will be there.') : st + '. Entries here don’t appear on your other devices.'}</small></div></div><div class="row" style="gap:8px">${S.me ? btn('logout', 'Log out') : S.acc?.on ? btn('login', 'Log in or sign up', 'p') : ''}${btn('dlg:move2', 'Move my entries')}</div><div class="looks">${Object.entries(LOOKS).map(([k, [n, a, b]]) => `<button type="button" data-a="look:${k}" aria-pressed="${theme() === k}"><i style="background:linear-gradient(120deg,${a} 62%,${b} 62%)"></i>${n}</button>`).join('')}</div><form data-f="settings">${fld('name', 'What should the planner call you?', 'text', c.name, 'maxlength="40" autocomplete="off"')}${pick('currency', 'Currency', Object.entries(CUR).map(([k, n]) => [k, `${n} (${k})`]), c.currency)}${pick('hol', 'Holidays on the calendar', [['PH', 'Philippines'], ['basic', 'New Year and Christmas only'], ['none', 'None']], c.hol)}<small>Changing the currency changes the symbol only. Amounts stay as you typed them.</small>${foot('Save')}</form></div>`]; }
};

/* ---------- what the forms do ---------- */
const F = {
  quick(v, f) {
    if (!v.title.trim()) return 'stay'; const id = f.dataset.id, base = id === 'someday' ? '' : id.startsWith('wk-') ? id.slice(3) : U.sel, p = parse(v.title);
    if (id === 'sched' && !p.time) { toast('Add a time at the end, like 6pm.'); return 'stay'; }
    const date = p.date && !(p.date === U.now && p.time && !/\b(today|tonight)\b/i.test(v.title)) ? p.date : base || (p.time ? U.now : '');
    if (edit('task-' + uid(), d => Object.assign(d, { title: p.title || v.title.trim(), date, time: p.time, done: false, made: Date.now() }))) { f.reset(); if (date !== base) toast('Added to ' + when(date)); } return 'stay';
  },
  add(v, f, by) {
    const inbox = by?.value === 'inbox', p = inbox ? { title: v.t.trim(), date: '', time: '' } : parse(v.t), id = 'task-' + uid(); if (!p.title) return 'Give it a name too.'; if (!inbox && !p.date) p.date = U.now;
    const ok = edit(id, d => Object.assign(d, p, { done: false, made: Date.now() })); if (ok) { U.dlg = null; toast(inbox ? 'Added to your inbox' : `Added to ${when(p.date)}${p.time ? ', ' + t12(p.time) : ''}`, 'Undo', () => edit(id, null)); } return ok;
  },
  qhabit(v, f) { if (!v.name.trim()) return 'stay'; if (setCfg(s => s.habits.push({ id: 'h' + uid(), name: v.name.trim(), color: v.color, kind: s.habits.length % 4 }))) $('#q-habit').value = ''; return 'stay'; },
  qgoal(v, f) { if (!v.title.trim()) return 'stay'; if (edit('goal-' + uid(), d => Object.assign(d, { title: v.title.trim(), why: '', color: PAST[goals().length % PAST.length], steps: [], made: Date.now() }))) f.reset(); return 'stay'; },
  qstep(v, f) { if (!v.name.trim()) return 'stay'; if (edit(f.dataset.id, d => (d.steps ??= []).push({ id: uid(), name: v.name.trim(), month: v.month, done: false }))) f.reset(); return 'stay'; },
  goalx(v, f) { return edit(f.dataset.id, d => { d.title = v.title.trim(); d.why = v.why.trim(); d.color = v.color; }); },
  words(v, f) { return edit(f.dataset.id || 'vis-' + uid(), d => { d.kind ??= 'words'; d.text = v.text.trim(); if (v.color) d.color = v.color; d.made ??= Date.now(); }); },
  task(v, f) { return edit(f.dataset.id || 'task-' + uid(), d => { Object.assign(d, { title: v.title.trim(), date: v.time && !v.date ? U.now : v.date, time: v.time, dur: +v.dur, color: v.color }); d.made ??= Date.now(); d.done ??= false; }); },
  habit(v, f) { const id = f.dataset.id; return setCfg(s => { const q = { name: v.name.trim(), color: v.color, kind: +v.kind }, o = s.habits.find(x => x.id === id); if (o) Object.assign(o, q); else s.habits.push({ id: 'h' + uid(), ...q }); }); },
  goal(v, f) { return setCfg(s => s[f.dataset.id] = num(v.v, DEF[f.dataset.id])); },
  budget(v) { return edit('month-' + U.mon, d => d.budget = cents(+v.v)); },
  tx(v, f) {
    const { id, type } = f.dataset, m = v.date.slice(0, 7), old = (month(U.mon).tx || []).find(x => x.id === id), t = { id: id || uid(), made: old?.made || Date.now(), type, amt: cents(+v.amt), cat: v.cat || '', note: v.note.trim(), date: v.date };
    if (old && m !== U.mon && !edit('month-' + U.mon, d => d.tx = d.tx.filter(x => x.id !== id))) return false;
    const ok = edit('month-' + m, d => d.tx = [...(d.tx || []).filter(x => x.id !== t.id), t]); if (ok && m !== U.mon) { U.mon = m; toast(`Saved in ${say(m, { month: 'long', year: 'numeric' })}`); } return ok;
  },
  jar(v, f) { return edit(f.dataset.id || 'jar-' + uid(), d => { d.name = v.name.trim(); d.goal = cents(+v.goal); d.saved ??= cents(num(v.saved)); d.made ??= Date.now(); }); },
  debt(v, f) {
    const id = f.dataset.id || 'debt-' + uid(), total = cents(+v.total), paid = cents(num(v.paid)), done = cents(paid + sum(get(id).pays || [], p => num(p.amt)));
    if (done > total) return `${money(done)} is already paid, which is more than the total. Check both amounts.`;
    return edit(id, d => { d.name = v.name.trim(); d.dir = v.dir; d.total = total; d.paid = paid; d.due = v.due || ''; d.pays ??= []; d.made ??= Date.now(); });
  },
  debtpay(v, f) {
    const { id } = f.dataset, d = get(id), a = cents(+v.amt), left = owed(d), p = { id: uid(), amt: a, date: v.date, made: Date.now() }, lent = d.dir === 'lent';
    if (a > left) return `Only ${money(left)} is left. Enter that amount or less.`;
    if (v.log) p.log = true;
    const ok = edit(id, x => { (x.pays ??= []).push(p); });
    if (ok && v.log) edit('month-' + v.date.slice(0, 7), m => { (m.tx ??= []).push({ id: p.id, type: lent ? 'in' : 'out', amt: a, ...(lent ? {} : { cat: 'Other' }), note: `${lent ? 'From' : 'Paid'} ${d.name}`, date: v.date, made: p.made }); });
    if (ok && a === left) toast(lent ? `${d.name} has paid you back in full.` : `${d.name} is paid off. You did it.`);
    return ok;
  },
  jarmove(v, f) { const { id, type } = f.dataset, a = cents(+v.v), j = get(id); if (type === 'out' && a > j.saved) return `This jar holds ${money(j.saved)}. Enter that amount or less.`; const ok = edit(id, d => d.saved = cents(num(d.saved) + (type === 'in' ? a : -a))); if (ok && type === 'in' && j.saved < j.goal && get(id).saved >= j.goal) toast(`${j.name} is full. You did it.`); return ok; },
  move(v, f) { const { id, day: k } = f.dataset; if (v.date > U.now) return 'Pick today or an earlier day.'; const m = { id: id || uid(), act: v.act.trim(), min: Math.round(+v.min), note: v.note.trim() }; if (id && k !== v.date && !edit('day-' + k, d => d.moves = d.moves.filter(x => x.id !== id))) return false; const ok = edit('day-' + v.date, d => { const l = d.moves || (d.moves = []), i = l.findIndex(x => x.id === m.id); i < 0 ? l.push(m) : l[i] = m; }); if (ok && U.view === 'body') U.sel = v.date; return ok; },
  meal(v, f) { const s = v.slot || f.dataset.id; if (v.slot && day(U.sel).meals?.[s]) return `${SLOTS[s][0]} is already logged for this day. Open its card to change it.`; return edit('day-' + U.sel, d => (d.meals ??= {})[s] = { name: v.name.trim(), time: v.time, note: v.note.trim() }); },
  rituals(v) { const n = v.list.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 12); if (!n.length) return 'Keep at least one ritual.'; return setCfg(s => { const old = s.rituals, used = new Set(); s.rituals = n.map((name, i) => { const same = old.find(r => r.name === name && !used.has(r.id)) || (old[i] && !n.includes(old[i].name) && !used.has(old[i].id) ? old[i] : null), id = same?.id || 'r' + uid() + i; used.add(id); return { id, name }; }); }); },
  book(v, f) { const id = f.dataset.id || 'book-' + uid(), was = !!f.dataset.id, ok = edit(id, d => { d.title = v.title.trim(); d.author = v.author.trim(); d.pages = Math.round(num(v.pages)); d.color = v.color; d.read ??= 0; if (d.pages) d.read = Math.min(d.read, d.pages); d.notes ??= ''; d.made ??= Date.now(); }); if (ok) { U.dlg = ['read', id]; render(); return 'stay'; } return ok; },
  page(v, f) { edit(f.dataset.id, d => d.read = clampRead(d, Math.round(num(v.read)))); return 'stay'; },
  notes(v, f) { if (edit(f.dataset.id, d => d.notes = v.notes)) toast('Notes saved'); return 'stay'; },
  paste(v) { let d; try { d = JSON.parse(v.t.trim()); } catch {} if (d?.planner !== 2027 || !d.docs) return 'That isn’t the whole text. Copy it again with the Copy button and paste all of it.'; if (!S.ready) return 'Still opening your planner. Try again in a moment.'; U.dlg = null; render(); bringIn(d.docs).catch(x => toast(x.message)); return 'stay'; },
  settings(v) { return setCfg(s => { s.name = v.name.trim(); s.currency = v.currency; s.hol = v.hol; }); }
};
const clampRead = (d, n) => Math.max(0, d.pages ? Math.min(d.pages, n) : n);
const nice = { task: 'Task deleted', jar: 'Jar deleted', debt: 'Debt deleted', book: 'Book removed', goal: 'Goal deleted', vis: 'Taken off the board' };

/* ---------- what the buttons do ---------- */
const A = {
  dlg(...a) { U.dlg = a; render(); const e = $('#dlg [required], #dlg textarea'); if (e && matchMedia('(hover:hover)').matches && a[0] !== 'read') e.focus(); const n = $('#dlg th[data-now]'); if (n) { const s = n.closest('.scroll'); s.scrollLeft = n.offsetLeft - s.clientWidth + 90; } },
  close() { U.dlg = null; render(); },
  login() { U.dlg = null; render(); S.acc.open('in'); },
  async logout() { toast('Logging out…'); if (!await settled()) return toast('Some changes haven’t saved yet. Check your internet, then log out.'); S.ready = false; await S.acc.out(); },
  async copyout() { const t = $('#f-out'); let ok = false; try { await navigator.clipboard.writeText(t.value); ok = true; } catch { t.select(); try { ok = document.execCommand('copy'); } catch {} } toast(ok ? 'Copied. Now paste it in your other planner.' : 'Select all the text in the box and copy it.'); },
  async takelocal() { let d = {}; try { d = JSON.parse(kept(LS)); } catch {} note('Adding your entries…'); try { await bringIn(d); if (await settled()) { keep(LS, null); note(''); } else note('Some entries haven’t saved yet. They’re still in this browser too.'); } catch (x) { note(''); toast(x.message); welcome(); } },
  skiplocal() { note(''); },
  day2(k) { U.sel = k; location.hash = 'home'; },
  open(k) { U.sel = k; U.pv = 'day'; if (U.view === 'plan') render(); else location.hash = 'plan'; },
  openm(m) { U.sel = m === U.now.slice(0, 7) ? U.now : m + '-01'; U.pv = 'month'; location.hash = 'plan'; },
  pv(v) { U.pv = v; render(); },
  px(v) { U.px = v; render(); },
  yr(n) { U.year = Math.max(2000, Math.min(2100, U.year + +n)); render(); },
  aff() { U.aff++; render(); },
  print() { print(); },
  mood(n) { editDay(d => { if (d.mood === +n) delete d.mood; else d.mood = +n; }); },
  energy(n) { editDay(d => { if (d.energy != null && Math.ceil(d.energy / 2) === +n) delete d.energy; else d.energy = n * 2; }); },
  glass(n) { editDay(d => d.water = num(d.water) === +n ? n - 1 : +n); },
  focus() { edit('day-' + U.now, d => { if (d.fstart) { d.focus = num(d.focus) + Math.min(25, Math.floor((Date.now() - d.fstart) / 60000)); delete d.fstart; } else d.fstart = Date.now(); }); },
  hday(id, i) { setCfg(s => { const q = s.habits.find(x => x.id === id), l = new Set(q.days || [0, 1, 2, 3, 4, 5, 6]); l.has(+i) ? l.size > 1 && l.delete(+i) : l.add(+i); if (l.size === 7) delete q.days; else q.days = [...l].sort(); }); },
  carry(to) { const W = week(U.sel), l = tasks().filter(t => W.includes(t.date) && !t.done); U.dlg = null; undoable(to === 'in' ? 'Moved to your inbox' : 'Moved to next Monday', () => l.forEach(t => edit(t.id, d => { d.date = to === 'in' ? '' : add(W[0], 7); if (to === 'in') d.time = ''; }))); },
  step1(g, id) { edit(g, d => { const x = d.steps.find(y => y.id === id); x.done = !x.done; }); },
  delstep(g, id) { undoable('Step removed', () => edit(g, d => d.steps = d.steps.filter(x => x.id !== id))); },
  vmove(id, n) { const l = vision(), i = l.findIndex(x => x.id === id), o = l[i + +n]; if (!o) return; const a = l[i].made, b = o.made; edit(id, d => d.made = b); edit(o.id, d => d.made = a === b ? a - +n : a); },
  newpage(i) { const id = 'page-' + uid(); if (!edit(id, d => Object.assign(d, { title: i == null ? '' : PROMPTS[i], body: '', date: U.now, made: Date.now(), strokes: [], stickers: [] }))) return; Object.assign(U, { page: id, dlg: null, tool: 'type', stk: '' }); U.tab.journal = 'Write'; if (U.view === 'journal') render(); else location.hash = 'journal'; setTimeout(() => $(i == null ? '#jtitle' : '#jbody')?.focus(), 60); },
  openp(id) { U.page = id; U.stk = ''; U.tab.journal = 'Write'; render(); },
  delpage() { const g = pageNow(); if (!g) return; (g.stickers || []).forEach(s => dropPhoto(s.asset || s.photo)); U.page = ''; undoable('Page deleted', () => edit(g.id, null)); },
  tool(t) { U.tool = t; U.stk = ''; render(); },
  ink(c) { U.ink = '#' + c; render(); },
  unstroke() { edit(pageNow().id, d => d.strokes.pop()); },
  stick(s) { const id = uid(); if (edit(pageNow().id, d => (d.stickers ??= []).push({ id, s, x: 740, y: 260 + (d.stickers.length % 4) * 60, z: /^tape/.test(s) ? 300 : phone() ? 200 : 130, r: 0 }))) { U.stk = id; U.tool = 'type'; U.dlg = null; render(); } },
  stk(w) { const id = U.stk; if (w === 'done') { U.stk = ''; return render(); } const g = pageNow(); if (w === 'del') { { const x = g.stickers.find(y => y.id === id); dropPhoto(x?.asset || x?.photo); }; U.stk = ''; return undoable('Sticker removed', () => edit(g.id, d => d.stickers = d.stickers.filter(x => x.id !== id))); } edit(g.id, d => { const x = d.stickers.find(y => y.id === id); if (w === 'turn') x.r = (num(x.r) + 15) % 360; else x.z = Math.max(50, Math.min(950, Math.round(num(x.z, 140) * (w === 'big' ? 1.2 : 1 / 1.2)))); }); },
  day(k) { U.sel = k; render(); },
  today() { U.sel = U.now = today(); render(); },
  step(n) { U.sel = add(U.sel, +n); render(); },
  monthsel(n) { const m = addM(U.sel.slice(0, 7), +n); U.sel = m === U.now.slice(0, 7) ? U.now : m + '-01'; render(); },
  mon(n) { U.mon = addM(U.mon, +n); render(); },
  weeks(n) { U.weeks = +n; render(); },
  tab(n) { U.tab[U.view] = n; render(); },
  // On a phone one button stands in for the five, and steps through them.
  scene(k) { if (phone()) { const l = ['auto', 'dawn', 'day', 'dusk', 'night']; k = l[(l.indexOf(cfg().scene) + 1) % 5]; toast({ auto: 'Garden follows your clock', dawn: 'Dawn', day: 'Day', dusk: 'Dusk', night: 'Night' }[k]); } setCfg(s => s.scene = k); },
  look(k) { setCfg(s => s.theme = k); },
  habit(id, k) { const day0 = k || U.sel, all0 = doneOn(day0), full = () => habOn(day0).every(q => day(day0).habits?.[q.id]); if (editDay(d => { d.habits ??= {}; if (d.habits[id]) delete d.habits[id]; else d.habits[id] = true; }, day0) && doneOn(day0) > all0 && full()) toast('Every habit done. What a day.'); },
  rit(id) { editDay(d => { d.rit ??= {}; if (d.rit[id]) delete d.rit[id]; else d.rit[id] = true; }); },
  water(n) { editDay(d => d.water = Math.max(0, Math.min(40, num(d.water) + +n))); },
  task(id) { edit(id, d => { d.done = !d.done; d.doneOn = d.done ? today() : ''; }); },
  late() { undoable('Moved to today', () => tasks().filter(t => t.date && t.date < U.now && !t.done).forEach(t => edit(t.id, d => d.date = U.now))); },
  page(id, n) { edit(id, d => d.read = clampRead(d, num(d.read) + +n)); },
  order(id, n) { setCfg(s => { const i = s.habits.findIndex(x => x.id === id), j = Math.max(0, Math.min(s.habits.length - 1, i + +n)); s.habits.splice(j, 0, s.habits.splice(i, 1)[0]); }); },
  del(id, what) { U.dlg = null; dropPhoto(get(id).asset || get(id).photo); undoable(nice[what], () => edit(id, null)); },
  delhabit(id) { U.dlg = null; undoable('Habit removed. Its past XP stays.', () => setCfg(s => s.habits = s.habits.filter(x => x.id !== id))); },
  deltx(id) { U.dlg = null; undoable('Entry deleted', () => edit('month-' + U.mon, d => d.tx = d.tx.filter(x => x.id !== id))); },
  delpay(id, pid) {
    const p = (get(id).pays || []).find(x => x.id === pid), m = p && 'month-' + p.date.slice(0, 7); if (!p) return;
    undoable(p.log ? 'Payment deleted, here and in your entries' : 'Payment deleted', () => { edit(id, d => d.pays = d.pays.filter(x => x.id !== pid)); if (p.log && get(m).tx?.some(x => x.id === pid)) edit(m, d => d.tx = d.tx.filter(x => x.id !== pid)); });
  },
  delmove(k, id) { U.dlg = null; undoable('Session deleted', () => edit('day-' + k, d => d.moves = d.moves.filter(x => x.id !== id))); },
  delmeal(s) { U.dlg = null; undoable('Meal removed', () => edit('day-' + U.sel, d => delete d.meals[s])); },
  retry() { [...dirty].forEach(id => { tries[id] = 0; }); if (S.base) { status('Saving…'); flushAll(); } else if (dirty.size) queue([...dirty][0]); }
};
const I = { // fields that save as they change
  sleep: v => editDay(d => d.sleep = +v), energy: v => editDay(d => d.energy = +v), note: v => edit('day-' + U.sel, d => d.note = v), intent: v => edit('day-' + U.sel, d => d.intent = v), mfocus: v => edit('month-' + U.sel.slice(0, 7), d => d.focus = v),
  jtitle: v => edit(pageNow().id, d => d.title = v), jbody: v => edit(pageNow().id, d => d.body = v), date: v => { if (v) { U.sel = v; render(); } } };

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
const acct = () => S.base ? [S.me ? h(S.me.email) : 'Signed in with Claude', bad() ? S.state : S.state === 'Saved' ? 'Everything is saved' : S.state] : S.ready ? ['This browser only', /Not/.test(S.state) ? 'Not saved' : 'Saved on this device'] : ['Signing in…', 'Opening your entries'];
const link = k => `<a href="#${k}" class="${DOCK.includes(k) ? 'ph1' : ''}" ${U.view === k ? 'aria-current="page"' : ''}>${ic(NAV[k])}<span>${PAGES[k].replace('&', '&amp;')}</span></a>`;
function top() {
  const c = cfg(), x = xp(), [who] = acct(), face = `<span class="face ${bad() ? 'bad' : ''}">${h((c.name || 'Me').trim()[0].toUpperCase())}</span>`, ks = Object.keys(PAGES);
  paint($('#side'), `<a class="brand" href="#home" aria-label="Today"><img src="icon.svg" alt=""><span class="wm">Planly</span></a><nav aria-label="Pages">${ks.slice(0, 7).map(link).join('')}<p class="nh">My life</p>${ks.slice(7).map(link).join('')}<button type="button" class="mr" data-a="dlg:more" ${DOCK.includes(U.view) ? '' : 'aria-current="page"'}>${ic('grid')}<span>More</span></button></nav><button type="button" class="grow" data-a="dlg:tree"><p><span>Level ${x.level}</span><small>${stage(x.level)}</small></p>${bar(x.into)}</button><button type="button" class="me" data-a="dlg:look" aria-label="Account and settings">${face}<span><b>${h(c.name || 'My planner')}</b><small>${who}</small></span></button>`);
  paint($('#top'), `<button type="button" class="logo" data-a="dlg:look" aria-label="Account and settings">${face}</button><b class="lt wm">Planly</b><span class="gr"></span><button type="button" class="save ${bad() ? 'bad' : ''}" data-a="retry" ${bad() ? '' : 'disabled style="opacity:1"'} aria-live="polite">${bad() ? S.state + ', retry' : S.state}</button><button type="button" class="qadd" data-a="dlg:add">${ic('plus')}<span>Quick add</span><kbd>Ctrl K</kbd></button>${ib('dlg:look', 'palette', 'Themes and settings', 'th wh')}`);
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
  const root = document.documentElement, lk = LOOKS[theme()]; root.dataset.look = theme(); root.toggleAttribute('data-dark', !!lk[3]); $('meta[name=theme-color]').content = lk[1];
  top();
  const v = $('#view');
  if (shown !== U.view) { v.innerHTML = V[U.view](); if (shown) scrollTo(0, 0); shown = U.view; } else paint(v, V[U.view]());
  const box = $('#dlg'); let d = U.dlg;
  if (d && /^(read|book|jar|jarmove|debt|debtpay|debtlog|task|goalx|words)$/.test(d[0]) && d[1] && !S.docs[d[1]]) d = U.dlg = null;
  if (d) {
    const [t, html, cls = ''] = DL[d[0]](...d.slice(1)), key = d.join(':'), full = `<div class="dh"><h2 id="dlgT">${t}</h2>${ib('close', 'x', 'Close', 'q')}</div>${html}`;
    box.className = cls; if (box.dataset.key !== key) { $('#sheet').innerHTML = full; box.dataset.key = key; box.scrollTop = 0; } else paint($('#sheet'), full);
    if (!box.open) box.showModal();
  } else { box.dataset.key = ''; if (box.open) box.close(); }
  art(); fitPage(); settle();
}
// Brings the hour that matters, or the chosen day's card, into view once per day shown.
let at = '';
function settle() {
  const s = $('#sched'), w = $('#wk'), key = U.view + U.pv + (w ? monday(U.sel) : U.sel); if (U.view !== 'plan') { at = ''; return; } if (at === key) return; at = key;
  if (s) { const f = s.querySelector('.nl,.blk'); s.scrollTop = f ? f.offsetTop - 70 : 100; }
  if (w && w.scrollWidth > w.clientWidth) { const e = w.children[(D(U.sel).getDay() + 6) % 7]; w.scrollLeft = e.offsetLeft - w.offsetLeft - 14; }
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
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !U.dlg) { e.preventDefault(); A.dlg('add'); } });
document.addEventListener('input', e => { const n = e.target.dataset?.i; if (n && n !== 'date') I[n](e.target.value); });
document.addEventListener('change', e => { if (e.target.dataset?.i === 'date') I.date(e.target.value); });
document.addEventListener('change', async e => {
  const to = e.target.dataset?.up, file = e.target.files?.[0]; if (!to || !file) return; e.target.value = '';
  if (!S.ready) return toast('Still opening your planner. Try again in a moment.');
  const pg = pageNow()?.id; toast('Adding your photo…');
  try {
    const p = await keepPhoto(file);
    if (to === 'vis') edit('vis-' + uid(), d => Object.assign(d, { kind: 'photo', text: '', made: Date.now() }, p));
    else if (S.docs[pg]) { const id = uid(); edit(pg, d => (d.stickers ??= []).push({ id, x: 500, y: 420, z: 420, r: 0, ...p })); U.stk = id; U.tool = 'type'; render(); }
    toast('Photo added');
  } catch (x) { toast(x?.message || 'The photo couldn’t be saved. Try again.'); }
});
document.addEventListener('submit', e => {
  const f = e.target; if (!f.dataset.f) return; e.preventDefault();
  for (const i of f.querySelectorAll('input[required]')) if (!i.value.trim()) { i.value = ''; i.reportValidity(); return; }
  const r = F[f.dataset.f](Object.fromEntries(new FormData(f)), f, e.submitter);
  if (r === true) { U.dlg = null; render(); } else if (typeof r === 'string' && r !== 'stay') f.querySelector('.err').textContent = r;
});
$('#dlg').addEventListener('close', () => { if ($('#toast').parentNode === $('#dlg')) document.body.append($('#toast')); if (U.dlg) { U.dlg = null; render(); } });
addEventListener('hashchange', () => { const v = location.hash.slice(1) || 'home'; if (PAGES[v]) { U.view = v; U.stk = ''; render(); } });
let drag = false;
const spin = e => { const r = $('#dial svg')?.getBoundingClientRect(); if (!r) return; const x = e.clientX - r.left - r.width / 2, y = r.top + r.height * 100 / 112 - e.clientY; let t = Math.atan2(Math.max(0, y), x); const v = Math.round((1 - t / Math.PI) * 24) / 2; if (v !== day(U.sel).sleep && editDay(d => d.sleep = v) === false) drag = false; };
document.addEventListener('pointerdown', e => { // A finger has to start on the moon, so scrolling past the dial never changes the hours.
  if (e.target.closest?.(e.pointerType === 'mouse' ? '#dial' : '.grip') && e.button === 0) { drag = true; spin(e); e.preventDefault(); } });
document.addEventListener('pointermove', e => { if (drag) spin(e); });
for (const x of ['pointerup', 'pointercancel']) document.addEventListener(x, () => { drag = false; });
// Journal: draw, erase, and drag stickers. Positions are kept in thousandths of the page width.
let ink = null, stk = null;
const at1000 = e => { const b = $('#paper').getBoundingClientRect(); return [Math.round((e.clientX - b.left) / b.width * 1000), Math.round((e.clientY - b.top) / b.width * 1000)]; };
document.addEventListener('pointerdown', e => {
  if (e.button !== 0) return; const st = e.target.closest?.('[data-st]');
  if (st) { const g = pageNow(), s = g.stickers.find(x => x.id === st.dataset.st), p = at1000(e); stk = { el: st, id: s.id, dx: num(s.x) - p[0], dy: num(s.y) - p[1] }; if (U.stk !== s.id) { U.stk = s.id; render(); stk.el = $(`[data-st="${s.id}"]`); } e.preventDefault(); return; }
  if (e.target.id !== 'ink' || !S.ready) return; e.preventDefault(); e.target.setPointerCapture?.(e.pointerId);
  ink = { id: e.pointerId, tool: U.tool, p: [at1000(e)], c: U.ink, w: U.tool === 'marker' ? 26 : phone() ? 7 : 4, gone: new Set() };
});
document.addEventListener('pointermove', e => {
  if (stk) { const p = at1000(e); stk.x = Math.max(0, Math.min(1000, p[0] + stk.dx)); stk.y = Math.max(0, p[1] + stk.dy); stk.el.style.left = stk.x / 10 + 'cqw'; stk.el.style.top = stk.y / 10 + 'cqw'; return; }
  if (!ink || e.pointerId !== ink.id) return; const [cv, c, u] = inkCtx(); if (!cv) return;
  for (const q of e.getCoalescedEvents?.() || [e]) {
    const p = at1000(q), l = ink.p.at(-1); if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 3) continue; ink.p.push(p);
    if (ink.tool === 'eraser') (pageNow().strokes || []).forEach((s, i) => { if (!ink.gone.has(i) && s.p.split(' ').some(z => { const [x, y] = z.split(','); return Math.hypot(x - p[0], y - p[1]) < 16 + s.w / 2; })) { ink.gone.add(i); inkKey = ''; const k = cv.width / cv.clientWidth; c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, cv.width, cv.height); pageNow().strokes.forEach((t, j) => ink.gone.has(j) || strokeOn(c, u, t)); } });
    else { c.save(); c.scale(u, u); c.strokeStyle = ink.c; c.globalAlpha = ink.w > 10 ? .16 : 1; c.lineWidth = ink.w; c.lineCap = ink.w > 10 ? 'butt' : 'round'; c.beginPath(); c.moveTo(...l); c.lineTo(...p); c.stroke(); c.restore(); }
  }
});
for (const x of ['pointerup', 'pointercancel']) document.addEventListener(x, e => {
  if (stk) { const { id, x: X, y: Y } = stk; stk = null; if (X != null) edit(pageNow().id, d => { const s = d.stickers.find(q => q.id === id); s.x = Math.round(X); s.y = Math.round(Y); }); return; }
  if (!ink || e.pointerId !== ink.id) return; const k = ink, g = pageNow(); ink = null; if (!g) return; inkKey = '';
  if (k.tool === 'eraser') { if (k.gone.size) edit(g.id, d => d.strokes = d.strokes.filter((_, i) => !k.gone.has(i))); return; }
  if (sum(g.strokes || [], s => s.p.length) + k.p.length * 8 > 180000) { toast('This page is full of drawing. Start a new page to keep going.'); render(); return; }
  edit(g.id, d => (d.strokes ??= []).push({ c: k.c, w: k.w, b: Math.max(...k.p.map(q => q[1])), p: k.p.map(q => q.join(',')).join(' ') }));
});
let keyed = false; addEventListener('keydown', e => { keyed = e.key === 'Tab'; }, true); addEventListener('pointerdown', () => { keyed = false; }, true);
const tip = $('#tip'), hint = e => { const t = e.target.closest?.('[data-tip]'); if (!t || (e.type === 'focusin' && (!keyed || !t.matches(':focus-visible')))) { tip.style.visibility = 'hidden'; return; } tip.textContent = t.dataset.tip; ($('#dlg').open ? $('#dlg') : document.body).append(tip); const r = t.getBoundingClientRect(), w = tip.offsetWidth, y = r.top - tip.offsetHeight - 8; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (y < 6 ? r.bottom + 8 : y) + 'px'; tip.style.visibility = 'visible'; };
document.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') hint(e); }); document.addEventListener('focusin', hint);
addEventListener('scroll', () => { tip.style.visibility = 'hidden'; }, true);
const fit = new ResizeObserver(() => { art(); fitPage(); }); fit.observe($('#view')); fit.observe($('#dlg'));
// A tab left open overnight moves on to the new day, and the garden light follows the clock.
const tock = () => { const t = today(); if (t !== U.now) { if (day(U.now).fstart) edit('day-' + U.now, d => { d.focus = num(d.focus) + Math.min(25, Math.floor((Date.now() - d.fstart) / 60000)); delete d.fstart; }); if (U.sel === U.now) U.sel = t; if (U.mon === U.now.slice(0, 7)) U.mon = t.slice(0, 7); U.now = t; render(); } else if (U.view === 'garden' && $('#sky') && $('#sky').dataset.d !== scene()) render(); };
setInterval(tock, 60000);
setInterval(() => { const l = S.ready ? focusLeft() : null; if (l == null) return; if (!l) { edit('day-' + U.now, d => { d.focus = num(d.focus) + 25; delete d.fstart; }); toast('25 minutes of focus done. Take a breath.'); } else if ($('#ftime')) $('#ftime').textContent = mmss(l); }, 1000);
setInterval(() => { if (S.ready && !U.dlg && U.sel === U.now && (U.view === 'home' || (U.view === 'plan' && U.pv === 'day'))) render(); }, 300000); document.addEventListener('visibilitychange', () => document.hidden ? flushAll() : tock());

/* ---------- start, and carry on where the page left off after an update ---------- */
let back = null;
const vals = () => [...document.querySelectorAll('#dlg input,#dlg textarea,#dlg select,form.add input,.addh input,.addg input,.adds input')].filter(e => e.id).map(e => [e.id, /radio|checkbox/.test(e.type) ? e.checked : e.value]);
function opened() {
  if (back) { Object.assign(U, back.U); U.tab = Object.fromEntries(Object.entries(TABS).map(([k, t]) => [k, t.includes(back.U.tab?.[k]) ? back.U.tab[k] : t[0]])); if (!PAGES[U.view]) U.view = 'home'; if (U.dlg && !DL[U.dlg[0]]) U.dlg = null; if (U.sel === U.now) U.sel = today(); U.now = today(); }
  render();
  back?.vals?.forEach(([id, v]) => { const e = document.getElementById(id); if (e) /radio|checkbox/.test(e.type) ? e.checked = v : e.value = v; }); back = null;
}
window.claude?.hot?.snapshot?.(() => ({ U: { ...U }, vals: vals() }));
const start = d => { if (d?.U) back = d; top(); connect(); };
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
