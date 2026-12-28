// Original artwork for the planner. Everything here is drawn in code.
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mix = (a, b, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

const COLORS = { lavender: '#8f6be0', rose: '#e4527f', gold: '#dd9a1c', teal: '#35a578', sky: '#3f8be0', coral: '#ee7a3b' };
const FLOWERS = ['Daisy', 'Star', 'Poppy', 'Tulip'];

document.getElementById('defs').innerHTML = Object.entries(COLORS).map(([n, c]) =>
  `<radialGradient id="g-${n}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset=".45" stop-color="${c}" stop-opacity=".24"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
   <linearGradient id="p-${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(c, '#ffffff', .5)}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('') +
  `<linearGradient id="stem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fbf95"/><stop offset="1" stop-color="#2f6a58"/></linearGradient>
   <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5e2fb"/><stop offset="1" stop-color="#3b86d6"/></linearGradient>
   <linearGradient id="coin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe6a3"/><stop offset="1" stop-color="#d1902f"/></linearGradient>
   <linearGradient id="limb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8fff4"/><stop offset="1" stop-color="#3aa3a8"/></linearGradient>
   <linearGradient id="lot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9e4"/><stop offset="1" stop-color="#d96a9b"/></linearGradient>
   <linearGradient id="dialg"><stop offset="0" stop-color="#8f7be0"/><stop offset="1" stop-color="#f7b3c4"/></linearGradient>
   <radialGradient id="moon" cx=".38" cy=".35"><stop offset="0" stop-color="#fffdf2"/><stop offset="1" stop-color="#d9cfee"/></radialGradient>`;

function flower(color, kind, open, cls = '') {
  const c = COLORS[color] ? color : 'rose', deep = mix(COLORS[c], '#5a1f4a', .35);
  const ring = (n, d, off) => Array.from({ length: n }, (_, i) => `<path d="${d}" transform="rotate(${i * 360 / n + off} 30 34)"/>`).join('');
  const heads = [
    `<g fill="${deep}">${ring(10, 'M30 34Q23 20 30 8Q37 20 30 34', 18)}</g><g fill="url(#p-${c})">${ring(10, 'M30 34Q24 21 30 11Q36 21 30 34', 0)}</g><circle cx="30" cy="34" r="6" fill="#ffe7a6"/><circle cx="30" cy="35.5" r="4" fill="#e9b04c"/>`,
    `<g fill="${deep}">${ring(5, 'M30 34Q18 22 30 6Q42 22 30 34', 36)}</g><g fill="url(#p-${c})">${ring(5, 'M30 34Q17 21 30 7Q43 21 30 34', 0)}</g><circle cx="30" cy="34" r="4" fill="#fff3c9"/>`,
    `<g fill="${deep}">${ring(4, 'M30 35Q11 27 20 12Q30 6 40 12Q49 27 30 35', 45)}</g><g fill="url(#p-${c})">${ring(4, 'M30 35Q13 26 22 14Q30 9 38 14Q47 26 30 35', 0)}</g><circle cx="30" cy="34" r="5.5" fill="#4b2347"/><circle cx="30" cy="34" r="2.6" fill="#ffe7a6"/>`,
    `<path fill="${deep}" d="M13 20Q22 26 30 10Q38 26 47 20Q50 48 30 50Q10 48 13 20"/><path fill="url(#p-${c})" d="M13 20Q28 30 30 50Q10 48 13 20M47 20Q32 30 30 50Q50 48 47 20"/><path fill="${mix(COLORS[c], '#ffffff', .35)}" d="M30 14Q41 34 30 50Q19 34 30 14"/>`];
  return `<svg class="fl ${cls} ${open ? '' : 'shut'}" viewBox="0 0 60 120" aria-hidden="true"><path d="M30 122Q26 90 30 44" fill="none" stroke="url(#stem)" stroke-width="2.6"/>
<path fill="#4f9478" d="M29 96Q12 92 9 76Q25 78 29 96"/><path fill="#6fb28d" d="M29 88Q44 84 49 68Q32 70 29 88"/>
<g class="bud"><path fill="url(#p-${c})" d="M30 24Q38 34 30 45Q22 34 30 24"/><path fill="#5da583" d="M23 36Q30 41 37 36Q37 47 30 48Q23 47 23 36"/></g>
<g class="bl"><circle cx="30" cy="34" r="34" fill="url(#g-${c})"/>${heads[kind % 4]}</g></svg>`;
}

const SKY = {
  dawn: { s: ['#4a4580', '#c77fa0', '#ffc6a6'], r: ['#a9759c', '#7b5685', '#4b3a63'], g: ['#33405a', '#1f2c40'], orb: '#ffe3b8', ox: .72, oy: .5, star: .25 },
  day: { s: ['#3f78b8', '#8fbfe2', '#fbe6da'], r: ['#93aecb', '#6f93a9', '#4a7480'], g: ['#3f7364', '#28544a'], orb: '#fffbe2', ox: .66, oy: .24, star: 0 },
  dusk: { s: ['#33265f', '#a94b7b', '#ffab74'], r: ['#8b4a7a', '#5d3566', '#38254c'], g: ['#2b2a47', '#1a1c32'], orb: '#ffd08a', ox: .7, oy: .56, star: .35 },
  night: { s: ['#12102a', '#2c2653', '#75548a'], r: ['#4d3d70', '#35294f', '#231c3b'], g: ['#1e2c3b', '#111a28'], orb: '#fff8ea', ox: .66, oy: .24, star: 1 } };

function drawScene(cv, mode) {
  const box = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), w = box.width, h = box.height;
  if (!w) return;
  cv.width = w * k; cv.height = h * k;
  const c = cv.getContext('2d'), P = SKY[mode], R = rng(27); c.scale(k, k);
  let g = c.createLinearGradient(0, 0, 0, h * .85); P.s.forEach((s, i) => g.addColorStop(i / 2, s)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { const x = R() * w, y = R() * h * .55, r = R(); c.globalAlpha = P.star * (.25 + r * .7); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, r > .93 ? 1.7 : .8, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  const small = w < 560, ox = w * (small ? .86 : P.ox), oy = h * (small ? .54 : P.oy), or = mode === 'night' ? 27 : 31;
  g = c.createRadialGradient(ox, oy, or * .6, ox, oy, or * 6); g.addColorStop(0, P.orb + 'aa'); g.addColorStop(.3, P.orb + '33'); g.addColorStop(1, P.orb + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = P.orb; c.beginPath(); c.arc(ox, oy, or, 0, 7); c.fill();
  if (mode === 'night') { c.save(); c.clip(); c.fillStyle = 'rgba(178,164,208,.42)'; [[-9, -7, 8], [8, 5, 10], [-6, 13, 5], [12, -13, 4]].forEach(([a, b, r]) => { c.beginPath(); c.arc(ox + a, oy + b, r, 0, 7); c.fill(); }); c.restore(); }
  // drifting cloud bands
  for (let i = 0; i < 7; i++) { const x = w * (.3 + R() * .75), y = h * (.12 + R() * .36), l = 90 + R() * 170; g = c.createRadialGradient(0, 0, 0, 0, 0, l); g.addColorStop(0, mode === 'day' ? '#ffffff66' : P.s[2] + '40'); g.addColorStop(1, P.s[2] + '00'); c.save(); c.translate(x, y); c.scale(1, .13); c.fillStyle = g; c.beginPath(); c.arc(0, 0, l, 0, 7); c.fill(); c.restore(); }
  // ridges
  P.r.forEach((col, i) => {
    const base = h * (.6 + i * .075), amp = h * (.15 - i * .035), f = 3 + i * 1.7, y = x => base - amp * (.5 + .5 * Math.sin(x / w * f * 2 + i * 2.1)) - amp * .35 * Math.sin(x / w * f * 5.3 + i);
    g = c.createLinearGradient(0, base - amp, 0, h * .9); g.addColorStop(0, col); g.addColorStop(1, mix(col, P.s[2], .3)); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 6; x += 6) c.lineTo(x, y(x)); c.lineTo(w, h); c.fill();
    if (i === 2) for (let x = 0; x < w; x += 7 + R() * 16) { const t = 9 + R() * 20, yy = y(x) + 4; c.fillStyle = mix(col, P.g[1], .45); c.beginPath(); c.moveTo(x, yy - t); c.quadraticCurveTo(x + t * .16, yy - t * .4, x + t * .3, yy); c.lineTo(x - t * .3, yy); c.quadraticCurveTo(x - t * .16, yy - t * .4, x, yy - t); c.fill(); }
  });
  // meadow
  g = c.createLinearGradient(0, h * .74, 0, h); g.addColorStop(0, P.g[0]); g.addColorStop(1, P.g[1]); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * .8); c.bezierCurveTo(w * .3, h * .72, w * .6, h * .86, w, h * .76); c.lineTo(w, h); c.fill();
  for (let i = 0; i < w * 1.1; i++) { const x = R() * w, d = R(), y = h * (.82 + d * .2), l = 7 + d * 24; c.strokeStyle = mix(P.g[0], mode === 'day' ? '#a5d59a' : '#7a86b8', R() * .42); c.globalAlpha = .75; c.lineWidth = .7 + d; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2, y - l * .6, x + (R() - .4) * 11, y - l); c.stroke(); }
  for (let i = 0; i < w / 9; i++) { const x = R() * w, y = h * (.83 + R() * .16), col = R() > .4 ? '#a58be0' : '#e79bbd'; for (let j = 0; j < 7; j++) { c.globalAlpha = .75 - j * .06; c.fillStyle = mix(col, '#ffffff', j * .06); c.beginPath(); c.arc(x + Math.sin(j) * 1.3, y - 9 - j * 3.1, 2.3 - j * .2, 0, 7); c.fill(); } }
  if (mode === 'night' || mode === 'dusk') for (let i = 0; i < 26; i++) { const x = R() * w, y = h * (.55 + R() * .4); g = c.createRadialGradient(x, y, 0, x, y, 8); g.addColorStop(0, '#fff0b0'); g.addColorStop(.25, '#ffe08a88'); g.addColorStop(1, '#ffe08a00'); c.globalAlpha = .4 + R() * .6; c.fillStyle = g; c.fillRect(x - 8, y - 8, 16, 16); }
  c.globalAlpha = 1;
}

// The growth tree fills out with level: more boughs, then more blossom.
function drawTree(cv, level) {
  const box = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1);
  if (!box.width) return;
  cv.width = box.width * k; cv.height = box.height * k;
  const c = cv.getContext('2d'), R = rng(2027), grow = 1 - Math.exp(-level / 22);
  let g = c.createLinearGradient(0, 0, 0, cv.height); g.addColorStop(0, '#15122b'); g.addColorStop(1, '#2a1c3b'); c.fillStyle = g; c.fillRect(0, 0, cv.width, cv.height);
  const sc = Math.min(cv.width / 400, cv.height / 290); c.translate(cv.width / 2, cv.height / 2); c.scale(sc, sc); c.translate(-200, -150);
  for (let i = 0; i < 70; i++) { c.globalAlpha = .2 + R() * .6; c.fillStyle = '#fff'; c.beginPath(); c.arc(-200 + R() * 800, -40 + R() * 260, R() * 1.1, 0, 7); c.fill(); }
  c.globalAlpha = 1;
  g = c.createRadialGradient(200, 115, 10, 200, 115, 210); g.addColorStop(0, '#f59ab855'); g.addColorStop(.5, '#b79cf522'); g.addColorStop(1, '#b79cf500'); c.fillStyle = g; c.fillRect(-300, -200, 1000, 700);
  // island
  const ell = (x, y, a, b, f) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); };
  ell(200, 268, 122, 13, '#0e0b1d'); g = c.createLinearGradient(0, 238, 0, 272); g.addColorStop(0, '#5d8a63'); g.addColorStop(1, '#263a3a'); ell(200, 256, 112, 17, g);
  for (let i = 0; i < 420; i++) { const a = R() * 6.28, q = Math.sqrt(R()); ell(200 + Math.cos(a) * 108 * q, 253 + Math.sin(a) * 14 * q, 1 + R() * 2.4, .8 + R(), mix('#3f6b53', '#a8cf8b', R())); }
  [[118, 256, 15, 9], [138, 262, 10, 6], [282, 258, 17, 9], [262, 264, 9, 5]].forEach(([x, y, a, b]) => { g = c.createLinearGradient(x, y - b, x, y + b); g.addColorStop(0, '#a99bbb'); g.addColorStop(1, '#3d3450'); ell(x, y, a, b, g); });
  // wood: tapered curves, dark side then lit side
  const wood = (p, a, b) => { const [x0, y0, x1, y1, x2, y2, x3, y3] = p; for (let s = 0; s < 3; s++) { for (let i = 0; i <= 46; i++) { const t = i / 46, u = 1 - t, x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3, r = a + (b - a) * t; c.fillStyle = ['#3d2230', '#7d4c40', '#d99a63'][s]; c.beginPath(); c.arc(x + [0, r * .16, r * .42][s], y - [0, r * .08, r * .2][s], r * [1, .74, .24][s], 0, 7); c.fill(); } } };
  const th = .5 + .5 * grow;
  [[186, 246, 170, 246, 158, 252, 142, 258], [204, 248, 222, 246, 236, 252, 258, 257], [194, 250, 186, 256, 182, 262, 176, 266], [202, 250, 208, 258, 214, 262, 222, 265]].forEach(p => wood(p, 8 * th, 1.5));
  const pads = [[196, 62, 50, 23], [142, 92, 45, 20], [256, 86, 47, 21], [92, 128, 40, 17], [310, 122, 42, 17], [216, 108, 38, 16], [60, 154, 27, 11], [346, 152, 28, 11], [160, 132, 30, 13], [270, 146, 30, 12], [226, 40, 30, 13]];
  const n = Math.max(3, Math.round(3 + (pads.length - 3) * Math.min(1, grow * 1.35)));
  const limbs = [[204, 158, 214, 128, 192, 100, 196, 70], [202, 160, 188, 134, 162, 122, 142, 98], [204, 156, 224, 132, 244, 116, 256, 92], [194, 172, 160, 150, 124, 152, 92, 134], [208, 166, 246, 144, 284, 146, 310, 128], [206, 150, 210, 136, 214, 124, 216, 114], [120, 146, 98, 144, 78, 150, 62, 157], [282, 142, 306, 136, 328, 146, 344, 155], [186, 158, 178, 148, 168, 140, 160, 136], [232, 152, 246, 148, 258, 148, 270, 149], [200, 90, 206, 70, 216, 54, 226, 44]];
  for (let i = n - 1; i >= 0; i--) wood(limbs[i], (i < 5 ? 7 : 4) * th, 1.6);
  wood([192, 252, 168, 216, 232, 202, 204, 156], 17 * th, 9 * th);
  // foliage
  const bloom = (x, y, r, col, dim) => { c.fillStyle = mix(col, '#2b1740', dim); const a = R() * 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.cos(a + i * 1.257) * r * .62, y + Math.sin(a + i * 1.257) * r * .62, r * .5, 0, 7); c.fill(); } c.fillStyle = mix('#fff1c4', '#8a4a6a', dim); c.beginPath(); c.arc(x, y, r * .26, 0, 7); c.fill(); };
  const size = .66 + .34 * grow, blossom = .25 + .75 * grow;
  for (let i = n - 1; i >= 0; i--) {
    const [px, py, a, b] = pads[i], N = Math.round(a * b * .2);
    const pts = Array.from({ length: N }, () => { const t = R() * 6.28, q = Math.sqrt(R()); return [Math.cos(t) * a * q * size, Math.sin(t) * b * q * size]; }).sort((p, q) => q[1] - p[1]);
    pts.forEach(([x, y]) => { const lit = .5 - y / (b * size) * .5, dim = Math.max(0, .5 - lit * .62); if (R() < blossom) bloom(px + x, py + y - b * .2, 3.1 + R() * 2.3, mix('#b58cf0', '#ffb7a2', Math.min(1, Math.max(0, (px + x - 60) / 290 + (R() - .5) * .3))), dim); else { c.save(); c.translate(px + x, py + y); c.rotate(R() * 6); ell(0, 0, 4.4, 1.9, mix('#8fc79a', '#1f3b40', dim + .1)); c.restore(); } });
  }
  for (let i = 0; i < 40 * grow + 4; i++) { c.globalAlpha = .85; ell(110 + R() * 180, 248 + R() * 17, 2.2, 1.1, R() > .5 ? '#f7b3c4' : '#c8acf5'); }
  for (let i = 0; i < 9; i++) { const x = 104 + i * 23 + R() * 8, y = 262 + R() * 5; for (let j = 0; j < 6; j++) ell(x + Math.sin(j * 1.4), y - 4 - j * 3, 1.9 - j * .2, 1.7, mix('#8c6fd1', '#d9c5ff', j / 6)); }
  for (let i = 0; i < 26 * grow + 5; i++) { const x = 40 + R() * 320, y = 30 + R() * 210; g = c.createRadialGradient(x, y, 0, x, y, 6); g.addColorStop(0, '#fff2bd'); g.addColorStop(.3, '#ffd98a77'); g.addColorStop(1, '#ffd98a00'); c.globalAlpha = .3 + R() * .7; c.fillStyle = g; c.fillRect(x - 6, y - 6, 12, 12); }
}

const glassArt = f => `<svg viewBox="0 0 120 140" aria-hidden="true"><defs><clipPath id="gl"><path d="M22 16L31 124Q32 130 38 130H82Q88 130 89 124L98 16Z"/></clipPath></defs>
<ellipse cx="60" cy="133" rx="44" ry="5" fill="#000" opacity=".28"/><path d="M18 10L28 126Q29 134 38 134H82Q91 134 92 126L102 10Z" fill="#cfe9ff" opacity=".13"/>
<g clip-path="url(#gl)"><g class="lvl" style="transform:translateY(${(1 - f) * 112}px)"><path d="M0 24Q30 17 60 24T120 24V160H0Z" fill="url(#water)"/><path d="M0 24Q30 30 60 24T120 24Q90 15 60 20T0 24" fill="#dcf5ff" opacity=".75"/>
<g fill="#eafaff" opacity=".5"><rect x="37" y="28" width="19" height="19" rx="4" transform="rotate(14 46 37)"/><rect x="61" y="31" width="18" height="18" rx="4" transform="rotate(-18 70 40)"/></g><g fill="#fff" opacity=".6"><circle cx="44" cy="72" r="2.4"/><circle cx="74" cy="88" r="1.8"/><circle cx="58" cy="104" r="2.6"/><circle cx="67" cy="62" r="1.5"/></g></g></g>
<path d="M18 10L28 126Q29 134 38 134H82Q91 134 92 126L102 10" fill="none" stroke="#e3f3ff" stroke-opacity=".65" stroke-width="2"/><ellipse cx="60" cy="10" rx="42" ry="5" fill="none" stroke="#e3f3ff" stroke-opacity=".75" stroke-width="2"/><path d="M29 24L36 112" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/></svg>`;

const dialPt = v => { const a = Math.PI * (1 - v / 12); return [100 + 78 * Math.cos(a), 100 - 78 * Math.sin(a)]; };
const dialArt = (v, goal) => { const [x, y] = dialPt(v), [gx, gy] = dialPt(goal), [ix, iy] = [100 + (gx - 100) * .8, 100 + (gy - 100) * .8]; return `<svg viewBox="0 0 200 112" aria-hidden="true"><path d="M22 100A78 78 0 0 1 178 100" fill="none" stroke="var(--bg2)" stroke-width="13" stroke-linecap="round"/>${v > 0 ? `<path d="M22 100A78 78 0 0 1 ${x} ${y}" fill="none" stroke="url(#dialg)" stroke-width="13" stroke-linecap="round"/>` : ''}<path d="M${ix} ${iy}L${100 + (gx - 100) * .88} ${100 + (gy - 100) * .88}" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="19" fill="#d9cfee" opacity=".2"/><circle cx="${x}" cy="${y}" r="12.5" fill="url(#moon)"/><circle cx="${x + 3}" cy="${y + 3}" r="3" fill="#b8a9d4" opacity=".6"/><circle cx="${x - 4}" cy="${y - 2}" r="2" fill="#b8a9d4" opacity=".5"/></svg>`; };

function jarArt(p) {
  const R = rng(9), rows = 9, total = Math.round(Math.min(1, p) * 36), coins = [];
  for (let i = 0; i < total; i++) { const col = i % 4, row = Math.floor(i / 4); coins.push([31 + col * 13 + (R() - .5) * 5 + (row % 2 ? 2 : -2), 112 - row * 8.2 + R() * 2]); }
  return `<svg viewBox="0 0 100 130" aria-hidden="true"><ellipse cx="50" cy="122" rx="38" ry="5" fill="#000" opacity=".3"/><path d="M26 22Q26 32 18 37Q10 42 10 54V106Q10 120 24 120H76Q90 120 90 106V54Q90 42 82 37Q74 32 74 22Z" fill="#9fd9ea" opacity=".14"/>
${coins.map(([x, y]) => `<g><ellipse cx="${x}" cy="${y + 2.2}" rx="8.6" ry="4.2" fill="#8f5a1c"/><ellipse cx="${x}" cy="${y}" rx="8.6" ry="4.2" fill="url(#coin)"/><ellipse cx="${x}" cy="${y}" rx="5" ry="2.2" fill="none" stroke="#b67a26" stroke-width=".9"/></g>`).join('')}
<path d="M26 22Q26 32 18 37Q10 42 10 54V106Q10 120 24 120H76Q90 120 90 106V54Q90 42 82 37Q74 32 74 22" fill="none" stroke="#c9eef5" stroke-opacity=".75" stroke-width="2"/><rect x="22" y="13" width="56" height="10" rx="5" fill="#c9eef5" fill-opacity=".22" stroke="#c9eef5" stroke-opacity=".8" stroke-width="1.6"/><path d="M18 54V96" stroke="#fff" stroke-opacity=".5" stroke-width="3.5" stroke-linecap="round"/>
<path d="M24 29Q50 38 76 29" fill="none" stroke="#f7b3c4" stroke-width="2"/><path d="M74 30L78 42" stroke="#f7b3c4" stroke-width="1.4"/><path d="M79 40l2.6 5.4 6 .8-4.4 4.1 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9-4.4-4.1 6-.8Z" fill="#ffd277"/></svg>`;
}

const RUN = { head: [122, 40], neck: [114, 58], hip: [96, 106], e1: [134, 84], h1: [152, 68], e2: [82, 74], h2: [66, 96], k1: [128, 122], f1: [116, 158], t1: [128, 162], k2: [82, 142], f2: [48, 146], t2: [42, 158] };
function runnerArt(p) {
  const line = (...n) => 'M' + n.map(q => RUN[q].join(' ')).join('L'), len = 2 * Math.PI * 92;
  const limbs = [['neck', 'e2', 'h2'], ['hip', 'k2', 'f2', 't2'], ['neck', 'hip'], ['hip', 'k1', 'f1', 't1'], ['neck', 'e1', 'h1']], w = [8, 11, 17, 12, 8];
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="#ffc9d6" stroke-opacity=".2" stroke-width="5"/><circle cx="100" cy="100" r="92" fill="none" stroke="#ffc9d6" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Math.min(1, p) * len} ${len}" transform="rotate(-90 100 100)" ${p > 0 ? '' : 'opacity="0"'} style="transition:stroke-dasharray .6s"/>
<g fill="none" stroke="#ffc9d6" stroke-linecap="round"><path d="M22 84H56M16 106H48M30 126H60" stroke-opacity=".4" stroke-width="2"/><path d="M60 176H150" stroke-opacity=".25" stroke-width="3"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${limbs.map((l, i) => `<path d="${line(...l)}" stroke="#ffc9d6" stroke-opacity=".13" stroke-width="${w[i] + 9}"/>`).join('')}${limbs.map((l, i) => `<path d="${line(...l)}" stroke="${i < 2 ? '#d9869c' : '#fff1f4'}" stroke-width="${w[i]}"/>`).join('')}<path d="M114 33Q92 26 80 40Q90 36 96 42Q104 44 114 46" fill="#f3b75a" stroke="none"/></g>
<circle cx="122" cy="40" r="11.5" fill="#ffe4d6"/><path d="M111 40Q109 27 122 27Q132 27 134 36Q122 32 118 44Q113 46 111 40" fill="#f3b75a"/>
<path d="${limbs.map(l => line(...l)).join('')}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1"/>${Object.entries(RUN).filter(([n]) => n !== 'head').map(([, [x, y]]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".22"/><circle cx="${x}" cy="${y}" r="2.1" fill="#fff"/>`).join('')}</svg>`;
}

const lotusArt = f => { const o = .35 + .65 * f, P = 'M100 116Q74 78 100 34Q126 78 100 116'; const ring = (a, s, op) => a.map(d => `<g class="pt" style="transform-origin:100px 116px;transform:rotate(${d * o}deg) scale(${s})"><path d="${P}" fill="url(#lot)" stroke="#fff" stroke-opacity=".35" opacity="${op}"/></g>`).join(''); return `<svg viewBox="0 0 200 150" aria-hidden="true"><circle cx="100" cy="86" r="${46 + 26 * f}" fill="url(#g-rose)"/><ellipse cx="100" cy="126" rx="78" ry="9" fill="#24506a" opacity=".7"/><ellipse cx="100" cy="124" rx="50" ry="5" fill="#5fb7c4" opacity=".35"/>${ring([-78, 78], .86, .8)}${ring([-54, 54], .95, .88)}${ring([-28, 28], 1, .94)}${ring([0], .98, 1)}<circle cx="100" cy="104" r="${4 + 4 * f}" fill="#ffe7a6"/></svg>`; };

function dishArt(slot) {
  const R = rng({ breakfast: 5, lunch: 8, dinner: 12, snack: 21 }[slot]), pile = (n, x, y, r, f) => Array.from({ length: n }, () => { const a = R() * 6.28, q = Math.sqrt(R()) * r; return f(x + Math.cos(a) * q, y + Math.sin(a) * q); }).join('');
  const dot = (x, y, r, a, b) => `<circle cx="${x + 1}" cy="${y + 2}" r="${r}" fill="#000" opacity=".2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .35}" fill="${b}"/>`;
  const berry = (x, y) => dot(x, y, 6, '#43508f', '#8f9fe0');
  const straw = (x, y, d) => `<g transform="translate(${x} ${y}) rotate(${d})"><path d="M0 14Q-14 2 -9 -8Q0 -13 9 -8Q14 2 0 14" fill="#d93f4c"/><path d="M0 9Q-7 1 -4 -5Q0 -7 4 -5Q7 1 0 9" fill="#f9a9a2"/></g>`;
  const leaf = (x, y, d, s = 1, a = '#5f9f52') => `<g transform="translate(${x} ${y}) rotate(${d}) scale(${s})"><path d="M0 0Q-9 -13 0 -27Q9 -13 0 0" fill="${a}"/><path d="M0 -2V-23" stroke="#cfe6ad" stroke-width="1"/></g>`;
  const inside = {
    breakfast: `<circle cx="115" cy="100" r="60" fill="#ead6b3"/>${pile(120, 115, 100, 56, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.2" transform="rotate(${R() * 180} ${x} ${y})" fill="${mix('#f6e9cd', '#cfae7b', R())}"/>`)}${[[92, 78, 20], [112, 70, -10], [98, 100, 70]].map(a => straw(...a)).join('')}${[[136, 88], [148, 98], [138, 104], [126, 118], [150, 112]].map(a => berry(...a)).join('')}${[[86, 126], [102, 134], [118, 138]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#f7e3a0" stroke="#dcb95e" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="3" fill="#e3c67a"/>`).join('')}${leaf(120, 82, 30, .7)}`,
    lunch: `<circle cx="115" cy="100" r="60" fill="#3f6d3c"/>${pile(46, 115, 100, 52, (x, y) => leaf(x, y, R() * 360, .7, mix('#3f7a3d', '#9cc56b', R())))}${pile(17, 145, 84, 21, (x, y) => dot(x, y, 5.5, '#d8a251', '#f3d393'))}<g transform="rotate(-24 88 86)">${[0, 1, 2, 3, 4].map(i => `<path d="M${70 + i * 8} 64Q${88 + i * 8} 84 ${70 + i * 8} 108Q${77 + i * 8} 86 ${70 + i * 8} 64" fill="#d6e28e" stroke="#7da644" stroke-width="2"/>`).join('')}</g>${pile(7, 120, 134, 17, (x, y) => dot(x, y, 7, '#de4b3f', '#ffb19a'))}${pile(26, 100, 122, 12, (x, y) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#f4e6c6"/>`)}`,
    dinner: `${[...Array(7)].map((_, i) => `<g transform="translate(${136 + i * 5} ${82 + i * 7}) rotate(${52 + i * 3})"><path d="M-3 -34Q0 -38 3 -34L2 30H-2Z" fill="${i % 2 ? '#e58a3d' : '#6f9f4d'}"/><path d="M-3 -34Q0 -42 3 -34" fill="#4e7d3c"/></g>`).join('')}${[[78, 74], [94, 64], [80, 92], [110, 60], [98, 80]].map(([x, y]) => `<ellipse cx="${x + 1}" cy="${y + 2}" rx="11" ry="9" fill="#000" opacity=".2"/><ellipse cx="${x}" cy="${y}" rx="11" ry="9" fill="#dcae57"/><ellipse cx="${x - 2}" cy="${y - 2}" rx="6" ry="4" fill="#f6dc97"/>`).join('')}<g transform="rotate(-16 108 116)"><rect x="71" y="99" width="70" height="36" rx="15" fill="#000" opacity=".25"/><rect x="70" y="95" width="70" height="36" rx="15" fill="#e8845a"/><g stroke="#ffc4a0" stroke-width="2.4" fill="none">${[82, 94, 106, 118, 129].map(x => `<path d="M${x} 97Q${x - 7} 112 ${x + 1} 129"/>`).join('')}</g></g>${leaf(112, 120, 60, .7)}${leaf(100, 122, -30, .6)}<circle cx="146" cy="128" r="12" fill="#f7dd6b" stroke="#fff3bb" stroke-width="2.5"/>`,
    snack: `<path d="M115 48Q160 46 168 88Q178 134 134 150Q84 160 66 122Q50 62 115 48" fill="#fffaf2"/><path d="M88 86Q112 64 140 84Q154 104 128 118Q102 122 104 104" fill="none" stroke="#e9dccb" stroke-width="6" stroke-linecap="round"/>${[[126, 76, 40], [142, 88, 80], [110, 74, 0]].map(([x, y, d]) => `<g transform="translate(${x} ${y}) rotate(${d})"><path d="M-14 0Q0 -22 14 0Q0 -6 -14 0" fill="#f7a14e"/><path d="M-14 0Q0 -22 14 0" fill="none" stroke="#e0603e" stroke-width="3"/></g>`).join('')}${straw(94, 100, 20)}${straw(136, 114, -40)}${[[110, 110], [122, 104], [118, 122], [104, 126], [88, 120]].map(a => berry(...a)).join('')}${pile(24, 114, 104, 44, (x, y) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.8" fill="#8fae58" transform="rotate(${R() * 90} ${x} ${y})"/>`)}${leaf(100, 88, -20, .8)}` }[slot];
  const cloth = { breakfast: '#6e4a5b', lunch: '#4b4f73', dinner: '#5b3b40', snack: '#6a5478' }[slot];
  return `<svg class="dish" viewBox="0 0 230 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="230" height="200" fill="${cloth}"/><path d="M-10 150Q60 120 90 210H-10M240 40Q180 40 200 -10H240" fill="#fff" opacity=".07"/><ellipse cx="121" cy="110" rx="88" ry="85" fill="#000" opacity=".28"/><circle cx="115" cy="100" r="85" fill="#e9dde0"/><circle cx="115" cy="100" r="81" fill="#fbf4f1"/><circle cx="115" cy="100" r="66" fill="#eadfdf"/><circle cx="116" cy="102" r="63" fill="${slot === 'snack' || slot === 'dinner' ? '#f8efec' : '#d8c8c8'}"/>${inside}</svg>`;
}

const coverArt = (col, seed) => { const c = COLORS[col] || COLORS.lavender, R = rng(seed), d = mix(c, '#22102a', .62); return `<svg viewBox="0 0 100 147" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="147" fill="${d}"/><circle cx="${50 + R() * 30}" cy="${88 + R() * 16}" r="25" fill="${mix(c, '#ffffff', .25)}" opacity=".85"/><path d="M0 ${104 + R() * 10}Q30 ${78 + R() * 16} 58 106T100 100V147H0Z" fill="${mix(c, '#22102a', .35)}"/><path d="M0 ${122 + R() * 6}Q40 104 100 126V147H0Z" fill="${mix(c, '#22102a', .75)}"/>${Array.from({ length: 14 }, () => `<circle cx="${10 + R() * 88}" cy="${R() * 90}" r="${.4 + R() * .6}" fill="#fff" opacity=".6"/>`).join('')}<rect width="7" height="147" fill="#000" opacity=".28"/><rect x="7" width="1" height="147" fill="#fff" opacity=".3"/></svg>`; };

const bookArt = `<svg viewBox="0 0 200 130" aria-hidden="true"><circle cx="100" cy="60" r="60" fill="url(#g-gold)"/><path d="M20 98Q60 84 100 102Q140 84 180 98V40Q140 26 100 44Q60 26 20 40Z" fill="#b79cf5"/><path d="M27 91Q62 78 100 96V44Q62 26 27 38Z" fill="#fdf3dc"/><path d="M173 91Q138 78 100 96V44Q138 26 173 38Z" fill="#f0dfbd"/><g stroke="#cbb28a" stroke-width="2" fill="none"><path d="M38 50Q64 44 90 56M38 61Q64 55 90 67M38 72Q64 66 90 78M162 50Q136 44 110 56M162 61Q136 55 110 67"/></g></svg>`;
const calArt = `<svg viewBox="0 0 200 130" aria-hidden="true"><circle cx="100" cy="64" r="62" fill="url(#g-sky)"/><rect x="50" y="24" width="100" height="90" rx="12" fill="#fdf3f1"/><path d="M50 46V36Q50 24 62 24H138Q150 24 150 36V46Z" fill="#f59ab8"/><g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M76 18V32M124 18V32"/></g>${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${60 + c * 17}" y="${55 + r * 18}" width="12" height="12" rx="3.5" fill="${r === 1 && c === 2 ? '#b79cf5' : r * c % 3 === 1 ? '#f8c9d6' : '#eadfe6'}"/>`).join('')).join('')}</svg>`;

/* stickers for the journal */
const STICK = (() => {
  const w = (b, s, v = '0 0 100 100') => `<svg viewBox="${v}" aria-hidden="true">${s}</svg>`, edge = 'stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"';
  const petals = (n, d, f) => Array.from({ length: n }, (_, i) => `<path d="${d}" fill="${f}" ${edge} transform="rotate(${i * 360 / n} 50 50)"/>`).join('');
  const star = (r, q) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, l = i % 2 ? q : r; return (50 + l * Math.cos(a)).toFixed(1) + ' ' + (52 + l * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
  const tag = (t, f, c) => w(0, `<rect x="4" y="6" width="152" height="48" rx="24" fill="${f}" ${edge}/><text x="80" y="40" text-anchor="middle" font-family="Caveat,cursive" font-weight="700" font-size="31" fill="${c}">${t}</text>`, '0 0 160 60');
  const strip = (f, g, d) => w(0, `<path d="M4 4L10 9 4 14 10 19 4 24 10 29 4 34H196L190 29 196 24 190 19 196 14 190 9 196 4Z" fill="${f}" opacity=".88"/>${Array.from({ length: 13 }, (_, i) => d(18 + i * 13.6)).join('')}`, '0 0 200 38');
  return {
    heart: w(0, `<path d="M50 86Q10 58 12 33A20 20 0 0 1 50 26A20 20 0 0 1 88 33Q90 58 50 86Z" fill="#c22a4d" ${edge}/><path d="M24 36Q26 26 35 26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`),
    star: w(0, `<path d="${star(42, 19)}" fill="#f1b53a" ${edge}/>`),
    flower: w(0, petals(6, 'M50 50Q32 30 50 8Q68 30 50 50', '#f08bab') + '<circle cx="50" cy="50" r="12" fill="#f7cf6b"/>'),
    daisy: w(0, petals(10, 'M50 50Q41 28 50 10Q59 28 50 50', '#fdeef1').replaceAll('stroke="#fff"', 'stroke="#e9c3cd"').replaceAll('stroke-width="5"', 'stroke-width="2"') + '<circle cx="50" cy="50" r="11" fill="#eeb23c"/>'),
    cherries: w(0, `<path d="M34 64Q40 30 66 14Q66 40 66 60" fill="none" stroke="#fff" stroke-width="10"/><circle cx="32" cy="70" r="18" fill="#b81d3f" ${edge}/><circle cx="67" cy="68" r="18" fill="#d5355b" ${edge}/><path d="M34 54Q40 30 66 14Q66 34 67 52" fill="none" stroke="#4f8a4c" stroke-width="4"/><path d="M66 14Q84 8 92 22Q76 30 66 14" fill="#6fae62"/><path d="M24 64q2-6 7-7M60 62q2-6 7-7" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".7"/>`),
    bow: w(0, `<path d="M46 50L30 88L42 82L50 58L58 82L70 88L54 50Z" fill="#c93a5e" ${edge}/><path d="M50 46Q20 14 10 30Q4 48 14 60Q26 66 50 46Q80 14 90 30Q96 48 86 60Q74 66 50 46" fill="#e4527f" ${edge}/><rect x="41" y="37" width="18" height="19" rx="7" fill="#a8193d"/>`),
    coffee: w(0, `<path d="M18 40H72V62A24 24 0 0 1 48 86H42A24 24 0 0 1 18 62Z" fill="#fff6ee" stroke="#8a5a3c" stroke-width="4"/><path d="M72 46Q90 44 88 58Q86 70 69 68" fill="none" stroke="#8a5a3c" stroke-width="5"/><path d="M20 42H70V50Q45 58 20 50Z" fill="#8a5a3c"/><path d="M34 30Q28 22 35 14M50 30Q44 22 51 14" stroke="#c9a48e" stroke-width="4" fill="none" stroke-linecap="round"/>`),
    sun: w(0, Array.from({ length: 10 }, (_, i) => `<path d="M50 6V20" stroke="#f1b53a" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 36} 50 50)"/>`).join('') + '<circle cx="50" cy="50" r="23" fill="#f7c95a"/><path d="M42 52q8 8 16 0M42 45h.1M58 45h.1" stroke="#8a5a1c" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    moon: w(0, `<path d="M66 82A36 36 0 1 1 58 14A29 29 0 0 0 66 82Z" fill="#8f7be0" ${edge}/><path d="M76 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#f1b53a"/>`),
    cloud: w(0, `<path d="M26 74A17 17 0 0 1 24 40A24 24 0 0 1 70 36A19 19 0 0 1 76 74Z" fill="#cfe3f8" stroke="#8db8e6" stroke-width="3"/>`),
    leaf: w(0, `<path d="M18 84Q10 26 84 14Q90 78 32 74" fill="#5fae7c" ${edge}/><path d="M16 88Q36 50 66 32" stroke="#2f6f4c" stroke-width="4" fill="none" stroke-linecap="round"/>`),
    candle: w(0, `<path d="M50 8Q64 24 50 36Q36 24 50 8" fill="#f1b53a"/><rect x="34" y="40" width="32" height="48" rx="6" fill="#f6b9c8" ${edge}/><path d="M50 40V33" stroke="#5b2a37" stroke-width="3"/><path d="M34 52Q42 60 50 52T66 52" stroke="#fff" stroke-width="3" fill="none"/>`),
    sparkles: w(0, `<path d="M42 14l8 24 24 8-24 8-8 24-8-24-24-8 24-8zM78 62l4 11 11 4-11 4-4 11-4-11-11-4 11-4zM78 10l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#e4527f"/>`),
    tick: w(0, `<circle cx="50" cy="50" r="36" fill="#35a578" ${edge}/><path d="M33 51l12 12 23-25" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    yay: tag('yay!', '#e4527f', '#fff'), proud: tag('so proud', '#fbe08f', '#5a3a08'), calm: tag('stay calm', '#cdeedd', '#1d4f39'), love: tag('with love', '#a8193d', '#fff'),
    'tape stripes': strip('#f3a9bb', 0, x => `<path d="M${x} 4l-8 30h5l8-30z" fill="#e4869f"/>`),
    'tape dots': strip('#f8dfa0', 0, x => `<circle cx="${x}" cy="19" r="4" fill="#fff"/>`),
    'tape checks': strip('#b9e2cf', 0, x => `<path d="M${x} 4v30" stroke="#8fcdb0" stroke-width="5"/>`)
  };
})();
