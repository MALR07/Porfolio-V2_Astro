// SONIDO — efectos sintetizados con Web Audio API (originales, 0 archivos).
// Si existen archivos propios en public/sounds/ (ver SOUND_FILES en data/site.js),
// se usan esos; si falta alguno, suena el sintetizado.
import { SOUND_FILES } from "../data/site.js";
import { rnd } from "./utils.js";

let ctx = null, out = null, verb = null, noiseBuf = null, unlocked = false, drone = null, ambient = null;
let enabled = true;
try { enabled = localStorage.getItem("sound") !== "off"; } catch {}
const can = () => enabled && unlocked && ctx;

/* ---------- Archivos propios ---------- */
const files = {};
function loadFiles() {
  Object.entries(SOUND_FILES || {}).forEach(([key, cfg]) => {
    if (!cfg?.src) return;
    const el = new Audio();
    const rec = { el, ok: false, vol: cfg.volume ?? 0.6 };
    el.preload = "auto";
    el.addEventListener("canplaythrough", () => { rec.ok = true; }, { once: true });
    el.addEventListener("error", () => { rec.ok = false; });
    el.src = cfg.src;
    files[key] = rec;
  });
}
function file(key) {
  const f = files[key];
  if (!f || !f.ok) return false;
  const a = f.el.cloneNode();
  a.volume = f.vol;
  a.play().catch(() => {});
  return true;
}
function ambientStart() {
  const f = files.ambient;
  if (!f || !f.ok) return false;
  const a = f.el;
  a.loop = true; a.volume = 0; a.currentTime = 0;
  a.play().catch(() => {});
  clearInterval(a._fade);
  a._fade = setInterval(() => { a.volume = Math.min(f.vol, a.volume + f.vol / 40); if (a.volume >= f.vol) clearInterval(a._fade); }, 50);
  ambient = a;
  return true;
}
function ambientStop(fade = 1.2) {
  if (!ambient) return;
  const a = ambient; ambient = null;
  clearInterval(a._fade);
  const step = a.volume / Math.max(1, (fade * 1000) / 50);
  a._fade = setInterval(() => { a.volume = Math.max(0, a.volume - step); if (a.volume <= 0) { clearInterval(a._fade); a.pause(); } }, 50);
}

/* ---------- Motor de síntesis ---------- */
function impulse(c, sec = 3.4, decay = 2.8) {
  const len = Math.floor(c.sampleRate * sec), buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}
function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.005; comp.release.value = 0.2;
    out = ctx.createGain(); out.gain.value = 0.6;
    out.connect(comp); comp.connect(ctx.destination);
    const conv = ctx.createConvolver(); conv.buffer = impulse(ctx);
    const damp = ctx.createBiquadFilter(); damp.type = "lowpass"; damp.frequency.value = 4500;
    verb = ctx.createGain(); verb.gain.value = 0.35;
    verb.connect(conv); conv.connect(damp); damp.connect(out);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function route(node, send, pan = 0) {
  let n = node;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; node.connect(p); n = p; }
  n.connect(out);
  if (send > 0) { const s = ctx.createGain(); s.gain.value = send; n.connect(s); s.connect(verb); }
}
function env(g, t0, a, peak, dur) {
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
}
function osc({ type = "sine", f = 440, f2 = null, t = 0, dur = 0.2, a = 0.005, g = 0.1, send = 0.3, pan = 0, lp = null, detune = 0 }) {
  const t0 = ctx.currentTime + t, o = ctx.createOscillator(), v = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t0); o.detune.value = detune;
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  env(v, t0, a, g, dur);
  if (lp) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = lp; o.connect(fl); fl.connect(v); } else o.connect(v);
  route(v, send, pan);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function noise({ t = 0, dur = 0.4, g = 0.08, f = 800, f2 = 3000, q = 1.2, type = "bandpass", send = 0.4, a = null, pan = 0 }) {
  const t0 = ctx.currentTime + t, s = ctx.createBufferSource();
  s.buffer = noiseBuf; s.loop = true;
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.Q.value = q;
  fl.frequency.setValueAtTime(f, t0); fl.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  const v = ctx.createGain(); env(v, t0, a ?? dur * 0.4, g, dur);
  s.connect(fl); fl.connect(v); route(v, send, pan);
  s.start(t0, Math.random()); s.stop(t0 + dur + 0.05);
}
function pad(freqs, { t = 0, dur = 1.5, a = 0.2, g = 0.02, lp = 1200, send = 0.7 } = {}) {
  freqs.forEach((f, i) => {
    osc({ type: "sawtooth", f, t, dur, a, g, lp, send, detune: -7, pan: -0.3 });
    osc({ type: "sawtooth", f, t: t + 0.01 * i, dur, a, g, lp, send, detune: 7, pan: 0.3 });
  });
}
/* Golpe "toc": cuerpo grave que cae + transitorio corto. Seco y con pegada. */
function thock({ f = 240, to = 70, g = 0.3, t = 0, body = 0.12, snap = 0.07, tone = 0 } = {}) {
  osc({ f, f2: to, t, dur: body, g, a: 0.002, send: 0.06 });
  noise({ t, dur: 0.03, g: snap, f: 2200, f2: 900, type: "lowpass", q: 0.8, send: 0, a: 0.001 });
  if (tone) osc({ type: "triangle", f: tone, t: t + 0.005, dur: 0.08, g: 0.045, a: 0.003, send: 0.1 });
}

/* Zumbido ambiental de la pantalla de arranque */
function droneStart() {
  if (!can() || drone || ambient) return;
  if (ambientStart()) return;
  const t0 = ctx.currentTime, master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, t0);
  master.gain.exponentialRampToValueAtTime(0.11, t0 + 3);
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 380; lp.Q.value = 4;
  const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
  lfo.frequency.value = 0.09; lfoG.gain.value = 220; lfo.connect(lfoG); lfoG.connect(lp.frequency);
  const oscs = [[55, "sawtooth", 0.5], [55.35, "sawtooth", 0.5], [82.4, "sawtooth", 0.3], [110, "triangle", 0.25]].map(([f, type, gg]) => {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = f; g.gain.value = gg;
    o.connect(g); g.connect(lp); o.start(t0); return o;
  });
  const air = ctx.createGain(); air.gain.value = 0.22;
  const choir = [220, 329.6, 415.3].map((f) => { const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; o.connect(air); o.start(t0); return o; });
  lp.connect(master); air.connect(master);
  route(master, 0.8);
  lfo.start(t0);
  drone = { master, nodes: [...oscs, ...choir, lfo] };
}
function droneStop(fade = 1.2) {
  ambientStop(fade);
  if (!drone || !ctx) return;
  const t0 = ctx.currentTime, d = drone; drone = null;
  d.master.gain.cancelScheduledValues(t0);
  d.master.gain.setValueAtTime(Math.max(0.0001, d.master.gain.value), t0);
  d.master.gain.exponentialRampToValueAtTime(0.0001, t0 + fade);
  d.nodes.forEach((n) => n.stop(t0 + fade + 0.1));
}

let lastHover = 0;
loadFiles();

export const Sfx = {
  get enabled() { return enabled; },
  get unlocked() { return unlocked; },
  unlock() { unlocked = true; if (enabled) ensure(); },
  setEnabled(v) {
    enabled = v;
    try { localStorage.setItem("sound", v ? "on" : "off"); } catch {}
    if (v && unlocked) ensure();
    if (!v) droneStop(0.3);
  },
  droneStart, droneStop,
  /* pasar el cursor: toque suave y corto */
  hover() {
    if (!can()) return; const n = performance.now(); if (n - lastHover < 50) return; lastHover = n;
    if (file("hover")) return;
    osc({ f: rnd(480, 560), f2: 360, dur: 0.05, g: 0.06, a: 0.002, send: 0.04 });
    noise({ dur: 0.018, g: 0.025, f: 2600, f2: 2000, q: 2, send: 0, a: 0.001 });
  },
  /* seleccionar: "toc-tic" con pegada */
  click() {
    if (!can() || file("click")) return;
    thock({ f: 260, to: 70, g: 0.34, tone: 660 });
    osc({ type: "triangle", f: 990, t: 0.055, dur: 0.07, g: 0.03, a: 0.002, send: 0.12 });
  },
  /* cambiar de pestaña/filtro: soplo corto + toque */
  tab() {
    if (!can() || file("tab")) return;
    noise({ dur: 0.12, g: 0.05, f: 600, f2: 2400, send: 0.12, a: 0.03 });
    thock({ f: 320, to: 120, g: 0.16, body: 0.07, snap: 0.04 });
  },
  tick() {
    if (!can() || file("tick")) return;
    osc({ type: "square", f: rnd(1100, 1400), dur: 0.015, g: 0.014, lp: 2500, send: 0.05 });
  },
  /* abrir panel: barrido ascendente + golpe + dos notas cálidas */
  open() {
    if (!can() || file("open")) return;
    noise({ dur: 0.45, g: 0.07, f: 200, f2: 1800, a: 0.3, send: 0.25 });
    osc({ f: 70, f2: 110, dur: 0.5, g: 0.18, a: 0.15, send: 0.15 });
    thock({ t: 0.28, f: 220, to: 60, g: 0.26, tone: 330 });
    osc({ type: "triangle", f: 495, t: 0.34, dur: 0.22, g: 0.04, a: 0.004, send: 0.2 });
  },
  close() {
    if (!can() || file("close")) return;
    noise({ dur: 0.3, g: 0.05, f: 1800, f2: 200, a: 0.03, send: 0.15 });
    thock({ f: 180, to: 50, g: 0.26, body: 0.18 });
  },
  /* carga completa: acorde cálido */
  ready() {
    if (!can() || file("ready")) return;
    osc({ f: 82.4, dur: 1.6, g: 0.14, a: 0.04, send: 0.3 });
    [164.8, 246.9, 329.6].forEach((f, i) => osc({ type: "triangle", f, t: i * 0.06, dur: 1.4, g: 0.045, a: 0.03, lp: 1800, send: 0.35 }));
  },
  /* pulsar tecla en el arranque: impacto grave y grande */
  confirm() {
    if (!can() || file("confirm")) return;
    thock({ f: 200, to: 45, g: 0.4, body: 0.25, snap: 0.12 });
    osc({ f: 62, f2: 30, dur: 2.4, g: 0.4, a: 0.01, send: 0.2 });
    noise({ dur: 1.6, g: 0.1, f: 3500, f2: 150, a: 0.01, type: "lowpass", q: 0.7, send: 0.6 });
    pad([110, 164.8, 220], { dur: 2.6, a: 0.05, g: 0.018, lp: 900, send: 0.6 });
  },
};
