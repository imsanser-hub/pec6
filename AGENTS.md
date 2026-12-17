# Proyecto: El taller de Isa Sans (PEC 06, versión con IA)

Portfolio-juego de Isa Sans, diseñadora gráfica e ilustradora en Sevilla.
En lugar de menús se explora un taller ilustrado; cada objeto abre un proyecto;
con los 6 proyectos se desbloquea la misión final (contacto).

## Referencias (léelas antes de maquetar)
- Wireframe: referencias/wireframe/*.png (estructura y contenido)
- Diseño visual: referencias/diseno/*.png (colores, tipografía, estilo)
- Fondo del mundo: assets/img/taller-fondo.webp (escritorio) y assets/img/taller-fondo-1200.webp (móvil)

## Páginas
index.html, taller.html, sobre-mi.html, contacto.html y
proyectos/{ofelia,nune-care,nata-records,columbretes,sabo,concrete-tea}.html
Todas llevan el mismo <header> (HUD) y el mismo <footer> (barra de teclas + enlaces).

## Reglas de código
- Solo HTML, CSS y JavaScript sin librerías, sin frameworks, sin CDN, sin npm.
- Un solo CSS: css/styles.css. Un solo JS: js/main.js, cargado con defer y "use strict".
- HTML semántico: header, nav, main, section, article, footer, button para acciones, a para navegar.
- Clases con BEM (bloque__elemento--modificador). Las clases del HTML y del CSS deben coincidir.
- :root corto: 5 colores, 4 tamaños de fuente (--fuente-s, -m, -l, -xl con clamp), espacios --espacio-xs a -xl.
- Fuentes locales con @font-face: assets/fonts/clash.otf (Clash Grotesk Bold, títulos) y
  assets/fonts/cabinet-variable.ttf (Cabinet Grotesk, todos los pesos, texto).
- Media queries al FINAL de styles.css: tablet max-width 1024px y móvil max-width 600px.
- Accesibilidad: alt en imágenes, foco visible, todo usable con teclado, respeta prefers-reduced-motion.
- Nada de !important ni estilos en línea.
- En JS, organiza por secciones con un comentario // TITULO y comprueba que el elemento existe antes de usarlo.

## Contenido
- No inventes datos personales, de CV ni de clientes: escribe [texto pendiente] entre corchetes.
- Proyectos: Ofelia y Nune Care (Branding, mesa de dibujo), Nata Records (Branding, pared de carteles),
  Columbretes (UI/UX, ordenador), Sabó y Concrete Tea (Packaging, estantería).

## Cómo trabajar conmigo
- Soy principiante: explica en español y en pocas frases qué has hecho y por qué.
- Haz cambios pequeños, de una página o una función cada vez.
- Marca cada bloque que generes con un comentario: /* IA */ en CSS, <!-- IA --> en HTML, // IA en JS.
- No borres ni reescribas lo que tenga el comentario MANUAL o CORREGIDO sin preguntarme.
