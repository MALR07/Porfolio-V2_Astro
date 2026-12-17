// Utilidades compartidas por los scripts de MALR//OS.
import { DEFAULT_LANG } from "../i18n/translations.js";

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const pad = (n, l = 2) => String(n).padStart(l, "0");
export const rnd = (a, b) => a + Math.random() * (b - a);
export const ri = (a, b) => Math.floor(rnd(a, b + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const HEXS = "0123456789ABCDEF";
export const hex = (n) => Array.from({ length: n }, () => HEXS[ri(0, 15)]).join("");

/** Sin animaciones (lo decide BaseHead según ALWAYS_ANIMATE). */
export const reduced = () => document.documentElement.classList.contains("reduce-motion");
export const finePointer = () => matchMedia("(pointer: fine)").matches;
export const wait = (ms) => new Promise((r) => setTimeout(r, reduced() ? Math.min(ms, 30) : ms));

/** Idioma activo (lo mantiene language.js en <html lang>). */
export const lang = () => document.documentElement.lang || DEFAULT_LANG;

/* Texto que se "descifra" (efecto de decodificación) */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_=+";
export function scramble(el, { dur = 700, delay = 0 } = {}) {
  if (!el) return;
  cancelAnimationFrame(el._sr);
  clearTimeout(el._st);
  if (!el._scrambling) el._final = el.textContent;
  const fin = el._final;
  if (reduced()) { el.textContent = fin; el._scrambling = false; return; }
  el._scrambling = true;
  const th = Array.from(fin, (_, i) => (i / fin.length) * 0.7 + Math.random() * 0.3);
  el._st = setTimeout(() => {
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      let s = "";
      for (let i = 0; i < fin.length; i++) s += fin[i] === " " || p >= th[i] ? fin[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = s;
      if (p < 1) el._sr = requestAnimationFrame(step);
      else { el.textContent = fin; el._scrambling = false; }
    };
    el._sr = requestAnimationFrame(step);
  }, delay);
}
/** Corta un descifrado en curso (p. ej. al cambiar de idioma). */
export function stopScramble(el) {
  if (!el || !el._scrambling) return;
  cancelAnimationFrame(el._sr);
  clearTimeout(el._st);
  el.textContent = el._final;
  el._scrambling = false;
}
