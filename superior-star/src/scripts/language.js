// Cambio de idioma ES/EN en el navegador.
// Los textos salen de src/i18n/translations.js (la misma fuente que usa Astro en el servidor).
//   data-i18n="clave"       -> reemplaza el texto
//   data-i18n-html="clave"  -> reemplaza el HTML (textos propios, no de usuarios)
//   data-i18n-aria="clave"  -> reemplaza el aria-label
// Al cambiar, se emite el evento "malr:lang" para que el resto repinte lo dinámico.

import { translations, DEFAULT_LANG, LANGS, getByPath } from "../i18n/translations.js";
import { stopScramble } from "./utils.js";

const STORAGE_KEY = "language";

function readSavedLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGS.includes(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

export function applyLanguage(lang) {
  const dict = translations[lang] ?? translations[DEFAULT_LANG];
  const lookup = (key) => {
    const value = getByPath(dict, key);
    return typeof value === "string" ? value : null;
  };
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = lookup(el.dataset.i18n);
    if (value === null) return;
    stopScramble(el);
    el.textContent = value;
    if (el.classList.contains("glitch")) el.dataset.text = value;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const value = lookup(el.dataset.i18nHtml);
    if (value !== null) el.innerHTML = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = lookup(el.dataset.i18nAria);
    if (value !== null) el.setAttribute("aria-label", value);
  });

  const title = lookup("meta.title");
  if (title) document.title = title;
  const description = lookup("meta.description");
  if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);

  const btn = document.getElementById("langBtn");
  if (btn) btn.textContent = lang.toUpperCase();
  document.dispatchEvent(new CustomEvent("malr:lang", { detail: { lang } }));
}

export function initLanguage(onChange) {
  const btn = document.getElementById("langBtn");
  btn?.addEventListener("click", () => {
    const current = document.documentElement.lang || DEFAULT_LANG;
    const next = LANGS[(LANGS.indexOf(current) + 1) % LANGS.length];
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    applyLanguage(next);
    onChange?.(next);
  });
  // El HTML ya viene en español desde el servidor: solo se repinta si se eligió otro idioma
  const saved = readSavedLang();
  if (saved !== DEFAULT_LANG) applyLanguage(saved);
  else if (btn) btn.textContent = saved.toUpperCase();
}
