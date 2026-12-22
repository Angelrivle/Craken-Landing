# Craken Network

Página de presentación de Craken Network, un servidor de Minecraft. El proyecto está construido con Astro y Tailwind CSS.

[Ver el sitio](https://craken.zenforge.online/)

## Contenido

La página reúne información sobre las modalidades, cómo entrar, el equipo y la comunidad. Incluye secciones de preguntas frecuentes, Discord, votación y reglas.

## Tecnologías

Astro 5, Tailwind CSS 4 y TypeScript. Las secciones se organizan en componentes de Astro.

## Desarrollo local

Requisitos: Node.js compatible con Astro 5 y npm. Clona el repositorio y ejecuta `npm install` en su directorio. Inicia el servidor con `npm run dev` y abre la URL indicada en la terminal.

Para compilar la versión de producción, ejecuta `npm run build`. El resultado se puede previsualizar con `npm run preview`.

## Estructura

`src/pages/` contiene las páginas; `src/components/`, las secciones; `src/layouts/`, los layouts; `src/data/`, los datos del sitio; y `src/styles/`, los estilos. La configuración de Astro está en `astro.config.mjs`.

## Despliegue

La versión pública está desplegada en Vercel y disponible en el enlace superior.
