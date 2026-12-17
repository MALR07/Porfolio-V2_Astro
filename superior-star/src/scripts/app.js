// MALR//OS — script principal. Conecta fondo, arranque, sonido, idioma, tema e interacción.
// El HTML lo genera Astro (SEO); aquí solo se añade el comportamiento.
import { BOOT_MODE } from "../data/site.js";
import { PROJECTS, CATS, DEFAULT_COVER } from "../data/projects.js";
import { TECH } from "../data/tech.js";
import { t, tl } from "../i18n/translations.js";
import { initBackground } from "./background.js";
import { initBoot, isBooting } from "./boot.js";
import { Sfx } from "./sfx.js";
import { Music } from "./music.js";
import { initLanguage } from "./language.js";
import { initTheme } from "./theme.js";
import { $, $$, esc, pad, reduced, finePointer, lang, scramble } from "./utils.js";

const root = document.documentElement;
window.__malrApp = true; // desactiva la red de seguridad de BaseHead
const L = () => lang();
const src = (path) => (path ? encodeURI(path) : "");
const smooth = () => (reduced() ? "auto" : "smooth");

/* ============ Categorías y textos ============ */
const catsOf = (p) => (p.cats || []).filter((c) => CATS[c]);
const catLabel = (p) => catsOf(p).map((c) => t(`cats.${c}`, L())).join(" + ");
const catChips = (p, cls = "") =>
  catsOf(p).map((c) => `<span class="${cls}" style="background:${CATS[c].color};color:${CATS[c].on}">${esc(t(`cats.${c}`, L()))}</span>`).join("");
function catBar(p) {
  const cs = catsOf(p).map((c) => CATS[c].color);
  if (cs.length < 2) return cs[0] ?? "#8b5cf6";
  return `linear-gradient(90deg, ${cs.map((c, i) => `${c} ${(i / cs.length) * 100}% ${((i + 1) / cs.length) * 100}%`).join(", ")})`;
}
const pjText = (p, field) => t(`pj.${p.id}.${field}`, L());
const linkLabel = (type) => { const v = t(`links.${type}`, L()); return v === `links.${type}` ? type : v; };
function techCell(id) {
  const tech = TECH[id];
  const label = tech?.label ?? id;
  const img = tech?.remote ?? tech?.img;
  const icon = tech?.devicon
    ? `<i class="${tech.devicon}" aria-hidden="true"></i>`
    : img ? `<img src="${esc(img)}" alt="" ${tech.inv ? 'class="inv"' : ""} loading="lazy" width="30" height="30">` : "";
  return `<div class="tcell">${icon}<span>${esc(label)}</span></div>`;
}

/* ============ Aviso (toast) y sonido ============ */
let toastTimer;
function toast(title, text, action) {
  const el = $("#toast"), btn = $("#toastAction");
  $("#toastTitle").textContent = title;
  $("#toastText").textContent = text;
  btn.hidden = !action;
  if (action) { btn.textContent = action.label; btn.onclick = () => { action.run(); hideToast(); }; }
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 7000);
}
function hideToast() { $("#toast").classList.remove("show"); }
function setSound(on, announce = true) {
  Sfx.setEnabled(on);
  Music.setEnabled(on);
  $("#soundBtn")?.setAttribute("aria-pressed", String(on));
  if (on) Sfx.click();
  if (announce) toast(t(on ? "ui.soundOn" : "ui.soundOff", L()), t(on ? "ui.soundOnText" : "ui.soundOffText", L()));
}
/** Aviso de "sonido activado" una vez por sesión, tras el arranque. */
function soundNotice() {
  try { if (sessionStorage.getItem("malr-sound-notice")) return; sessionStorage.setItem("malr-sound-notice", "1"); } catch {}
  if (Sfx.enabled) toast(t("ui.soundOn", L()), t("ui.soundAsk", L()), { label: t("ui.mute", L()), run: () => setSound(false) });
}

/* ============ Entrada de la portada ============ */
let introDone = false;
function startIntro() {
  if (introDone) return;
  introDone = true;
  root.classList.remove("pre-intro");
  Music.start(Sfx.enabled); // música de fondo al entrar
  $$(".intro").forEach((el) => el.classList.add("in"));
  $$("#inicio [data-scr]").forEach((el, i) => scramble(el, { dur: 900, delay: 250 + i * 160 }));
  $$("[data-count]").forEach((el) => {
    const target = +el.dataset.count;
    if (reduced()) { el.textContent = target; return; }
    const start = target > 100 ? target - 25 : 0, dur = 1300;
    el.textContent = start;
    setTimeout(() => {
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step); else Sfx.tick();
      };
      requestAnimationFrame(step);
    }, 600);
  });
  setTimeout(soundNotice, reduced() ? 0 : 1300);
}

/* ============ Experiencia (desplegar misiones) ============ */
$("#missions")?.addEventListener("click", (e) => {
  const head = e.target.closest(".m-head"); if (!head) return;
  const card = head.closest(".mission"), open = !card.classList.contains("is-open");
  card.classList.toggle("is-open", open);
  head.setAttribute("aria-expanded", String(open));
  setCursorLabel(head);
  open ? Sfx.open() : Sfx.close();
});

/* ============ Inventario: filtros ============ */
const inv = $("#inventory");
const filt = { cat: "all", tech: null };
function renderTechChip() {
  const chip = $("#techChip");
  chip.hidden = !filt.tech;
  if (filt.tech) {
    const label = TECH[filt.tech]?.label ?? filt.tech;
    chip.textContent = `${label.toUpperCase()} ✕`;
    chip.setAttribute("aria-label", `${t("projects.removeFilter", L())}: ${label}`);
  }
}
function applyFilter() {
  let n = 0;
  $$(".slot", inv).forEach((s) => {
    const p = PROJECTS[s.dataset.index];
    const show = (filt.cat === "all" || catsOf(p).includes(filt.cat)) && (!filt.tech || p.tech.includes(filt.tech));
    s.classList.toggle("is-hidden", !show);
    if (show) { s.style.setProperty("--d", (n * 0.05).toFixed(2) + "s"); s.style.animation = "none"; void s.offsetWidth; s.style.animation = ""; n++; }
  });
  $$(".filter[data-filter]").forEach((b) => b.classList.toggle("is-active", !filt.tech && b.dataset.filter === filt.cat));
  renderTechChip();
  $("#invEmpty").hidden = n > 0;
  $("#invCount").textContent = `${n}/${PROJECTS.length}`;
}
$$(".filter[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => { filt.cat = btn.dataset.filter; filt.tech = null; applyFilter(); Sfx.tab(); });
  btn.addEventListener("pointerenter", () => scramble(btn, { dur: 300 }));
});
$("#techChip")?.addEventListener("click", () => { filt.tech = null; applyFilter(); Sfx.close(); });

/* ============ Ficha emergente ============ */
const tip = $("#tooltip");
function showTip(slot) {
  if (matchMedia("(max-width: 900px)").matches) return;
  const p = PROJECTS[slot.dataset.index], c = CATS[catsOf(p)[0]];
  const gallery = (p.gallery || []).filter(Boolean);
  tip.style.setProperty("--tt-cat", p.placeholder ? "var(--muted)" : catBar(p));
  tip.style.setProperty("--tt-on", p.placeholder || !c ? "var(--bg)" : c.on);
  tip.innerHTML = `
    <div class="tt-head"><span>${p.id} // ${esc(p.placeholder ? t("projects.slotFree", L()) : catLabel(p))}</span><strong>${esc(pjText(p, "name"))}</strong></div>
    <div class="tt-body">${esc(pjText(p, "short"))}</div>
    ${p.tech.length ? `<div class="tt-tech">${p.tech.map((id) => `<span>${esc(TECH[id]?.label ?? id)}</span>`).join("")}</div>` : ""}
    <div class="tt-foot mono"><span>${esc(t("projects.ttInspect", L()))}</span><span>${[gallery.length > 1 ? "▣ " + gallery.length : "", p.live ? "● " + esc(t("projects.ttLive", L())) : ""].filter(Boolean).join(" · ")}</span></div>`;
  const r = slot.getBoundingClientRect(), w = 320, gap = 14;
  let x = r.right + gap;
  if (x + w > innerWidth - 10) x = r.left - w - gap;
  if (x < 10) x = Math.min(innerWidth - w - 10, r.left);
  tip.style.left = x + "px";
  tip.classList.add("show");
  tip.style.top = Math.max(76, Math.min(innerHeight - tip.offsetHeight - 10, r.top)) + "px";
}
function hideTip() { tip.classList.remove("show"); }
inv.addEventListener("mouseover", (e) => { const s = e.target.closest(".slot"); if (s) showTip(s); });
inv.addEventListener("mouseout", (e) => { const s = e.target.closest(".slot"); if (s && !s.contains(e.relatedTarget)) hideTip(); });
inv.addEventListener("focusin", (e) => { const s = e.target.closest(".slot"); if (s) showTip(s); });
inv.addEventListener("focusout", hideTip);
addEventListener("scroll", hideTip, { passive: true });

/* ============ Panel de inspección + galería + vista en vivo ============ */
const panel = $("#inspect"), backdrop = $("#inspectBackdrop");
let lastFocus = null;
const gal = { p: null, i: 0 };
/* Elementos de la galería: imagen, vídeo propio (.mp4/.webm) o YouTube */
const YT_RE = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/;
function mediaItem(path) {
  const yt = String(path).match(YT_RE);
  if (yt) return { type: "yt", id: yt[1], thumb: `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` };
  if (/\.(mp4|webm|mov)(\?|#|$)/i.test(path)) return { type: "video", src: src(path) };
  return { type: "img", src: src(path), thumb: src(path) };
}
/** Galería del proyecto; si está vacía, se usa la portada. */
const shotsOf = (p) => {
  if (!p) return [];
  const g = (p.gallery || []).filter(Boolean);
  return (g.length ? g : p.image ? [p.image] : p.placeholder || (p.live && p.embed !== false) ? [] : [DEFAULT_COVER]).map(mediaItem);
  // (sin fotos pero con web incrustable → el panel se abre directamente en "Vista en vivo")
};
function itemHTML(m, i, name, inLightbox = false) {
  if (m.type === "yt") {
    return `<iframe class="shot-video" src="https://www.youtube-nocookie.com/embed/${m.id}?rel=0" title="${esc(t("inspect.videoOf", L(), { i: i + 1, name }))}" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }
  if (m.type === "video") {
    return `<video class="shot-video" src="${m.src}" controls playsinline preload="metadata" aria-label="${esc(t("inspect.videoOf", L(), { i: i + 1, name }))}"></video>`;
  }
  const img = `<img src="${m.src}" alt="${esc(t("inspect.shot", L(), { i: i + 1, name }))}">`;
  return inLightbox ? img : `<button type="button" class="shot-main" data-cursor-key="cursor.zoom" aria-label="${esc(t("inspect.zoom", L()))}">${img}</button>`;
}
function thumbHTML(m, i, name) {
  const inner = m.type === "video"
    ? `<span class="thumb-play" aria-hidden="true">▶</span>`
    : `<img src="${m.thumb}" alt="" loading="lazy">${m.type === "yt" ? '<span class="thumb-play" aria-hidden="true">▶</span>' : ""}`;
  const label = m.type === "img" ? t("inspect.shot", L(), { i: i + 1, name }) : t("inspect.videoOf", L(), { i: i + 1, name });
  return `<button type="button" class="thumb ${i === 0 ? "is-on" : ""} ${m.type !== "img" ? "thumb--video" : ""}" data-i="${i}" aria-label="${esc(label)}">${inner}</button>`;
}

function mediaHTML(p) {
  const shots = shotsOf(p), n = shots.length, name = pjText(p, "name");
  if (!n && !p.live) return p.placeholder ? `<div class="media"><div class="media-view corners"><div class="pane-shots"><div class="shot-empty mono">${esc(t("inspect.noShots", L()))}</div></div></div></div>` : "";
  const hasVideo = shots.some((m) => m.type !== "img");
  const tabs = p.live && n ? `<div class="media-tabs" role="tablist" aria-label="${esc(t("inspect.live", L()))}">
      <button type="button" class="mtab" role="tab" aria-selected="true" data-mt="shots">${esc(t(hasVideo ? "inspect.video" : "inspect.shots", L()))}${n > 1 ? " · " + pad(n) : ""}</button>
      <button type="button" class="mtab" role="tab" aria-selected="false" data-mt="live"><span class="live-dot"></span>${esc(t("inspect.live", L()))}</button>
    </div>` : "";
  const main = n ? `<div class="shot-stage">${itemHTML(shots[0], 0, name)}</div>
      ${n > 1 ? `<button type="button" class="shot-nav prev" aria-label="${esc(t("ui.prev", L()))}">‹</button><button type="button" class="shot-nav next" aria-label="${esc(t("ui.next", L()))}">›</button>
      <span class="shot-count mono">01 / ${pad(n)}</span>` : ""}` : "";
  const thumbs = n > 1 ? `<div class="thumbs">${shots.map((m, i) => thumbHTML(m, i, name)).join("")}</div>` : "";
  let live = "";
  if (p.live) {
    const bar = `<div class="live-bar mono"><span class="live-dots"><i></i><i></i><i></i></span><span class="live-url">${esc(p.live.replace(/^https?:\/\//, ""))}</span><a href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">${esc(t("inspect.open", L()))}</a></div>`;
    const body = p.embed === false
      ? `<div class="live-frame live-blocked"><img src="${src(p.image || DEFAULT_COVER)}" alt="" aria-hidden="true"><div class="live-card"><span class="live-dot"></span><p>${esc(t("inspect.noEmbed", L()))}</p><p class="mono">${esc(t("inspect.noEmbedSub", L()))}</p><a class="btn btn-primary" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">${esc(t("inspect.openSite", L()))}</a></div></div>`
      : `<div class="live-frame"><iframe title="${esc(t("inspect.liveTitle", L(), { name }))}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer"></iframe><div class="live-loading mono"><span></span>${esc(t("inspect.liveLoading", L()))}</div></div><p class="live-note mono">${esc(t("inspect.liveNote", L()))}</p>`;
    live = `<div class="pane-live" ${n ? "hidden" : ""}>${bar}${body}</div>`;
  }
  return `<div class="media">${tabs}<div class="media-view corners">${n ? `<div class="pane-shots">${main}</div>` : ""}${live}</div>${thumbs}</div>`;
}
/** Detiene vídeos que estén sonando dentro del panel. */
function stopVideos(scope = panel) {
  $$("video", scope).forEach((v) => v.pause());
  $$("iframe.shot-video", scope).forEach((f) => { const s = f.src; f.src = "about:blank"; f.src = s; });
}

function renderInspect(p) {
  const points = tl(`pj.${p.id}.points`, L());
  const links = p.links || [];
  $("#inspectCode").textContent = `${p.id} // ${p.placeholder ? t("projects.slotFree", L()) : catLabel(p)}`;
  $("#inspectBody").innerHTML = `
    <div class="inspect-cats">${p.placeholder ? `<span class="chip" style="background:var(--muted);color:var(--bg)">${esc(t("projects.template", L()))}</span>` : catChips(p, "chip")}</div>
    <h2 id="inspectTitle">${esc(pjText(p, "name"))}</h2>
    ${mediaHTML(p)}
    <p class="inspect-desc">${esc(pjText(p, "long"))}</p>
    ${points.length ? `<p class="inspect-label mono">${esc(t("inspect.points", L()))}</p><ul class="points">${points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    <p class="inspect-label mono">${esc(t("inspect.tech", L()))}</p>
    ${p.tech.length ? `<div class="tech-grid">${p.tech.map(techCell).join("")}</div>` : `<p class="inspect-label mono ph-note">${esc(t("inspect.techPh", L()))}</p>`}
    <div class="actions">${links.length
      ? links.map(([type, href], i) => `<a class="btn ${i === 0 ? "btn-primary" : ""}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(linkLabel(type))}</a>`).join("")
      : `<span class="mono ph-note">${esc(t("inspect.linksPh", L()))}</span>`}</div>`;
}

function openInspect(p) {
  hideTip();
  lastFocus = document.activeElement;
  gal.p = p; gal.i = 0;
  renderInspect(p);
  panel.hidden = false; backdrop.hidden = false;
  panel.scrollTop = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => { panel.classList.add("open"); backdrop.classList.add("open"); }));
  document.body.style.overflow = "hidden";
  Sfx.open();
  if ($(".pane-live:not([hidden])", panel)) loadLive(); // proyecto sin capturas: se abre directamente en vivo
  scramble($("#inspectTitle"), { dur: 700, delay: 150 });
  setTimeout(() => $("#inspectClose").focus({ preventScroll: true }), 60);
}
function closeInspect() {
  if (panel.hidden) return;
  panel.classList.remove("open"); backdrop.classList.remove("open");
  document.body.style.overflow = "";
  $$("video", panel).forEach((v) => v.pause());
  $$("iframe.shot-video", panel).forEach((f) => { f.src = "about:blank"; });
  Sfx.close();
  setTimeout(() => { panel.hidden = true; backdrop.hidden = true; $("#inspectBody").innerHTML = ""; gal.p = null; }, reduced() ? 0 : 500);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
function galShow(i, sound = true) {
  const p = gal.p, shots = shotsOf(p), n = shots.length;
  if (n < 2) return;
  gal.i = (i + n) % n;
  const stage = $(".shot-stage", panel);
  if (!stage) return;
  stage.innerHTML = itemHTML(shots[gal.i], gal.i, pjText(p, "name"));
  const el = stage.firstElementChild;
  el.classList.add("swap");
  $(".shot-count", panel).textContent = `${pad(gal.i + 1)} / ${pad(n)}`;
  $$(".thumb[data-i]", panel).forEach((th) => th.classList.toggle("is-on", +th.dataset.i === gal.i));
  if (sound) Sfx.tick();
}
/* La vista en vivo simula una pantalla de escritorio (1280×800) o de móvil (390×690) y la escala */
function fitLive() {
  const fr = $(".live-frame:not(.live-blocked)", panel);
  if (!fr) return;
  const mobile = fr.clientWidth < 560;
  const vw = mobile ? 390 : 1280, vh = mobile ? 690 : 800;
  fr.classList.toggle("is-mobile", mobile);
  fr.style.setProperty("--vw", vw + "px");
  fr.style.setProperty("--vh", vh + "px");
  fr.style.setProperty("--s", (fr.clientWidth / vw).toFixed(4));
}
function loadLive() {
  const ifr = $(".live-frame iframe", panel);
  if (ifr && !ifr.getAttribute("src")) { ifr.addEventListener("load", () => ifr.parentElement.classList.add("loaded"), { once: true }); ifr.src = gal.p.live; }
  requestAnimationFrame(fitLive);
}
function setMediaTab(which) {
  const live = which === "live";
  $$(".mtab", panel).forEach((tb) => tb.setAttribute("aria-selected", String(tb.dataset.mt === which)));
  const shots = $(".pane-shots", panel), thumbs = $(".thumbs", panel);
  if (shots) shots.hidden = live;
  if (thumbs) thumbs.hidden = live;
  $(".pane-live", panel).hidden = !live;
  if (live) { stopVideos(); loadLive(); }
  Sfx.tab();
}
$("#inspectBody").addEventListener("click", (e) => {
  const el = e.target;
  const mt = el.closest(".mtab"); if (mt) return setMediaTab(mt.dataset.mt);
  const th = el.closest(".thumb[data-i]"); if (th) return galShow(+th.dataset.i);
  const nav = el.closest(".shot-nav"); if (nav) return galShow(gal.i + (nav.classList.contains("next") ? 1 : -1));
  if (el.closest(".shot-main")) return openLightbox();
});
addEventListener("resize", fitLive);
inv.addEventListener("click", (e) => { const s = e.target.closest(".slot"); if (s) openInspect(PROJECTS[s.dataset.index]); });
$("#inspectClose").addEventListener("click", closeInspect);
backdrop.addEventListener("click", closeInspect);

/* ============ Visor a pantalla completa ============ */
const lb = $("#lightbox");
function lbRender() {
  const p = gal.p, shots = shotsOf(p), n = shots.length;
  $("#lbMedia").innerHTML = itemHTML(shots[gal.i], gal.i, pjText(p, "name"), true);
  $("#lbCount").textContent = n > 1 ? `${pad(gal.i + 1)} / ${pad(n)}` : "";
  $("#lbPrev").hidden = $("#lbNext").hidden = n < 2;
}
function openLightbox() {
  if (!shotsOf(gal.p).length) return;
  stopVideos();
  lbRender();
  lb.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add("open")));
  Sfx.open();
  $("#lbClose").focus({ preventScroll: true });
}
function closeLightbox() {
  if (lb.hidden) return;
  lb.classList.remove("open");
  Sfx.close();
  setTimeout(() => { lb.hidden = true; $("#lbMedia").innerHTML = ""; }, reduced() ? 0 : 300);
  $(".shot-main", panel)?.focus({ preventScroll: true });
}
function lbGo(d) { galShow(gal.i + d, false); lbRender(); Sfx.tick(); }
$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => lbGo(-1));
$("#lbNext").addEventListener("click", () => lbGo(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

/* ============ Tecnologías (pulsar = filtrar el inventario) ============ */
$("#skills")?.addEventListener("click", (e) => {
  const c = e.target.closest("button.tcell"); if (!c) return;
  filt.cat = "all"; filt.tech = c.dataset.tech;
  applyFilter();
  Sfx.tab();
  $("#proyectos").scrollIntoView({ behavior: smooth() });
});

/* ============ Navegación: pestaña activa, Q/E, aparición ============ */
const tabs = $$(".tab");
const sections = tabs.map((tb) => $(tb.getAttribute("href"))).filter(Boolean);
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    tabs.forEach((tb) => {
      const on = tb.getAttribute("href") === "#" + en.target.id;
      tb.classList.toggle("is-active", on);
      on ? tb.setAttribute("aria-current", "true") : tb.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => io.observe(s));

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.classList.contains("sec-head")) { scramble($("h2", en.target), { dur: 800 }); scramble($(".sec-meta", en.target), { dur: 700, delay: 200 }); }
    revealIO.unobserve(en.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealIO.observe(el));

function goSection(dir) {
  const cur = tabs.findIndex((tb) => tb.classList.contains("is-active"));
  const next = Math.max(0, Math.min(sections.length - 1, (cur < 0 ? 0 : cur) + dir));
  sections[next]?.scrollIntoView({ behavior: smooth() });
  Sfx.tab();
}
tabs.forEach((tb) => {
  tb.addEventListener("click", () => Sfx.tab());
  tb.addEventListener("pointerenter", () => scramble(tb, { dur: 320 }));
});

document.addEventListener("keydown", (e) => {
  if (isBooting() || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.matches?.("input, textarea, select, [contenteditable]")) return;
  if (!lb.hidden) {
    if (e.key === "Escape") closeLightbox(); else if (e.key === "ArrowRight") lbGo(1); else if (e.key === "ArrowLeft") lbGo(-1);
    return;
  }
  if (mnav && !mnav.hidden) {
    if (e.key === "Escape") { setMenu(false); menuBtn.focus(); }
    return;
  }
  if (!panel.hidden) {
    if (e.key === "Escape") closeInspect(); else if (e.key === "ArrowRight") galShow(gal.i + 1); else if (e.key === "ArrowLeft") galShow(gal.i - 1);
    return;
  }
  const k = e.key.toLowerCase();
  if (k === "q") goSection(-1);
  else if (k === "e") goSection(1);
  else if (k === "m") { Sfx.unlock(); setSound(!Sfx.enabled); }
});

/* ============ HUD: progreso de scroll + reloj ============ */
const hud = $("#hud");
const onScroll = () => {
  const max = Math.max(1, root.scrollHeight - innerHeight);
  hud?.style.setProperty("--sp", (scrollY / max).toFixed(4));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
const clocks = [$("#hudClock"), $("#mnavClock")].filter(Boolean);
const tickClock = () => {
  const d = new Date();
  const txt = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  clocks.forEach((c) => { c.textContent = txt; });
};
tickClock();
setInterval(tickClock, 1000);

/* ============ Menú móvil (pantalla completa) ============ */
const mnav = $("#mnav"), menuBtn = $("#menuBtn");
let menuTimer;
function setMenu(open) {
  if (!mnav || !menuBtn || open === !mnav.hidden) return;
  clearTimeout(menuTimer);
  menuBtn.setAttribute("aria-expanded", String(open));
  root.classList.toggle("menu-open", open);
  if (open) {
    mnav.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => mnav.classList.add("open")));
    $$(".mnav-label", mnav).forEach((el, i) => scramble(el, { dur: 450, delay: 120 + i * 60 }));
    const cur = tabs.find((tb) => tb.classList.contains("is-active"))?.getAttribute("href");
    $$(".mnav-link", mnav).forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === cur));
    Sfx.open();
  } else {
    mnav.classList.remove("open");
    menuTimer = setTimeout(() => { mnav.hidden = true; }, reduced() ? 0 : 400);
    Sfx.close();
  }
}
menuBtn?.addEventListener("click", () => setMenu(mnav.hidden));
mnav?.addEventListener("click", (e) => { if (e.target.closest(".mnav-link")) setMenu(false); });
matchMedia("(min-width: 901px)").addEventListener?.("change", (e) => { if (e.matches) setMenu(false); });

/* ============ Herramientas del HUD ============ */
$("#soundBtn")?.addEventListener("click", () => { Sfx.unlock(); setSound(!Sfx.enabled); });
$("#soundBtn")?.setAttribute("aria-pressed", String(Sfx.enabled));

/* ============ Cursor, sonidos, imán, inclinación, pulsos ============ */
const cursor = $(".cursor"), cLabel = $(".c-label");
function cursorText(el) {
  if (!el) return "";
  if (el.matches("button.tcell")) return t("cursor.filter", L(), { n: el.dataset.uses });
  if (el.matches(".m-head")) return t(el.getAttribute("aria-expanded") === "true" ? "cursor.collapse" : "cursor.expand", L());
  if (el.dataset.cursorKey) return t(el.dataset.cursorKey, L());
  if (el.matches("a[target=_blank]")) return t("cursor.open", L());
  return "";
}
function setCursorLabel(el) {
  if (!cursor) return;
  const lab = cursorText(el);
  cLabel.textContent = lab;
  cursor.classList.toggle("labeled", !!lab);
}
let lastHoverEl = null;
document.addEventListener("pointerover", (e) => {
  if (isBooting()) return;
  const el = e.target.closest("a, button, .slot, .tcell");
  if (el && el !== lastHoverEl) Sfx.hover();
  lastHoverEl = el;
  cursor?.classList.toggle("hover", !!el);
  setCursorLabel(el);
});
document.addEventListener("pointerdown", () => { Sfx.unlock(); Music.nudge(); cursor?.classList.add("down"); });
document.addEventListener("keydown", () => Music.nudge());
document.addEventListener("pointerup", () => cursor?.classList.remove("down"));

// Botones que ya tienen su propio sonido
const NOSFX = ".slot, .filter, .tab, #soundBtn, #langBtn, #themeBtn, #menuBtn, .mnav-link, #inspectClose,.mtab, .thumb, .shot-nav, .shot-main, .m-head, button.tcell, .lb-close, .lb-nav, #toastAction, #bootSkip";
document.addEventListener("click", (e) => {
  if (isBooting()) return;
  const el = e.target.closest("a, button");
  if (el && !el.matches(NOSFX)) Sfx.click();
  if (finePointer() && !reduced() && e.clientX) {
    const p = document.createElement("span"); p.className = "ping";
    p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px";
    document.body.appendChild(p); setTimeout(() => p.remove(), 650);
  }
});

function bindTilt(el, max = 10) {
  if (!el) return;
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.classList.add("tilting");
    el.style.setProperty("--ry", ((px - 0.5) * max).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((0.5 - py) * max).toFixed(2) + "deg");
    el.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
    el.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
  });
  el.addEventListener("pointerleave", () => { el.classList.remove("tilting"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); });
}
function bindMagnet(el, k = 0.25) {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.translate = `${((e.clientX - (r.left + r.width / 2)) * k).toFixed(1)}px ${((e.clientY - (r.top + r.height / 2)) * k).toFixed(1)}px`;
  });
  el.addEventListener("pointerleave", () => { el.style.translate = ""; });
}

if (cursor && finePointer() && !reduced()) {
  root.classList.add("custom-cursor");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; cursor.classList.add("on"); }, { passive: true });
  document.addEventListener("pointerleave", () => cursor.classList.remove("on"));
  (function loop() {
    cx += (x - cx) * 0.3; cy += (y - cy) * 0.3;
    cursor.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
    requestAnimationFrame(loop);
  })();
  bindTilt($("#portrait"), 8);
  $$(".slot", inv).forEach((s) => bindTilt(s, 12));
  $$(".magnet").forEach((m) => bindMagnet(m));
}

/* ============ Idioma, tema y arranque ============ */
document.addEventListener("malr:lang", () => {
  renderTechChip();
  tickClock();
  if (gal.p && !panel.hidden) {
    const i = gal.i;
    renderInspect(gal.p);
    gal.i = 0;
    if (i) galShow(i, false);
    if ($(".pane-live:not([hidden])", panel)) loadLive();
  }
  if (lastHoverEl) setCursorLabel(lastHoverEl);
});
initLanguage(() => Sfx.click());

const background = initBackground();
Music.preload();
initTheme(() => { Sfx.click(); background?.redraw(); });

applyFilter();

if (BOOT_MODE === "off") {
  root.classList.remove("booting", "boot-hide");
  startIntro();
} else {
  initBoot({ background, onEnd: startIntro });
}
