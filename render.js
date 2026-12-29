/*
 * LIQUIDMUSIC · рендер видео в MP4 прямо в браузере (без записи экрана).
 *
 * Как это работает:
 *  1. snapshot(): раскладка плеера берётся из живого DOM (положение, шрифты, цвета, иконки).
 *  2. Симуляция: заново проигрываем физику встряски по кадрам с фиксированным шагом 1/60 с.
 *     Автоудары считаются по декодированному звуку, моменты бьют со своей силой (m.p) и вспышкой (m.f).
 *  3. Кадр: фон и снег → тень → стекло (преломление считаем сами) → содержимое плеера → вспышка.
 *  4. WebCodecs кодирует H.264 + AAC (запасной вариант Opus), mp4.js упаковывает в файл.
 *
 * Скрипт подключается после app.js и пользуется его глобальными переменными (S, K, moments, G, au, abuf, ...).
 */
(() => {
'use strict';

const RES = { '1/1': [1, 1], '9/16': [9, 16], '16/9': [16, 9] };
const SIM_HZ = 60;            // шаг симуляции, как у обычного экрана
const SR = 48000;             // частота звука в видео

/* ───────────────────────── мелочи ───────────────────────── */
const cl = (x, a, b) => Math.min(b, Math.max(a, x));
const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c };
const tick = () => new Promise((r) => setTimeout(r, 0));
function mulberry(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function rgbOf(css) {
  const c = mkCanvas(1, 1), x = c.getContext('2d', { willReadFrequently: true });
  x.fillStyle = '#000'; x.fillStyle = css; x.fillRect(0, 0, 1, 1);
  const d = x.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255];
}
function splitTop(s) {            // делит по запятым вне скобок
  const out = []; let d = 0, cur = '';
  for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { out.push(cur.trim()); cur = '' } else cur += ch }
  if (cur.trim()) out.push(cur.trim()); return out;
}
function parseShadows(str) {
  if (!str || str === 'none') return [];
  const res = [];
  for (const part of splitTop(str)) {
    if (/\binset\b/.test(part)) continue;
    let m = part.match(/^(rgba?\([^)]*\)|#[0-9a-fA-F]+|[a-z]+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);
    if (m) { res.push({ color: m[1], x: +m[2], y: +m[3], b: +m[4] }); continue }
    m = part.match(/^(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px(?:\s+-?[\d.]+px)?\s+(rgba?\([^)]*\)|#[0-9a-fA-F]+|[a-z]+)$/);
    if (m) res.push({ color: m[4], x: +m[1], y: +m[2], b: +m[3] });
  }
  return res;
}
function parseDropShadow(f) {
  if (!f || f === 'none') return null;
  const m = f.match(/drop-shadow\(([^)]*\)[^)]*)\)/) || f.match(/drop-shadow\((.*)\)/);
  return m ? parseShadows(m[1])[0] || null : null;
}
/* тень canvas не масштабируется матрицей, поэтому считаем вручную */
function setShadow(c, sh) {
  if (!sh) { c.shadowColor = 'rgba(0,0,0,0)'; c.shadowBlur = 0; c.shadowOffsetX = c.shadowOffsetY = 0; return }
  const m = c.getTransform(), k = Math.hypot(m.a, m.b);
  c.shadowColor = sh.color; c.shadowBlur = sh.b * k;
  c.shadowOffsetX = m.a * sh.x + m.c * sh.y; c.shadowOffsetY = m.b * sh.x + m.d * sh.y;
}
function rrPath(x, y, w, h, r) {
  const p = new Path2D(), rr = Math.max(0, Math.min(r, w / 2, h / 2));
  if (p.roundRect) p.roundRect(x, y, w, h, rr);
  else { p.moveTo(x + rr, y); p.arcTo(x + w, y, x + w, y + h, rr); p.arcTo(x + w, y + h, x, y + h, rr); p.arcTo(x, y + h, x, y, rr); p.arcTo(x, y, x + w, y, rr); p.closePath() }
  return p;
}
function outerShadow(c, path, sh) {        // тень только снаружи формы, как box-shadow
  c.save();
  const big = new Path2D(); big.rect(-20000, -20000, 40000, 40000); big.addPath(path); c.clip(big, 'evenodd');
  setShadow(c, sh); c.fillStyle = '#000'; c.fill(path); c.restore();
}
function drawCover(c, im, x, y, w, h) {
  const k = Math.max(w / im.width, h / im.height), dw = im.width * k, dh = im.height * k;
  c.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

/* ───────────────────────── 1. снимок плеера из DOM ───────────────────────── */
function radiusPx(cs, w, h) {
  const v = cs.borderTopLeftRadius.split(' ')[0];
  const n = parseFloat(v) || 0;
  return v.endsWith('%') ? n * Math.min(w, h) / 100 : n;
}
const strokeOf = (cs) => { const w = parseFloat(cs.webkitTextStrokeWidth) || 0; return w > 0 ? { w, color: cs.webkitTextStrokeColor } : null };
function drawText(c, it, str, x, y) {       // сначала обводка, поверх неё сама буква
  if (it.stroke) {
    setShadow(c, it.shadow); c.lineJoin = 'round'; c.lineWidth = it.stroke.w; c.strokeStyle = it.stroke.color; c.strokeText(str, x, y);
    setShadow(c, null);
  } else setShadow(c, it.shadow);
  c.fillText(str, x, y);
}
function svgToImage(svg, cs, R) {
  const c = svg.cloneNode(true), col = cs.color;
  c.setAttribute('width', R.w); c.setAttribute('height', R.h); c.removeAttribute('style');
  const sw = parseFloat(cs.strokeWidth); if (sw) c.setAttribute('stroke-width', sw);
  const xml = new XMLSerializer().serializeToString(c).replace(/currentColor/g, col);
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  return im;
}

async function snapshot() {
  const pl = $('#pl'), pwEl = $('#pw'), stg = $('#stage');
  if (!pl) throw new Error('Плеер не найден');
  await (document.fonts && document.fonts.ready);
  const keep = [pwEl.style.transform, pl.style.animation, pl.style.scale, pl.style.opacity];
  const vk = ['--v', '--ix', '--iy', '--k'], kv = vk.map((k) => pl.style.getPropertyValue(k));
  pwEl.style.transform = 'none'; pl.style.animation = 'none'; pl.style.scale = '1'; pl.style.opacity = '1';
  pl.style.setProperty('--v', '1'); pl.style.setProperty('--ix', '0px'); pl.style.setProperty('--iy', '0px'); pl.style.setProperty('--k', '0');
  setPlayUI(true);
  const jobs = [], scratch = mkCanvas(2, 2).getContext('2d');
  let scene;
  try {
    const sb = stg.getBoundingClientRect(), ox = sb.left + stg.clientLeft, oy = sb.top + stg.clientTop;
    const pr = pl.getBoundingClientRect(), pcs = getComputedStyle(pl);
    const pw = pr.width, ph = pr.height;
    const shadows = parseShadows(pcs.boxShadow);
    scene = {
      stageW: stg.clientWidth, stageH: stg.clientHeight,
      C: { x: pr.left - ox + pw / 2, y: pr.top - oy + ph / 2 },
      w: pw, h: ph, radius: radiusPx(pcs, pw, ph),
      shadow: shadows[0] || null,
      tint: pcs.getPropertyValue('--tint').trim() || 'rgba(163,15,34,.4)',
      groups: [], items: [],
    };
    const wv = { R: null };
    const walk = (el, g, alpha, inh) => {
      for (const ch of el.childNodes) {
        if (ch.nodeType === 3) { textNode(ch, el, g, alpha); continue }
        if (ch.nodeType !== 1 || ch.classList.contains('lgl') || ch.classList.contains('shn')) continue;
        const cs = getComputedStyle(ch);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const r = ch.getBoundingClientRect(), R = { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height };
        const blank = ch.hasAttribute('contenteditable') && !ch.textContent.trim();
        if (blank && ch.classList.contains('pill')) continue;   // пустая плашка в видео не нужна
        const al = alpha * (el === pl ? 1 : parseFloat(cs.opacity));
        const fsd = parseDropShadow(cs.filter) || inh;
        const tag = ch.tagName;
        if (tag === 'svg' || tag === 'SVG' || ch instanceof SVGElement) {
          if (R.w > 0.5) { const im = svgToImage(ch, cs, R); jobs.push(im.decode()); scene.items.push({ t: 'svg', g, R, alpha: al, im, sh: fsd }) }
          continue;
        }
        if (ch.id === 'wvc') { scene.items.push({ t: 'wave', g, R }); continue }
        if (ch.classList.contains('knob')) { scene.items.push({ t: 'knob', g, R, sh: parseShadows(cs.boxShadow)[0] || null }); continue }
        if (tag === 'INPUT' && ch.type === 'range') {
          const th = getComputedStyle(ch, '::-webkit-slider-thumb');
          let tw = parseFloat(th.width); if (!(tw > 0 && tw < R.w * .4)) tw = (parseFloat(cs.fontSize) || 12) * .9;   // браузер иногда отдаёт ширину всего ползунка
          scene.items.push({ t: 'range', g, R, alpha: al, p: (ch.value - (ch.min || 0)) / ((ch.max || 100) - (ch.min || 0)), tw, hasThumbShadow: true });
          continue;
        }
        if (ch.id === 'tc' || ch.id === 'td') {
          const fz = parseFloat(cs.fontSize);
          scratch.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          const asc = scratch.measureText('Mg').fontBoundingBoxAscent || fz * .9;
          scene.items.push({ t: 'dtext', g, stroke: strokeOf(cs), which: ch.id, R, alpha: al, font: scratch.font, color: cs.color, shadow: parseShadows(cs.textShadow)[0] || null, y: R.y + asc, align: ch.id === 'td' ? 'right' : 'left' });
          continue;
        }
        if (ch.parentElement && ch.parentElement.classList.contains('wv') && tag === 'I') {
          scene.items.push({ t: 'bar', g, R, alpha: al, parent: ch.parentElement.getBoundingClientRect(), pr, color: cs.backgroundColor, idx: scene.items.filter((i) => i.t === 'bar').length });
          continue;
        }
        const bg = rgbOf(cs.backgroundColor), bw = parseFloat(cs.borderTopWidth) || 0, bsh = parseShadows(cs.boxShadow);
        const isCov = ch.id === 'cov' && cvImg;
        if (bg[3] > 0.003 || bw > 0 || bsh.length || isCov) {
          scene.items.push({ t: 'box', g, isCov: ch.id === 'cov', R, alpha: al, bg: cs.backgroundColor, bgA: bg[3], r: radiusPx(cs, R.w, R.h), bw, bc: cs.borderTopColor, shadows: bsh, cover: isCov ? cvImg : null });
        }
        if (!ch.firstChild && !blank) {             // подсказки «Введите текст» в видео не рисуем
          const pc = getComputedStyle(ch, '::before').content;
          if (pc && pc !== 'none' && pc !== 'normal' && pc.length > 2) {
            const text = pc.slice(1, -1), pcs2 = getComputedStyle(ch, '::before'), fz = parseFloat(cs.fontSize);
            scratch.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
            const asc = scratch.measureText('Mg').fontBoundingBoxAscent || fz * .9, desc = scratch.measureText('Mg').fontBoundingBoxDescent || fz * .25;
            const padL = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.borderLeftWidth) || 0);
            const padT = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.borderTopWidth) || 0);
            const innerH = R.h - 2 * padT;
            scene.items.push({ t: 'text', g, alpha: al * (parseFloat(pcs2.opacity) || 1), font: scratch.font, color: cs.color, ls: cs.letterSpacing, shadow: parseShadows(cs.textShadow)[0] || null, lines: [{ x: R.x + padL, y: R.y + padT + (innerH - asc - desc) / 2 + asc, text }] });
          }
        }
        walk(ch, g, al, fsd);
      }
    };
    const textNode = (tn, el, g, alpha) => {
      const txt = tn.textContent; if (!txt.trim()) return;
      const cs = getComputedStyle(el), fz = parseFloat(cs.fontSize);
      scratch.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const asc = scratch.measureText('Mg').fontBoundingBoxAscent || fz * .9;
      const rg = document.createRange(), lines = [], re = /\S+/g; let m;
      while ((m = re.exec(txt))) {
        rg.setStart(tn, m.index); rg.setEnd(tn, m.index + m[0].length);
        const rc = rg.getClientRects()[0]; if (!rc) continue;
        const ln = lines[lines.length - 1];
        if (ln && Math.abs(rc.top - ln.top) < fz * .5) { ln.text += txt.slice(ln.end, m.index).replace(/\s+/g, ' ') + m[0]; ln.end = m.index + m[0].length }
        else lines.push({ top: rc.top, x: rc.left - pr.left, y: rc.top - pr.top + asc, text: m[0], end: m.index + m[0].length });
      }
      if (lines.length) scene.items.push({ t: 'text', g, alpha, stroke: strokeOf(cs), font: scratch.font, color: cs.color, ls: cs.letterSpacing, shadow: parseShadows(cs.textShadow)[0] || null, lines });
    };
    [...pl.children].forEach((ch, gi) => {
      if (ch.classList.contains('lgl') || ch.classList.contains('shn')) { scene.groups.push(null); return }
      const o = parseFloat(getComputedStyle(ch).getPropertyValue('--o')) || 0;
      scene.groups.push({ o });
      const cs = getComputedStyle(ch), r = ch.getBoundingClientRect();
      const R = { x: r.left - pr.left, y: r.top - pr.top, w: r.width, h: r.height };
      // сам верхний блок (hd, top, ...) тоже может иметь фон
      const bg = rgbOf(cs.backgroundColor);
      if (bg[3] > 0.003 || parseFloat(cs.borderTopWidth) > 0) scene.items.push({ t: 'box', g: gi, R, alpha: 1, bg: cs.backgroundColor, bgA: bg[3], r: radiusPx(cs, R.w, R.h), bw: parseFloat(cs.borderTopWidth) || 0, bc: cs.borderTopColor, shadows: [], cover: null });
      walk(ch, gi, 1, null);
    });
    scene.cqw = pw / 100;
  } finally {
    pwEl.style.transform = keep[0]; pl.style.animation = keep[1]; pl.style.scale = keep[2]; pl.style.opacity = keep[3];
    vk.forEach((k, i) => { if (kv[i]) pl.style.setProperty(k, kv[i]); else pl.style.removeProperty(k) });
    setPlayUI(!au.paused);
  }
  await Promise.all(jobs);
  return scene;
}

/* ───────────────────────── 2. звук ───────────────────────── */
async function buildAudio(a, b, rate, dur) {
  ensureAudio();
  let buf = abuf;
  if (!buf) { try { buf = await ac.decodeAudioData(await (await fetch(au.src)).arrayBuffer()) } catch { buf = null } }
  if (!buf) throw new Error('Не удалось прочитать звук файла для рендера. Попробуйте MP3 или M4A.');
  const len = Math.ceil(dur * SR), oc = new OfflineAudioContext(2, len, SR);
  const src = oc.createBufferSource(); src.buffer = buf; src.playbackRate.value = rate;
  const g = oc.createGain(), n = Math.max(2, Math.ceil(dur * 200)), curve = new Float32Array(n);
  for (let i = 0; i < n; i++) curve[i] = gainAt(a + (i / (n - 1)) * dur * rate);
  g.gain.setValueCurveAtTime(curve, 0, dur);
  src.connect(g); g.connect(oc.destination); src.start(0, a, Math.max(0.01, b - a));
  const out = await oc.startRendering();
  const L = out.getChannelData(0), Rr = out.numberOfChannels > 1 ? out.getChannelData(1) : L, mono = new Float32Array(len);
  for (let i = 0; i < len; i++) mono[i] = (L[i] + Rr[i]) * .5;
  return { L, R: Rr, mono, len };
}

/* БПФ 2048 и «байтовый» спектр как у AnalyserNode */
function makeSpectrum() {
  const N = 2048, rev = new Uint16Array(N), cs = new Float64Array(N / 2), sn = new Float64Array(N / 2), win = new Float64Array(N);
  for (let i = 0; i < N; i++) { let r = 0; for (let b = 0; b < 11; b++) r |= ((i >> b) & 1) << (10 - b); rev[i] = r; win[i] = .42 - .5 * Math.cos(2 * Math.PI * i / N) + .08 * Math.cos(4 * Math.PI * i / N) }
  for (let i = 0; i < N / 2; i++) { cs[i] = Math.cos(2 * Math.PI * i / N); sn[i] = -Math.sin(2 * Math.PI * i / N) }
  const re = new Float64Array(N), im = new Float64Array(N), sp = new Float64Array(N / 2), bytes = new Uint8Array(N / 2);
  return {
    bytes,
    run(mono, end) {            // окно из 2048 отсчётов, заканчивающееся на end
      let q = 0;
      for (let i = 0; i < N; i++) { const k = end - N + 1 + i, v = k >= 0 && k < mono.length ? mono[k] : 0; re[rev[i]] = v * win[i]; im[rev[i]] = 0; if (!(i & 1)) q += v * v }
      for (let size = 2; size <= N; size <<= 1) {
        const half = size >> 1, step = N / size;
        for (let s = 0; s < N; s += size) for (let j = 0, t = 0; j < half; j++, t += step) {
          const a = s + j, b = a + half, tr = re[b] * cs[t] - im[b] * sn[t], ti = re[b] * sn[t] + im[b] * cs[t];
          re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        }
      }
      for (let k = 0; k < N / 2; k++) {
        const mag = Math.hypot(re[k], im[k]) / N; sp[k] = .55 * sp[k] + .45 * mag;
        const db = 20 * Math.log10(Math.max(sp[k], 1e-12)); bytes[k] = cl((db + 100) / 70 * 255, 0, 255);
      }
      return Math.sqrt(q / (N / 2));
    },
  };
}

/* ───────────────────────── 3. симуляция (физика встряски по кадрам) ───────────────────────── */
function makeSim(o) {
  const rng = mulberry(20260101), spec = makeSpectrum();
  const Sx = {}; for (const k in K) Sx[k] = [0, 0];
  const st = { S: Sx, vis: o.intro > 0 ? 0 : 1, kick: 0, flash: 0, live: 0, avL: 0, avH: 0, lastHit: 0, prevT: o.a, t: 0, cur: o.a, tms: 0,
    parts: parts.map((p) => ({ ...p })), gl: gl.map((p) => ({ ...p })), bytes: spec.bytes };
  const hit = (k, v) => { Sx[k][1] += v };
  const onHit = (I, useShk) => {
    const g = (useShk ? o.shk : 1) * I, sg = rng() < .5 ? -1 : 1, a = (rng() - .5) * .8, dx = Math.sin(a) * sg, dy = Math.cos(a);
    hit('py', dy * 190 * g); hit('px', dx * 70 * g); hit('ps', .55 * g); hit('pr', (rng() - .5) * 30 * g);
    hit('ix', -dx * 20 * g); hit('iy', -dy * 22 * g); hit('bx', -dx * 45 * g); hit('by', -dy * 50 * g); hit('bs', .1 * g); hit('fx', -dx * 150 * g); hit('fy', -dy * 170 * g);
    st.kick = Math.max(st.kick, Math.min(1, I));
  };
  const mom = o.moments.map((m) => ({ ...m })).sort((x, y) => x.t - y.t);
  const dt = 1 / SIM_HZ;
  st.beat = beatDet();
  st.step = (k) => {                       // k-й шаг симуляции
    const ts = k * dt; st.t = ts; st.tms = ts * 1000;
    const cur = o.a + ts * o.rate; st.cur = cur;
    for (const p of st.parts) { p.x += p.v; p.y += p.v * .28; if (p.x > 1.05) { p.x = -.05; p.y = rng() } if (p.y > 1.05) p.y = -.05 }
    // анализ звука
    const lv0 = spec.run(o.audio.mono, Math.floor(ts * SR)), b = spec.bytes;
    const m = (x, y) => { let s = 0; for (let i = x; i < y; i++) s += b[i]; return s / (y - x) / 255 };
    const lv = Math.min(1, lv0 * 3.4); st.live += (lv - st.live) * (lv > st.live ? .6 : .12);
    const I = st.beat(b, st.tms); if (I) onHit(I, true);
    // моменты со своей силой и вспышкой
    if (cur > st.prevT && cur - st.prevT < .5) for (const mm of mom) if (mm.t > st.prevT && mm.t <= cur) { if (mm.p > 0) onHit(mm.p, false); st.flash = Math.max(st.flash, mm.f); if (mm.p > 0) st.kick = 1; if (mm.cs || mm.ps) st.shine = { t: ts, cs: mm.cs || 0, ps: mm.ps || 0 } }
    st.prevT = cur;
    // интро и аутро
    const i = o.intro, ou = o.outro;
    const target = sm(cl(i > 0 ? (cur - o.a) / i : 1, 0, 1)) * sm(cl(ou > 0 ? (o.b - cur) / ou : 1, 0, 1));
    st.vis += (target - st.vis) * (1 - Math.exp(-dt * 14)); if (Math.abs(target - st.vis) < .002) st.vis = target;
    // физика
    for (const kk in Sx) { const s = Sx[kk], [aa, cc] = K[kk]; s[1] += (-aa * s[0] - cc * s[1]) * dt; s[0] += s[1] * dt }
    st.kick *= Math.pow(.02, dt); st.flash *= Math.pow(.004, dt);
  };
  return st;
}

/* ───────────────────────── 4. фон и снег ───────────────────────── */
function makeBigBg(W, H) {
  const pic = galSel === -2 ? cvImg : galSel < 0 ? null : bgImg, bbl = +$('#bbl').value, bdm = +$('#bdm').value;
  if (!pic) return null;
  const r = W / 12 * bbl / 40, bcv = mkCanvas(W, H), x = bcv.getContext('2d');
  const t = mkCanvas(1, 1), tg = t.getContext('2d', { willReadFrequently: true }); tg.drawImage(pic, 0, 0, 1, 1);
  const c = tg.getImageData(0, 0, 1, 1).data;
  x.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; x.fillRect(0, 0, W, H);
  const k = Math.max(W / pic.width, H / pic.height) * (1 + Math.min(.12, r / Math.min(W, H) * .5)), dw = pic.width * k, dh = pic.height * k, dx = (W - dw) / 2, dy = (H - dh) / 2;
  if (r < 1.5) x.drawImage(pic, dx, dy, dw, dh);
  else if (CF) { x.filter = `blur(${r}px) saturate(1.3)`; x.drawImage(pic, dx, dy, dw, dh); x.filter = 'none' }
  else softBlur(x, pic, dx, dy, dw, dh, r, W, H);
  x.fillStyle = `rgba(0,0,0,${bdm / 100})`; x.fillRect(0, 0, W, H);
  return bcv;
}
function drawPartsX(c, w, h, t, P, GL) {
  const [c1, c2] = [FX.bg.c1, FX.bg.c2];
  const k = Math.max(.8, w / 1280); c.lineCap = 'round'; c.strokeStyle = c1;
  for (const p of P) { c.globalAlpha = p.a; c.lineWidth = (p.r ? 1.6 : .9) * k; c.beginPath(); c.moveTo(p.x * w, p.y * h); c.lineTo(p.x * w + p.l * k * .96, p.y * h + p.l * k * .28); c.stroke() }
  c.strokeStyle = c2; c.lineWidth = 1.4;
  for (const s of GL) { const a = Math.abs(Math.sin(t / 900 + s.p)), x = s.x * w, y = s.y * h, r = s.s * (.5 + a) * k; c.globalAlpha = a; c.beginPath(); c.moveTo(x - r, y); c.lineTo(x + r, y); c.moveTo(x, y - r); c.lineTo(x, y + r); c.stroke() }
  c.globalAlpha = 1;
}
function paintStageX(c, w, h, st, bigBg, bgc) {
  c.fillStyle = bgc; c.fillRect(0, 0, w, h);
  const S = st.S;
  const sw = swayAt(st.t);
  c.save(); c.translate(w / 2 + S.bx[0] + sw.bx * w, h / 2 + S.by[0] + sw.by * w); c.rotate(sw.br * Math.PI / 180); const z = 1.12 + S.bs[0] + (FX.sway.on ? .04 * FX.sway.bg : 0); c.scale(z, z); c.translate(-w / 2, -h / 2);
  if (bigBg) c.drawImage(bigBg, 0, 0, w, h);
  else { const r = c.createRadialGradient(w * .75, h * .8, 0, w * .75, h * .8, Math.max(w, h) * .6); r.addColorStop(0, 'rgba(140,10,26,.42)'); r.addColorStop(1, 'rgba(140,10,26,0)'); c.fillStyle = r; c.fillRect(0, 0, w, h) }
  liveBg(c, w, h, st.tms / 1000); c.restore(); c.save(); c.translate(S.fx[0], S.fy[0]); if (FX.bg.type === 'snow') drawPartsX(c, w, h, st.tms, st.parts, st.gl); else if (FX.bg.type !== 'none') drawBgObjects(c, w, h, st.tms); c.restore(); drawInserts(c, w, h);
}

/* ───────────────────────── 5. стекло ───────────────────────── */
function buildGlass(sc, s, Gs) {
  const plW = sc.w, plH = sc.h, R = sc.radius, gw = Math.max(2, Math.round(plW * s)), gh = Math.max(2, Math.round(plH * s)), N = gw * gh;
  const E = Math.max(1, Gs.edge), bend = Gs.bend, zoom = Gs.zoom || 1, disp = Gs.dispersion, rim = Gs.rim;
  const mask = new Uint8ClampedArray(N), shine = new Uint8ClampedArray(N), chroma = new Uint8Array(N);
  const sx = [new Float32Array(N), new Float32Array(N), new Float32Array(N)], sy = [new Float32Array(N), new Float32Array(N), new Float32Array(N)];
  const cx = plW / 2, cy = plH / 2, hx = cx - R, hy = cy - R, Ll = Math.hypot(.55, .83), Lx = -.55 / Ll, Ly = -.83 / Ll;
  const fch = [1 + disp * .09, 1, 1 - disp * .09];
  for (let iv = 0; iv < gh; iv++) for (let iu = 0; iu < gw; iu++) {
    const k = iv * gw + iu, x = (iu + .5) / s, y = (iv + .5) / s, px = x - cx, py = y - cy;
    const qx = Math.abs(px) - hx, qy = Math.abs(py) - hy;
    const sd = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R;
    const cov = cl(.5 - sd * s, 0, 1); mask[k] = cov * 255;
    const d = Math.max(0, -sd);
    let nx, ny;
    if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; nx = qx / l * Math.sign(px); ny = qy / l * Math.sign(py) }
    else if (qx > qy) { nx = Math.sign(px); ny = 0 } else { nx = 0; ny = Math.sign(py) }
    const bx = cx + px / zoom, by = cy + py / zoom;
    let D = 0; if (d < E) { const t = 1 - d / E; D = bend * E * .3 * t * t }
    for (let c = 0; c < 3; c++) { sx[c][k] = bx + nx * D * fch[c]; sy[c][k] = by + ny * D * fch[c] }
    chroma[k] = disp > .02 && D > .05 ? 1 : 0;
    const w = Math.pow(Math.abs(nx * Lx + ny * Ly), 1.4);
    shine[k] = cl(rim * (.95 * Math.exp(-(d * d)) * (.3 + .7 * w) + .25 * Math.exp(-d / (E * .28)) * w), 0, 1) * 255;
  }
  return { gw, gh, mask, shine, chroma, sx, sy, cv: mkCanvas(gw, gh) };
}
function glassPass(gm, bk, BW, BH, M, Gs, tintRgb, out) {
  const { gw, gh, mask, shine, chroma, sx, sy } = gm, o = out.data;
  const A = M.a, B = M.b, Cc = M.c, Dd = M.d, Ee = M.e, Ff = M.f, mx = BW - 1.001, my = BH - 1.001;
  const sat = Gs.saturate, fill = cl(Gs.fill, 0, 1), ta = tintRgb ? (Gs.variant === 'regular' ? .3 : .2) : 0;
  const sxr = sx[0], syr = sy[0], sxg = sx[1], syg = sy[1], sxb = sx[2], syb = sy[2], stride = BW * 4;
  const N = gw * gh;
  for (let k = 0; k < N; k++) {
    const m = mask[k], i4 = k << 2;
    if (m === 0) { o[i4 + 3] = 0; continue }
    let r, g, b;
    if (!chroma[k]) {
      let X = A * sxg[k] + Cc * syg[k] + Ee, Y = B * sxg[k] + Dd * syg[k] + Ff;
      X = X < 0 ? 0 : X > mx ? mx : X; Y = Y < 0 ? 0 : Y > my ? my : Y;
      const x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, i = y0 * stride + (x0 << 2), w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      r = bk[i] * w00 + bk[i + 4] * w10 + bk[i + stride] * w01 + bk[i + stride + 4] * w11;
      g = bk[i + 1] * w00 + bk[i + 5] * w10 + bk[i + stride + 1] * w01 + bk[i + stride + 5] * w11;
      b = bk[i + 2] * w00 + bk[i + 6] * w10 + bk[i + stride + 2] * w01 + bk[i + stride + 6] * w11;
    } else {
      let X = A * sxr[k] + Cc * syr[k] + Ee, Y = B * sxr[k] + Dd * syr[k] + Ff;
      X = X < 0 ? 0 : X > mx ? mx : X; Y = Y < 0 ? 0 : Y > my ? my : Y;
      let x0 = X | 0, y0 = Y | 0, fx = X - x0, fy = Y - y0, i = y0 * stride + (x0 << 2);
      r = (bk[i] * (1 - fx) + bk[i + 4] * fx) * (1 - fy) + (bk[i + stride] * (1 - fx) + bk[i + stride + 4] * fx) * fy;
      X = A * sxg[k] + Cc * syg[k] + Ee; Y = B * sxg[k] + Dd * syg[k] + Ff;
      X = X < 0 ? 0 : X > mx ? mx : X; Y = Y < 0 ? 0 : Y > my ? my : Y;
      x0 = X | 0; y0 = Y | 0; fx = X - x0; fy = Y - y0; i = y0 * stride + (x0 << 2);
      g = (bk[i + 1] * (1 - fx) + bk[i + 5] * fx) * (1 - fy) + (bk[i + stride + 1] * (1 - fx) + bk[i + stride + 5] * fx) * fy;
      X = A * sxb[k] + Cc * syb[k] + Ee; Y = B * sxb[k] + Dd * syb[k] + Ff;
      X = X < 0 ? 0 : X > mx ? mx : X; Y = Y < 0 ? 0 : Y > my ? my : Y;
      x0 = X | 0; y0 = Y | 0; fx = X - x0; fy = Y - y0; i = y0 * stride + (x0 << 2);
      b = (bk[i + 2] * (1 - fx) + bk[i + 6] * fx) * (1 - fy) + (bk[i + stride + 2] * (1 - fx) + bk[i + stride + 6] * fx) * fy;
    }
    if (sat !== 1) { const l = .299 * r + .587 * g + .114 * b; r = l + (r - l) * sat; g = l + (g - l) * sat; b = l + (b - l) * sat }
    if (ta) { r += (tintRgb[0] - r) * ta; g += (tintRgb[1] - g) * ta; b += (tintRgb[2] - b) * ta }
    if (fill > 0) { r += (255 - r) * fill; g += (255 - g) * fill; b += (255 - b) * fill }
    const sh = shine[k] / 255; if (sh > 0) { r += (255 - r) * sh; g += (255 - g) * sh; b += (255 - b) * sh }
    o[i4] = r; o[i4 + 1] = g; o[i4 + 2] = b; o[i4 + 3] = m;
  }
}

/* ───────────────────────── 6. рисование плеера ───────────────────────── */
function drawWaveX(c, R, f) {
  const n = NB, step = R.w / n, bw = Math.max(.75, step * .56), head = f.prog * n, src = peaks || PH;
  const pp = new Path2D, pu = new Path2D;
  for (let i = 0; i < n; i++) {
    const grow = sm(cl((f.vis * 1.7 - .35 - i / n * .55) * 2.4, 0, 1)), dd = i + .5 - head,
      boost = f.live * (.9 * Math.exp(-dd * dd / 14) + .45 * (.5 + .5 * Math.sin(f.tms / 110 + i * 1.9))),
      hh = Math.max(2, Math.min(1, src[i] * (1 + boost)) * R.h * grow), x = R.x + i * step + (step - bw) / 2;
    if (!LINE) (i + .5 <= head ? pp : pu).addPath(rrPath(x, R.y + (R.h - hh) / 2, bw, hh, bw / 2));
  }
  if (LINE) { const th = R.h * .11; pu.addPath(rrPath(R.x, R.y + (R.h - th) / 2, R.w, th, th / 2)); pp.addPath(rrPath(R.x, R.y + (R.h - th) / 2, Math.max(.1, R.w * f.prog), th, th / 2)) }
  c.fillStyle = WU; c.fill(pu); c.fillStyle = WC; c.fill(pp);
}
function drawItems(c, sc, f, baseAlpha) {
  const dotColor = (col) => col;
  for (const it of sc.items) {
    const grp = sc.groups[it.g]; if (!grp) continue;
    const q = cl((f.vis - grp.o) * 2.6, 0, 1); if (q <= 0) continue;
    c.save();
    c.translate(f.ix, f.iy + (1 - q) * 2.2 * sc.cqw);
    const al = baseAlpha * q * (it.alpha == null ? 1 : it.alpha);
    c.globalAlpha = al;
    switch (it.t) {
      case 'box': {
        const R = it.R, path = rrPath(R.x, R.y, R.w, R.h, it.r);
        for (const sh of it.shadows) outerShadow(c, path, sh);
        if (it.bgA > .003) { c.fillStyle = it.bg; c.fill(path) }
        if (it.cover) { c.save(); c.clip(path); drawCover(c, it.cover, R.x, R.y, R.w, R.h); c.restore() }
        if (it.isCov && f.shine) { c.save(); c.clip(path); drawShine(c, R.x, R.y, R.w, R.h, f.shine.p, f.shine.cs); c.restore() }
        if (it.bw > 0) { c.lineWidth = it.bw; c.strokeStyle = it.bc; c.stroke(rrPath(R.x + it.bw / 2, R.y + it.bw / 2, R.w - it.bw, R.h - it.bw, it.r - it.bw / 2)) }
        break;
      }
      case 'text': {
        c.font = it.font; c.fillStyle = it.color; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
        if ('letterSpacing' in c) c.letterSpacing = it.ls && it.ls !== 'normal' ? it.ls : '0px';
        for (const ln of it.lines) drawText(c, it, ln.text, ln.x, ln.y);
        break;
      }
      case 'dtext': {
        c.font = it.font; c.fillStyle = it.color; c.textBaseline = 'alphabetic'; c.textAlign = it.align;
        drawText(c, it, it.which === 'tc' ? f.tc : f.td, it.align === 'right' ? it.R.x + it.R.w : it.R.x, it.y);
        break;
      }
      case 'svg': { setShadow(c, it.sh); c.drawImage(it.im, it.R.x, it.R.y, it.R.w, it.R.h); break }
      case 'bar': {
        const hp = (8 + Math.min(1, f.bytes[Math.min(500, Math.floor(2 + Math.pow(1.19, it.idx % 28) * 1.2))] / 255) * 92) / 100;
        const ph = it.parent.height, h = ph * hp, cy = it.R.y + it.R.h / 2;
        c.fillStyle = it.color; c.fill(rrPath(it.R.x, cy - h / 2, it.R.w, h, 1));
        break;
      }
      case 'wave': drawWaveX(c, it.R, f); break;
      case 'knob': {
        const wv = sc.wave, cxk = wv.x + f.prog * wv.w, cyk = wv.y + wv.h / 2, r = it.R.w / 2;
        const p = new Path2D(); p.arc(cxk, cyk, r, 0, Math.PI * 2);
        setShadow(c, it.sh); c.fillStyle = WC; c.fill(p); break;
      }
      case 'range': {
        const R = it.R, th = R.h, tr = it.tw / 2, cyr = R.y + R.h / 2, pw = R.w * it.p;
        c.fillStyle = WU; c.fill(rrPath(R.x, cyr - th / 2, R.w, th, th / 2));
        c.save(); c.clip(rrPath(R.x, cyr - th / 2, R.w, th, th / 2)); c.fillStyle = WC; c.fillRect(R.x, cyr - th / 2, pw, th); c.restore();
        const tx = R.x + tr + it.p * (R.w - 2 * tr), tp = new Path2D(); tp.arc(tx, cyr, tr, 0, Math.PI * 2);
        setShadow(c, { color: 'rgba(0,0,0,.35)', x: 0, y: 2, b: 8 }); c.fillStyle = '#fff'; c.fill(tp); break;
      }
    }
    c.restore();
  }
}
function drawPlayer(c, sc, M, f, glass, tintRgb) {
  const alpha = cl(f.vis * 2.2, 0, 1); if (alpha <= .001) return;
  c.save(); c.setTransform(M); c.globalAlpha = alpha;
  const path = rrPath(0, 0, sc.w, sc.h, sc.radius);
  if (sc.shadow) outerShadow(c, path, sc.shadow);
  if (f.kick > .01) outerShadow(c, path, { color: `rgba(163,15,34,${f.kick * .6})`, x: 0, y: 0, b: f.kick * 70 });
  if (glass) c.drawImage(glass.cv, 0, 0, sc.w, sc.h);
  c.save(); c.clip(path);
  // ::before — тонированный блик внизу слева
  const tint = rgbOf(sc.tint), cx = sc.w * .3, cy = sc.h * .9;
  c.save(); c.globalAlpha = alpha * cl(.35 + f.kick * .6, 0, 1); c.translate(cx, cy); c.scale(sc.w * .6, sc.h * .45);
  const gr = c.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(${tint[0]},${tint[1]},${tint[2]},${tint[3]})`); gr.addColorStop(.7, `rgba(${tint[0]},${tint[1]},${tint[2]},0)`);
  c.fillStyle = gr; c.fillRect(-2, -2, 4, 4); c.restore();
  drawItems(c, sc, f, alpha);
  if (f.shine) drawShine(c, 0, 0, sc.w, sc.h, f.shine.p, f.shine.ps * PLAYER_SHINE);
  c.restore(); c.restore();
}

/* 3D-наклон: плоский слой с плеером искажаем в перспективе (то же, что CSS perspective + rotateX/Y) */
function makeWarp(W, H) {
  const cv = mkCanvas(W, H), gl = cv.getContext('webgl', { premultipliedAlpha: true });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform sampler2D t;uniform vec2 size,piv;uniform mat3 inv;
    void main(){vec2 o=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)-piv;vec3 q=inv*vec3(o,1.);vec2 uv=(q.xy/q.z+piv)/size;
    gl_FragColor=(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)?vec4(0.):texture2D(t,uv);}`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const uSize = gl.getUniformLocation(pr, 'size'), uPiv = gl.getUniformLocation(pr, 'piv'), uInv = gl.getUniformLocation(pr, 'inv');
  gl.viewport(0, 0, W, H); gl.uniform2f(uSize, W, H);
  return (layer, px, py, rx, ry, d) => {
    const a = rx * Math.PI / 180, b = ry * Math.PI / 180;
    // гомография 3×3 и обратная к ней
    const h = [Math.cos(b), 0, 0, Math.sin(a) * Math.sin(b), Math.cos(a), 0, Math.sin(b) * Math.cos(a) / d, -Math.sin(a) / d, 1];
    const [A, B, C, D, E, F, G2, H2, I] = h, det = A * (E * I - F * H2) - B * (D * I - F * G2) + C * (D * H2 - E * G2);
    const inv = [E * I - F * H2, C * H2 - B * I, B * F - C * E, F * G2 - D * I, A * I - C * G2, C * D - A * F, D * H2 - E * G2, B * G2 - A * H2, A * E - B * D].map((v) => v / det);
    gl.uniformMatrix3fv(uInv, false, [inv[0], inv[3], inv[6], inv[1], inv[4], inv[7], inv[2], inv[5], inv[8]]);
    gl.uniform2f(uPiv, px, py);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, layer);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    return cv;
  };
}

/* ───────────────────────── 7. главный рендер ───────────────────────── */
let cancelFlag = false;
async function pickVideoConfig(W, H, fps, bitrate) {
  const lv = W * H > 1280 * 720 ? (fps > 30 ? '2a' : '28') : '1f';
  for (const codec of [`avc1.6400${lv}`, `avc1.4d00${lv}`, `avc1.4200${lv}`]) {
    const cfg = { codec, width: W, height: H, bitrate, framerate: fps, avc: { format: 'avc' }, latencyMode: 'quality' };
    try { const r = await VideoEncoder.isConfigSupported(cfg); if (r.supported) return cfg } catch {}
  }
  throw new Error('Этот браузер не умеет кодировать H.264. Используйте режим записи экрана.');
}
async function encodeAudio(audio, durSec, onP) {
  const tries = [{ codec: 'aac', cfg: { codec: 'mp4a.40.2', sampleRate: SR, numberOfChannels: 2, bitrate: 192000 } },
    { codec: 'opus', cfg: { codec: 'opus', sampleRate: SR, numberOfChannels: 2, bitrate: 160000 } }];
  let pick = null;
  if (typeof AudioEncoder !== 'undefined') for (const t of tries) { try { const r = await AudioEncoder.isConfigSupported(t.cfg); if (r.supported) { pick = t; break } } catch {} }
  if (!pick) return null;
  const chunks = []; let desc = null, err = null;
  const enc = new AudioEncoder({ output: (ch, meta) => { const d = new Uint8Array(ch.byteLength); ch.copyTo(d); chunks.push({ d, dur: ch.duration }); if (!desc && meta && meta.decoderConfig && meta.decoderConfig.description) desc = new Uint8Array(meta.decoderConfig.description.buffer ? meta.decoderConfig.description.buffer.slice(meta.decoderConfig.description.byteOffset, meta.decoderConfig.description.byteOffset + meta.decoderConfig.description.byteLength) : meta.decoderConfig.description) }, error: (e) => { err = e } });
  enc.configure(pick.cfg);
  const step = 4800;
  for (let i = 0; i < audio.len; i += step) {
    if (err) throw err; if (cancelFlag) throw new Error('cancel');
    const n = Math.min(step, audio.len - i), planar = new Float32Array(n * 2);
    planar.set(audio.L.subarray(i, i + n), 0); planar.set(audio.R.subarray(i, i + n), n);
    const ad = new AudioData({ format: 'f32-planar', sampleRate: SR, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i * 1e6 / SR), data: planar });
    enc.encode(ad); ad.close();
    if (enc.encodeQueueSize > 20) await tick();
    if ((i / step) % 40 === 0) { onP && onP(i / audio.len); await tick() }
  }
  await enc.flush(); enc.close(); if (err) throw err;
  return { codec: pick.codec, chunks, desc };
}

async function renderMP4(opt, onP) {
  const a = A0(), b = B0(), rate = +$('#sp').value || 1, durSrc = b - a, dur = durSrc / rate, fps = opt.fps;
  if (!(durSrc > .5)) throw new Error('Выберите отрывок подлиннее (хотя бы пол секунды).');
  if (dur > 300) throw new Error('Отрывок длиннее 5 минут. Сократите его для рендера.');
  const ratio = RES[fmt], long = opt.res === 1080 ? 1080 : 720;
  const W = ratio[0] >= ratio[1] ? Math.round(long * ratio[0] / ratio[1] / 2) * 2 : long, H = ratio[0] >= ratio[1] ? long : Math.round(long * ratio[1] / ratio[0] / 2) * 2;
  onP({ phase: 'prep', text: 'Готовлю сцену…', frac: 0 });
  computePeaks();
  const scene = await snapshot();
  const s = W / scene.stageW, stW = scene.stageW, stH = H / s;
  scene.wave = scene.items.find((i) => i.t === 'wave').R;
  const nFrames = Math.floor(dur * fps);
  onP({ phase: 'audio', text: 'Обрабатываю звук…', frac: 0 });
  const audio = await buildAudio(a, b, rate, dur);
  const bitrate = Math.min(25e6, Math.round(W * H * fps * .2));
  const vcfg = await pickVideoConfig(W, H, fps, bitrate);
  onP({ phase: 'audio', text: 'Кодирую звук…', frac: 0 });
  const aenc = await encodeAudio(audio, dur, (f) => onP({ phase: 'audio', text: 'Кодирую звук…', frac: f }));

  // холсты
  const bkCv = mkCanvas(W, H), bk = bkCv.getContext('2d', { willReadFrequently: true });
  const blurCv = G.blur > .4 ? mkCanvas(W, H) : null, blurX = blurCv && blurCv.getContext('2d', { willReadFrequently: true });
  const outCv = mkCanvas(W, H), oc = outCv.getContext('2d', { alpha: false });
  const bigBg = makeBigBg(W, H), bgc = $('#bgc').value;
  const warp = FX.sway.on && FX.sway.tilt > 0 ? makeWarp(W, H) : null, layer = warp && mkCanvas(W, H), lc = layer && layer.getContext('2d');
  const gm = buildGlass(scene, s, G), gimg = new ImageData(gm.gw, gm.gh), gx = gm.cv.getContext('2d');
  const tintRgb = G.tint ? rgbOf(G.tint) : null;
  const shk = +$('#shk').value, sim = makeSim({ a, b, rate, intro: IN(), outro: OUT(), shk, moments, audio });
  const dpos = fmt === '16/9' ? [pos, 0] : fmt === '9/16' ? [0, pos] : [0, 0];

  // видеокодировщик
  const vchunks = []; let avcC = null, verr = null;
  const venc = new VideoEncoder({ output: (ch, meta) => { const d = new Uint8Array(ch.byteLength); ch.copyTo(d); vchunks.push({ d, ts: ch.timestamp, key: ch.type === 'key' }); if (!avcC && meta && meta.decoderConfig && meta.decoderConfig.description) { const ds = meta.decoderConfig.description; avcC = new Uint8Array(ds instanceof ArrayBuffer ? ds : ds.buffer.slice(ds.byteOffset, ds.byteOffset + ds.byteLength)) } }, error: (e) => { verr = e } });
  venc.configure(vcfg);

  let simK = 0, t0 = performance.now(), lastUi = 0;
  const frameDur = 1 / fps;
  for (let i = 0; i < nFrames; i++) {
    if (cancelFlag) throw new Error('cancel'); if (verr) throw verr;
    const T = i * frameDur;
    while (simK * (1 / SIM_HZ) <= T + 1e-9) { sim.step(simK); simK++ }
    const S = sim.S;
    // 1. фон + снег
    bk.setTransform(s, 0, 0, s, 0, 0); paintStageX(bk, stW, stH, sim, bigBg, bgc);
    oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalAlpha = 1; oc.drawImage(bkCv, 0, 0);
    // 2. матрица плеера
    const fp = (T % 9) / 9, tri = fp < .5 ? fp * 2 : 2 - fp * 2, fy = (-.6 + 1.2 * sm(tri)) / 100 * scene.h, sv = .84 + .16 * sim.vis;
    const sw = swayAt(T), pvX = scene.C.x + dpos[0] + S.px[0] + sw.x * scene.w, pvY = scene.C.y + dpos[1] + S.py[0] + sw.y * scene.w;
    const qq = ioAt(sim.vis, (sim.cur - a) / (b - a) < .5);
    const M = new DOMMatrix().scale(s).translate(pvX, pvY).rotate(S.pr[0] + sw.rz).scale(1 + S.ps[0]).scale(sv).translate(qq.x * scene.w, qq.y * scene.w).rotate(qq.r).scale(qq.s * qq.sx, qq.s).translate(0, fy).translate(-scene.w / 2, -scene.h / 2);
    // 3. стекло
    let glass = null;
    if (sim.vis > .02) {
      let src = bkCv;
      if (blurCv) { blurX.setTransform(1, 0, 0, 1, 0, 0); if (CF) { blurX.filter = `blur(${G.blur * s}px)`; blurX.drawImage(bkCv, 0, 0); blurX.filter = 'none' } else softBlur(blurX, bkCv, 0, 0, W, H, G.blur * s, W, H); src = blurCv }
      // читаем фон только вокруг плеера: так в разы быстрее, чем целый кадр
      const cs4 = [[0, 0], [scene.w, 0], [0, scene.h], [scene.w, scene.h]].map(([x, y]) => M.transformPoint(new DOMPoint(x, y)));
      const pad = (G.bend * G.edge * .3 + 8) * s * 1.4 * (1 + Math.abs(S.ps[0]));
      const bx0 = Math.max(0, Math.floor(Math.min(...cs4.map((p) => p.x)) - pad)), by0 = Math.max(0, Math.floor(Math.min(...cs4.map((p) => p.y)) - pad));
      const bx1 = Math.min(W, Math.ceil(Math.max(...cs4.map((p) => p.x)) + pad)), by1 = Math.min(H, Math.ceil(Math.max(...cs4.map((p) => p.y)) + pad));
      const bwid = bx1 - bx0, bhei = by1 - by0;
      if (bwid > 2 && bhei > 2) {
        const bkd = src.getContext('2d').getImageData(bx0, by0, bwid, bhei).data, M2 = new DOMMatrix([M.a, M.b, M.c, M.d, M.e - bx0, M.f - by0]);
        glassPass(gm, bkd, bwid, bhei, M2, G, tintRgb, gimg); gx.putImageData(gimg, 0, 0); glass = gm;
      }
    }
    // 4. плеер
    const cur = sim.cur;
    const f = { vis: sim.vis, kick: sim.kick, live: sim.live, tms: sim.tms, prog: cl((cur - a) / (b - a), 0, 1), ix: S.ix[0], iy: S.iy[0], tc: fm2(cur - a), td: '-' + fm2(b - cur), bytes: sim.bytes };
    const sp = sim.shine ? (sim.t - sim.shine.t) / SHINE_DUR : 1; f.shine = sp < 1 ? { p: sp, cs: sim.shine.cs, ps: sim.shine.ps } : null;
    if (warp) {
      lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, W, H);
      drawPlayer(lc, scene, M, f, glass, tintRgb);
      oc.setTransform(1, 0, 0, 1, 0, 0); oc.drawImage(warp(layer, pvX * s, pvY * s, sw.rx, sw.ry, scene.w * 2.6 * s), 0, 0);
    } else drawPlayer(oc, scene, M, f, glass, tintRgb);
    // 5. вспышка
    if (sim.flash >= .01) {
      oc.save(); oc.setTransform(s, 0, 0, s, 0, 0); oc.globalAlpha = Math.min(1, sim.flash);
      oc.translate(stW * .5, stH * .45); oc.scale(stW * .7, stH * .6);
      const g2 = oc.createRadialGradient(0, 0, 0, 0, 0, 1); g2.addColorStop(0, '#fff'); g2.addColorStop(.55, 'rgba(255,255,255,.82)'); g2.addColorStop(1, 'rgba(255,236,240,.55)');
      oc.fillStyle = g2; oc.fillRect(-3, -3, 6, 6); oc.restore();
    }
    // 6. в кодировщик
    const vf = new VideoFrame(outCv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
    venc.encode(vf, { keyFrame: i % (fps * 2) === 0 }); vf.close();
    while (venc.encodeQueueSize > 6) { await tick(); if (verr) throw verr }
    const now = performance.now();
    if (now - lastUi > 120 || i === nFrames - 1) {
      lastUi = now; const el = (now - t0) / 1000, left = i > 5 ? el / (i + 1) * (nFrames - i - 1) : null;
      onP({ phase: 'video', text: `Кадр ${i + 1} из ${nFrames}`, frac: (i + 1) / nFrames, eta: left, canvas: outCv });
      await tick();
    }
  }
  await venc.flush(); venc.close(); if (verr) throw verr;
  onP({ phase: 'mux', text: 'Собираю MP4…', frac: 1 });
  await tick();
  if (!avcC) throw new Error('Кодировщик не вернул параметры H.264.');
  const mux = new Mp4Muxer({ width: W, height: H, fps, avcC, audio: aenc ? { codec: aenc.codec, sampleRate: SR, channels: 2, desc: aenc.desc } : null });
  for (const c of vchunks) mux.addVideo(c.d, c.ts, c.key);
  if (aenc) for (const c of aenc.chunks) mux.addAudio(c.d, c.dur);
  const file = mux.finish();
  return { blob: new Blob([file], { type: 'video/mp4' }), W, H, fps, audioCodec: aenc ? aenc.codec : null, frames: nFrames, seconds: (performance.now() - t0) / 1000 };
}

/* ───────────────────────── 8. окно «Сохранить видео» ───────────────────────── */
const ui = { res: 1080, fps: 30, url: null, blob: null, name: 'liquidmusic.mp4' };
const phaseShow = (p) => { ['setup', 'prog', 'done', 'err'].forEach((n) => { const e = $('#ov' + n); if (e) e.hidden = n !== p }) };
function fmtEta(s) { if (s == null) return ''; s = Math.max(0, Math.round(s)); return s >= 60 ? `Осталось около ${Math.ceil(s / 60)} мин` : `Осталось около ${s} с` }
window.exp = () => {
  $('#ov').hidden = false; phaseShow('setup');
  const ok = typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined' && typeof Mp4Muxer !== 'undefined';
  $('#rgo').hidden = !ok; $('#rnoapi').hidden = ok;
};
window.closeOv = () => { if (!$('#ovprog').hidden) { cancelFlag = true } $('#ov').hidden = true };
window.setRes = (v) => { ui.res = v; $$('#rres button').forEach((b) => b.classList.toggle('on', +b.dataset.v === v)) };
window.setFps = (v) => { ui.fps = v; $$('#rfps button').forEach((b) => b.classList.toggle('on', +b.dataset.v === v)) };
window.cancelRender = () => { cancelFlag = true };
window.startRender = async () => {
  if (!au.src) { toast('Сначала загрузите песню'); return }
  if (!au.paused) toggle();
  cancelFlag = false; phaseShow('prog');
  const bar = $('#rbar'), txt = $('#rtxt'), eta = $('#reta'), pv = $('#rprev'), pvx = pv.getContext('2d');
  bar.style.width = '0%'; txt.textContent = 'Готовлю сцену…'; eta.textContent = '';
  try {
    const res = await renderMP4({ res: ui.res, fps: ui.fps }, (p) => {
      txt.textContent = p.text; bar.style.width = Math.round(p.frac * 100) + '%'; eta.textContent = fmtEta(p.eta);
      if (p.canvas) { const k = Math.min(1, 240 / Math.max(p.canvas.width, p.canvas.height)); pv.width = Math.round(p.canvas.width * k); pv.height = Math.round(p.canvas.height * k); pvx.drawImage(p.canvas, 0, 0, pv.width, pv.height) }
    });
    if (ui.url) URL.revokeObjectURL(ui.url);
    ui.blob = res.blob; ui.url = URL.createObjectURL(res.blob);
    const title = ($('[data-k=title]') && $('[data-k=title]').textContent.trim()) || 'liquidmusic';
    ui.name = title.replace(/[^\p{L}\p{N} ._-]+/gu, '').trim().slice(0, 60) || 'liquidmusic';
    ui.name += '.mp4';
    const mb = (res.blob.size / 1048576).toFixed(1);
    $('#rinfo').textContent = `${res.W}×${res.H}, ${res.fps} к/с, ${mb} МБ` + (res.audioCodec ? `, звук ${res.audioCodec === 'aac' ? 'AAC' : 'Opus'}` : ', без звука') + `. Рендер занял ${Math.round(res.seconds)} с.`;
    $('#ropusnote').hidden = res.audioCodec !== 'opus';
    $('#rnoaudio').hidden = !!res.audioCodec;
    phaseShow('done');
  } catch (e) {
    if (e && e.message === 'cancel') { phaseShow('setup') }
    else { console.error(e); $('#rerr').textContent = (e && e.message) || String(e); phaseShow('err') }
  } finally { setPlayUI(!au.paused) }
};
window.saveRender = async () => {
  if (!ui.blob) return;
  const file = new File([ui.blob], ui.name, { type: 'video/mp4' });
  if (navigator.canShare && navigator.canShare({ files: [file] }) && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
    try { await navigator.share({ files: [file], title: ui.name }); return } catch (e) { if (e && e.name === 'AbortError') return }
  }
  const a = document.createElement('a'); a.href = ui.url; a.download = ui.name; document.body.appendChild(a); a.click(); a.remove();
};
setTimeout(() => { if ($('#rres')) { setRes(1080); setFps(30) } }, 0);

window.__lmRender = { renderMP4, snapshot, buildGlass, makeSim };   // для отладки
})();
