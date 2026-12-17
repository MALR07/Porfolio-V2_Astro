// Catálogo de tecnologías. Cada una usa UNO de estos tipos de icono:
// - devicon: clase de https://devicon.dev (fuente cargada en BaseHead)
// - remote:  URL de un SVG externo (homarr / Simple Icons), se pinta con <img>
// - img:     imagen local de /public. Con inv: true se invierte en modo oscuro (iconos negros)

const HOMARR = "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg";
const SIMPLE = "https://cdn.simpleicons.org";

export const TECH = {
  // Frontend
  react: { label: "React", devicon: "devicon-react-original colored" },
  angular: { label: "Angular", devicon: "devicon-angularjs-plain colored" },
  astro: { label: "Astro", devicon: "devicon-astro-plain colored" },
  typescript: { label: "TypeScript", devicon: "devicon-typescript-plain colored" },
  javascript: { label: "JavaScript", devicon: "devicon-javascript-plain colored" },
  html: { label: "HTML", devicon: "devicon-html5-plain colored" },
  css: { label: "CSS", devicon: "devicon-css3-plain colored" },
  tailwind: { label: "Tailwind", devicon: "devicon-tailwindcss-plain colored" },

  // Backend y datos
  node: { label: "Node.js", devicon: "devicon-nodejs-plain colored" },
  express: { label: "Express", devicon: "devicon-express-original" },
  symfony: { label: "Symfony", devicon: "devicon-symfony-original" },
  postgresql: { label: "PostgreSQL", devicon: "devicon-postgresql-plain colored" },
  jwt: { label: "JWT", devicon: "devicon-javascript-plain colored" },
  netlifyFunctions: { label: "Netlify Functions", devicon: "devicon-netlify-plain colored" },

  // Automatización e IA
  powerAutomate: { label: "Power Automate", remote: `${HOMARR}/microsoft-power-automate.svg` },
  sharepoint: { label: "SharePoint", remote: `${HOMARR}/microsoft-sharepoint.svg` },
  excel: { label: "Excel", remote: `${HOMARR}/microsoft-excel.svg` },
  n8n: { label: "n8n", remote: `${SIMPLE}/n8n` },
  airtable: { label: "Airtable", remote: `${SIMPLE}/airtable` },
  discord: { label: "Discord", remote: `${SIMPLE}/discord` },
  gmail: { label: "Gmail", remote: `${SIMPLE}/gmail` },
  chatgpt: { label: "ChatGPT", img: "/chatgpt.svg", inv: true },

  // Herramientas
  github: { label: "GitHub", devicon: "devicon-github-original" },
  docker: { label: "Docker", devicon: "devicon-docker-plain colored" },
  postman: { label: "Postman", devicon: "devicon-postman-plain colored" },
  netlify: { label: "Netlify", devicon: "devicon-netlify-plain colored" },
};
