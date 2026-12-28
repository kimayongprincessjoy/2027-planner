/* Accounts for the web version: log in, sign up, password reset, and saving to the person's own rows.
   The Claude version never loads this file; it uses the Claude sign-in instead. */
window.PlannerAccount = ({ h, ic, done, choseLocal }) => {
  const C = window.PLANNER || {}, on = !!(C.url && C.key && window.supabase), here = location.origin === 'null' ? location.href.split('#')[0] : location.origin + location.pathname;
  const G = { page: 'in', email: '', name: '', msg: '', err: '', wait: false, show: false }, gate = document.createElement('div');
  gate.id = 'gate';

  // Links in emails come back with a problem in the address when they are old or already used.
  const back = new URLSearchParams(location.hash.slice(1)), recovering = back.get('type') === 'recovery';
  if (back.get('error_description')) { G.err = /expired|invalid/i.test(back.get('error_description')) ? 'That email link has expired or was already used. Log in, or ask for a new link.' : back.get('error_description'); history.replaceState(null, '', here + location.search); }

  // A small save still finishes when the tab closes right after it.
  const send = (u, o = {}) => fetch(u, { ...o, keepalive: document.hidden && typeof o.body === 'string' && o.method !== 'GET' && o.body.length < 50000 });
  const sb = on ? supabase.createClient(C.url, C.key, { auth: { flowType: 'implicit' }, global: { fetch: send } }) : null;

  const WHY = {
    invalid_credentials: 'That email and password don’t match. Check them, or reset your password.',
    email_not_confirmed: 'Your email isn’t confirmed yet. Open the link we sent you, then log in.',
    user_already_exists: 'There is already an account with this email. Log in instead.', email_exists: 'There is already an account with this email. Log in instead.',
    weak_password: 'Choose a stronger password: at least 8 characters, and not a common one.',
    same_password: 'That is your current password. Choose a new one.',
    email_address_invalid: 'That email address doesn’t look right.', validation_failed: 'That email address doesn’t look right.',
    email_address_not_authorized: 'This planner can only send emails to its owner for now, so this address can’t be confirmed.',
    over_email_send_rate_limit: 'Too many emails were sent in the last hour. Wait a while, then try again.', over_request_rate_limit: 'Too many tries in a row. Wait a few minutes, then try again.',
    signup_disabled: 'New accounts are closed on this planner.', session_not_found: 'That link has expired. Ask for a new one.', session_expired: 'That link has expired. Ask for a new one.'
  };
  const why = e => WHY[e?.code || (/invalid login/i.test(e?.message) ? 'invalid_credentials' : '')] || (/fetch|network|load failed/i.test(e?.message || '') || e?.status >= 500 || e?.status === 0 ? 'The planner’s database can’t be reached. Check your internet and try again.' : e?.message || 'Something went wrong. Try again.');

  const field = (id, label, type, val, x) => `<label for="g-${id}">${label}<input id="g-${id}" name="${id}" type="${type}" value="${h(val)}" required ${x}></label>`;
  const pass = (label, ac) => `<label for="g-pass">${label}<span class="pw"><input id="g-pass" name="pass" type="${G.show ? 'text' : 'password'}" required ${ac === 'new-password' ? 'minlength="8"' : ''} maxlength="72" autocomplete="${ac}"><button type="button" data-g="show" aria-pressed="${G.show}">${G.show ? 'Hide' : 'Show'}</button></span></label>`;
  const go = t => `<button class="b p big-b" ${G.wait || !on ? 'disabled' : ''}>${G.wait ? 'One moment…' : t}</button>`;
  const mail = () => field('email', 'Email', 'email', G.email, 'autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254"');
  const swap = p => `<div class="seg wide-seg" role="group" aria-label="Log in or sign up"><button type="button" data-g="in" aria-pressed="${p === 'in'}">Log in</button><button type="button" data-g="up" aria-pressed="${p === 'up'}">Sign up</button></div>`;
  const P = {
    in: () => `${swap('in')}<h1>Welcome back</h1><form>${mail()}${pass('Password', 'current-password')}${go('Log in')}</form><button type="button" class="lk" data-g="forgot">Forgot your password?</button>`,
    up: () => `${swap('up')}<h1>Make your planner</h1><form>${field('name', 'What should we call you?', 'text', G.name, 'autocomplete="given-name" maxlength="40"')}${mail()}${pass('Password, at least 8 characters', 'new-password')}${go('Sign up')}</form><p class="s">Each account opens only its own entries.</p>`,
    forgot: () => `<h1>Reset your password</h1><p class="s">Enter your email and we’ll send you a link to choose a new one.</p><form>${mail()}${go('Send the link')}</form><button type="button" class="lk" data-g="in">Back to log in</button>`,
    sent: () => `<h1>Check your email</h1><p>We sent a link to <b>${h(G.email)}</b> if it has an account here. Open it to choose a new password.</p><button type="button" class="b" data-g="in">Back to log in</button>`,
    confirm: () => `<h1>Check your email</h1><p>We sent a link to <b>${h(G.email)}</b>. Open it to finish signing up. If you already have an account, log in instead.</p><div class="row"><button type="button" class="b" data-g="in">Go to log in</button><button type="button" class="b" data-g="again" ${G.wait ? 'disabled' : ''}>Send it again</button></div>`,
    fresh: () => `<h1>Choose a new password</h1><form>${pass('New password, at least 8 characters', 'new-password')}${go('Save and open my planner')}</form>`
  };
  function draw(focus) {
    const keep = Object.fromEntries([...gate.querySelectorAll('input')].map(i => [i.id, i.value]));
    gate.innerHTML = `<div class="ga"><div class="gb"><img src="icon.svg" alt=""><b>My 2027</b></div><p class="gt">Your whole year, <br>in one soft place.</p><p class="hand">Plan it. Write it. Watch it bloom.</p><div class="gf" aria-hidden="true">${[['rose', 0], ['gold', 1], ['lavender', 3], ['coral', 2], ['sky', 1], ['rose', 3], ['teal', 0]].map(([c, k], i) => `<span style="margin-bottom:${[0, 18, 6, 26, 10, 22, 2][i]}px">${flower(c, k, true, 'sway')}</span>`).join('')}</div></div>
<main class="gc"><div class="gi">${on ? '' : `<p class="gn"><b>Accounts aren’t switched on yet.</b> The owner needs to finish the steps in SETUP.md first. Until then you can use the planner on this device.</p>`}${G.msg ? `<p class="gn ok" role="status">${h(G.msg)}</p>` : ''}${G.err ? `<p class="gn bad" role="alert">${h(G.err)}</p>` : ''}${P[G.page]()}${G.page === 'in' || G.page === 'up' ? `<p class="or"><span>or</span></p><button type="button" class="b" data-g="local">Use it on this device only</button>` : ''}</div></main>`;
    for (const i of gate.querySelectorAll('input')) if (keep[i.id]) i.value = keep[i.id];
    if (focus) gate.querySelector(G.err && G.page === 'in' ? '#g-pass' : 'input,.b')?.focus({ preventScroll: true });
  }
  function open(page) { G.page = page || G.page; draw(); document.body.append(gate); document.body.dataset.gate = ''; }
  function close() { gate.remove(); delete document.body.dataset.gate; }
  const to = (p, x = {}) => { Object.assign(G, { page: p, err: '', msg: '', wait: false, show: false }, x); gate.querySelectorAll('[name=pass]').forEach(i => i.value = ''); draw(true); };
  async function run(fn) { if (G.wait || !on) return; G.wait = true; G.err = G.msg = ''; draw(); let e; try { e = (await fn())?.error; } catch (x) { e = x; } G.wait = false; if (e) G.err = why(e); if (gate.isConnected) draw(!!e); }

  const SEND = {
    in: v => sb.auth.signInWithPassword({ email: v.email, password: v.pass }),
    up: async v => { const r = await sb.auth.signUp({ email: v.email, password: v.pass, options: { data: { name: v.name }, emailRedirectTo: here } }); if (!r.error && !r.data.session) to('confirm'); return r; },
    forgot: async v => { const r = await sb.auth.resetPasswordForEmail(v.email, { redirectTo: here }); if (!r.error) to('sent'); return r; },
    fresh: async v => { const r = await sb.auth.updateUser({ password: v.pass }); if (!r.error) enter(r.data.user); return r; }
  };
  gate.addEventListener('submit', e => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); if (v.email != null) G.email = v.email = v.email.trim(); if (v.name != null) G.name = v.name = v.name.trim(); run(() => SEND[G.page](v)); });
  gate.addEventListener('click', e => {
    const g = e.target.closest('[data-g]')?.dataset.g; if (!g) return; const m = gate.querySelector('#g-email'); if (m) G.email = m.value.trim();
    if (g === 'local') { close(); choseLocal(); } else if (g === 'show') { G.show = !G.show; draw(); gate.querySelector('#g-pass').focus(); }
    else if (g === 'again') run(async () => { const r = await sb.auth.resend({ type: 'signup', email: G.email, options: { emailRedirectTo: here } }); if (!r.error) G.msg = 'Sent again.'; return r; });
    else to(g);
  });

  /* ---------- the person's own rows, in the shape the planner already saves to ---------- */
  function rows(uid) {
    let cb, fail, writes = 0, first = true, timer = 0; const q = new Map(), T = () => sb.from('entries');
    async function pull() {
      const mark = writes, docs = [];
      for (let last = '';;) { // the database hands out at most 1,000 rows at a time
        const { data, error } = await T().select('id,data').gt('id', last).order('id').limit(1000);
        if (error) { if (first) fail(error); return; }
        docs.push(...data); if (!data.length) break; last = data.at(-1).id; if (data.length < 1000) break;
      }
      if (mark !== writes || q.size) return setTimeout(pull, 800); // something was saved meanwhile, so read again
      first = false; cb({ docs: docs.map(r => ({ id: r.id, data: () => r.data })), metadata: { fromCache: false } });
    }
    async function push() {
      timer = 0; const l = [...q]; q.clear(); writes++;
      const save = async a => {
        const up = a.filter(([, x]) => x.d), rm = a.filter(([, x]) => !x.d).map(([id]) => id);
        if (up.length) { const { error } = await T().upsert(up.map(([id, x]) => ({ user_id: uid, id, data: x.d, updated_at: new Date().toISOString() }))); if (error) throw error; }
        if (rm.length) { const { error } = await T().delete().in('id', rm); if (error) throw error; }
      };
      for (let i = 0; i < l.length; i += 100) {
        const part = l.slice(i, i + 100);
        try { await save(part); part.forEach(([, x]) => x.ok()); }
        catch (e) { if (part.length === 1) part[0][1].no(e); else for (const one of part) { try { await save([one]); one[1].ok(); } catch (e2) { one[1].no(e2); } } }
      }
      writes++;
    }
    const put = (id, d) => new Promise((ok, no) => { q.get(id)?.ok(); q.set(id, { d, ok, no }); if (document.hidden) { clearTimeout(timer); push(); } else timer ||= setTimeout(push, 40); });
    return { doc: id => ({ set: d => put(id, d), delete: () => put(id, null) }), onSnapshot(f, x) { cb = f; fail = x; pull(); }, refresh: () => { if (!first) pull(); } };
  }

  /* ---------- photos: private files, opened through links that expire ---------- */
  function files(uid) {
    const url = {}, B = sb.storage.from('photos'), path = id => `${uid}/${id}.jpg`;
    return {
      url: id => url[id] || '',
      async sign(ids) { const need = [...new Set(ids)].filter(i => !(i in url)); if (!need.length) return false; need.forEach(i => url[i] = ''); const { data } = await B.createSignedUrls(need.map(path), 604800); (data || []).forEach((x, i) => { if (x.signedUrl) url[need[i]] = x.signedUrl; else delete url[need[i]]; }); if (!data) need.forEach(i => delete url[i]); return !!data; },
      async put(blob) { const id = crypto.randomUUID(), { error } = await B.upload(path(id), blob, { contentType: 'image/jpeg', cacheControl: '31536000' }); if (error) throw new Error('The photo couldn’t be saved. Check your internet and try again.'); await this.sign([id]); return { photo: id }; },
      drop: id => B.remove([path(id)])
    };
  }

  /* ---------- who is here ---------- */
  let who = null;
  function enter(u) { if (who) { if (u.id !== who.id) location.reload(); return; } who = u; close(); done({ email: u.email, name: u.user_metadata?.name || '', base: rows(u.id), files: files(u.id) }); }
  return {
    on, open,
    async out() { who = null; await sb.auth.signOut({ scope: 'local' }); location.reload(); },
    start(local) {
      if (!on) return local ? choseLocal() : open('in');
      let first = true;
      // The library must finish this callback before it is asked for anything else.
      sb.auth.onAuthStateChange((ev, s) => setTimeout(() => {
        const start = first; first = false;
        if (ev === 'PASSWORD_RECOVERY' || (start && recovering && s)) return open('fresh');
        if (s) { if (G.page !== 'fresh' || !gate.isConnected) enter(s.user); return; }
        if (who) return location.reload(); // logged out in another tab
        if (start) local && !G.err ? choseLocal() : open('in');
      }));
    }
  };
};
