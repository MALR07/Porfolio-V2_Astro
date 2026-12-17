<div align="center">

# MALR//OS

**Portafolio de Miguel Ángel Ledesma Rodríguez · Desarrollador Full-Stack & RPA**

Un portafolio con forma de interfaz de sistema: pantalla de arranque, HUD, inventario de proyectos y un fondo de datos vivos.

[**→ Ver la web**](https://portafoliomalr.netlify.app) · [LinkedIn](https://www.linkedin.com/in/miguel-angel-ledesma-rodriguez) · [GitHub](https://github.com/MALR07)

![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=flat-square&logo=astro&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Web Audio](https://img.shields.io/badge/Web_Audio-API-c6ff3d?style=flat-square)
![Netlify](https://img.shields.io/badge/Netlify-deploy-00C7B7?style=flat-square&logo=netlify&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-dev-2496ED?style=flat-square&logo=docker&logoColor=white)

</div>

---

## ◆ Qué tiene

| Módulo | Descripción |
| --- | --- |
| **Arranque** | Secuencia de carga con emblema MALR, log del sistema y "pulsa cualquier tecla". Completa la primera visita, corta después. |
| **Fondo vivo** | Canvas con módulos de datos (código, hex, radar, ondas, códigos de barras, marcas) que se anima en bucle. |
| **Inventario** | Los proyectos son casillas con ficha emergente, filtros por categoría (Web · RPA · IA) y por tecnología. |
| **Inspección** | Panel con galería de capturas, visor a pantalla completa y vista en vivo de la web dentro de un marco. |
| **Misiones** | La experiencia como registro de misiones desplegable. |
| **Arsenal** | Tecnologías con icono; al pulsar una se filtran los proyectos que la usan. |
| **Sonido** | Efectos sintetizados con Web Audio API (o archivos propios). Se silencia con <kbd>M</kbd>. |
| **ES / EN** | Traducción completa en el navegador, sin recargar. |
| **Claro / Oscuro** | Los dos temas con el mismo fondo animado. |

**Atajos:** <kbd>Q</kbd> / <kbd>E</kbd> sección anterior / siguiente · <kbd>M</kbd> sonido · <kbd>Esc</kbd> cerrar o saltar el arranque · <kbd>←</kbd> <kbd>→</kbd> capturas.

## ◆ Por dentro

- **Astro 5**, una sola página, HTML generado en el servidor (los textos están en el HTML para SEO).
- **JavaScript sin frameworks** en el cliente: módulos pequeños en `src/scripts/`.
- **Sin assets de terceros:** emblema, fondo y sonidos son originales (el sonido se sintetiza en tiempo real).
- Accesible: navegación con teclado, `aria-*`, enlace para saltar al contenido y opción de respetar "reducir movimiento".

```
superior-star/
├─ public/
│  ├─ projects/<ID>/        capturas de cada proyecto
│  └─ sounds/               sonidos propios (opcional, ver LEEME.txt)
└─ src/
   ├─ data/
   │  ├─ site.js            datos personales y ajustes (arranque, animaciones, sonidos)
   │  ├─ experience.js      experiencia (textos ES / EN)
   │  ├─ projects.js        proyectos y categorías (textos ES / EN)
   │  ├─ skills.js          grupos de la sección Tecnologías
   │  └─ tech.js            catálogo de tecnologías e iconos
   ├─ i18n/translations.js  textos de la interfaz ES / EN
   ├─ components/           BaseHead, BootScreen, Hud, TechCell, Footer
   ├─ pages/index.astro     la página
   ├─ scripts/              app, boot, background, sfx, language, theme, utils
   └─ styles/malr.css       todo el diseño
```

## ◆ Ejecutar en local

Con Docker (desde la raíz del repositorio):

```bash
docker compose up
# → http://localhost:4321
```

O con Node 20:

```bash
cd superior-star
npm install
npm run dev
```

## ◆ Añadir contenido

- **Proyecto:** copia un bloque en `src/data/projects.js` (o rellena el `PRJ` marcado como plantilla). Los textos van como `{ es: "...", en: "..." }` y las capturas en `public/projects/<ID>/`.
- **Experiencia:** igual, en `src/data/experience.js`.
- **Ajustes:** en `src/data/site.js` (`BOOT_MODE`, `ALWAYS_ANIMATE`, `SOUND_FILES`).

---

<div align="center">
<sub>Estética inspirada en las interfaces de juegos de ciencia ficción. Proyecto personal sin afiliación con Bungie ni con ningún estudio; todo el diseño, emblema y sonido son originales.</sub>
</div>
