/* =====================================================================
   ✏️ PROYECTOS — rellena aquí tus proyectos.
   ---------------------------------------------------------------------
   - Se muestran en este orden.
   - Textos en los dos idiomas: { es: "...", en: "..." } (o un texto
     normal si es igual en ambos, como los nombres propios).
   - cats    → categorías: "web", "rpa", "ia" (puedes poner varias).
   - image   → portada de la casilla (ruta dentro de public/).
   - fit     → pon "contain" si la portada es un logo: se ve entera, sin recortar.
   - gallery → capturas y vídeos del panel. Pon todos los que quieras: salen
               miniaturas, flechas y visor a pantalla completa.
               · Imágenes: public/projects/<id>/1.webp, 2.png...
               · Vídeos propios: public/projects/<id>/demo.mp4 (o .webm)
               · YouTube: pega el enlace tal cual (https://youtu.be/...)
               Si gallery está vacío se usa la imagen de portada.
   - live    → URL de la web publicada para "Vista en vivo" (o null).
   - embed   → pon false si esa web no se deja mostrar dentro de otra
               página (sale "ha rechazado la conexión"). Entonces se muestra
               una tarjeta con botón para abrirla en otra pestaña.
   - points  → puntos clave (3–4 frases cortas por idioma).
   - tech    → ids de src/data/tech.js.
   - links   → [tipo, url]. Tipos: page, demo, code, video, presentation.
   - Al rellenar una plantilla, BORRA la línea  placeholder: true,

   PLANTILLA para copiar y pegar:
   {
     id: "PRJ-10",
     cats: ["web"],
     name: "Nombre del proyecto",
     image: "/projects/PRJ-10/1.webp",
     gallery: ["/projects/PRJ-10/1.webp", "/projects/PRJ-10/2.webp"],
     live: "https://mi-proyecto.netlify.app/",
     short: { es: "Una frase.", en: "One sentence." },
     long: { es: "Descripción completa.", en: "Full description." },
     points: { es: ["Punto 1", "Punto 2"], en: ["Point 1", "Point 2"] },
     tech: ["react", "node"],
     links: [["page", "https://..."], ["code", "https://github.com/..."]],
   },
   ===================================================================== */

export const PROJECTS = [
  {
    id: "PRJ-01",
    cats: ["web"],
    name: { es: "Bar Pepin Web (TFG)", en: "Bar Pepin Web (Final Project)" },
    image: "/cap3.png",
    gallery: ["/cap3.png"],
    live: "https://barpepin.netlify.app/",
    embed: false, // su servidor bloquea mostrarse en iframe (X-Frame-Options: DENY)
    short: {
      es: "Plataforma web full-stack para gestionar el catálogo y las reservas de un restaurante. Proyecto Final de Grado.",
      en: "Full-stack web platform to manage a restaurant's menu and bookings. Final Degree Project.",
    },
    long: {
      es: "Proyecto Final de Grado: una aplicación web full-stack que digitaliza la operativa de un restaurante, desde el catálogo de platos hasta el sistema de reservas. Diseñé la API REST con Node.js y Express sobre PostgreSQL, implementé la autenticación con JWT y construí una interfaz responsive con React y Tailwind CSS.",
      en: "Final Degree Project: a full-stack web application that digitises a restaurant's operations, from the menu catalogue to the booking system. I designed the REST API with Node.js and Express on PostgreSQL, implemented JWT authentication and built a responsive interface with React and Tailwind CSS.",
    },
    points: {
      es: ["API REST con Node.js y Express, con autenticación JWT", "Modelo de datos en PostgreSQL para catálogo y reservas", "Interfaz responsive con React y Tailwind CSS", "Endpoints probados con Postman"],
      en: ["REST API with Node.js and Express, with JWT authentication", "PostgreSQL data model for menu and bookings", "Responsive interface with React and Tailwind CSS", "Endpoints tested with Postman"],
    },
    tech: ["react", "node", "express", "typescript", "tailwind", "postgresql", "neon", "jwt", "postman", "vscode", "copilot"],
    links: [
      ["page", "https://barpepin.netlify.app/"],
      ["demo", "https://docs.google.com/presentation/d/1VtAWp7XyQicqxx1la7BSJ67Tg-uL8LLQv1vqCUMIJnA/edit"],
    ],
  },
  {
    id: "PRJ-02",
    cats: ["web"],
    name: "Vuela 21",
    image: "/cap 1.png",
    gallery: ["/cap 1.png"],
    live: null,
    short: {
      es: "Plataforma de gestión de paquetería desarrollada desde cero en equipo durante mis prácticas en CodeArts Solutions.",
      en: "Parcel management platform built from scratch as a team during my internship at CodeArts Solutions.",
    },
    long: {
      es: "Aplicación de gestión de paquetería construida desde cero por un equipo ágil durante mis prácticas en CodeArts Solutions. Participé en el análisis de requisitos y en la entrega incremental con plazos ajustados: backend en Symfony, frontend en Angular con Tailwind CSS, autenticación segura con JWT y datos logísticos en PostgreSQL.",
      en: "Parcel management application built from scratch by an agile team during my internship at CodeArts Solutions. I took part in requirements analysis and incremental delivery under tight deadlines: Symfony backend, Angular frontend with Tailwind CSS, secure JWT authentication and logistics data in PostgreSQL.",
    },
    points: {
      es: ["Análisis de requisitos y entrega incremental en equipo ágil", "Backend en Symfony y frontend en Angular con TypeScript", "Autenticación segura con JWT", "Modelado de datos logísticos en PostgreSQL"],
      en: ["Requirements analysis and incremental delivery in an agile team", "Symfony backend and Angular frontend with TypeScript", "Secure JWT authentication", "Logistics data modelling in PostgreSQL"],
    },
    tech: ["symfony", "angular", "typescript", "tailwind", "postgresql", "jwt"],
    links: [["presentation", "https://docs.google.com/presentation/d/175w9g3yC1XDWH9VL1SDxARW6R5n00rDRbxYhr5tRveQ/edit"]],
  },
  {
    id: "PRJ-03",
    cats: ["rpa"],
    name: "RPA Exam Bot Discord",
    image: "/logo EXAM BOT.png",
    gallery: ["/logo EXAM BOT.png"],
    live: null,
    short: {
      es: "Bot de Discord que automatiza la convocatoria de exámenes y eventos: formularios, confirmaciones y control de asistencia.",
      en: "Discord bot that automates exam and event scheduling: forms, confirmations and attendance tracking.",
    },
    long: {
      es: "Automatización que sustituye la gestión manual de exámenes y eventos en un servidor de Discord. El flujo, orquestado con n8n, genera formularios dinámicos, registra las confirmaciones en Airtable y produce informes de asistencia sin intervención manual.",
      en: "Automation that replaces the manual management of exams and events on a Discord server. The workflow, orchestrated with n8n, generates dynamic forms, records confirmations in Airtable and produces attendance reports with no manual work.",
    },
    points: {
      es: ["Orquestación del flujo completo con n8n", "Airtable como base de datos en la nube", "Discord como interfaz para los usuarios", "Informes de asistencia generados automáticamente"],
      en: ["Full workflow orchestration with n8n", "Airtable as the cloud database", "Discord as the user interface", "Automatically generated attendance reports"],
    },
    tech: ["n8n", "airtable", "discord", "javascript"],
    links: [["code", "https://github.com/MALR07/RPA-Exam_BOT_DISCORD_MALR"]],
  },
  {
    id: "PRJ-04",
    cats: ["rpa"],
    name: "Pisitos",
    image: "/pisitos.png",
    gallery: ["/pisitos.png"],
    live: null,
    short: {
      es: "Robot desatendido que monitoriza ofertas inmobiliarias de Idealista y envía informes comparativos por correo.",
      en: "Unattended bot that monitors Idealista property listings and emails comparison reports.",
    },
    long: {
      es: "Proyecto académico de RPA que monitoriza y consolida ofertas inmobiliarias de Idealista de forma 100 % desatendida con Power Automate. Filtra según criterios parametrizados (precio, ubicación y características) y distribuye informes comparativos automáticos por correo.",
      en: "Academic RPA project that monitors and consolidates Idealista property listings in a 100% unattended way with Power Automate. It filters by configurable criteria (price, location and features) and distributes automatic comparison reports by email.",
    },
    points: {
      es: ["Ejecución 100 % desatendida con Power Automate", "Criterios de búsqueda parametrizables", "Consolidación de resultados en Excel", "Envío automático de informes por Gmail"],
      en: ["100% unattended execution with Power Automate", "Configurable search criteria", "Results consolidated in Excel", "Automatic reports sent via Gmail"],
    },
    tech: ["powerAutomate", "excel", "gmail"],
    links: [["code", "https://github.com/MALR07/Pisitos_TRAVEL_MALR"]],
  },
  {
    id: "PRJ-05",
    cats: ["rpa", "ia"],
    name: "Aegis AI Documents",
    image: "/aegisIA.png",
    gallery: ["/aegisIA.png", "https://youtu.be/5eqmLY37gW8"],
    live: null,
    short: {
      es: "Flujo inteligente que recibe, valida y compara presupuestos con IA y emite una recomendación objetiva.",
      en: "Intelligent workflow that receives, validates and compares quotes with AI and issues an objective recommendation.",
    },
    long: {
      es: "Solución de automatización documental que convierte la recepción, validación y comparación de presupuestos en un proceso 100 % automatizado. Integra Power Automate Cloud y SharePoint con un modelo de IA que analiza las propuestas y genera una recomendación objetiva para la toma de decisiones.",
      en: "Document automation solution that turns receiving, validating and comparing quotes into a 100% automated process. It integrates Power Automate Cloud and SharePoint with an AI model that analyses the proposals and produces an objective recommendation for decision-making.",
    },
    points: {
      es: ["Recepción y validación automática de documentos", "Flujo documental sobre SharePoint", "Análisis comparativo con IA", "Recomendación final sin intervención manual"],
      en: ["Automatic document intake and validation", "Document workflow on SharePoint", "AI-powered comparative analysis", "Final recommendation with no manual work"],
    },
    tech: ["powerAutomate", "sharepoint", "chatgpt"],
    links: [
      ["code", "https://github.com/MALR07/Aegis-AI-Documents"],
      ["video", "https://youtu.be/5eqmLY37gW8"],
      ["presentation", "https://canva.link/354st0i89jl395o"],
    ],
  },
  {
    id: "PRJ-06",
    cats: ["web"],
    name: "Evangelion of Gamers",
    image: "/Eva1.png",
    gallery: ["/Eva1.png"],
    live: "https://evangeliongamers.netlify.app/",
    short: {
      es: "Aplicación para gestionar tu colección de videojuegos, explorar el catálogo y consultar logros con la RAWG API.",
      en: "App to manage your video game collection, explore the catalogue and check achievements with the RAWG API.",
    },
    long: {
      es: "Aplicación web full-stack para jugadores: permite gestionar la colección personal, explorar el catálogo global y consultar logros gracias a la integración con la RAWG API, con usuarios autenticados mediante JWT y persistencia en PostgreSQL.",
      en: "Full-stack web application for gamers: manage your personal collection, explore the global catalogue and check achievements through the RAWG API integration, with JWT-authenticated users and PostgreSQL persistence.",
    },
    points: {
      es: ["Integración con la API externa RAWG", "Colección personal por usuario", "Autenticación con JWT", "Persistencia en PostgreSQL"],
      en: ["Integration with the external RAWG API", "Personal collection per user", "JWT authentication", "PostgreSQL persistence"],
    },
    tech: ["react", "postgresql", "neon", "jwt", "html", "vscode", "copilot"],
    links: [
      ["page", "https://evangeliongamers.netlify.app/"],
      ["code", "https://github.com/MALR07/Evangelion_of_Gamers"],
    ],
  },
  {
    id: "PRJ-07",
    cats: ["web"],
    name: { es: "Archivos del Viajero", en: "Traveler's Archive" },
    image: "/archivo.png",
    gallery: ["/archivo.png"],
    live: "https://archivo-viajero.netlify.app/",
    embed: false, // bloquea iframe (X-Frame-Options: DENY + frame-ancestors 'none')
    short: {
      es: "Enciclopedia full-stack del lore, el equipo y la línea temporal de Destiny 1 y 2.",
      en: "Full-stack encyclopedia of the lore, gear and timeline of Destiny 1 and 2.",
    },
    long: {
      es: "Aplicación web full-stack para explorar el universo de Destiny 1 y 2: lore, equipo, personajes, lugares, lanzamientos, cinemáticas y línea temporal. Incluye búsqueda, fichas localizadas y colecciones de objetos organizadas por lanzamiento.",
      en: "Full-stack web application to explore the Destiny 1 and 2 universe: lore, gear, characters, locations, releases, cinematics and timeline. It includes search, localised pages and item collections organised by release.",
    },
    points: {
      es: ["Búsqueda en todo el contenido", "Fichas localizadas por idioma", "Colecciones de objetos por lanzamiento", "Línea temporal de la saga"],
      en: ["Search across all content", "Localised pages per language", "Item collections by release", "Timeline of the saga"],
    },
    tech: ["react", "postgresql", "neon", "jwt", "html", "vscode", "copilot", "claude"],
    links: [
      ["page", "https://archivo-viajero.netlify.app/"],
      ["code", "https://github.com/MALR07/Destiny_Lore"],
    ],
  },
  {
    id: "PRJ-08",
    cats: ["web"],
    name: "Comando Ocelot",
    image: "/ocelot-logo.png",
    gallery: ["/ocelot-logo.png"],
    live: "https://comando-ocelot.netlify.app/",
    embed: false, // bloquea iframe (X-Frame-Options: DENY)
    short: {
      es: "Web para una comunidad de Arma 3 con panel de administración propio para gestionar el contenido.",
      en: "Website for an Arma 3 community with its own admin panel to manage content.",
    },
    long: {
      es: "Sitio web para una comunidad de Arma 3 centrada en operaciones cooperativas. Construido con Astro y desplegado en Netlify, incluye un panel de administración basado en Netlify Functions para que el equipo actualice el contenido fácilmente.",
      en: "Website for an Arma 3 community focused on cooperative operations. Built with Astro and deployed on Netlify, it includes an admin panel based on Netlify Functions so the team can update content easily.",
    },
    points: {
      es: ["Sitio rápido y estático con Astro", "Panel de administración con Netlify Functions", "Actualización de contenido sencilla para el equipo"],
      en: ["Fast static site with Astro", "Admin panel with Netlify Functions", "Easy content updates for the team"],
    },
    tech: ["astro", "javascript", "netlifyFunctions", "css", "neon", "vscode", "copilot"],
    links: [["page", "https://comando-ocelot.netlify.app/"]],
  },
  {
    id: "PRJ-09",
    cats: ["web"], // categorías válidas: "web", "rpa", "ia"
    name: "Verbena Vice",
    // PNG y no el SVG original: verbenavice.svg lleva dentro 4 imágenes de 4391×6216 px
    // (~400 MB de RAM al pintarlo) y hacía que el navegador del móvil se colgara y cerrara.
    image: "/projects/PRJ-09/verbenavice.png",
    gallery: ["/projects/PRJ-09/verbenavice.png"],
    fit: "contain", // es un logo: en la casilla se ve entero en vez de recortado
    live: "https://verbena-vice.netlify.app/",
    short: {
      es: "Web de presentación y preventa de la nueva camiseta de la Verbena de Bar Pepín 2027. Merchandising local.",
      en: "Showcase and pre-sale website for the new Bar Pepín 2027 street-party T-shirt. Local merchandise.",
    },
    long: {
      es: "Web de presentación y preventa de la nueva camiseta de la Verbena de Bar Pepín 2027. Muestra cómo será la prenda, con un diseño original hecho sin IA, y permite reservarla a cualquiera que la quiera antes de su venta al público.",
      en: "Showcase and pre-sale website for the new Bar Pepín 2027 street-party T-shirt. It shows what the shirt will look like, with an original design made without AI, and lets anyone who wants one reserve it before it goes on public sale.",
    },
    points: {
      es: ["Sitio rápido y estático con Astro", "Presentación del producto", "Preventa para el público del bar", "Diseño original hecho sin IA"],
      en: ["Fast static site with Astro", "Product showcase", "Pre-sale for the bar's customers", "Original design made without AI"],
    },
    tech: ["astro", "javascript", "netlifyFunctions", "css", "claude"],
    links: [["page", "https://verbena-vice.netlify.app/"]],
  },
];

/* Portada que se usa cuando un proyecto no tiene image */
export const DEFAULT_COVER = "/projects/default.svg";

/* Categorías (normalmente no hace falta tocarlas) */
export const CATS = {
  web: { label: "WEB", color: "#8b5cf6", on: "#ffffff" },
  rpa: { label: "RPA", color: "#c6ff3d", on: "#0b0d0a" },
  ia: { label: "IA", labelEn: "AI", color: "#3de0ff", on: "#03161c" },
};
