// FONDO "SALA DE CONTROL": canvas con módulos de datos, lluvia de caracteres,
// marcas gráficas y glitch. Todo en bucle continuo (nunca se queda vacío).
// Durante el arranque se ve más intenso y siempre en oscuro (setBoost).
import { $, pad, rnd, ri, pick, hex, reduced as isReduced, finePointer as isFine } from "./utils.js";

export function initBackground() {
  const reduced = isReduced(), finePointer = isFine();
  const cv = $("#bg"), g = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, widgets = [], marks = [], lastDraw = 0, lastSpawn = 0, pal, boost = 1;
  const scan = { y: -1, next: performance.now() + 2500 };
  const glitch = { until: 0, next: performance.now() + 4000 };
  const mouse = { x: -1, y: -1 };
  const T0 = performance.now();
  const OPS = ["MOV", "PUSH", "CALL", "SYNC", "LOAD", "EMIT", "FETCH", "PARSE", "ROUTE", "QUERY", "AUTH", "HASH", "FLUSH", "SPAWN", "BIND", "JMP"];
  const TAGS = ["NODE", "CORE", "DATA", "LINK", "PROC", "GRID", "SCAN", "FLOW", "UPLNK", "CACHE", "RPA", "API"];
  const SIZES = { stream: [260, 170], hex: [236, 120], barcode: [190, 74], radar: [136, 136], wave: [250, 86], big: [230, 76], meters: [150, 86], reticle: [124, 124] };
  const TYPES = Object.keys(SIZES);
  const F = (px, fam = '"JetBrains Mono", monospace', w = 400) => `${w} ${px * dpr}px ${fam}`;

  function palette() {
    // durante el arranque siempre en oscuro
    const dark = boost > 1 || document.documentElement.dataset.theme !== "light";
    pal = dark
      ? { ink: "233,236,241", acid: "198,255,61", cyan: "61,224,255", purple: "167,139,250", pink: "255,61,139", bg: "7,9,13", k: 0.62 * boost }
      : {
          // Modo claro estilo póster: colores intensos y cada módulo teñido de su color
          ink: "10,11,16", acid: "96,160,0", cyan: "0,98,230", purple: "112,56,245", pink: "228,24,112", bg: "247,246,242", k: 1.15,
          tints: { acid: "52,96,0", cyan: "0,62,170", purple: "78,30,190", pink: "170,10,80", ink: "10,11,16" },
        };
  }
  /** En modo claro, la "tinta" de cada elemento toma su color de acento (mezcla de colores). */
  function tinted(accent, fn) {
    if (!pal.tints) return fn();
    const base = pal.ink;
    pal.ink = pal.tints[accent] || base;
    try { fn(); } finally { pal.ink = base; }
  }
  const col = (c, a) => `rgba(${pal[c]},${Math.max(0, a * pal.k).toFixed(3)})`;
  const codeLine = () => `${hex(4)}  ${pick(OPS).padEnd(5)} ${pick(["R" + ri(0, 9), "0x" + hex(2), pick(TAGS), "@" + hex(3)])}${Math.random() < 0.35 ? "  ; " + pick(["ok", "sync", "wait", "ack", "retry", "200"]) : ""}`;

  function init(type) {
    switch (type) {
      case "stream": return { lines: [], cur: "", target: codeLine(), acc: 0 };
      case "hex": return { cells: Array.from({ length: 48 }, () => hex(2)), hot: new Array(48).fill(0), acc: 0, addr: ri(0x1000, 0xfff0) };
      case "barcode": return { bars: Array.from({ length: 70 }, bar), acc: 0, id: hex(10) };
      case "radar": return { blips: [] };
      case "wave": return { f1: rnd(0.02, 0.04), f2: rnd(0.07, 0.12), a1: rnd(0.22, 0.32), a2: rnd(0.06, 0.12), sp: rnd(1.2, 2.6), val: rnd(1, 9) };
      case "big": return { kind: pick(["uptime", "coord", "sig"]), base: rnd(60, 95) };
      case "meters": return { v: Array.from({ length: 10 }, Math.random), t: Array.from({ length: 10 }, Math.random), acc: 0 };
      case "reticle": return { px: 0.5, py: 0.5, tx: rnd(0.2, 0.8), ty: rnd(0.2, 0.8), lockT: 0 };
    }
  }
  function bar() { return { w: ri(1, 4), on: Math.random() < 0.72, hi: Math.random() < 0.08 }; }
  const targetCount = () => Math.max(3, Math.min(12, Math.round((innerWidth * innerHeight) / 130000)));

  function spawn(now) {
    const type = pick(TYPES), [bw, bh] = SIZES[type];
    const w = bw * dpr, h = bh * dpr, m = 16 * dpr, top = 80 * dpr;
    if (W - w - m <= m || H - h - m <= top) return;
    for (let k = 0; k < 24; k++) {
      const x = rnd(m, W - w - m), y = rnd(top, H - h - m);
      if (widgets.some((o) => x < o.x + o.w + m && x + w + m > o.x && y < o.y + o.h + m && y + h + m > o.y)) continue;
      widgets.push({ type, x, y, w, h, born: now, life: rnd(10000, 22000), accent: pick(["acid", "cyan", "purple", "acid", "pink"]), tag: pick(TAGS) + "-" + hex(2), s: init(type) });
      return;
    }
  }
  function resize() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = cv.width = Math.floor(innerWidth * dpr); H = cv.height = Math.floor(innerHeight * dpr);
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    widgets = []; marks = [];
    const step = 56 * dpr;
    for (let i = 0; i < 28; i++) marks.push({ x: ri(1, Math.floor(W / step)) * step, y: ri(1, Math.floor(H / step)) * step, ph: rnd(0, 10), sp: rnd(0.3, 1.2), label: Math.random() < 0.4 ? hex(4) : null });
    const now = performance.now();
    for (let i = 0; i < targetCount(); i++) spawn(now - rnd(600, 8000));
    rain = Array.from({ length: Math.max(4, Math.round(innerWidth / 120)) }, () => newDrop(true));
    decals = Array.from({ length: decalCount() }, () => newDecal(now, rnd(1300, 10000)));
  }

  /* ---- Lluvia de caracteres (bucle infinito) ---- */
  const RAIN_CH = "01ABCDEF<>/\\|=+*#%▮▯◆◇△▽";
  let rain = [];
  const rc = () => RAIN_CH[(Math.random() * RAIN_CH.length) | 0];
  const sideK = (x) => 0.3 + 0.7 * Math.min(1, Math.abs(x - W / 2) / (W * 0.34));
  function newDrop(initial) {
    const lh = 14 * dpr;
    return { x: ri(1, Math.max(2, Math.floor(W / lh) - 1)) * lh, y: initial ? rnd(0, H * 1.2) : rnd(-H * 0.3, 0), sp: rnd(25, 80) * dpr, len: ri(6, 16), ch: Array.from({ length: 16 }, rc), acc: 0, accent: pick(["acid", "purple", "cyan", "acid", "pink"]) };
  }
  function drawRain(dt) {
    const lh = 14 * dpr;
    g.font = F(10); g.textBaseline = "top"; g.textAlign = "center";
    for (let i = 0; i < rain.length; i++) {
      const d = rain[i];
      d.y += (d.sp * dt) / 1000;
      d.acc += dt; if (d.acc > 90) { d.acc = 0; d.ch[ri(0, 15)] = rc(); }
      const k = sideK(d.x);
      for (let j = 0; j < d.len; j++) {
        const yy = d.y - j * lh; if (yy < -lh || yy > H) continue;
        const head = pal.tints ? d.accent : "acid";
        g.fillStyle = j === 0 ? col(head, 0.55 * k) : col(pal.tints ? d.accent : "ink", 0.2 * (1 - j / d.len) * k);
        g.fillText(d.ch[j], d.x, yy);
      }
      if (d.y - d.len * lh > H) rain[i] = newDrop(false);
    }
    g.textAlign = "left";
  }

  /* ---- Marcas gráficas (siempre presentes: al morir una, nace otra) ---- */
  const DECAL_TYPES = ["bigtxt", "hazard", "chevrons", "target", "tag", "dots", "blocks", "tri", "arcs", "ruler"];
  const BIG_WORDS = ["07", "A-13", "MALR", "0x2F", "SEC.4", "//09", "R-77", "N°3", "X1"];
  const TAG_WORDS = ["ZONA 07", "ACCESO // NIVEL 3", "NO AUTORIZADO", "SYS.ERR 0x3F", "UPLINK OK", "SEÑAL PERDIDA", "PROTOCOLO 9", "MALR // OS", "ENLACE ACTIVO"];
  let decals = [];
  const decalCount = () => Math.max(4, Math.min(11, Math.round((innerWidth * innerHeight) / 190000)));
  function newDecal(now, aged = 0) {
    const type = pick(DECAL_TYPES);
    const d = { type, born: now - aged, life: rnd(14000, 30000), accent: pick(["acid", "pink", "cyan", "purple", "ink", "acid"]),
      x: rnd(0.03, 0.9) * W, y: rnd(100 * dpr, Math.max(110 * dpr, H - 60 * dpr)), vx: rnd(-4, 4) * dpr, vy: rnd(-3, 3) * dpr, flick: 0, s: {} };
    switch (type) {
      case "bigtxt": d.s = { txt: pick(BIG_WORDS), size: rnd(90, 170) }; break;
      case "hazard": d.s = { w: rnd(140, 320), h: rnd(10, 18) }; break;
      case "chevrons": d.s = { n: ri(4, 8) }; break;
      case "target": d.s = { r: rnd(30, 70) }; break;
      case "tag": d.s = { txt: pick(TAG_WORDS), code: hex(4) }; break;
      case "dots": d.s = { on: Array.from({ length: 60 }, () => Math.random() < 0.3), acc: 0 }; break;
      case "blocks": d.s = { on: Array.from({ length: 81 }, () => Math.random() < 0.5), acc: 0 }; break;
      case "tri": d.s = { size: rnd(34, 60) }; break;
      case "arcs": d.s = { r: rnd(50, 120), sp: [rnd(0.2, 0.6), -rnd(0.1, 0.4), rnd(0.3, 0.9)] }; break;
      case "ruler": d.s = { w: rnd(180, 360) }; break;
    }
    return d;
  }
  function drawDecal(d, now, dt) { tinted(d.accent, () => drawDecalInner(d, now, dt)); }
  function drawDecalInner(d, now, dt) {
    const age = now - d.born, left = d.life - age;
    d.x += (d.vx * dt) / 1000; d.y += (d.vy * dt) / 1000;
    const A = Math.max(0, Math.min(1, age / 1200, left / 1200)) * sideK(d.x);
    if (dt && Math.random() < 0.004) d.flick = now + rnd(60, 160);
    if (now < d.flick && Math.random() < 0.5) return;
    const s = d.s, x = d.x, y = d.y, t = (now - T0) / 1000;
    g.lineWidth = dpr;
    switch (d.type) {
      case "bigtxt": {
        g.font = F(s.size, '"Chakra Petch", sans-serif', 700); g.textBaseline = "middle";
        g.strokeStyle = col(d.accent, 0.16 * A); g.strokeText(s.txt, x, y);
        break;
      }
      case "hazard": {
        const w = s.w * dpr, h = s.h * dpr, st = 16 * dpr, off = (t * 20 * dpr) % st;
        g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
        g.fillStyle = col(d.accent, 0.3 * A);
        for (let i = -h - st; i < w + h; i += st) {
          g.beginPath(); g.moveTo(x + i + off, y + h); g.lineTo(x + i + off + h, y); g.lineTo(x + i + off + h + 7 * dpr, y); g.lineTo(x + i + off + 7 * dpr, y + h); g.closePath(); g.fill();
        }
        g.restore();
        g.strokeStyle = col(d.accent, 0.35 * A); g.strokeRect(x, y, w, h);
        break;
      }
      case "chevrons": {
        const lit = Math.floor(t * 7) % (s.n + 3), sz = 9 * dpr;
        g.lineWidth = 2 * dpr;
        for (let i = 0; i < s.n; i++) {
          g.strokeStyle = col(i === lit ? d.accent : "ink", (i === lit ? 0.8 : 0.18) * A);
          const cx = x + i * sz * 1.3;
          g.beginPath(); g.moveTo(cx, y - sz); g.lineTo(cx + sz * 0.8, y); g.lineTo(cx, y + sz); g.stroke();
        }
        g.lineWidth = dpr;
        break;
      }
      case "target": {
        const r = s.r * dpr;
        g.strokeStyle = col("ink", 0.22 * A);
        g.beginPath(); g.arc(x, y, r * 0.55, 0, Math.PI * 2); g.stroke();
        g.beginPath();
        g.moveTo(x - r * 1.2, y); g.lineTo(x - r * 0.3, y); g.moveTo(x + r * 0.3, y); g.lineTo(x + r * 1.2, y);
        g.moveTo(x, y - r * 1.2); g.lineTo(x, y - r * 0.3); g.moveTo(x, y + r * 0.3); g.lineTo(x, y + r * 1.2);
        g.stroke();
        g.setLineDash([4 * dpr, 6 * dpr]); g.lineDashOffset = -t * 20 * dpr;
        g.strokeStyle = col(d.accent, 0.45 * A); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
        g.setLineDash([]);
        g.fillStyle = col(d.accent, 0.7 * A); g.fillRect(x - 1.5 * dpr, y - 1.5 * dpr, 3 * dpr, 3 * dpr);
        break;
      }
      case "tag": {
        g.font = F(10, '"JetBrains Mono", monospace', 500); g.textBaseline = "middle";
        const tw = g.measureText(s.txt).width, p = 7 * dpr, h = 20 * dpr;
        g.fillStyle = col(d.accent, 0.5 * A); g.fillRect(x, y, tw + p * 2, h);
        g.fillStyle = `rgba(${pal.bg},${Math.min(1, 0.85 * A * pal.k / 0.62).toFixed(3)})`; g.fillText(s.txt, x + p, y + h / 2);
        g.strokeStyle = col(d.accent, 0.4 * A); g.strokeRect(x + tw + p * 2, y, 48 * dpr, h);
        g.fillStyle = col(d.accent, 0.55 * A); g.fillText(s.code, x + tw + p * 2 + 7 * dpr, y + h / 2);
        break;
      }
      case "dots": {
        s.acc += dt; if (s.acc > 380) { s.acc = 0; for (let i = 0; i < 8; i++) { const j = ri(0, 59); s.on[j] = !s.on[j]; } }
        const sp = 9 * dpr;
        for (let i = 0; i < 60; i++) {
          g.fillStyle = s.on[i] ? col(d.accent, 0.6 * A) : col("ink", 0.12 * A);
          g.fillRect(x + (i % 10) * sp, y + Math.floor(i / 10) * sp, 2.5 * dpr, 2.5 * dpr);
        }
        break;
      }
      case "blocks": {
        s.acc += dt; if (s.acc > 300) { s.acc = 0; for (let i = 0; i < 5; i++) { const j = ri(0, 80); s.on[j] = !s.on[j]; } }
        const c = 5 * dpr;
        for (let i = 0; i < 81; i++) {
          const bx = i % 9, by = Math.floor(i / 9);
          const finder = (bx < 3 && by < 3) || (bx > 5 && by < 3) || (bx < 3 && by > 5);
          if (finder || s.on[i]) { g.fillStyle = col(finder ? d.accent : "ink", (finder ? 0.5 : 0.3) * A); g.fillRect(x + bx * c, y + by * c, c - dpr, c - dpr); }
        }
        break;
      }
      case "tri": {
        const sz = s.size * dpr, on = Math.floor(t * 1.5) % 2 === 0;
        g.strokeStyle = col(d.accent, (on ? 0.6 : 0.2) * A); g.lineWidth = 2 * dpr;
        g.beginPath(); g.moveTo(x, y - sz / 2); g.lineTo(x + sz / 2, y + sz / 2.4); g.lineTo(x - sz / 2, y + sz / 2.4); g.closePath(); g.stroke();
        g.lineWidth = dpr;
        g.font = F(s.size * 0.45, '"Chakra Petch", sans-serif', 700); g.textAlign = "center"; g.textBaseline = "middle";
        g.fillStyle = col(d.accent, (on ? 0.7 : 0.25) * A); g.fillText("!", x, y + sz * 0.08);
        g.textAlign = "left";
        break;
      }
      case "arcs": {
        s.sp.forEach((sp, i) => {
          const r = s.r * dpr * (1 - i * 0.22), a0 = t * sp + i;
          g.setLineDash(i === 1 ? [2 * dpr, 5 * dpr] : []);
          g.strokeStyle = col(i === 0 ? d.accent : "ink", (i === 0 ? 0.4 : 0.2) * A); g.lineWidth = (i === 0 ? 2 : 1) * dpr;
          g.beginPath(); g.arc(x, y, r, a0, a0 + Math.PI * (0.5 + i * 0.4)); g.stroke();
        });
        g.setLineDash([]); g.lineWidth = dpr;
        break;
      }
      case "ruler": {
        const w = s.w * dpr;
        g.strokeStyle = col("ink", 0.25 * A); g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y);
        for (let i = 0; i <= 20; i++) { const xx = x + (w * i) / 20, L = (i % 5 === 0 ? 8 : 4) * dpr; g.moveTo(xx, y); g.lineTo(xx, y - L); }
        g.stroke();
        const p = (Math.sin(t * 0.8 + s.w) + 1) / 2, mx = x + w * p;
        g.fillStyle = col(d.accent, 0.8 * A);
        g.beginPath(); g.moveTo(mx, y + 2 * dpr); g.lineTo(mx - 4 * dpr, y + 9 * dpr); g.lineTo(mx + 4 * dpr, y + 9 * dpr); g.fill();
        g.font = F(8); g.textBaseline = "top"; g.fillText((p * 100).toFixed(1), mx + 6 * dpr, y + 3 * dpr);
        break;
      }
    }
  }

  function corners(x, y, w, h, L) {
    g.beginPath();
    g.moveTo(x, y + L); g.lineTo(x, y); g.lineTo(x + L, y);
    g.moveTo(x + w - L, y); g.lineTo(x + w, y); g.lineTo(x + w, y + L);
    g.moveTo(x, y + h - L); g.lineTo(x, y + h); g.lineTo(x + L, y + h);
    g.moveTo(x + w - L, y + h); g.lineTo(x + w, y + h); g.lineTo(x + w, y + h - L);
    g.stroke();
  }

  function drawWidget(o, now, dt) { tinted(o.accent, () => drawWidgetInner(o, now, dt)); }
  function drawWidgetInner(o, now, dt) {
    const age = now - o.born, left = o.life - age;
    const fade = Math.min(1, age / 700, left / 800);
    // los módulos cerca del centro (donde está el contenido) se atenúan
    const cxw = o.x + o.w / 2, side = Math.min(1, Math.abs(cxw - W / 2) / (W * 0.34));
    const A = fade * (0.4 + 0.6 * side);
    const e = 1 - Math.pow(1 - Math.min(1, age / 450), 3);
    const ex = o.x + (o.w / 2) * (1 - e), ey = o.y + (o.h / 2) * (1 - e);
    g.lineWidth = dpr; g.strokeStyle = col("ink", 0.4 * A);
    corners(ex, ey, o.w * e, o.h * e, 12 * dpr);
    const CA = A * Math.max(0, Math.min(1, (age - 350) / 400));
    if (CA <= 0) return;
    const { x, y, w, h, s } = o;
    g.textBaseline = "top";
    g.font = F(9); g.fillStyle = col("ink", 0.5 * CA);
    g.fillText(`[${o.tag}]`, x + 6 * dpr, y + 5 * dpr);
    if (Math.floor(now / 500) % 2) { g.fillStyle = col(o.accent, 0.9 * CA); g.fillRect(x + w - 12 * dpr, y + 6 * dpr, 5 * dpr, 5 * dpr); }
    const cx = x + 6 * dpr, cy = y + 20 * dpr, cw = w - 12 * dpr, ch = h - 26 * dpr;

    switch (o.type) {
      case "stream": {
        const lh = 13 * dpr, rows = Math.max(2, Math.floor(ch / lh));
        s.acc += dt;
        while (s.acc > 26) {
          s.acc -= 26;
          if (s.cur.length < s.target.length) s.cur += s.target[s.cur.length];
          else { s.lines.push(s.cur); s.cur = ""; s.target = codeLine(); s.acc -= rnd(60, 450); if (s.lines.length > rows - 1) s.lines.shift(); }
        }
        g.font = F(10);
        s.lines.forEach((l, i) => { g.fillStyle = col("ink", (0.18 + 0.22 * (i / rows)) * CA); g.fillText(l, cx, cy + i * lh); });
        const yy = cy + s.lines.length * lh;
        g.fillStyle = col(o.accent, 0.85 * CA); g.fillText(s.cur, cx, yy);
        if (Math.floor(now / 280) % 2) g.fillRect(cx + g.measureText(s.cur).width + 2 * dpr, yy, 6 * dpr, 10 * dpr);
        break;
      }
      case "hex": {
        s.acc += dt;
        if (s.acc > 110) { s.acc = 0; for (let j = 0; j < 3; j++) { const i = ri(0, 47); s.cells[i] = hex(2); s.hot[i] = now; } }
        g.font = F(9.5);
        const lh = ch / 6, colW = (cw - 40 * dpr) / 8;
        for (let r = 0; r < 6; r++) {
          g.fillStyle = col("ink", 0.32 * CA);
          g.fillText((s.addr + r * 8).toString(16).toUpperCase().padStart(4, "0"), cx, cy + r * lh);
          for (let c = 0; c < 8; c++) {
            const i = r * 8 + c, hot = now - s.hot[i] < 600;
            g.fillStyle = hot ? col(o.accent, 0.95 * CA) : col("ink", 0.24 * CA);
            g.fillText(s.cells[i], cx + 40 * dpr + c * colW, cy + r * lh);
          }
        }
        break;
      }
      case "barcode": {
        s.acc += dt;
        if (s.acc > 130) { s.acc = 0; s.bars.shift(); s.bars.push(bar()); if (Math.random() < 0.1) s.id = hex(10); }
        const bh = ch - 14 * dpr; let bx = cx;
        for (const b of s.bars) {
          const bw = b.w * dpr; if (bx + bw > cx + cw) break;
          if (b.on) { g.fillStyle = b.hi ? col(o.accent, 0.85 * CA) : col("ink", 0.36 * CA); g.fillRect(bx, cy, bw, bh); }
          bx += bw + dpr;
        }
        g.font = F(9); g.fillStyle = col("ink", 0.45 * CA); g.fillText("ID " + s.id, cx, cy + bh + 4 * dpr);
        break;
      }
      case "radar": {
        const r = Math.min(cw, ch) / 2 - 2 * dpr, mx = cx + cw / 2, my = cy + ch / 2;
        g.strokeStyle = col("ink", 0.22 * CA);
        for (let k = 1; k <= 3; k++) { g.beginPath(); g.arc(mx, my, (r * k) / 3, 0, Math.PI * 2); g.stroke(); }
        g.beginPath(); g.moveTo(mx - r, my); g.lineTo(mx + r, my); g.moveTo(mx, my - r); g.lineTo(mx, my + r); g.stroke();
        const ang = ((now - T0) / 1000) * 1.6;
        for (let j = 0; j < 20; j++) {
          const a = ang - j * 0.035;
          g.strokeStyle = col(o.accent, 0.6 * (1 - j / 20) * CA);
          g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + Math.cos(a) * r, my + Math.sin(a) * r); g.stroke();
        }
        if (Math.random() < dt / 700) s.blips.push({ a: rnd(0, Math.PI * 2), d: rnd(0.2, 0.9), t: now });
        s.blips = s.blips.filter((b) => now - b.t < 2500);
        for (const b of s.blips) {
          g.fillStyle = col(o.accent, (1 - (now - b.t) / 2500) * CA);
          g.beginPath(); g.arc(mx + Math.cos(b.a) * r * b.d, my + Math.sin(b.a) * r * b.d, 2.4 * dpr, 0, Math.PI * 2); g.fill();
        }
        break;
      }
      case "wave": {
        const mid = cy + (ch - 12 * dpr) / 2, amp = ch - 12 * dpr, t = (now - T0) / 1000;
        g.strokeStyle = col("ink", 0.15 * CA); g.beginPath(); g.moveTo(cx, mid); g.lineTo(cx + cw, mid); g.stroke();
        g.strokeStyle = col(o.accent, 0.8 * CA); g.beginPath();
        for (let i = 0; i <= cw; i += 2 * dpr) {
          const xx = i / dpr;
          const v = Math.sin(xx * s.f1 + t * s.sp) * s.a1 + Math.sin(xx * s.f2 - t * s.sp * 1.7) * s.a2 + (Math.random() - 0.5) * 0.04;
          const yy = mid - v * amp;
          i === 0 ? g.moveTo(cx + i, yy) : g.lineTo(cx + i, yy);
        }
        g.stroke();
        g.font = F(9); g.fillStyle = col("ink", 0.45 * CA);
        g.fillText(`FREQ ${(s.val + Math.sin(now / 900) * 0.3).toFixed(2)} kHz`, cx, cy + ch - 10 * dpr);
        break;
      }
      case "big": {
        let label, val;
        if (s.kind === "uptime") {
          const t = (now - T0) / 1000;
          label = "T+ SESIÓN"; val = `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(Math.floor(t) % 60)}.${Math.floor((t % 1) * 10)}`;
        } else if (s.kind === "coord") {
          label = "LAT / OBJ"; val = `${(37.1204 + Math.sin(now / 4000) * 0.004).toFixed(4)}°N`;
        } else {
          label = "SEÑAL"; val = `${(s.base + Math.sin(now / 700) * 3 + Math.random() * 1.2).toFixed(1)}%`;
        }
        g.font = F(9); g.fillStyle = col("ink", 0.45 * CA); g.fillText(label, cx, cy);
        g.font = F(28, '"Chakra Petch", sans-serif', 600); g.fillStyle = col("ink", 0.6 * CA); g.fillText(val, cx, cy + 12 * dpr);
        const p = (Math.sin(now / 1300) + 1) / 2;
        g.fillStyle = col("ink", 0.12 * CA); g.fillRect(cx, cy + ch - 3 * dpr, cw, 2 * dpr);
        g.fillStyle = col(o.accent, 0.8 * CA); g.fillRect(cx, cy + ch - 3 * dpr, cw * p, 2 * dpr);
        break;
      }
      case "meters": {
        s.acc += dt; if (s.acc > 260) { s.acc = 0; s.t = s.t.map(() => Math.random()); }
        const n = s.v.length, gap = 3 * dpr, bw = (cw - (n - 1) * gap) / n;
        for (let j = 0; j < n; j++) {
          s.v[j] += (s.t[j] - s.v[j]) * Math.min(1, dt / 180);
          const hh = Math.max(2 * dpr, s.v[j] * ch), bx = cx + j * (bw + gap);
          g.fillStyle = col("ink", 0.28 * CA); g.fillRect(bx, cy + ch - hh, bw, hh);
          g.fillStyle = col(o.accent, 0.9 * CA); g.fillRect(bx, cy + ch - hh, bw, 2 * dpr);
        }
        break;
      }
      case "reticle": {
        const k = Math.min(1, dt / 500);
        s.px += (s.tx - s.px) * k; s.py += (s.ty - s.py) * k;
        const locked = Math.abs(s.tx - s.px) < 0.01 && Math.abs(s.ty - s.py) < 0.01;
        if (locked) { if (!s.lockT) s.lockT = now; if (now - s.lockT > 1400) { s.tx = rnd(0.2, 0.8); s.ty = rnd(0.2, 0.8); s.lockT = 0; } }
        const px = cx + s.px * cw, py = cy + s.py * ch, R = 13 * dpr, rot = now / 1100;
        g.strokeStyle = col("ink", 0.18 * CA);
        g.beginPath(); g.moveTo(cx, py); g.lineTo(cx + cw, py); g.moveTo(px, cy); g.lineTo(px, cy + ch); g.stroke();
        g.strokeStyle = col(locked ? "acid" : o.accent, 0.9 * CA); g.lineWidth = 1.5 * dpr;
        for (let q = 0; q < 4; q++) { g.beginPath(); g.arc(px, py, R, rot + (q * Math.PI) / 2, rot + (q * Math.PI) / 2 + 0.7); g.stroke(); }
        g.lineWidth = dpr;
        g.font = F(9); g.fillStyle = col(locked ? "acid" : "ink", 0.7 * CA);
        g.fillText(locked ? "LOCK" : "TRK", cx, cy + ch - 10 * dpr);
        break;
      }
    }
  }

  function draw(now, dt) {
    palette();
    g.clearRect(0, 0, W, H);
    // marcas de registro en la retícula
    g.lineWidth = dpr;
    for (const m of marks) {
      if (Math.sin((now / 1000) * m.sp + m.ph) < 0.2) continue;
      g.strokeStyle = col("ink", 0.35);
      g.beginPath(); g.moveTo(m.x - 4 * dpr, m.y); g.lineTo(m.x + 4 * dpr, m.y); g.moveTo(m.x, m.y - 4 * dpr); g.lineTo(m.x, m.y + 4 * dpr); g.stroke();
      if (m.label) { g.font = F(8); g.textBaseline = "top"; g.fillStyle = col("ink", 0.3); g.fillText(m.label, m.x + 5 * dpr, m.y + 4 * dpr); }
    }
    // lluvia de caracteres + marcas gráficas (en bucle, nunca se vacía)
    if (!reduced) drawRain(dt);
    decals = decals.filter((d) => now - d.born < d.life);
    while (decals.length < decalCount()) decals.push(newDecal(now));
    for (const d of decals) drawDecal(d, now, reduced ? 0 : dt);
    g.textAlign = "left";
    // módulos de datos (al morir uno, nace otro enseguida)
    widgets = widgets.filter((o) => now - o.born < o.life);
    if (!reduced && widgets.length < targetCount() && now - lastSpawn > 150) { spawn(now); lastSpawn = now; }
    for (const o of widgets) drawWidget(o, now, dt);
    // línea de barrido
    if (!reduced) {
      if (scan.y < 0 && now > scan.next) scan.y = 0;
      if (scan.y >= 0) {
        scan.y += (dt * H) / 2600;
        const grd = g.createLinearGradient(0, scan.y - 80 * dpr, 0, scan.y);
        grd.addColorStop(0, col("cyan", 0)); grd.addColorStop(1, col("cyan", 0.1));
        g.fillStyle = grd; g.fillRect(0, scan.y - 80 * dpr, W, 80 * dpr);
        g.fillStyle = col("cyan", 0.3); g.fillRect(0, scan.y, W, dpr);
        if (scan.y > H) { scan.y = -1; scan.next = now + rnd(5000, 9000); }
      }
    }
    // reglas laterales (siguen al scroll)
    if (innerWidth > 900) {
      g.font = F(8); g.textBaseline = "middle"; g.strokeStyle = col("ink", 0.3); g.fillStyle = col("ink", 0.35);
      const sy = scrollY, start = Math.floor(sy / 20) * 20;
      g.beginPath();
      for (let py = start; py < sy + innerHeight; py += 20) {
        const yy = (py - sy) * dpr; if (yy < 70 * dpr) continue;
        const L = (py % 100 === 0 ? 10 : 4) * dpr;
        g.moveTo(0, yy); g.lineTo(L, yy);
        if (py % 200 === 0) g.fillText(pad(py, 5), 14 * dpr, yy);
      }
      g.stroke();
      const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, sy / maxS);
      const top = 80 * dpr, bot = H - 24 * dpr, my = top + (bot - top) * p;
      g.fillStyle = col("ink", 0.15); g.fillRect(W - 6 * dpr, top, dpr, bot - top);
      g.fillStyle = col("acid", 0.9); g.fillRect(W - 9 * dpr, my - 8 * dpr, 7 * dpr, 16 * dpr);
      g.fillStyle = col("ink", 0.45); g.textAlign = "right"; g.fillText(`SCR ${pad(Math.round(p * 100), 3)}%`, W - 14 * dpr, my); g.textAlign = "left";
    }
    // cursor: cruz + celda de la retícula
    if (mouse.x >= 0 && finePointer) {
      const mx = mouse.x * dpr, my = mouse.y * dpr, step = 56 * dpr;
      g.strokeStyle = col("ink", 0.08);
      g.beginPath(); g.moveTo(0, my); g.lineTo(W, my); g.moveTo(mx, 0); g.lineTo(mx, H); g.stroke();
      const gx = Math.floor(mx / step) * step, gy = Math.floor(my / step) * step;
      g.strokeStyle = col("acid", 0.4); g.strokeRect(gx + 0.5, gy + 0.5, step, step);
      g.font = F(8); g.textBaseline = "top"; g.fillStyle = col("ink", 0.5);
      g.fillText(`${pad(Math.floor(mouse.x), 4)}·${pad(Math.floor(mouse.y), 4)}`, gx + 4 * dpr, gy + 4 * dpr);
    }
    // glitch ocasional: franjas horizontales desplazadas
    if (!reduced) {
      if (now > glitch.next) { glitch.until = now + rnd(90, 200); glitch.next = now + rnd(3500, 8000); }
      if (now < glitch.until) {
        for (let i = 0; i < 3; i++) {
          const gh = Math.floor(rnd(4, 40) * dpr), gy = Math.floor(rnd(0, H - gh)), dx = rnd(-30, 30) * dpr;
          g.drawImage(cv, 0, gy, W, gh, dx, gy, W, gh);
          g.fillStyle = col(pick(["pink", "cyan", "acid"]), 0.06); g.fillRect(0, gy, W, gh);
        }
      }
    }
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden || now - lastDraw < 33) return;
    const dt = Math.min(100, now - lastDraw); lastDraw = now;
    draw(now, dt);
  }
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; if (reduced) draw(performance.now(), 16); }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.x = -1; });
  addEventListener("resize", () => { resize(); if (reduced) draw(performance.now(), 16); });
  resize();
  if (reduced) { draw(performance.now() + 4000, 16); addEventListener("scroll", () => draw(performance.now(), 16), { passive: true }); }
  else requestAnimationFrame(loop);
  return {
    redraw: () => draw(performance.now(), 16),
    /* durante el arranque el fondo se ve más intenso */
    setBoost: (on) => { boost = on ? 1.5 : 1; },
  };
}
