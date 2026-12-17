// MÚSICA DE FONDO — empieza al entrar (tras el arranque), en bucle y con volumen bajo.
// Fuente: archivo propio (MUSIC.file) o vídeo de YouTube con el reproductor oficial oculto.
// Se configura en src/data/site.js (MUSIC). Sigue al botón de sonido / tecla M.
import { MUSIC } from "../data/site.js";

const cfg = { enabled: true, youtube: null, file: null, volume: 8, ...(MUSIC || {}) };
const ytId = (() => {
  const v = String(cfg.youtube || "");
  const m = v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(v) ? v : null;
})();
// En móviles el navegador no deja bajar el volumen por código (sonaría al máximo): ahí no hay música
const touchOnly = matchMedia("(hover: none) and (pointer: coarse)").matches;
const available = cfg.enabled && (cfg.file || ytId) && !touchOnly;
const target = Math.max(0, Math.min(100, cfg.volume));

let wanted = false; // el visitante ya entró y el sonido está activado
let audio = null, yt = null, ytReady = false, apiLoading = false, fadeTimer = null, vol = 0;

function setVol(v) {
  vol = v;
  if (audio) audio.volume = v / 100;
  if (yt && ytReady) yt.setVolume(v);
}
function fadeTo(to, ms, done) {
  clearInterval(fadeTimer);
  const from = vol, steps = Math.max(1, Math.round(ms / 50));
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    setVol(from + (to - from) * (i / steps));
    if (i >= steps) { clearInterval(fadeTimer); done?.(); }
  }, 50);
}

/* ---------- YouTube ---------- */
function loadYouTube() {
  if (yt || apiLoading) return;
  apiLoading = true;
  const box = document.createElement("div");
  box.setAttribute("aria-hidden", "true");
  box.style.cssText = "position:fixed;left:-10000px;top:0;width:200px;height:200px;opacity:0;pointer-events:none;";
  const holder = document.createElement("div");
  box.appendChild(holder);
  document.body.appendChild(box);
  const create = () => {
    yt = new window.YT.Player(holder, {
      host: "https://www.youtube-nocookie.com",
      videoId: ytId,
      width: 200,
      height: 200,
      playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, loop: 1, playlist: ytId, playsinline: 1, rel: 0, iv_load_policy: 3 },
      events: {
        onReady: () => { ytReady = true; yt.setVolume(0); if (wanted && !document.hidden) play(); },
        onStateChange: (e) => { if (e.data === 0 && wanted) { yt.seekTo(0); yt.playVideo(); } }, // 0 = terminado → bucle
      },
    });
  };
  if (window.YT?.Player) return create();
  const prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => { prev?.(); create(); };
  const s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  s.async = true;
  document.head.appendChild(s);
}

/* ---------- Reproducción ---------- */
function play() {
  if (!available) return;
  if (cfg.file) {
    if (!audio) { audio = new Audio(cfg.file); audio.loop = true; audio.volume = 0; }
    audio.play().then(() => fadeTo(target, 2500)).catch(() => {});
    return;
  }
  if (!ytReady) { loadYouTube(); return; } // empezará en onReady
  yt.playVideo();
  fadeTo(target, 2500);
}
function pause(fade = 800) {
  fadeTo(0, fade, () => {
    if (audio) audio.pause();
    if (yt && ytReady) yt.pauseVideo();
  });
}
function isPlaying() {
  if (audio) return !audio.paused;
  return !!(yt && ytReady && yt.getPlayerState?.() === 1);
}

export const Music = {
  /** Precarga el reproductor sin sonar (llamar al cargar la página). */
  preload() {
    if (!available || cfg.file) return;
    const go = () => loadYouTube();
    "requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 1500);
  },
  /** Empieza a sonar (llamar tras un gesto del visitante, p. ej. al entrar). */
  start(enabled = true) {
    if (!available) return;
    wanted = enabled;
    if (wanted) play();
  },
  setEnabled(on) {
    if (!available) return;
    wanted = on;
    on ? play() : pause(400);
  },
  /** Reintenta si el navegador bloqueó el primer intento (se llama en cada clic/tecla). */
  nudge() {
    if (available && wanted && !document.hidden && !isPlaying()) play();
  },
};

// Pausa al cambiar de pestaña y vuelve al regresar
document.addEventListener("visibilitychange", () => {
  if (!available || !wanted) return;
  document.hidden ? pause(300) : play();
});
