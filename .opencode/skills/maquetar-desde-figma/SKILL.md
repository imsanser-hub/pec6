---
name: maquetar-desde-figma
description: Ajustes para pasar una página del diseño de Figma de bozzo a HTML y CSS cuando el modelo no puede ver imágenes. Úsalo al crear o corregir una página.
---

# Maquetar una página desde Figma

1. Lee la sección de la página en `referencias/textos-diseno.md` y copia los textos tal cual.
2. Lee sus medidas en `referencias/medidas-diseno.md` (px a 1440 de ancho) y pásalas a CSS:
   - Contenedor: margen lateral 40 px (64 px en cabecera, pie, Home y ficha).
   - Rejilla de 4 columnas de 340 px para las páginas interiores.
   - "Cabecera de sección": etiqueta en la 1.ª columna y título en las 3 restantes.
   - Huecos verticales con `padding-top` de cada sección (120 px habitual).
3. Fotos: `width:100%; height:auto; object-fit:cover; aspect-ratio` con el tamaño de su hueco.
4. Comprueba en Live Server a 1440 px y compara con la captura de `referencias/diseno/`.
5. Marca lo generado con `/* IA */` y explica qué has cambiado.
