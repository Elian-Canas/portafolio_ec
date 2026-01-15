// src/data/tags.ts
export const TAGS = {
  ASTRO: {
    name: "Astro",
    class: "bg-[#7836cf]/20 text-[#bc95ff]",
    icon: "logos:astro",
  },
  REACT: {
    name: "React",
    class: "bg-[#23272f] text-[#58c4dc]",
    icon: "logos:react",
  },
  TAILWIND: {
    name: "Tailwind CSS",
    class: "bg-[#06b6d4]/10 text-[#06b6d4]", // azul cyan oficial de Tailwind
    icon: "logos:tailwindcss-icon", // ✅ nombre correcto
  },
  NODE: {
    name: "Node.js",
    class: "bg-[#339933]/20 text-[#6cc24a]",
    icon: "logos:nodejs-icon", // ✅ corregido
  },
  PHP: {
    name: "PHP",
    class: "bg-[#777bb4]/20 text-[#777bb4]", // morado oficial de PHP
    icon: "logos:php",
  },
  LARAVEL: {
    name: "Laravel",
    class: "bg-[#ff2d20]/10 text-[#ff6b5a]",
    icon: "logos:laravel",
  },
  VUE: {
    name: "Vue.js",
    class: "bg-[#42b883]/10 text-[#42d392]",
    icon: "logos:vue",
  },
  MATERIALUI: {
    name: "Material UI",
    class: "bg-[#007fff]/10 text-[#007fff]", // azul oficial de MUI
    icon: "logos:material-ui",
  },
};

export const PROJECTS = [
  {
    title: "Sistema de Licitaciones en Línea (MVC desde cero)",
    description:
      "Desarrollé un módulo robusto de licitaciones en línea utilizando PHP 7.0+ sin frameworks ni CMS, implementando una arquitectura MVC limpia y un ORM personalizado inspirado en Eloquent para la gestión eficiente de la base de datos. El sistema incluye generación automática de consecutivos únicos, exportación de reportes en Excel y un flujo de trabajo optimizado para procesos administrativos críticos.",
    // link: "https://cryptoviz-demo.vercel.app/",
    github: "https://github.com/Elian-Canas/suplos_prueba_fullstack",
    tags: [TAGS.VUE, TAGS.MATERIALUI, TAGS.PHP],
  },
  {
    title: "Sistema de Gestión Financiera con Laravel",
    description:
      "Desarrollé una aplicación completa para el seguimiento y análisis de finanzas personales o empresariales utilizando Laravel 9+, implementando autenticación robusta, gestión de ingresos y egresos, categorización inteligente, reportes mensuales y visualización de tendencias. La arquitectura sigue principios SOLID y patrones de diseño, con base de datos relacional optimizada y API RESTful para futuras integraciones.",
    // link: "https://ecoearth-shop.dev",
    // image: "/projects/ecoearth.webp",
    github: "https://github.com/Elian-Canas/Finance",
    tags: [TAGS.LARAVEL, TAGS.TAILWIND],
  },
];
