# Proyecto: bozzo arquitectos (PEC 06, versión con IA)

Rediseño conceptual no oficial de la web de bozzo arquitectos, estudio de arquitectura e
ingeniería con sede en Sevilla. Ejercicio académico de Isa Sans.

## Referencias (léelas antes de maquetar)
- Diseño: referencias/diseno/01-home.png, 02-estudio.png, 03-proyectos.png, 04-contacto.png, 05-ficha.png
- Fotos y logo: assets/img/

## Páginas
index.html, estudio.html, proyectos.html, contacto.html y una ficha por proyecto en proyectos/
(plantilla: proyectos/luis-montoto.html).
Todas llevan el mismo <header> (logo, menú Proyectos · Estudio · Contacto, botón CONTACTAR)
y el mismo <footer> (marca grande + fila con ©, enlaces, redes, aviso legal y Volver arriba).

## Estilo
- Colores: fondo #f6f5f3, tinta #141414, gris #76756f, fondo footer #ecebe7, blanco #f7f6f2.
- Texto: Montserrat 400, 12 px, line-height 1.65. Etiquetas: Montserrat 500, 10 px, mayúsculas, letter-spacing 0.1em.
- Títulos: [FUENTE DE TÍTULOS] Light, enormes, en mayúsculas.
- Fotos en rejillas asimétricas, mucho aire, líneas finas de 1 px como separadores.

## Reglas de código
- Solo HTML, CSS y JavaScript sin librerías, sin frameworks, sin CDN, sin npm.
- Un solo CSS: css/styles.css. Un solo JS: js/main.js, cargado con defer y "use strict".
- HTML semántico: header, nav, main, section, article, footer, button para acciones, a para navegar.
- Clases con BEM (bloque__elemento--modificador). Las clases del HTML y del CSS deben coincidir.
- :root corto: los 5 colores, 4 tamaños de fuente (--fuente-s, -m, -l, -xl con clamp), espacios --espacio-xs a -xl.
- Fuentes locales con @font-face desde assets/fonts/.
- Media queries al FINAL de styles.css: tablet max-width 1024px y móvil max-width 768px.
- Accesibilidad: alt en imágenes, foco visible, todo usable con teclado, respeta prefers-reduced-motion.
- Nada de !important ni estilos en línea.
- En JS, organiza por secciones con un comentario // TITULO y comprueba que el elemento existe antes de usarlo.

## Contenido
- Usa solo los textos de los diseños. No inventes cifras, fechas, nombres ni clientes: escribe [texto pendiente].
- Proyectos (nombre · ciudad · tipología) según el índice de 03-proyectos.png.
- En el footer: "Rediseño conceptual no oficial · ejercicio académico".

## Cómo trabajar conmigo
- Soy principiante: explica en español y en pocas frases qué has hecho y por qué.
- Haz cambios pequeños, de una página o una función cada vez.
- Marca cada bloque que generes con un comentario: /* IA */ en CSS, <!-- IA --> en HTML, // IA en JS.
- No borres ni reescribas lo que tenga el comentario MANUAL o CORREGIDO sin preguntarme.
