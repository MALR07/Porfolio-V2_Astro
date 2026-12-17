// Fuente ÚNICA de todos los textos del portafolio (ES / EN).
// - El servidor (Astro) la usa para pintar el HTML inicial en español.
// - El navegador (scripts/language.js) la usa para cambiar de idioma.
// - Los textos de experiencia y proyectos NO van aquí: están en
//   src/data/experience.js y src/data/projects.js y se añaden solos
//   bajo las claves "xp.<code>.*" y "pj.<id>.*".

import { EXPERIENCE } from "../data/experience.js";
import { PROJECTS } from "../data/projects.js";

export const DEFAULT_LANG = "es";
export const LANGS = ["es", "en"];

const ES = {
  meta: {
    title: "Miguel Ángel Ledesma | Desarrollador Full-Stack & RPA",
    description:
      "Portafolio de Miguel Ángel Ledesma, desarrollador full-stack y RPA developer en Sevilla. Aplicaciones web con React, Node.js y Astro, y automatizaciones con Power Automate, n8n e IA.",
  },
  nav: { home: "Inicio", experience: "Experiencia", projects: "Proyectos", skills: "Tecnologías", about: "Sobre mí", sections: "Secciones" },
  ui: {
    changeTheme: "Cambiar tema",
    changeLanguage: "Cambiar idioma (English)",
    sound: "Sonido (tecla M)",
    online: "En línea",
    soundOn: "Sonido activado",
    soundOff: "Sonido desactivado",
    soundAsk: "Esta web tiene efectos de sonido. ¿Prefieres silencio?",
    soundOnText: "Pulsa M o el altavoz para silenciarlo.",
    soundOffText: "Pulsa M o el altavoz para volver a activarlo.",
    mute: "SILENCIAR [M]",
    close: "Cerrar [Esc]",
    prev: "Anterior",
    next: "Siguiente",
    skip: "Saltar al contenido",
    menu: "Menú",
    menuOpen: "Abrir menú",
  },
  cursor: {
    inspect: "INSPECCIONAR",
    zoom: "AMPLIAR",
    expand: "EXPANDIR",
    collapse: "CONTRAER",
    open: "ABRIR ↗",
    download: "DESCARGAR",
    write: "ESCRIBIR",
    slot: "SLOT LIBRE",
    filter: "VER {n} PROYECTO(S)",
  },
  boot: {
    label: "Pantalla de arranque",
    sys: "MALR//OS · Secuencia de arranque",
    press: "PULSA CUALQUIER TECLA",
    pressTouch: "TOCA PARA CONTINUAR",
    hint: "♪ Pulsa una tecla o haz clic para activar el audio",
    skip: "Saltar [Esc]",
    steps: [
      "Inicializando núcleo MALR//OS",
      "Verificando integridad de memoria",
      "Cargando módulo FULL-STACK",
      "Cargando módulo RPA",
      "Enlazando subsistema IA",
      "Indexando inventario · {n} proyectos",
      "Calibrando interfaz gráfica",
      "Sincronizando idioma ES / EN",
      "Estableciendo enlace seguro",
      "Sistema listo",
    ],
  },
  hero: {
    label: "// Perfil de operador · Sevilla, ES",
    tag: "Operador · MALR-07",
    sub: "Desarrollador Full-Stack y RPA Developer. Construyo aplicaciones web completas, de la base de datos a la interfaz, y automatizo procesos de negocio con Power Automate, n8n e IA para que los equipos dediquen su tiempo a lo que aporta valor.",
    statProjects: "Proyectos",
    statTech: "Tecnologías",
    statLangs: "Idiomas",
    statSince: "Desde",
    inventory: "Ver inventario",
    cv: "CV",
    contact: "Contactar",
    coords: "Morón de la Frontera · 37.12°N 5.45°W · Estado:",
    available: "disponible",
  },
  experience: { title: "Experiencia", meta: "Registro de misiones", entries: "entradas", template: "Plantilla · rellenar", techPh: "[Tecnologías]" },
  projects: {
    title: "Proyectos",
    meta: "Inventario",
    all: "TODOS",
    empty: "Ningún proyecto del inventario usa esta tecnología (herramienta de trabajo diario).",
    slotFree: "SLOT LIBRE",
    slotAria: "Hueco para un nuevo proyecto",
    template: "PLANTILLA",
    inspectAria: "inspeccionar",
    ttInspect: "[Clic] Inspeccionar",
    ttLive: "EN VIVO",
    removeFilter: "Quitar filtro",
    filters: "Filtros",
  },
  inspect: {
    shots: "Capturas",
    live: "Vista en vivo",
    liveNote: "Web real funcionando · puedes hacer scroll dentro",
    liveLoading: "Estableciendo enlace…",
    open: "Abrir ↗",
    noShots: "Sin capturas todavía",
    addShot: "+ Captura",
    points: "// Puntos clave",
    tech: "// Tecnologías equipadas",
    techPh: "[Añade las tecnologías en tech]",
    linksPh: "[Añade enlaces en links]",
    zoom: "Ampliar captura",
    shot: "Captura {i} de {name}",
    lightbox: "Captura ampliada",
    liveTitle: "Vista en vivo de {name}",
    video: "Vídeo",
    videoOf: "Vídeo {i} de {name}",
    noEmbed: "Esta web no permite mostrarse dentro de otra página.",
    noEmbedSub: "Ábrela en una pestaña nueva para verla funcionando.",
    openSite: "Abrir la web ↗",
  },
  links: { page: "Ver página", demo: "Ver demo", code: "Código", video: "Vídeo", presentation: "Presentación" },
  cats: { web: "WEB", rpa: "RPA", ia: "IA" },
  skills: {
    title: "Tecnologías",
    meta: "Arsenal · 4 categorías",
    modules: "módulos",
    hint: "// Pulsa una tecnología para ver los proyectos donde la uso",
    frontend: "Frontend",
    backend: "Backend y datos",
    automation: "Automatización RPA e IA",
    tools: "Herramientas",
  },
  about: {
    title: "Sobre mí",
    meta: "Expediente del operador",
    fName: "Nombre",
    fRole: "Rol",
    vRole: "Desarrollador Full-Stack · RPA Developer",
    fBase: "Base",
    vBase: "Morón de la Frontera, Sevilla (España)",
    fLangs: "Idiomas",
    vLangs: "Español · Inglés",
    fStudies: "Formación",
    vStudies: "Grado en Desarrollo de Aplicaciones Web",
    fStatus: "Estado",
    vStatus: "Disponible para nuevos proyectos",
    p1: "Soy <strong>Miguel Ángel Ledesma</strong>, desarrollador web full-stack y RPA developer. Me gusta construir productos completos: diseñar la base de datos y la API, cuidar la interfaz y automatizar todo lo que se pueda automatizar.",
    p2: "Ahora mismo sigo creando aplicaciones y automatizaciones con IA para crecer como profesional. Me definen la <strong>curiosidad</strong>, la <strong>disciplina</strong> y el <strong>perfeccionismo</strong>, y disfruto trabajando en equipo.",
  },
  footer: { rights: "Todos los derechos reservados.", built: "MALR//OS v2 · Diseño y desarrollo propios", cv: "Descargar CV", links: "Enlaces", email: "Correo" },
};

const EN = {
  meta: {
    title: "Miguel Ángel Ledesma | Full-Stack & RPA Developer",
    description:
      "Portfolio of Miguel Ángel Ledesma, full-stack and RPA developer based in Seville. Web apps built with React, Node.js and Astro, and automations with Power Automate, n8n and AI.",
  },
  nav: { home: "Home", experience: "Experience", projects: "Projects", skills: "Skills", about: "About", sections: "Sections" },
  ui: {
    changeTheme: "Change theme",
    changeLanguage: "Change language (Español)",
    sound: "Sound (M key)",
    online: "Online",
    soundOn: "Sound on",
    soundOff: "Sound off",
    soundAsk: "This site has sound effects. Prefer silence?",
    soundOnText: "Press M or the speaker to mute it.",
    soundOffText: "Press M or the speaker to turn it back on.",
    mute: "MUTE [M]",
    close: "Close [Esc]",
    prev: "Previous",
    next: "Next",
    skip: "Skip to content",
    menu: "Menu",
    menuOpen: "Open menu",
  },
  cursor: {
    inspect: "INSPECT",
    zoom: "ZOOM",
    expand: "EXPAND",
    collapse: "COLLAPSE",
    open: "OPEN ↗",
    download: "DOWNLOAD",
    write: "EMAIL",
    slot: "EMPTY SLOT",
    filter: "SEE {n} PROJECT(S)",
  },
  boot: {
    label: "Boot screen",
    sys: "MALR//OS · Boot sequence",
    press: "PRESS ANY KEY",
    pressTouch: "TAP TO CONTINUE",
    hint: "♪ Press a key or click to enable audio",
    skip: "Skip [Esc]",
    steps: [
      "Initialising MALR//OS core",
      "Checking memory integrity",
      "Loading FULL-STACK module",
      "Loading RPA module",
      "Linking AI subsystem",
      "Indexing inventory · {n} projects",
      "Calibrating graphical interface",
      "Syncing language ES / EN",
      "Establishing secure link",
      "System ready",
    ],
  },
  hero: {
    label: "// Operator profile · Seville, ES",
    tag: "Operator · MALR-07",
    sub: "Full-Stack and RPA Developer. I build complete web applications, from the database to the interface, and automate business processes with Power Automate, n8n and AI so teams can spend their time on what adds value.",
    statProjects: "Projects",
    statTech: "Technologies",
    statLangs: "Languages",
    statSince: "Since",
    inventory: "View inventory",
    cv: "CV",
    contact: "Contact",
    coords: "Morón de la Frontera · 37.12°N 5.45°W · Status:",
    available: "available",
  },
  experience: { title: "Experience", meta: "Mission log", entries: "entries", template: "Template · fill in", techPh: "[Technologies]" },
  projects: {
    title: "Projects",
    meta: "Inventory",
    all: "ALL",
    empty: "No project in the inventory uses this technology (an everyday working tool).",
    slotFree: "EMPTY SLOT",
    slotAria: "Slot for a new project",
    template: "TEMPLATE",
    inspectAria: "inspect",
    ttInspect: "[Click] Inspect",
    ttLive: "LIVE",
    removeFilter: "Remove filter",
    filters: "Filters",
  },
  inspect: {
    shots: "Screenshots",
    live: "Live view",
    liveNote: "Real website running · you can scroll inside",
    liveLoading: "Establishing link…",
    open: "Open ↗",
    noShots: "No screenshots yet",
    addShot: "+ Screenshot",
    points: "// Key points",
    tech: "// Equipped technologies",
    techPh: "[Add technologies in tech]",
    linksPh: "[Add links in links]",
    zoom: "Enlarge screenshot",
    shot: "Screenshot {i} of {name}",
    lightbox: "Enlarged screenshot",
    liveTitle: "Live view of {name}",
    video: "Video",
    videoOf: "Video {i} of {name}",
    noEmbed: "This website does not allow being shown inside another page.",
    noEmbedSub: "Open it in a new tab to see it running.",
    openSite: "Open website ↗",
  },
  links: { page: "View page", demo: "View demo", code: "Code", video: "Video", presentation: "Presentation" },
  cats: { web: "WEB", rpa: "RPA", ia: "AI" },
  skills: {
    title: "Skills",
    meta: "Arsenal · 4 categories",
    modules: "modules",
    hint: "// Click a technology to see the projects where I use it",
    frontend: "Frontend",
    backend: "Backend & data",
    automation: "RPA & AI automation",
    tools: "Tools",
  },
  about: {
    title: "About",
    meta: "Operator file",
    fName: "Name",
    fRole: "Role",
    vRole: "Full-Stack Developer · RPA Developer",
    fBase: "Base",
    vBase: "Morón de la Frontera, Seville (Spain)",
    fLangs: "Languages",
    vLangs: "Spanish · English",
    fStudies: "Education",
    vStudies: "Degree in Web Application Development",
    fStatus: "Status",
    vStatus: "Available for new projects",
    p1: "I'm <strong>Miguel Ángel Ledesma</strong>, a full-stack web developer and RPA developer. I enjoy building complete products: designing the database and the API, polishing the interface and automating everything that can be automated.",
    p2: "I'm currently building applications and AI-powered automations to keep growing professionally. I'm driven by <strong>curiosity</strong>, <strong>discipline</strong> and <strong>perfectionism</strong>, and I enjoy working in a team.",
  },
  footer: { rights: "All rights reserved.", built: "MALR//OS v2 · Original design and development", cv: "Download CV", links: "Links", email: "Email" },
};

/** Elige el idioma de un texto de datos: { es, en } o texto normal. */
export function tr(value, lang = DEFAULT_LANG) {
  if (value && typeof value === "object" && !Array.isArray(value)) return value[lang] ?? value[DEFAULT_LANG];
  return value;
}

/** Textos de experiencia y proyectos → claves "xp.<code>.*" y "pj.<id>.*". */
function fromData(lang) {
  const xp = {};
  for (const m of EXPERIENCE) {
    xp[m.code] = {
      period: tr(m.period, lang), role: tr(m.role, lang), org: tr(m.org, lang),
      status: tr(m.status, lang), desc: tr(m.desc, lang), tasks: tr(m.tasks, lang) || [],
    };
  }
  const pj = {};
  for (const p of PROJECTS) {
    pj[p.id] = { name: tr(p.name, lang), short: tr(p.short, lang), long: tr(p.long, lang), points: tr(p.points, lang) || [] };
  }
  return { xp, pj };
}

export const translations = {
  es: { ...ES, ...fromData("es") },
  en: { ...EN, ...fromData("en") },
};

/** Devuelve el valor de una clave con puntos ("pj.PRJ-01.name") o undefined. */
export function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
}

/** Traducción con fallback: idioma pedido → español → la propia clave. Admite {variables}. */
export function t(key, lang = DEFAULT_LANG, vars) {
  const value = getByPath(translations[lang], key) ?? getByPath(translations[DEFAULT_LANG], key);
  if (typeof value !== "string") return key;
  return vars ? value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`)) : value;
}

/** Lista (arrays de traducciones, p. ej. boot.steps). */
export function tl(key, lang = DEFAULT_LANG) {
  const value = getByPath(translations[lang], key) ?? getByPath(translations[DEFAULT_LANG], key);
  return Array.isArray(value) ? value : [];
}
