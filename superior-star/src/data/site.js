// Datos generales del sitio y ajustes de MALR//OS.

export const SITE = {
  name: "Miguel Ángel Ledesma Rodríguez",
  email: "mledesmarodriguez04@gmail.com",
  cv: "/CV_MIGUEL_ANGEL_LEDESMA_RODRIGUEZ.pdf",
  github: "https://github.com/MALR07",
  linkedin: "https://www.linkedin.com/in/miguel-angel-ledesma-rodriguez",
  portrait: "/cap1.png",
  aboutPhoto: "/cap2.jpg",
  since: 2025, // año que aparece en el contador "Desde"
};

/* Animaciones
   true  → todo se anima siempre, aunque el sistema del visitante pida
           "reducir movimiento" (Windows: Efectos de animación desactivados).
   false → se respeta esa preferencia (más accesible). */
export const ALWAYS_ANIMATE = true;

/* Pantalla de arranque
   "always" → siempre completa · "first" → completa la 1ª vez y más rápida después · "off" → sin arranque
   (salvo "off", siempre espera a que el visitante pulse una tecla o toque la pantalla) */
export const BOOT_MODE = "first";

/* Música de fondo: empieza al entrar en la web (después del arranque), en bucle y muy baja.
   Sigue al botón de sonido / tecla M y se pausa si cambias de pestaña.
   youtube → id o enlace del vídeo (se reproduce con el reproductor oficial de YouTube, oculto)
   file    → o un archivo propio en public/sounds/ (tiene prioridad sobre youtube). null = no usar
   volume  → 0 a 100 (recomendado 5–12)
   enabled → false para quitar la música */
export const MUSIC = {
  enabled: true,
  youtube: "https://www.youtube.com/watch?v=taqqBVqZJi8",
  file: null, // ej.: "/sounds/music.mp3"
  volume: 8,
};

/* Sonidos propios (opcional). Pon los archivos en public/sounds/.
   Si un archivo no existe, suena el efecto sintetizado de serie.
   volume va de 0 a 1. */
export const SOUND_FILES = {
  hover: { src: "/sounds/hover.mp3", volume: 0.35 }, // pasar el ratón
  click: { src: "/sounds/click.mp3", volume: 0.6 }, // seleccionar
  tab: { src: "/sounds/tab.mp3", volume: 0.5 }, // cambiar pestaña / filtro
  tick: { src: "/sounds/tick.mp3", volume: 0.3 }, // líneas del arranque
  open: { src: "/sounds/open.mp3", volume: 0.6 }, // abrir panel
  close: { src: "/sounds/close.mp3", volume: 0.5 }, // cerrar panel
  ready: { src: "/sounds/ready.mp3", volume: 0.6 }, // carga completa
  confirm: { src: "/sounds/ghost_chirp_1.mp3", volume: 0.8 }, // pulsar tecla al arrancar
  ambient: { src: "/sounds/ambient.mp3", volume: 0.35 }, // ambiente de la pantalla de carga (bucle)
};
