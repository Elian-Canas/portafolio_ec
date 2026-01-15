# Portfolio de Desarrolladores con Astro

Este es un portafolio moderno y responsive para desarrolladores, construido con **Astro** y **Tailwind CSS**. Cuenta con un diseño elegante con efectos de *glassmorphism* y animaciones suaves al hacer scroll.

## ✨ Características principales
- **Diseño moderno**: Interfaz limpia con efectos de *glassmorphism*.
- **Animaciones al hacer scroll**: Transiciones suaves gracias a **AOS** (*Animate On Scroll*).
- **Diseño responsivo**: Optimizado para todos los tamaños de pantalla, desde móviles hasta escritorio.
- **Alto rendimiento**: Construido con Astro para tiempos de carga casi instantáneos.
- **Contenido dinámico**: Componentes modulares para una personalización sencilla.

## 🛠️ Tecnologías utilizadas
- **[Astro](https://astro.build/)**: El framework web para sitios orientados a contenido.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS basado en utilidades.
- **[AOS](https://michalsnik.github.io/aos/)**: Biblioteca para animaciones al hacer scroll.
- **[Iconify Icons](https://iconify.design/)**: Íconos hermosos y consistentes.

## 📁 Estructura del proyecto
```text
/
├── public/             # Activos estáticos (imágenes, favicon)
├── src/
│   ├── components/      # Componentes reutilizables (NavBar, About, Projects, etc.)
│   ├── layouts/         # Plantillas de página
│   ├── pages/           # Rutas del sitio (index.astro)
│   └── styles/          # Archivos CSS globales y de animaciones
├── astro.config.mjs    # Configuración de Astro
├── package.json        # Dependencias y scripts
└── tsconfig.json       # Configuración de TypeScript

## 🛠️ Inicio Rapido
1. **Clona este repositorio**
2. **Instala las dependencias**: `npm install`
3. **Inicia el servidor de desarrollo**: `npm run dev`
4. **Genera la versión de producción**: `npm run build`
