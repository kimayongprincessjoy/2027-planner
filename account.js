/* Accounts for the web version: log in, sign up, password reset, and saving to the person's own space in Firebase.
   The Claude version never loads this file; it uses the Claude sign-in instead. */
window.PlannerAccount = ({ h, done, choseLocal, waiting }) => {
  const C = window.PLANNER || {}, set = !!(C.apiKey && C.projectId), F = window.FB, on = set && !!F;
  const G = { page: 'in', email: '', name: '', err: '', wait: false, show: false }, gate = document.createElement('div');
  gate.id = 'gate';

  const app = on && F.initializeApp({ apiKey: C.apiKey, authDomain: C.authDomain, projectId: C.projectId, appId: C.appId });
  const auth = on && F.initializeAuth(app, { persistence: [F.indexedDBLocalPersistence, F.browserLocalPersistence] });
  // Entries stay out of the browser's storage, so nothing is left behind on a shared computer after logging out.
  const db = on && F.initializeFirestore(app, { localCache: F.memoryLocalCache() });

  const WRONG = 'That email and password don’t match. Check them, or reset your password.', CLOSED = 'Accounts aren’t fully switched on yet. The owner needs to finish the steps in SETUP.md.';
  const WHY = {
    'invalid-credential': WRONG, 'wrong-password': WRONG, 'user-not-found': WRONG, 'invalid-login-credentials': WRONG,
    'email-already-in-use': 'There is already an account with this email. Log in instead.',
    'weak-password': 'Choose a stronger password: at least 8 characters, and not a common one.', 'password-does-not-meet-requirements': 'Choose a stronger password, with a mix of letters, numbers and symbols.',
    'invalid-email': 'That email address doesn’t look right.', 'user-disabled': 'This account has been switched off by the planner’s owner.',
    'too-many-requests': 'Too many tries in a row. Wait a few minutes, then try again.', 'quota-exceeded': 'Too many emails were sent today. Try again tomorrow.',
    'admin-restricted-operation': 'New accounts are closed on this planner.', 'operation-not-allowed': CLOSED, 'configuration-not-found': CLOSED, 'api-key-not-valid.-please-pass-a-valid-api-key.': CLOSED, 'invalid-api-key': CLOSED,
    'network-request-failed': 'The planner’s accounts can’t be reached. Check your internet and try again.'
  };
  const why = e => WHY[String(e?.code || '').replace('auth/', '')] || 'Something went wrong. Wait a moment, then try again.';

  const field = (id, label, type, val, x) => `<label for="g-${id}">${label}<input id="g-${id}" name="${id}" type="${type}" value="${h(val)}" required ${x}></label>`;
  const pass = (label, ac) => `<label for="g-pass">${label}<span class="pw"><input id="g-pass" name="pass" type="${G.show ? 'text' : 'password'}" required ${ac === 'new-password' ? 'minlength="8"' : ''} maxlength="72" autocomplete="${ac}"><button type="button" data-g="show" aria-pressed="${G.show}">${G.show ? 'Hide' : 'Show'}</button></span></label>`;
  const go = t => `<button class="b p big-b" ${G.wait || !on ? 'disabled' : ''}>${G.wait ? 'One moment…' : t}</button>`;
  const mail = () => field('email', 'Email', 'email', G.email, 'autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"');
  const swap = (q, to, t) => `<p class="gs">${q} <button type="button" class="lk" data-g="${to}">${t}</button></p>`;
  const head = (t, sub) => `<div class="gh"><h1>${t}</h1><p>${sub}</p></div>`;
  const P = {
    in: () => `${head('Welcome back', 'Log in to open your planner.')}${says()}<form>${mail()}${pass('Password', 'current-password')}<button type="button" class="lk fg" data-g="forgot">Forgot your password?</button>${go('Log in')}</form>${swap('New to Planly?', 'up', 'Sign up')}`,
    up: () => `${head('Create your planner', 'It’s free, and each account opens only its own entries.')}${says()}<form>${field('name', 'What should we call you?', 'text', G.name, 'autocomplete="given-name" maxlength="40"')}${mail()}${pass('Password, at least 8 characters', 'new-password')}${go('Sign up')}</form>${swap('Already have an account?', 'in', 'Log in')}`,
    forgot: () => `${head('Reset your password', 'Enter your email and we’ll send you a link to choose a new one.')}${says()}<form>${mail()}${go('Send the link')}</form>${swap('Remembered it?', 'in', 'Back to log in')}`,
    sent: () => `${head('Check your email', `We sent a link to <b>${h(G.email)}</b> if it has an account here. Open it to choose a new password, then come back here and log in. If it isn’t there in a few minutes, look in your spam folder.`)}<button type="button" class="b" data-g="in">Back to log in</button>`
  };
  // Entries made in this browser without an account are offered to the account right after logging in.
  const says = () => { const n = waiting(); return `${on ? '' : '<p class="gn bad" role="alert">The log in couldn’t load. Check your internet, then refresh this page.</p>'}${n ? `<p class="gn">${n === 1 ? 'One entry is' : n + ' entries are'} saved in this browser without an account. Log in or sign up, then choose <b>Add them to my account</b>.</p>` : ''}${G.err ? `<p class="gn bad" role="alert">${h(G.err)}</p>` : ''}`; };
  // Color, kind, place across the panel and height, both in percent. Every stem starts below the edge.
  const BED = [['gold', 1, 3, 62], ['lavender', 3, 15, 84], ['rose', 0, 28, 66], ['teal', 0, 39, 50], ['coral', 2, 50, 92], ['sky', 1, 63, 68], ['rose', 3, 75, 88], ['lavender', 0, 87, 60], ['gold', 2, 97, 78]];
  gate.innerHTML = `<div class="gw"><div class="ga"><div class="gb"><img src="icon.svg" alt=""><b class="wm">Planly</b></div><div class="gm"><p class="gt">Your whole year, in one soft place.</p><p class="hand">Plan it. Write it. Watch it bloom.</p></div><div class="gf" aria-hidden="true">${BED.map(([c, k, x, y]) => `<span style="left:${x}%;height:${y}%">${flower(c, k, true, 'sway')}</span>`).join('')}</div></div><main class="gc"><div class="gi"></div></main></div>`;
  const form = gate.querySelector('.gi');
  function draw(focus) {
    const keep = Object.fromEntries([...form.querySelectorAll('input')].map(i => [i.id, i.value]));
    form.innerHTML = P[G.page]();
    for (const i of form.querySelectorAll('input')) if (keep[i.id]) i.value = keep[i.id];
    if (focus) form.querySelector(G.err && G.page === 'in' ? '#g-pass' : 'input,.b')?.focus({ preventScroll: true });
  }
  function open(page) { G.page = page || G.page; draw(); document.body.append(gate); document.body.dataset.gate = ''; }
  function close() { gate.remove(); delete document.body.dataset.gate; }
  const to = (p, x = {}) => { Object.assign(G, { page: p, err: '', wait: false, show: false }, x); gate.querySelectorAll('[name=pass]').forEach(i => i.value = ''); draw(true); };
  async function run(fn) { if (G.wait || !on) return; G.wait = true; G.err = ''; draw(); let e; try { await fn(); } catch (x) { e = x; } G.wait = false; if (e) G.err = why(e); if (gate.isConnected) draw(!!e); }

  let joining = false;
  const SEND = {
    in: v => F.signInWithEmailAndPassword(auth, v.email, v.pass),
    // Signing up also logs in, so the planner waits until the name is kept too.
    up: async v => { joining = true; try { const { user } = await F.createUserWithEmailAndPassword(auth, v.email, v.pass); await F.updateProfile(user, { displayName: v.name }).catch(() => {}); enter(user, v.name); } finally { joining = false; } },
    forgot: async v => { try { await F.sendPasswordResetEmail(auth, v.email); } catch (e) { if (e.code !== 'auth/user-not-found') throw e; } to('sent'); }
  };
  gate.addEventListener('submit', e => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); if (v.email != null) G.email = v.email = v.email.trim(); if (v.name != null) G.name = v.name = v.name.trim(); run(() => SEND[G.page](v)); });
  gate.addEventListener('click', e => {
    const g = e.target.closest('[data-g]')?.dataset.g; if (!g) return; const m = gate.querySelector('#g-email'); if (m) G.email = m.value.trim();
    if (g === 'show') { G.show = !G.show; draw(); gate.querySelector('#g-pass').focus(); }
    else to(g);
  });

  /* ---------- the person's own entries, in the shape the planner already saves to ----------
     Small entries share a document (days by month, the rest spread over eight), because the free plan counts every document opened.
     d: each entry as text. u: when it was last saved. */
  const spot = id => /^(page-|settings$)/.test(id) ? id : /^(day|month)-/.test(id) ? id.slice(0, id.startsWith('day') ? 11 : 10) : id.split('-')[0] + '-' + [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % 8;
  const WAIT = 'planner-2027-unsent', LOST = { code: 'unavailable' };
  function rows(uid) {
    const all = F.collection(db, 'users', uid, 'entries'), q = new Map(), sent = new Map(); let timer = 0, first = true, seen = {};
    // What hasn't reached the account yet is also noted in this browser, so closing the page early loses nothing.
    const stash = () => { try { const l = [...sent, ...q].map(([id, x]) => [id, x.d, x.at]); if (l.length) localStorage.setItem(WAIT, JSON.stringify({ uid, l })); else localStorage.removeItem(WAIT); } catch {} };
    function push() {
      clearTimeout(timer); timer = 0; const by = {};
      for (const [id, x] of q) { (by[spot(id)] ||= []).push([id, x]); sent.set(id, x); } q.clear();
      for (const [k, l] of Object.entries(by)) {
        const d = {}, u = {}; for (const [id, x] of l) { d[id] = x.d ? JSON.stringify(x.d) : F.deleteField(); u[id] = x.at; }
        const end = (ok, e) => { for (const [id, x] of l) { if (ok && sent.get(id) === x) sent.delete(id); ok ? x.ok() : x.no(e); } if (ok) stash(); };
        const late = setTimeout(() => end(false, LOST), 12000);
        F.setDoc(F.doc(all, k), { d, u }, { merge: true }).then(() => end(true), e => end(false, e)).finally(() => clearTimeout(late));
      }
    }
    const put = (id, d) => new Promise((ok, no) => { q.get(id)?.ok(); q.set(id, { d: d && structuredClone(d), ok, no, at: Date.now() }); stash(); if (document.hidden) push(); else timer ||= setTimeout(push, 40); });
    // Sends what an earlier visit couldn't, unless the entry was saved again somewhere else since.
    const resend = () => { let o; try { o = JSON.parse(localStorage.getItem(WAIT)); } catch {} if (o?.uid !== uid) return; for (const [id, d, at] of o.l) if (!(seen[id] >= at)) put(id, d).catch(() => {}); if (!q.size) stash(); };
    return {
      doc: id => ({ set: d => put(id, d), delete: () => put(id, null) }),
      onSnapshot(cb, fail) {
        F.onSnapshot(all, s => {
          if (first && s.metadata.fromCache) return; // nothing has arrived from the account yet
          const docs = []; seen = {};
          s.docs.forEach(b => { const { d = {}, u = {} } = b.data(); Object.assign(seen, u); for (const id in d) { const t = d[id]; docs.push({ id, data: () => JSON.parse(t) }); } });
          if (first) { first = false; resend(); for (const [id, x] of q) { const i = docs.findIndex(r => r.id === id); if (i >= 0) docs.splice(i, 1); if (x.d) docs.push({ id, data: () => structuredClone(x.d) }); } }
          cb({ docs, metadata: { fromCache: false } });
        }, fail);
      },
      refresh() {}, // changes from other devices arrive by themselves
      async done() { if (q.size) push(); for (let i = 0; i < 20 && sent.size; i++) await new Promise(r => setTimeout(r, 200)); try { localStorage.removeItem(WAIT); } catch {} }
    };
  }

  /* ---------- photos: kept beside the entries, since file storage needs a paid plan. A document holds up to 1 MB. ---------- */
  async function shrink(blob) {
    if (blob.size < 500000) return blob;
    const bmp = await createImageBitmap(blob), cv = document.createElement('canvas');
    for (const [max, q] of [[1500, .72], [1280, .7], [1000, .65], [800, .6]]) {
      const k = Math.min(1, max / Math.max(bmp.width, bmp.height)); cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k); cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
      blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', q)); if (blob.size < 500000) break;
    }
    return blob;
  }
  function files(uid) {
    const url = {}, at = id => F.doc(db, 'users', uid, 'photos', id), show = (id, b) => url[id] = URL.createObjectURL(b);
    return {
      url: id => url[id] || '',
      async sign(ids) {
        const need = [...new Set(ids)].filter(i => !(i in url)); need.forEach(i => url[i] = '');
        const got = await Promise.all(need.map(i => F.getDoc(at(i)).then(s => s.exists() && !!show(i, new Blob([s.data().b.toUint8Array()], { type: 'image/jpeg' })), () => { delete url[i]; })));
        return got.some(Boolean);
      },
      async put(blob) {
        const id = crypto.randomUUID(), b = await shrink(blob); let late;
        try { await Promise.race([F.setDoc(at(id), { b: F.Bytes.fromUint8Array(new Uint8Array(await b.arrayBuffer())), made: Date.now() }), new Promise((_, no) => late = setTimeout(no, 30000))]); }
        catch { throw new Error('The photo couldn’t be saved. Check your internet and try again.'); } finally { clearTimeout(late); }
        show(id, b); return { photo: id };
      },
      drop: id => { if (url[id]) URL.revokeObjectURL(url[id]); delete url[id]; return F.deleteDoc(at(id)); }
    };
  }

  /* ---------- who is here ---------- */
  let who = null, mine;
  function enter(u, name) { if (who) { if (u.uid !== who.uid) location.reload(); return; } who = u; mine = rows(u.uid); close(); done({ email: u.email, name: name || u.displayName || '', base: mine, files: files(u.uid) }); }
  return {
    on, open,
    async out() { await mine?.done(); who = null; await F.signOut(auth); location.reload(); },
    start() {
      if (!set) return choseLocal(); // a copy without its own Firebase project keeps entries in this browser
      if (!on) return open('in');
      let first = true;
      F.onAuthStateChanged(auth, u => {
        const start = first; first = false;
        if (joining) return;
        if (u) return enter(u);
        if (who) return location.reload(); // logged out in another tab
        if (start) open('in');
      });
    }
  };
};
