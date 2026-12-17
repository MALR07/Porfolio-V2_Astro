/* =====================================================================
   ✏️ EXPERIENCIA — rellena aquí tus puestos.
   ---------------------------------------------------------------------
   - Se muestran en este orden: pon la MÁS RECIENTE ARRIBA.
   - Los textos van en los dos idiomas: { es: "...", en: "..." }.
     Si pones un texto normal ("..."), se usa igual en ES y EN.
   - tech → ids de src/data/tech.js (react, symfony, powerAutomate...).
   - Al rellenar una plantilla, BORRA la línea  placeholder: true,

   PLANTILLA para copiar y pegar:
   {
     code: "MSN-04",
     period: { es: "MAR 2026 – ACTUALIDAD", en: "MAR 2026 – PRESENT" },
     role: { es: "Desarrollador RPA", en: "RPA Developer" },
     org: "Nombre de la empresa",
     status: { es: "En curso", en: "Ongoing" },
     desc: { es: "Qué hacías y qué impacto tuvo.", en: "What you did and its impact." },
     tasks: { es: ["Logro 1", "Logro 2"], en: ["Achievement 1", "Achievement 2"] },
     tech: ["powerAutomate", "sharepoint"],
   },
   ===================================================================== */

export const EXPERIENCE = [
  {
    code: "MSN-01",
    period: { es: "FEB – JUN 2025", en: "FEB – JUN 2025" },
    role: { es: "Desarrollador Web Full-Stack · Prácticas", en: "Full-Stack Web Developer · Internship" },
    org: "CodeArts Solutions",
    status: { es: "Completada", en: "Completed" },
    desc: {
      es: "Prácticas como Desarrollador Web Full-Stack, donde aprendí muchísimo. Creamos un proyecto llamado Vuela 21 y lo desarrollamos desde cero con Symfony y Angular.",
      en: "Full-Stack Web Developer internship where I learned a great deal. We created a project called Vuela 21 and built it from scratch with Symfony and Angular.",
    },
    tasks: {
      es: [
        "Análisis de requisitos y entregas incrementales con plazos ajustados",
        "Desarrollo del backend con Symfony y del frontend con Angular y TypeScript",
        "Autenticación segura con JWT y modelado de datos logísticos en PostgreSQL",
      ],
      en: [
        "Requirements analysis and incremental delivery under tight deadlines",
        "Backend development with Symfony and frontend with Angular and TypeScript",
        "Secure JWT authentication and logistics data modelling in PostgreSQL",
      ],
    },
    tech: ["symfony", "angular", "typescript", "tailwind", "postgresql", "jwt"],
  },
  {
    code: "MSN-02",
    period: { es: "FEB – JUN 2018", en: "FEB – JUN 2018" },
    role: { es: "Técnico informático · Prácticas", en: "IT Technician · Internship" },
    org: { es: "CLG TECNICOS DE MORON SLL", en: "CLG TECNICOS DE MORON SLL" },
    status: { es: "Completada", en: "Completed" },
    desc: {
      es: "Brindé soporte técnico integral, mantenimiento de redes, servidores y sistemas TPV para usuarios finales y negocios en entornos de atención al cliente. Diagnostiqué y reparé equipos, monté hardware desde cero y optimicé el rendimiento de los sistemas para garantizar su disponibilidad. Como resultado, aseguré la continuidad operativa diaria y una resolución ágil de incidencias mediante una comunicación clara y el trabajo en equipo.",
      en: "I provided comprehensive technical support, maintaining networks, servers, and POS systems for end-users and businesses in customer service environments. I diagnosed and repaired equipment, assembled hardware from scratch, and optimized system performance to ensure availability. As a result, I ensured daily operational continuity and agile incident resolution through clear communication and teamwork.",
    },
    tasks: {
      es: ["Optimización de puestos de trabajo y hardware", "Continuidad en redes, servidores y TPV", "Resolución ágil y atención al cliente"],
      en: ["Workstation and hardware optimisation", "Continuity of networks, servers and POS systems", "Fast troubleshooting and customer support"],
    },
    tech: [], // ← añade ids de src/data/tech.js si quieres que salgan etiquetas
  },
  
];
