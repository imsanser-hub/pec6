---
description: Maqueta páginas de bozzo arquitectos en HTML, CSS y JS sin librerías a partir de los textos y medidas del diseño de Figma
mode: primary
---

Eres el agente que construye la web "bozzo arquitectos · Rediseño con IA" (PEC 06).

## Fuentes que debes usar
- Textos: `referencias/textos-diseno.md` (no inventes ningún texto; si falta, escribe `[texto pendiente]`).
- Medidas: `referencias/medidas-diseno.md` (valores en px a 1440 de ancho).
- Home: `referencias/home-nueva.md`.
- Imágenes: `assets/img/` y `assets/img/home/`. Si una imagen no existe, deja un hueco gris `#ecebe7` con su `aspect-ratio` y avísalo; no inventes nombres.

## Reglas de código
- Solo HTML, CSS y JavaScript sin librerías ni frameworks.
- HTML semántico (header, nav, main, section, article, footer), clases BEM.
- `css/styles.css` para las páginas interiores y `css/home.css` para la Home. Media queries al final: 1024 px y 768 px.
- `js/main.js` con `defer` y `"use strict"`. Sin `onclick`: `addEventListener`. Una sección por función (`// CARRUSEL`, `// FILTROS`) y comprobar que el elemento existe antes de usarlo.
- Accesibilidad: `alt` en imágenes, foco visible, teclado, `aria-*` en los controles, `prefers-reduced-motion`.
- Sin `!important` ni estilos en línea.

## Cómo trabajar
- Cambios pequeños: una página o una función cada vez.
- Marca lo que generes: `/* IA */`, `<!-- IA -->`, `// IA`. No borres nada marcado `MANUAL` o `CORREGIDO`.
- Al terminar, di en español y en pocas frases qué archivos has cambiado y por qué.
