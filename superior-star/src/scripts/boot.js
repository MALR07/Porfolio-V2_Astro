// PANTALLA DE ARRANQUE: emblema, log de carga, "pulsa cualquier tecla" y salida tipo CRT.
// BOOT_MODE (data/site.js): "always" completo siempre · "first" completo la 1ª vez y más
// rápido después · "off" sin arranque. En todos los casos espera a que el visitante pulse.
import { BOOT_MODE } from "../data/site.js";
import { PROJECTS } from "../data/projects.js";
import { tl } from "../i18n/translations.js";
import { Sfx } from "./sfx.js";
import { $, esc, pad, rnd, ri, pick, hex, wait, scramble, reduced, lang } from "./utils.js";

const root = document.documentElement;
const WEIGHTS = [6, 9, 12, 10, 10, 12, 10, 9, 12, 10]; // suman 100
const SEEN_KEY = "malr-booted";

let booting = false, bootReady = false, bootRun = 0, sideTimer = null;
let opts = {};

function setPct(v) {
  $("#bootPct").textContent = pad(Math.round(v), 3);
  $("#bootBar").style.width = v + "%";
}
function animPct(from, to, dur = 420) {
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    setPct(from + (to - from) * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function sideReadouts() {
  const L = Array.from({ length: 16 }, () => `0x${hex(4)}  ${hex(2)} ${hex(2)} ${hex(2)} ${hex(2)}`);
  const R = Array.from({ length: 16 }, () => {
    const n = ri(1, 8);
    return `${pick(["NODE", "CORE", "LINK", "PROC", "SYNC", "GRID"])}.${pad(ri(0, 99))} ${"▮".repeat(n)}${"▯".repeat(8 - n)}${Math.random() < 0.2 ? " <b>OK</b>" : "   "}`;
  });
  $("#sideL").textContent = L.join("\n");
  $("#sideR").innerHTML = R.join("\n");
}

function seenBefore() {
  try { return localStorage.getItem(SEEN_KEY) === "1"; } catch { return false; }
}

export function isBooting() { return booting; }

/** Lanza el arranque. opts: { onStart, onEnd, background } */
export async function runBoot(options = opts) {
  opts = options;
  const boot = $("#boot");
  if (!boot || BOOT_MODE === "off") { root.classList.remove("booting", "boot-hide"); opts.onEnd?.(); return; }
  window.__malrBoot = true;
  const short = BOOT_MODE === "first" && seenBefore();
  const speed = short ? 0.35 : 1;
  const id = ++bootRun;
  booting = true; bootReady = false;
  root.classList.add("booting", "boot-hide", "pre-intro");
  opts.onStart?.();
  opts.background?.setBoost(true);
  boot.className = "boot";
  void boot.offsetWidth;
  boot.classList.add("boot--in");
  $("#bootLog").innerHTML = ""; setPct(0);
  $("#bootHint").classList.toggle("off", short || Sfx.unlocked || !Sfx.enabled);
  if (Sfx.unlocked) Sfx.droneStart();
  clearInterval(sideTimer); sideReadouts(); sideTimer = setInterval(sideReadouts, 140);
  scramble($("#embText"), { dur: 1500 * speed, delay: 500 * speed });
  scramble($("#bootTitle"), { dur: 1200 * speed, delay: 900 * speed });
  scramble($("#bootSys"), { dur: 900 * speed, delay: 900 * speed });
  setTimeout(() => $("#bootSkip")?.focus({ preventScroll: true }), 60);

  await wait(1700 * speed);
  const steps = tl("boot.steps", lang());
  let pct = 0;
  for (let i = 0; i < steps.length; i++) {
    if (id !== bootRun) return;
    const log = $("#bootLog");
    const li = document.createElement("li");
    li.innerHTML = `<span class="l-txt">&gt; ${esc(steps[i].replace("{n}", PROJECTS.length))}</span><span class="l-dots"></span><b>···</b>`;
    log.appendChild(li);
    const rows = log.children;
    for (let k = 0; k < rows.length - 1; k++) rows[k].classList.add("old");
    while (rows.length > 5) log.removeChild(rows[0]);
    scramble(li.querySelector(".l-txt"), { dur: 320 * speed });
    Sfx.tick();
    await wait(rnd(380, 640) * speed);
    if (id !== bootRun) return;
    li.classList.add("done"); li.querySelector("b").textContent = "OK";
    const w = WEIGHTS[i] ?? 100 / steps.length;
    animPct(pct, Math.min(100, pct + w)); pct += w;
  }
  await wait(450 * speed);
  if (id !== bootRun) return;
  bootReady = true;
  boot.classList.add("boot--ready");
  Sfx.ready();
  // Siempre espera a que el visitante pulse una tecla, haga clic o toque la pantalla
}

export function endBoot() {
  if (!booting) return;
  const boot = $("#boot");
  booting = false; bootRun++;
  clearInterval(sideTimer);
  try { localStorage.setItem(SEEN_KEY, "1"); } catch {}
  Sfx.droneStop(1.4);
  Sfx.confirm();
  boot.classList.add("boot--confirm");
  const T = reduced() ? 0 : 1;
  setTimeout(() => { boot.classList.add("boot--out"); root.classList.remove("boot-hide"); }, 600 * T);
  setTimeout(() => {
    boot.className = "boot";
    root.classList.remove("booting");
    opts.background?.setBoost(false);
    opts.onEnd?.();
  }, 1300 * T);
}

function onBootInput(e) {
  if (!booting) return;
  if (e.type === "keydown" && ["Shift", "Control", "Alt", "Meta", "Tab"].includes(e.key)) return;
  const first = !Sfx.unlocked;
  Sfx.unlock();
  if (first && Sfx.enabled) { Sfx.droneStart(); $("#bootHint")?.classList.add("off"); }
  if (e.type === "keydown" && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); endBoot(); return; }
  if (e.target.closest?.("#bootSkip")) return;
  if (e.type === "keydown") e.stopPropagation();
  if (bootReady) { e.preventDefault(); endBoot(); }
}

export function initBoot(options) {
  opts = options;
  document.addEventListener("keydown", onBootInput, true);
  $("#boot")?.addEventListener("pointerdown", onBootInput);
  $("#bootSkip")?.addEventListener("click", (e) => { e.stopPropagation(); endBoot(); });
  runBoot(options);
}
