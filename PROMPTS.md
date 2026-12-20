# Diario de prompts (PEC 06)

Una entrada por paso. Sirve para el README y para la comparación con el proyecto manual.

## Modelo y prueba de imagen
- Modelo elegido en /models: 
- ¿Describió bien wireframe_Mundo_explorable.png? (sí / no): 

## Paso 1 · Base: estilos, header y footer
- Hora: 
- Modelo: 
- Prompt: 
- Qué hizo bien: 
- Qué corregí yo: 
- Qué le volví a pedir: 
- /undo usados: 

## Paso 2 · Página de inicio
- Hora: 
- Modelo: 
- Prompt: 
- Qué hizo bien: 
- Qué corregí yo: 
- Qué le volví a pedir: 
- /undo usados: 

## Paso 3 · Mundo del taller (con fondo y parallax)
- Hora: 
- Modelo: 
- Prompt: 
- Qué hizo bien: 
- Qué corregí yo: 
- Qué le volví a pedir: 
- /undo usados: 

(Copia el bloque para los pasos 4 a 12.)

<!-- prompt 1 -->
Antes de empezar, estas son las reglas del proyecto. Síguelas en todo lo que hagas durante
esta sesión. No crees ni cambies archivos todavía: contéstame solo con un resumen de 3 líneas.

PROYECTO: rediseño conceptual no oficial de la web de bozzo arquitectos, estudio de
arquitectura e ingeniería con sede en Sevilla. Ejercicio académico de Isa Sans.

REFERENCIAS: diseños en referencias/diseno/ (01-home, 02-estudio, 03-proyectos, 04-contacto,
05-ficha). Fotos y logo en assets/img/.

PÁGINAS: index.html, estudio.html, proyectos.html, contacto.html y una ficha por proyecto en
proyectos/ (plantilla: proyectos/luis-montoto.html). Todas con el mismo <header> (logo, menú
Proyectos · Estudio · Contacto, botón CONTACTAR) y el mismo <footer> (marca grande + fila con ©,
enlaces, redes, aviso legal y Volver arriba).

ESTILO: fondo #f6f5f3, tinta #141414, gris #76756f, fondo footer #ecebe7, blanco #f7f6f2.
Texto Montserrat 400, 12 px, line-height 1.65. Etiquetas Montserrat 500, 10 px, mayúsculas,
letter-spacing 0.1em. Títulos [FUENTE DE TÍTULOS] Light, enormes, en mayúsculas. Fotos en
rejillas asimétricas, mucho aire, líneas finas de 1 px como separadores.

CÓDIGO:
- Solo HTML, CSS y JavaScript sin librerías, sin frameworks, sin CDN, sin npm.
- Un solo CSS: css/styles.css. Un solo JS: js/main.js, con defer y "use strict".
- HTML semántico: header, nav, main, section, article, footer; button para acciones, a para navegar.
- Clases BEM. Las clases del HTML y del CSS deben coincidir.
- :root corto: los 5 colores, 4 tamaños de fuente (--fuente-s, -m, -l, -xl con clamp),
  espacios --espacio-xs a -xl.
- Fuentes locales con @font-face desde assets/fonts/.
- Media queries al FINAL de styles.css: tablet max-width 1024px y móvil max-width 768px.
- Accesibilidad: alt en imágenes, foco visible, todo usable con teclado, prefers-reduced-motion.
- Nada de !important ni estilos en línea.
- En JS, secciones con un comentario // TITULO; comprueba que el elemento existe antes de usarlo.

CONTENIDO: usa solo los textos de los diseños. No inventes cifras, fechas, nombres ni clientes:
escribe [texto pendiente]. En el footer: "Rediseño conceptual no oficial · ejercicio académico".

CÓMO TRABAJAR CONMIGO: soy principiante; explica en español y en pocas frases qué has hecho y por
qué. Cambios pequeños, de una página o una función cada vez. Marca lo que generes con /* IA */ en
CSS, <!-- IA --> en HTML y // IA en JS. No borres lo que tenga MANUAL o CORREGIDO sin preguntarme.

<!-- prompt 2 -->
Siguiendo las reglas del principio, mira @referencias/diseno/02-estudio.png (cabecera y footer).
Crea css/styles.css con el :root (los 5 colores de las reglas, 4 tamaños de fuente con clamp,
espacios), las @font-face de assets/fonts, un reset sencillo y los estilos del header y del footer.
Crea index.html, estudio.html, proyectos.html, contacto.html y proyectos/luis-montoto.html
vacías pero con el mismo header y footer, su <title> y un <h1>, enlazadas entre sí.
Todavía no hagas el contenido.

<!-- prompt 3 -->
Maqueta index.html siguiendo @referencias/diseno/diseno_home.png: titular "bozzo arquitectos"
("arquitectos" en gris) con el subtítulo a la derecha, foto grande (assets/img/home-1),
"Obra seleccionada" con 2 proyectos desplazados en altura como en el diseño y el botón
"VER TODOS LOS PROYECTOS ↗", el bloque "Quiénes somos" con su texto y "VER ESTUDIO ↗",
y "Hablemos de tu proyecto" con la dirección a la izquierda y el formulario a la derecha
(campos con solo línea inferior, etiquetas en mayúsculas pequeñas, botón negro).
Copia los textos tal cual del diseño.

<!--  conversacion 4 -->
Los textos están en @referencias/textos-diseno.md. Usa la sección "1. Home" y sustituye cada [texto pendiente] de index.html por el texto exacto de ese archivo, sin inventar ni cambiar nada. A partir de ahora, ese archivo es tu fuente de textos y estructura en todos los pasos.

<!-- conversacion 5 -->
Además de @referencias/textos-diseno.md, usa @referencias/medidas-diseno.md para todas las medidas. Revisa index.html y css/styles.css con la sección "5. Home" y las secciones 0 a 4, y ajusta márgenes, anchos, alturas y separaciones a esos valores exactos a 1440 px. No cambies los textos

<!-- prompt 6 -->
En index.html, BORRA la sección "Hablemos de tu proyecto" (título, dirección y formulario) y pon en su lugar una sección nueva "Proyectos destacados". Quita también su CSS y su JS si ya no se usan en ninguna otra página (contacto.html sigue usando el formulario: ahí no lo toques).

ESTRUCTURA (HTML semántico, BEM, clase de bloque "destacados"):
- <section class="destacados"> con un <h2> "Proyectos destacados"
- debajo, una línea fina y una lista <ul> de 3 obras; cada <li> lleva un enlace <a> a su ficha en proyectos/ con:
  - nombre (h3): "112 Granada" — texto: "Granada / Equipamiento"
  - nombre (h3): "Viviendas en Luis Montoto" — texto: "Sevilla / Residencial · Rehabilitación" (enlace a proyectos/luis-montoto.html)
  - nombre (h3): "I.E.S. La Solana" — texto: "Ciudad Real / Educativo"
  Sin fotos. Copia los textos tal cual.

MEDIDAS (Figma a 1440 px; usa las variables del :root):
- Fondo #ecebe7 a todo el ancho. Padding 72px arriba y abajo, 64px a los lados.
- Sección en flex columna con gap 40px.
- h2: Inter Light 300, 44px, mayúsculas, line-height 1.08, letter-spacing -0.66px, color #141414.
- Bloque de obras en flex columna con gap 24px: primero la línea (1px, #141414 con opacidad 0.24, ancho completo; usa border-top), luego la fila.
- Fila de obras: display flex, gap 56px, cada obra flex 1.
- Nombre: Inter Light 24px, line-height 1.25, letter-spacing -0.12px. A 8px por debajo, el texto en Montserrat 12px, line-height 1.65.
- Hover en el enlace: el nombre se subraya.
- Responsive: a 768px o menos, las 3 obras en columna con gap 24px y padding lateral 24px.

Marca el código nuevo con /* IA */. Al terminar, dime qué archivos has cambiado.

<!-- comentario 7 -->
Añade el link a la tipografia de montserrat: 
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"> 

<!-- cambios font -->
No uses @font-face ni archivos locales: borra cualquier @font-face y cualquier referencia a assets/fonts que hayas puesto.
En el head de TODAS las páginas (index, estudio, proyectos, contacto y todas las de proyectos/), justo antes del enlace a styles.css, pon los dos "preconnect" de Google Fonts (fonts.googleapis.com y fonts.gstatic.com con crossorigin) y la hoja de estilos de Google Fonts con esta dirección:
https://fonts.googleapis.com/css2?family=Inter:wght@200;300&family=Montserrat:wght@400;500&display=swap
Después aplica el resto de mi prompt de tipografía (estilos Body, Body mayúsculas y Label).

<!-- medidas de imagenes -->
Arregla las imágenes de todas las páginas con @referencias/medidas-diseno.md. No cambies textos. Todas las fotos están en assets/img/ en .png (desde proyectos/ la ruta es ../assets/img/).

1. Cada etiqueta img lleva width y height con las medidas de su hueco, alt descriptivo y loading="lazy" (menos la del hero, que lleva fetchpriority="high").
2. Cada foto: width 100%, height auto, display block, object-fit cover y este aspect-ratio:

HOME (index.html)
- Hero: home-1.png (alt "I.E.S. La Solana") → 1312 / 596
- Tarjeta 02: home-2.png (alt "32 viviendas en Puerto Real") → 802 / 472
- Tarjeta 03: home-3.png (alt "Centro Cívico en Puerto Real") → 480 / 348, bajada 124px respecto a la 02

<!-- cambio index -->
Rehaz index.html para que sea exactamente como @referencias/home-nueva.md. Sigue ese archivo al pie de la letra: textos, colores, tamaños, columnas y comportamiento. Las fotos están en assets/img/home/.

- Sustituye todo el contenido actual de index.html (cabecera, hero, obra seleccionada, quiénes somos, proyectos destacados y footer).
- Pon los estilos de la Home en un archivo nuevo css/home.css, enlazado solo desde index.html, para no romper las otras páginas.
- Carga Montserrat 300 y 400 desde Google Fonts.
- Escribe el JS del menú y del carrusel en js/main.js, sin librerías y sin onclick: addEventListener, querySelector dentro de cada bloque, comentarios // MENU y // CARRUSEL.
- Responsive con los puntos de corte del archivo (640, 768 y 1024 px).
- Marca el código nuevo con /* IA */ y, al terminar, dime qué archivos cambiaste y si falta alguna imagen.