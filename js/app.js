(() => {
'use strict';
/* ================= helpers ================= */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} } };
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const G = !RM && window.gsap ? window.gsap : null;
if (G && window.ScrollTrigger) G.registerPlugin(ScrollTrigger);
if (!G) document.documentElement.classList.add('noanim');
const pad = n => String(n).padStart(2, '0');
const mins = t => { const m = t.match(/(\d+)h(\d*)/); return m ? +m[1] * 60 + (+m[2] || 0) : 0 };
const rnd = (a, b) => a + Math.random() * (b - a);
const ICON = {
  walk: '<path d="M13 4a1.5 1.5 0 1 0 0-.01M9 21l2-6 3 3v4M14 18l-1-5 2-4 3 3 2 1M11 15l-2-3 2-4"/>',
  bike: '<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17 9 9h5l4.5 8M9 9 7.5 6H5M14 9l1.5-3H18"/>',
  car: '<path d="M5 17h14M3 17v-4l2-5h14l2 5v4M3 13h18"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  nav: '<path d="M3 11 21 3l-8 18-2-8-8-2z"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>', left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>',
  bowl: '<path d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', here: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/>',
  rain: '<path d="M7 18l-1 3M12 18l-1 3M17 18l-1 3M17.5 15a4.5 4.5 0 0 0-1-8.9A6 6 0 0 0 5 8.5 3.5 3.5 0 0 0 6.5 15z"/>',
};
const LF = window.L;
const ic = k => `<svg class="ic" viewBox="0 0 24 24">${ICON[k]}</svg>`;

/* ================= data model ================= */
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r; const h = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)) };
const hop = (fk, tk) => {
  if (!fk || !tk || fk === tk) return null;
  const km = hav(P[fk].ll, P[tk].ll) * 1.3;
  if (km < .2) return { mode: 'here', km, min: 1, gm: 'walking', label: 'Ngay cạnh', cost: '' };
  if (km <= 1.4) return { mode: 'walk', km, min: Math.max(3, Math.round(km / 4.6 * 60)), gm: 'walking', label: 'Đi bộ', cost: 'Miễn phí' };
  if (km > 45) return { mode: 'train', km, min: 135, gm: 'transit', label: 'Tàu / xe khách', cost: '100–150k' };
  if (km > 16) return { mode: 'car', km, min: Math.round(km / 32 * 60 + 8), gm: 'driving', label: 'Grab ô tô / xe buýt', cost: '~' + Math.round((km * 9.5) / 10) * 10 + 'k ô tô' };
  return { mode: 'bike', km, min: Math.round(km / 20 * 60 + 4), gm: 'driving', label: 'Grab bike', cost: '~' + Math.max(15, Math.round((13 + Math.max(0, km - 2) * 4.6) / 5) * 5) + 'k' };
};
const fmtMin = m => m >= 90 ? `${Math.floor(m / 60)} giờ ${m % 60 ? pad(m % 60) : ''}`.trim() : `${m} phút`;
const fmtKm = km => km < 1 ? Math.round(km * 1000 / 50) * 50 + ' m' : km.toFixed(km < 10 ? 1 : 0).replace('.', ',') + ' km';
const mealLab = t => { const m = mins(t); return m < 600 ? 'Bữa sáng' : m < 900 ? 'Bữa trưa' : 'Bữa tối' };
const ITEMS = [];
D.forEach((day, d) => day.items.forEach(([t, title, cost, note, alt, pk, kind, from], i) => {
  const prev = i ? day.items[i - 1][5] : HOME;
  const fk = kind === 'move' ? from : prev;
  const gal = []; const add = k => k && k !== HOME && (P[k].img || []).forEach(x => IMG[x] && !gal.includes(x) && gal.push(x));
  if (kind === 'move') { add(pk); add(from); if (!gal.length) add('pholo') } else add(pk), !gal.length && P[pk].img.forEach(x => IMG[x] && gal.push(x));
  const photos = gal.flatMap(k => IMG[k]);
  const h = hop(fk, pk); if (h && (d === 1 || d === 2) && h.mode === 'bike') { h.label = 'Xe máy thuê'; h.cost = '' }
  const ak = kind === 'move' && pk === HOME ? fk : pk;
  ITEMS.push({ g: ITEMS.length, d, i, t, title, cost, note, alt, pk, kind: kind || 'see', fk, hop: h, photos, ab: (typeof ABOUT !== 'undefined' ? ABOUT : {})[ak] || null });
}));
const byDay = D.map((_, d) => ITEMS.filter(x => x.d === d));

/* ================= FX: bursts on a global canvas ================= */
const fx = $('#fx'), fc = fx.getContext('2d'); let parts = [], fxRaf = 0, DPR = Math.min(2, devicePixelRatio || 1);
const fxSize = () => { fx.width = innerWidth * DPR; fx.height = innerHeight * DPR; fc.setTransform(DPR, 0, 0, DPR, 0, 0) };
fxSize(); addEventListener('resize', fxSize);
const PAL = ['#f3d38c', '#d6a84f', '#e04a35', '#b3261e', '#fff3d6', '#e5b443'];
function burst(x, y, o = {}) {
  if (RM) return;
  const n = o.n || 46, pw = o.power || 9;
  parts.push({ ring: 1, x, y, r: 4, life: 1, c: o.ring || '#f3d38c' });
  for (let k = 0; k < n; k++) {
    const a = Math.random() * Math.PI * 2, v = rnd(.3, 1) * pw;
    const petal = Math.random() < (o.petals ?? .35);
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 2), life: 1, dec: rnd(.012, .025), s: petal ? rnd(5, 9) : rnd(1.5, 3.2), c: PAL[k % PAL.length], petal, rot: rnd(0, 6), vr: rnd(-.2, .2) });
  }
  if (!fxRaf) fxRaf = requestAnimationFrame(fxLoop);
}
function fxLoop() {
  fc.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => p.life > 0);
  for (const p of parts) {
    if (p.ring) { p.r += 9 * p.life + 2; p.life -= .045; fc.globalAlpha = Math.max(0, p.life) * .8; fc.strokeStyle = p.c; fc.lineWidth = 3 * p.life; fc.beginPath(); fc.arc(p.x, p.y, p.r, 0, 7); fc.stroke(); continue }
    p.vx *= .965; p.vy = p.vy * .965 + (p.petal ? .07 : .16); p.x += p.vx; p.y += p.vy; p.life -= p.dec; p.rot += p.vr;
    fc.globalAlpha = Math.max(0, p.life); fc.fillStyle = p.c;
    if (p.petal) { fc.save(); fc.translate(p.x, p.y); fc.rotate(p.rot); fc.beginPath(); fc.ellipse(0, 0, p.s, p.s * .45, 0, 0, 7); fc.fill(); fc.restore() }
    else { fc.beginPath(); fc.arc(p.x, p.y, p.s, 0, 7); fc.fill() }
  }
  fc.globalAlpha = 1;
  fxRaf = parts.length ? requestAnimationFrame(fxLoop) : (fc.clearRect(0, 0, innerWidth, innerHeight), 0);
}
const burstEl = (el, o) => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, o) };

/* ================= render: marquee, pills, days, stats, prep ================= */
const FOOD = ['Phở cuốn', 'Bún chả', 'Bánh cuốn', 'Cà phê trứng', 'Chả cá', 'Cơm lam', 'Bánh mì', 'Kem Tràng Tiền', 'Bún đậu', 'Cà phê đường tàu', 'Cơm cháy', 'Bún riêu'];
$('#mq').innerHTML = [0, 1].map(() => FOOD.map(f => `<span>${esc(f)}<b>✦</b></span>`).join('')).join('');

const pills = $('#pills'), ind = $('#ind');
pills.insertAdjacentHTML('beforeend', D.map((d, i) => `<button class="pill" data-d="${i}"><b>${pad(i + 1)}</b>${esc(d.name.split(' ').pop())}</button>`).join(''));
$('#mapDays').innerHTML = D.map((d, i) => `<button data-d="${i}">${pad(i + 1)} · ${esc(d.name.split(' ').pop())}</button>`).join('');
const pb = $$('.pill');

const thumb = it => it.photos[0] ? `<img src="${esc(it.photos[0][0])}" alt="" loading="lazy" decoding="async">${it.photos.length > 1 ? `<span class="cnt">${it.photos.length} ảnh</span>` : ''}` : '';
const hopTxt = h => !h ? '' : h.mode === 'here' ? `<span class="hop">${ic('here')}Ngay cạnh điểm trước</span>` : `<span class="hop">${ic(h.mode)}${fmtMin(h.min)} · ${fmtKm(h.km)}</span>`;
$('#days').innerHTML = D.map((day, d) => `
<section class="day" id="ngay-${d + 1}" data-d="${d}">
  <div class="dh"><div class="dn" data-n="${pad(d + 1)}">${pad(d + 1)}</div><small>Ngày ${d + 1}</small><h2>${esc(day.name)}</h2><p>${esc(day.theme)}</p></div>
  ${d === 3 ? `<div class="expo"><b>Triển lãm Quốc phòng quốc tế 2026 · sân bay Gia Lâm</b><p>Người dân vào xem thứ Bảy 12/12 (13h–17h) và Chủ nhật 13/12 (9h–15h). Đăng ký trước tại <a href="https://vietnamdefence.vdi.org.vn" target="_blank" rel="noopener">vietnamdefence.vdi.org.vn</a>, mang CCCD.</p></div>` : ''}
  <div class="list"><span class="fill"></span>
  ${byDay[d].map(it => `
    <div class="it ${it.kind}${it.alt ? ' has-alt' : ''}" data-g="${it.g}">
      <div class="tm">${esc(it.t)}</div><div class="dot"></div>
      <button class="cd" data-g="${it.g}" aria-label="Xem chi tiết: ${esc(it.title)}">
        <span class="glare"></span>
        <span class="th">${thumb(it)}</span>
        <span class="tx">
          <span class="tg">${it.kind === 'meal' ? ic('bowl') + mealLab(it.t) : it.kind === 'move' ? ic('route') + 'Di chuyển' : ic('eye') + 'Tham quan'}</span>
          <h3>${esc(it.title)}</h3>
          ${it.ab ? `<span class="sb">${esc(it.ab.sub)}</span>` : ''}
          ${it.note ? `<p class="nt">${esc(it.note)}</p>` : ''}
          ${it.alt ? `<span class="alt"><span><p>${ic('rain')} Nếu mưa: ${esc(it.alt)}</p></span></span>` : ''}
          <span class="mt"><span class="pr">${esc(it.cost)}</span>${it.kind === 'move' ? '' : hopTxt(it.hop)}</span>
        </span>
        <span class="go">${ic('arrow')}</span>
      </button>
    </div>`).join('')}
  </div>
  ${day.note ? `<p class="dnote">${ic('rain')} ${esc(day.note)}</p>` : ''}
</section>`).join('');
$$('.alt').forEach(a => a.style.display = 'grid'); $$('.alt>span').forEach(s => s.style.overflow = 'hidden');

const sights = ITEMS.filter(x => x.kind === 'see').length, meals = ITEMS.filter(x => x.kind === 'meal').length;
const kmTotal = Math.round(ITEMS.reduce((s, x) => s + (x.hop ? x.hop.km : 0), 0));
$('#stats').innerHTML = [[6, 'ngày trên đường'], [sights, 'điểm tham quan'], [meals, 'bữa ăn đặc sản'], [kmTotal, 'km di chuyển']].map(([v, l]) => `<div class="st"><b data-v="${v}">${v}</b><span>${l}</span></div>`).join('');

$('#prep').innerHTML = `<div class="budget"><div><h3>Sổ chi tiêu dự kiến</h3>${BUDGET.map(([a, b, v]) => `<div class="bl"><span>${esc(a)}</span><b>${esc(b)}</b><i><u data-w="${v / Math.max(...BUDGET.map(x => x[2])) * 100}"></u></i></div>`).join('')}</div><div class="tot"><small>Tổng cộng</small><b>3,2–3,7<span style="font-size:.4em;color:var(--gold2)"> triệu</span></b><span>Chưa gồm phòng và vé máy bay</span></div></div>`;

/* ================= hero: title split, sky canvas, time ================= */
const graphemes = s => window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];
const split = el => { const txt = el.textContent.normalize('NFC'); el.innerHTML = graphemes(txt).map(c => c === ' ' ? ' ' : `<span class="ch">${esc(c)}</span>`).join('') };
split($('#title .t1')); split($('#title em'));
$('#ticks').innerHTML = Array.from({ length: 12 }, (_, i) => `<line y1="-50" y2="-44" stroke="#f3d38c" stroke-width="${i % 3 ? 1.5 : 3}" transform="rotate(${i * 30})"/>`).join('');

const hero = $('#hero'), sky = $('#skycv'), sc = sky.getContext('2d');
let W = 0, H = 0, heroOn = true, night = 0, rainy = false;
const skySize = () => { const r = hero.getBoundingClientRect(); W = r.width; H = r.height; sky.width = W * DPR; sky.height = H * DPR; sc.setTransform(DPR, 0, 0, DPR, 0, 0) };
skySize(); addEventListener('resize', skySize);
const stars = Array.from({ length: 140 }, () => ({ x: Math.random(), y: Math.random() * .6, r: rnd(.4, 1.6), p: rnd(0, 6) }));
const lanterns = Array.from({ length: 16 }, () => ({ x: Math.random(), y: rnd(.2, 1.3), v: rnd(.00035, .0009), s: rnd(8, 16), p: rnd(0, 6), c: Math.random() < .7 ? '#e04a35' : '#e5b443' }));
let rockets = [], sparks = [], drops = [];
const launch = (tx, ty, big) => rockets.push({ x: tx + rnd(-60, 60), y: H * .78, tx, ty, t: 0, big, c: PAL[Math.floor(Math.random() * PAL.length)] });
const explode = r => {
  const n = r.big ? 130 : 80, pw = r.big ? 6.5 : 4.6, c2 = PAL[Math.floor(Math.random() * PAL.length)];
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + rnd(0, .1), v = pw * (k % 2 ? 1 : .62) * rnd(.85, 1.1); sparks.push({ x: r.tx, y: r.ty, px: r.tx, py: r.ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, dec: rnd(.008, .014), c: k % 2 ? r.c : c2 }) }
};
let lastT = 0, nextFw = 2500;
function skyLoop(ts) {
  requestAnimationFrame(skyLoop);
  if (!heroOn || document.hidden) return;
  const dt = Math.min(50, ts - lastT || 16); lastT = ts;
  sc.clearRect(0, 0, W, H);
  // stars
  if (night > 0) { sc.fillStyle = '#fff6dc'; for (const s of stars) { sc.globalAlpha = night * (.45 + .55 * Math.sin(ts / 700 + s.p) ** 2); sc.beginPath(); sc.arc(s.x * W, s.y * H, s.r, 0, 7); sc.fill() } }
  // lanterns
  for (const l of lanterns) {
    l.y -= l.v * dt; if (l.y < -.1) { l.y = rnd(1.05, 1.3); l.x = Math.random() }
    const x = l.x * W + Math.sin(ts / 1400 + l.p) * 18, y = l.y * H, a = (.35 + .65 * night) * Math.min(1, (1.1 - l.y) * 3) * Math.min(1, l.y * 6);
    if (a <= 0) continue;
    sc.globalAlpha = a * .5; const g = sc.createRadialGradient(x, y, 0, x, y, l.s * 3.2); g.addColorStop(0, '#ffcf6a'); g.addColorStop(1, 'rgba(255,207,106,0)'); sc.fillStyle = g; sc.beginPath(); sc.arc(x, y, l.s * 3.2, 0, 7); sc.fill();
    sc.globalAlpha = a; sc.fillStyle = l.c; sc.beginPath(); sc.ellipse(x, y, l.s * .75, l.s, 0, 0, 7); sc.fill();
    sc.fillStyle = '#ffe3a0'; sc.globalAlpha = a * .7; sc.fillRect(x - l.s * .4, y - l.s * 1.08, l.s * .8, l.s * .22); sc.fillRect(x - l.s * .4, y + l.s * .86, l.s * .8, l.s * .22);
  }
  // fireworks
  nextFw -= dt; if (nextFw < 0 && !rainy) { launch(rnd(.15, .85) * W, rnd(.12, .4) * H, Math.random() < .3); nextFw = rnd(2200, 5200) / (1 + night) }
  sc.globalCompositeOperation = 'lighter';
  rockets = rockets.filter(r => { r.t += dt / 900; const k = Math.min(1, r.t), e = 1 - (1 - k) ** 3, x = r.x + (r.tx - r.x) * e, y = r.y + (r.ty - r.y) * e; sc.globalAlpha = 1; sc.fillStyle = '#fff3d6'; sc.beginPath(); sc.arc(x, y, 2.2, 0, 7); sc.fill(); sc.globalAlpha = .4; sc.beginPath(); sc.arc(x, y + 8, 1.4, 0, 7); sc.fill(); if (k >= 1) { explode(r); return false } return true });
  sc.lineCap = 'round';
  sparks = sparks.filter(p => { p.px = p.x; p.py = p.y; p.vx *= .975; p.vy = p.vy * .975 + .045; p.x += p.vx * dt / 16; p.y += p.vy * dt / 16; p.life -= p.dec * dt / 16; if (p.life <= 0) return false; sc.globalAlpha = p.life; sc.strokeStyle = p.c; sc.lineWidth = 2.2 * p.life + .4; sc.beginPath(); sc.moveTo(p.px - p.vx * 2, p.py - p.vy * 2); sc.lineTo(p.x, p.y); sc.stroke(); return true });
  sc.globalCompositeOperation = 'source-over';
  // rain
  if (rainy) { sc.globalAlpha = .55; sc.strokeStyle = '#cfe0f2'; sc.lineWidth = 1.1; sc.beginPath(); for (const d of drops) { sc.moveTo(d.x, d.y); sc.lineTo(d.x - d.l * .25, d.y + d.l); d.y += d.v * dt / 16; d.x -= d.v * .25 * dt / 16; if (d.y > H) { d.y = -20; d.x = Math.random() * W * 1.2 } } sc.stroke() }
  sc.globalAlpha = 1;
}
requestAnimationFrame(skyLoop);
new IntersectionObserver(([e]) => heroOn = e.isIntersecting).observe(hero);
hero.addEventListener('click', e => { if (e.target.closest('a,button,.chip')) return; const r = hero.getBoundingClientRect(); launch(e.clientX - r.left, Math.min(e.clientY - r.top, H * .55), true) });

/* ---- Hà Nội real time: sky colour, sun, clock, "now" ---- */
const WD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const hnNow = () => { const n = new Date(); return new Date(n.getTime() + (n.getTimezoneOffset() + 420) * 60000) };
const mix = (a, b, t) => { const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = p(a), B2 = p(b); return '#' + A.map((v, i) => pad(Math.round(v + (B2[i] - v) * t).toString(16))).join('') };
const SK = [[0, '#0d0b1a', '#2a2036'], [5, '#1f1a33', '#5a4456'], [6, '#7a5a6a', '#e7a979'], [7.5, '#9c7b6a', '#efc996'], [11, '#a5876c', '#e8cfa2'], [16, '#9a7a62', '#e9c38e'], [17.3, '#7c4b4a', '#e88f5e'], [18.3, '#3c2a45', '#a5545a'], [19.5, '#171328', '#3d2c44'], [24, '#0d0b1a', '#2a2036']];
const skyAt = h => { let i = 0; while (SK[i + 1][0] <= h) i++; const [h0, a0, b0] = SK[i], [h1, a1, b1] = SK[i + 1], t = (h - h0) / (h1 - h0); return [mix(a0, a1, t), mix(b0, b1, t)] };
const start = new Date('2026-12-09T13:00:00+07:00'), end = new Date('2026-12-14T07:00:00+07:00');
const dur = ms => { const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (d ? d + ' ngày ' : '') + pad(h) + ':' + pad(m) + ':' + pad(x) };
let lastMin = -1;
function tick() {
  const now = new Date(), t = hnNow(), Hh = t.getHours(), M = t.getMinutes(), S = t.getSeconds(), hf = Hh + M / 60 + S / 3600;
  $('#dig').textContent = `${pad(Hh)}:${pad(M)}:${pad(S)}`;
  $('#hh').setAttribute('transform', `rotate(${(Hh % 12 + M / 60) * 30})`); $('#mh').setAttribute('transform', `rotate(${(M + S / 60) * 6})`); $('#sh').setAttribute('transform', `rotate(${S * 6})`);
  if (M !== lastMin) {
    lastMin = M;
    $('#date').textContent = `${WD[t.getDay()]}, ${t.getDate()}/${t.getMonth() + 1}/${t.getFullYear()} · giờ Hà Nội`;
    const [a, b] = skyAt(hf); hero.style.setProperty('--sky1', a); hero.style.setProperty('--sky2', b);
    night = hf < 5.3 || hf >= 18.6 ? 1 : hf < 6.3 ? (6.3 - hf) : hf > 17.6 ? (hf - 17.6) : 0;
    hero.classList.toggle('night', night > .4);
    const sp = (hf - 6) / 12, sun = $('#sun'); sun.style.left = (8 + sp * 84) + '%'; sun.style.top = (58 - Math.sin(Math.PI * Math.min(1, Math.max(0, sp))) * 42) + '%'; sun.style.opacity = hf > 6 && hf < 18 ? 1 : 0;
  }
  $$('.it.cur').forEach(x => x.classList.remove('cur'));
  const nw = $('#now');
  if (now < start) nw.innerHTML = `Còn <span class="cnt">${dur(start - now)}</span> là tới Hà Nội`;
  else if (now < end) {
    const ds = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`, di = D.findIndex(d => d.date === ds), m = Hh * 60 + M;
    const k = di < 0 ? -1 : ITEMS.findIndex(x => x.d === di && mins(x.t) > m), nextI = k >= 0 ? k : ITEMS.findIndex(x => x.d > di), curI = nextI > 0 ? nextI - 1 : nextI < 0 ? ITEMS.length - 1 : -1;
    const cur = curI >= 0 && ITEMS[curI].d === di ? ITEMS[curI] : null;
    if (cur) $(`.it[data-g="${cur.g}"]`).classList.add('cur');
    let s = cur ? `Bây giờ: <b>${esc(cur.title)}</b>` : 'Đang trong chuyến đi';
    const nx = nextI >= 0 ? ITEMS[nextI] : null;
    if (nx) { const m2 = mins(nx.t), tg = new Date(`${D[nx.d].date}T${pad(Math.floor(m2 / 60))}:${pad(m2 % 60)}:00+07:00`); s += `<br>Tiếp: ${esc(nx.t)} · ${esc(nx.title)} · <span class="cnt">${dur(Math.max(0, tg - now))}</span>` }
    nw.innerHTML = s;
  } else nw.textContent = 'Chuyến đi đã khép lại. Hẹn Hà Nội lần sau.';
}
tick(); setInterval(tick, 1000);

/* ================= rain toggle ================= */
const tog = $('#tog');
const setRain = (v, ev) => {
  rainy = v; document.body.classList.toggle('rainy', v); tog.setAttribute('aria-pressed', v); store.set('hn-rain', v);
  drops = v ? Array.from({ length: Math.round(W / 4) }, () => ({ x: Math.random() * W, y: Math.random() * H, l: rnd(10, 22), v: rnd(9, 16) })) : [];
  if (ev) burstEl(tog, { n: 30, power: 6, ring: v ? '#9cc3ec' : '#f3d38c' });
};
tog.onclick = e => setRain(!rainy, e);
if (store.get('hn-rain', false)) setRain(true);

/* ================= day pills + scroll spy ================= */
let curDay = -1;
const setPill = i => { pb.forEach((b, j) => b.classList.toggle('on', j === i)); const b = pb[i]; ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft - 4}px)`; pills.scrollTo({ left: b.offsetLeft - 40, behavior: 'smooth' }) };
const setDay = i => { if (i === curDay) return; curDay = i; setPill(i); showMapDay(i) };
pb.forEach((b, i) => b.onclick = e => { burstEl(b, { n: 16, power: 4 }); $('#ngay-' + (i + 1)).scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }) });
const secs = $$('.day'), fills = secs.map(s => s.querySelector('.fill'));
let sTick = false;
const onScroll = () => {
  sTick = false; const mid = innerHeight * .5; let k = 0;
  secs.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < mid) k = i; const l = s.querySelector('.list').getBoundingClientRect(); fills[i].style.height = Math.max(0, Math.min(l.height - 24, mid - l.top)) + 'px'; if (r.top < innerHeight * .8) s.classList.add('seen') });
  setDay(k);
  $('#progress').style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
  $('#fab').classList.toggle('hide', scrollY < innerHeight * .6);
};
addEventListener('scroll', () => { if (!sTick) { sTick = true; requestAnimationFrame(onScroll) } }, { passive: true });
addEventListener('resize', () => curDay >= 0 && setPill(curDay));
document.fonts && document.fonts.ready.then(() => curDay >= 0 && setPill(curDay));

/* ================= map ================= */
let map = null, mLayer = null, markers = {};
const curve = (a, b, bend = .18) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
  const c = [mx - dy * bend, my + dx * bend], pts = [];
  for (let k = 0; k <= 20; k++) { const t = k / 20, u = 1 - t; pts.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]) }
  return pts;
};
function initMap() {
  if (map || !LF) return;
  map = LF.map('map', { zoomControl: false, attributionControl: true, scrollWheelZoom: false, tap: true }).setView([21.03, 105.84], 13);
  LF.control.zoom({ position: 'topright' }).addTo(map);
  // Nền bản đồ: thử lần lượt từng nguồn; nguồn nào bị chặn/không tải được thì tự chuyển nguồn kế tiếp
  const TILES = [
    ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }],
    ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', { maxZoom: 19, attribution: 'Tiles © Esri' }],
    ['https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', { maxZoom: 19, subdomains: 'abc', attribution: '© OpenStreetMap, HOT' }],
  ];
  let ti = 0, tl = null, ok = 0, bad = 0, guard = 0;
  const useTiles = k => {
    if (tl) tl.remove(); ti = k; ok = 0; bad = 0; clearTimeout(guard);
    tl = LF.tileLayer(...TILES[k]).on('tileload', () => { ok++; clearTimeout(guard) }).on('tileerror', () => { if (++bad >= 3 && !ok && ti < TILES.length - 1) useTiles(ti + 1) }).addTo(map);
    guard = setTimeout(() => { if (!ok && ti < TILES.length - 1) useTiles(ti + 1) }, 7000);
  };
  useTiles(0);
  map.on('click', () => map.scrollWheelZoom.enable());
}
function showMapDay(d) {
  $('#mapK').textContent = `Ngày ${d + 1} · ${D[d].name}`; $('#mapT').textContent = D[d].theme;
  $$('#mapDays button').forEach((b, j) => b.classList.toggle('on', j === d));
  if (!LF) return; initMap();
  if (mLayer) mLayer.remove(); mLayer = LF.layerGroup().addTo(map); markers = {};
  const its = byDay[d], seq = [its[0].fk || HOME, ...its.map(x => x.pk)].filter((k, i, a) => k && k !== a[i - 1]);
  const line = []; for (let k = 1; k < seq.length; k++) { const c = curve(P[seq[k - 1]].ll, P[seq[k]].ll, k % 2 ? .18 : -.18); line.push(...(k > 1 ? c.slice(1) : c)) }
  const glow = LF.polyline(line, { color: '#e04a35', weight: 9, opacity: .18, lineCap: 'round' }).addTo(mLayer);
  const base = LF.polyline(line, { color: '#b3261e', weight: 3.5, opacity: .9, className: 'route' }).addTo(mLayer);
  LF.marker(P[HOME].ll, { icon: LF.divIcon({ className: '', html: `<div class="mk home"><span>⌂</span></div>`, iconSize: [34, 34], iconAnchor: [17, 34] }), zIndexOffset: -100 }).bindTooltip("Lilo's Homestay", { className: 'tt', direction: 'top', offset: [0, -30] }).addTo(mLayer);
  const used = {}; let n = 0;
  its.forEach((it, j) => {
    const meal = it.kind === 'meal'; if (!meal) n++;
    const dup = used[it.pk] = (used[it.pk] || 0) + 1, ll = [P[it.pk].ll[0] + (dup - 1) * .0012, P[it.pk].ll[1] + (dup - 1) * .0012];
    const sz = meal ? 26 : 34;
    const m = LF.marker(ll, { icon: LF.divIcon({ className: '', html: `<div class="mk${meal ? ' meal' : ''}" style="--dl:${(j * .08).toFixed(2)}s"><span>${n}</span></div>`, iconSize: [sz, sz], iconAnchor: [sz / 2, sz] }), zIndexOffset: meal ? 0 : 500 })
      .bindTooltip(`${esc(it.t)} · ${esc(it.title)}`, { className: 'tt', direction: 'top', offset: [0, -sz] })
      .on('click', e => openSheet(it.g, e.originalEvent)).addTo(mLayer);
    markers[it.g] = m;
  });
  const bounds = LF.latLngBounds(line);
  map.flyToBounds(bounds, { padding: [70, 70], duration: G ? 1.2 : 0, maxZoom: 15 });
  // draw-on animation
  requestAnimationFrame(() => { const p = glow.getElement && glow.getElement(); if (p && G && p.getTotalLength) { const Lg = p.getTotalLength(); G.fromTo(p, { strokeDasharray: Lg, strokeDashoffset: Lg }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }) } });
}
const hl = (g, on) => { const m = markers[g]; const el = m && m.getElement(); if (el) { el.querySelector('.mk').classList.toggle('hl', on); m.setZIndexOffset(on ? 2000 : 500); if (on && map) m.openTooltip(); else m.closeTooltip() } };
$('#days').addEventListener('pointerover', e => { const c = e.target.closest('.cd'); if (c) hl(+c.dataset.g, true) });
$('#days').addEventListener('pointerout', e => { const c = e.target.closest('.cd'); if (c && !c.contains(e.relatedTarget)) hl(+c.dataset.g, false) });
$('#mapDays').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = +b.dataset.d; curDay = d; setPill(d); showMapDay(d); if (!mapCol.classList.contains('show')) $('#ngay-' + (d + 1)).scrollIntoView({ behavior: 'smooth' }) });
const mapCol = $('#mapCol');
const openMap = () => { mapCol.classList.add('show'); document.body.classList.add('lock'); setTimeout(() => { initMap(); map && map.invalidateSize(); showMapDay(Math.max(0, curDay)) }, 350) };
const closeMap = () => { mapCol.classList.remove('show'); document.body.classList.remove('lock') };
$('#fab').onclick = openMap; $('#mapClose').onclick = closeMap;
$('#heroMap').onclick = e => { burstEl(e.currentTarget, { n: 40 }); if (innerWidth <= 1000) openMap(); else $('#trip').scrollIntoView({ behavior: 'smooth' }) };
new ResizeObserver(() => map && map.invalidateSize()).observe($('#map'));

/* ================= detail sheet ================= */
const sheet = $('#sheet'), panel = sheet.querySelector('.panel'), slides = $('#slides'), dots = $('#dots'), credit = $('#credit'), info = $('#info');
let openG = -1, slideI = 0, auto = 0, origin = [50, 50], lastFocus = null, gmMode = 'place';
const gmURL = (it, mode) => { const p = P[it.pk], f = P[it.fk]; return mode === 'route' && f && it.fk !== it.pk ? `https://maps.google.com/maps?saddr=${enc(f.q)}&daddr=${enc(p.q)}&hl=vi${it.hop && it.hop.mode === 'walk' ? '&dirflg=w' : ''}&output=embed` : `https://maps.google.com/maps?q=${enc(p.q)}&hl=vi&z=16&output=embed` };
function fillSheet(it) {
  const p = P[it.pk], f = P[it.fk], h = it.hop;
  slides.innerHTML = it.photos.length ? it.photos.map((ph, k) => `<div class="slide${k ? '' : ' on'}"><img src="${esc(ph[0])}" alt="${esc(p.n)} – ảnh ${k + 1}" ${k > 1 ? 'loading="lazy"' : ''}></div>`).join('') : `<div class="ph">${esc(p.n)}</div>`;
  dots.innerHTML = it.photos.length > 1 ? it.photos.map((_, k) => `<i data-k="${k}" class="${k ? '' : 'on'}"></i>`).join('') : '';
  $('#gp').hidden = $('#gn').hidden = it.photos.length < 2;
  slideI = 0; setCredit(it);
  const dirLink = f && it.fk !== it.pk ? `https://www.google.com/maps/dir/?api=1&origin=${enc(f.q)}&destination=${enc(p.q)}&travelmode=${h ? h.gm : 'driving'}` : '';
  const kindLab = it.kind === 'meal' ? mealLab(it.t) : it.kind === 'move' ? 'Di chuyển' : 'Tham quan';
  const prev = ITEMS[it.g - 1], next = ITEMS[it.g + 1];
  info.innerHTML = `
    <div class="crumb"><span>Ngày ${it.d + 1} · ${esc(D[it.d].name)}</span><span>${esc(it.t)}</span><span>${kindLab}</span></div>
    <h2 id="sTitle">${esc(it.title)}</h2>
    <span class="pr">${esc(it.cost)}</span>
    ${it.ab ? `<section class="about">
      <h4 class="ab-k">Giới thiệu</h4>
      <p class="ab-sub">${esc(it.ab.sub)}</p>
      ${it.ab.p.map((x, k) => `<p class="ab-p${k ? '' : ' first'}">${esc(x)}</p>`).join('')}
      ${it.ab.hl && it.ab.hl.length ? `<div class="ab-hl"><h4>Điểm nhấn</h4><ol>${it.ab.hl.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>` : ''}
      ${it.ab.info && it.ab.info.length ? `<dl class="ab-info">${it.ab.info.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
    </section>` : `<p class="desc">${esc(p.d)}</p>`}
    ${it.note ? `<div class="blk nb"><h4>Ghi chú lịch trình</h4>${esc(it.note)}</div>` : ''}
    ${h && h.mode !== 'here' ? `<div class="blk"><h4>Đường đi</h4>
      <div class="rt"><span class="md">${ic(h.mode)}</span><div><b>${fmtMin(h.min)} · ${fmtKm(h.km)}</b><p>${h.label}${h.cost ? ' · ' + h.cost : ''} · ước tính theo đường chim bay ×1,3</p></div></div>
      <div class="ft"><span class="a">${esc(f.n)}</span><span class="ln"></span>${ic('pin')}<span class="a">${esc(p.n)}</span></div></div>` : h ? `<div class="blk"><h4>Đường đi</h4><div class="ft">${ic('here')} Ngay cạnh điểm trước (${esc(f.n)}), đi bộ vài phút.</div></div>` : ''}
    ${it.alt ? `<div class="blk rain-b"><h4>${ic('rain')} Nếu trời mưa</h4>${esc(it.alt)}</div>` : ''}
    <div class="blk"><div class="hd"><h4 style="margin:0">Google Maps</h4>${dirLink ? `<div class="seg"><button data-gm="place" class="${gmMode === 'place' ? 'on' : ''}">Vị trí</button><button data-gm="route" class="${gmMode === 'route' ? 'on' : ''}">Lộ trình</button></div>` : ''}</div>
      <div class="gm"><iframe id="gmf" title="Bản đồ ${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div>
    <div class="acts">
      <a class="pri" href="https://www.google.com/maps/search/?api=1&query=${enc(p.q)}" target="_blank" rel="noopener">${ic('pin')} Mở trong Google Maps</a>
      ${dirLink ? `<a href="${dirLink}" target="_blank" rel="noopener">${ic('route')} Chỉ đường từ điểm trước</a>` : ''}
      <a href="https://www.google.com/maps/dir/?api=1&destination=${enc(p.q)}&travelmode=${h ? h.gm : 'driving'}" target="_blank" rel="noopener"${dirLink ? '' : ' style="grid-column:1/-1"'}>${ic('nav')} Từ vị trí của tôi</a>
    </div>
    <div class="stepper"><button data-step="-1" ${prev ? '' : 'disabled'}>${ic('left')} ${prev ? esc(prev.t) + ' · ' + esc(prev.title.slice(0, 22)) : ''}</button><button data-step="1" ${next ? '' : 'disabled'}>${next ? esc(next.t) + ' · ' + esc(next.title.slice(0, 22)) : ''} ${ic('right')}</button></div>`;
  if (!dirLink) gmMode = 'place';
}
const setCredit = it => { const ph = it.photos[slideI]; credit.innerHTML = ph ? `Ảnh: ${ph[2] ? esc(ph[2]) + ' · ' : ''}${esc(ph[3] || '')} · <a href="${esc(ph[1])}" target="_blank" rel="noopener">Wikimedia Commons</a>` : '' };
const goSlide = k => { const n = ITEMS[openG].photos.length; if (!n) return; slideI = (k + n) % n; slides.scrollTo({ left: slideI * slides.clientWidth, behavior: RM ? 'auto' : 'smooth' }) };
slides.addEventListener('scroll', () => { if (openG < 0) return; const k = Math.round(slides.scrollLeft / slides.clientWidth); if (k === slideI && slides.querySelector('.slide.on') === slides.children[k]) return; slideI = k; [...slides.children].forEach((s, j) => s.classList.toggle('on', j === k)); [...dots.children].forEach((d, j) => d.classList.toggle('on', j === k)); setCredit(ITEMS[openG]) }, { passive: true });
$('#gp').onclick = () => { stopAuto(); goSlide(slideI - 1) }; $('#gn').onclick = () => { stopAuto(); goSlide(slideI + 1) };
dots.onclick = e => { const d = e.target.closest('i'); if (d) { stopAuto(); goSlide(+d.dataset.k) } };
const stopAuto = () => { clearInterval(auto); auto = 0 };
const startAuto = () => { stopAuto(); if (!RM && ITEMS[openG].photos.length > 1) auto = setInterval(() => goSlide(slideI + 1), 5200) };
slides.addEventListener('pointerdown', stopAuto);
const loadGM = () => { const f = $('#gmf'); if (f && openG >= 0) f.src = gmURL(ITEMS[openG], gmMode) };
info.addEventListener('click', e => {
  const s = e.target.closest('[data-gm]'); if (s) { gmMode = s.dataset.gm; info.querySelectorAll('[data-gm]').forEach(b => b.classList.toggle('on', b === s)); loadGM(); return }
  const st = e.target.closest('[data-step]'); if (st) step(+st.dataset.step, st);
});
function step(dir, el) {
  const g = openG + dir; if (!ITEMS[g]) return;
  if (el) burstEl(el, { n: 18, power: 5 });
  const swap = () => { hl(openG, false); openG = g; fillSheet(ITEMS[g]); info.scrollTop = 0; hl(g, true); loadGM(); startAuto(); if (ITEMS[g].d !== curDay) { curDay = ITEMS[g].d; setPill(curDay); showMapDay(curDay) } };
  if (G) G.timeline().to([slides, info], { opacity: 0, x: -40 * dir, duration: .22, ease: 'power2.in' }).add(swap).fromTo([slides, info], { opacity: 0, x: 40 * dir }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' }).from(info.children, { y: 18, opacity: 0, stagger: .035, duration: .4, ease: 'power3.out' }, '-=.3');
  else swap();
}
function openSheet(g, ev) {
  const it = ITEMS[g]; if (!it) return;
  lastFocus = document.activeElement; openG = g; gmMode = 'place';
  fillSheet(it);
  const x = ev && ev.clientX != null ? ev.clientX : innerWidth / 2, y = ev && ev.clientY != null ? ev.clientY : innerHeight / 2;
  origin = [x, y];
  sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
  slides.scrollLeft = 0; info.scrollTop = 0; hl(g, true);
  burst(x, y, { n: 70, power: 12 });
  const pr = panel.getBoundingClientRect(), cx = x - pr.left, cy = y - pr.top;
  if (G) {
    G.timeline()
      .fromTo(sheet.querySelector('.bgd'), { opacity: 0 }, { opacity: 1, duration: .4 })
      .fromTo(panel, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${Math.hypot(pr.width, pr.height) * 1.05}px at ${cx}px ${cy}px)`, duration: .85, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
      .from(slides, { scale: 1.25, duration: 1.2, ease: 'expo.out' }, .25)
      .from(info.children, { y: 34, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out' }, .4)
      .add(() => { loadGM(); startAuto() });
  } else { loadGM(); startAuto() }
  setTimeout(() => sheet.querySelector('.x').focus({ preventScroll: true }), 60);
}
function closeSheet() {
  if (openG < 0) return; stopAuto(); hl(openG, false);
  const done = () => { sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); if (!mapCol.classList.contains('show')) document.body.classList.remove('lock'); const f = $('#gmf'); if (f) f.src = 'about:blank'; openG = -1; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }) };
  if (G) { const pr = panel.getBoundingClientRect(); G.timeline({ onComplete: done }).to(panel, { clipPath: `circle(0px at ${origin[0] - pr.left}px ${origin[1] - pr.top}px)`, duration: .55, ease: 'expo.in' }).to(sheet.querySelector('.bgd'), { opacity: 0, duration: .3 }, '-=.25') }
  else done();
}
sheet.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheet() });
addEventListener('keydown', e => {
  if (openG >= 0) { if (e.key === 'Escape') closeSheet(); else if (e.key === 'ArrowRight' && !e.target.closest('input')) { stopAuto(); goSlide(slideI + 1) } else if (e.key === 'ArrowLeft') { stopAuto(); goSlide(slideI - 1) } else if (e.key === 'PageDown' || e.key === 'j') step(1); else if (e.key === 'PageUp' || e.key === 'k') step(-1); else if (e.key === 'Tab') { const f = [...panel.querySelectorAll('a,button:not([disabled]):not([hidden]),iframe')]; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() } } }
  else if (e.key === 'Escape' && mapCol.classList.contains('show')) closeMap();
});
$('#days').addEventListener('click', e => { if (e.target.closest('a')) return; const c = e.target.closest('.cd'); if (c) openSheet(+c.dataset.g, e.clientX ? e : (() => { const r = c.getBoundingClientRect(); return { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 } })()) });

/* ================= micro-interactions ================= */
if (FINE && !RM) {
  // 3D tilt + glare on cards
  $('#days').addEventListener('pointermove', e => { const c = e.target.closest('.cd'); if (!c) return; const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; c.style.transform = `perspective(900px) rotateX(${(.5 - py) * 7}deg) rotateY(${(px - .5) * 9}deg) translateZ(6px)`; c.style.setProperty('--gx', px * 100 + '%'); c.style.setProperty('--gy', py * 100 + '%') });
  $('#days').addEventListener('pointerout', e => { const c = e.target.closest('.cd'); if (c && !c.contains(e.relatedTarget)) c.style.transform = '' });
  // magnetic buttons
  $$('.mag').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px,${(e.clientY - r.top - r.height / 2) * .4}px)` }); b.addEventListener('pointerleave', () => { b.style.transition = 'transform .6s cubic-bezier(.3,1.6,.5,1)'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 600) }) });
  // cursor glow
  const cur = $('#cursor'); let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY }, { passive: true });
  (function cl() { cx += (tx - cx) * .12; cy += (ty - cy) * .12; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(cl) })();
  // hero mouse parallax
  if (G) { const lays = $$('.skyline .lay').map(l => ({ d: +l.dataset.depth, x: G.quickTo(l, 'x', { duration: 1.2, ease: 'power3.out' }) })); const tl = G.quickTo('#title', 'x', { duration: 1.4, ease: 'power3.out' }); hero.addEventListener('pointermove', e => { const k = e.clientX / innerWidth - .5; lays.forEach(l => l.x(-k * 70 * l.d)); tl(k * 24) }) }
}
$('#goTrip').addEventListener('click', e => burstEl(e.currentTarget, { n: 60, power: 11 }));

/* ================= GSAP: intro + scroll choreography ================= */
const intro = $('#intro');
if (!G) { intro.remove(); onScroll(); showMapDay(0) }
else {
  G.set('.skyline .lay', { yPercent: 0 });
  const tl = G.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('#intro .seal', { scale: 3, rotate: -40, opacity: 0, duration: .8, ease: 'back.out(2)' })
    .add(() => burst(innerWidth / 2, innerHeight / 2, { n: 140, power: 16, petals: .5 }), '-=.25')
    .to('#intro .seal', { scale: 0, rotate: 30, opacity: 0, duration: .45, ease: 'back.in(2)' }, '+=.15')
    .to('#intro .l', { xPercent: -101, duration: 1.1, ease: 'power4.inOut' }, '<')
    .to('#intro .r', { xPercent: 101, duration: 1.1, ease: 'power4.inOut' }, '<')
    .add(() => intro.remove())
    .from('.skyline .lay', { yPercent: 40, opacity: 0, duration: 1.6, stagger: .12 }, '-=.9')
    .from('#title .t1 .ch', { yPercent: 130, rotateX: -100, opacity: 0, scale: .6, duration: 1.3, stagger: .06, transformOrigin: '50% 100%' }, '-=1.5')
    .from('#title em .ch', { y: 40, opacity: 0, filter: 'blur(10px)', duration: 1, stagger: .03 }, '-=1')
    .from('.kicker', { letterSpacing: '1.2em', opacity: 0, duration: 1.2 }, '<')
    .from('.lede,.ctas>*', { y: 30, opacity: 0, duration: 1, stagger: .1 }, '-=.8')
    .from('#chip,.cue', { y: 40, opacity: 0, duration: 1 }, '-=.8')
    .add(() => { for (let k = 0; k < 4; k++) setTimeout(() => launch(rnd(.2, .8) * W, rnd(.12, .35) * H, true), k * 320) }, '-=1.2');

  // hero scroll-out
  G.to('#title', { yPercent: -40, scale: .85, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 20%', scrub: true } });
  G.to('.lede,.ctas,.kicker', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: '60% top', scrub: true } });
  $$('.skyline .lay').forEach(l => G.to(l, { yPercent: -18 * (1 - +l.dataset.depth), ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } }));
  // marquee skew with scroll velocity
  const sk = G.quickTo('.mq', 'skewX', { duration: .5, ease: 'power3' });
  ScrollTrigger.create({ onUpdate: s => sk(G.utils.clamp(-14, 14, s.getVelocity() / -120)) });
  // stats
  G.from('.st', { y: 60, opacity: 0, rotateX: -40, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#stats', start: 'top 85%' } });
  $$('.st b').forEach(b => { const v = +b.dataset.v, o = { n: 0 }; G.to(o, { n: v, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.n) }) });
  // days
  secs.forEach(s => {
    G.from(s.querySelector('.dn'), { xPercent: -60, opacity: 0, rotate: -12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 80%' } });
    G.from(s.querySelectorAll('.dh small,.dh h2,.dh p,.expo'), { x: 60, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 80%' } });
  });
  ScrollTrigger.batch('.it', { start: 'top 88%', once: true, onLeave: b => G.set(b, { opacity: 1, clearProps: 'transform' }), onEnter: b => G.fromTo(b, { y: 70, opacity: 0, rotateX: -35, transformPerspective: 900, transformOrigin: '50% 0%' }, { y: 0, opacity: 1, rotateX: 0, stagger: .09, duration: 1, ease: 'expo.out', clearProps: 'transform' }) });
  G.set('.it', { opacity: 0 });
  G.from('.sec-h h2', { yPercent: 100, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.sec-h', start: 'top 85%' } });
  G.from('.budget', { y: 80, opacity: 0, scale: .94, stagger: .12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#prep', start: 'top 85%' } });
  ScrollTrigger.create({ trigger: '.budget', start: 'top 80%', once: true, onEnter: () => $$('.bl u').forEach(u => u.style.width = u.dataset.w + '%') });
  G.from('.map-col .mapbox', { scale: .9, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#trip', start: 'top 80%' } });
  onScroll(); showMapDay(0);
}
if (!G) $$('.bl u').forEach(u => u.style.width = u.dataset.w + '%');
// safety: never leave the intro covering the page
setTimeout(() => intro.isConnected && intro.remove(), 4000);
})();
