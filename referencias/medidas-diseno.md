# Medidas del diseño (bozzo arquitectos)

Medidas exactas sacadas de Figma (página IA_pec6), en píxeles, para una pantalla de **1440 px** de ancho.
Úsalo junto con @referencias/textos-diseno.md (textos) y respeta estas medidas en el CSS.

Cómo pasarlas a CSS:
- Escribe las medidas en `rem` (16 px = 1rem) o con `clamp()` para que se adapten, pero que a 1440 px den exactamente estos valores.
- "x" = distancia desde el borde izquierdo de la página. "ancho"/"alto" = tamaño del bloque.
- Un "hueco" es el espacio vertical entre dos bloques (margin o padding).

---

## 0. Retícula general (todas las páginas)

- Ancho de diseño: 1440 px. Fondo de toda la página `#f6f5f3`.
- **Margen lateral: 40 px** en el contenido de las páginas interiores (contenido de 1360 px de ancho).
  - Excepciones: cabecera, footer, Home y ficha usan **64 px** (contenido de 1312 px).
- **4 columnas de 340 px** sin hueco (las guías están en x = 40, 380, 720, 1060 y 1400).
  - En CSS: `grid-template-columns: repeat(4, 1fr)` dentro de un contenedor con `padding: 0 40px`.
- **Patrón "cabecera de sección"** (se repite mucho): etiqueta tipo "(02) Quiénes somos" en la 1ª columna (340 px) y el título en las 3 columnas restantes (1020 px), los dos alineados arriba.
- Hueco típico entre secciones: **120 px** por arriba (padding-top de cada sección).

## 1. Cabecera (80 px de alto)

- Alto 80 px, padding lateral 64 px. Elementos centrados en vertical.
- Logo (152 × 33):
  - Caja negra de 61 × 33 con "bozzo" blanco dentro (padding 5 px arriba, 7 px a los lados).
  - "arquitectos" en gris, 6 px a la derecha de la caja. Los dos textos en Inter Light 17 px.
- Menú centrado. Enlaces de 14 px de alto (Montserrat 500, 10–11 px, mayúsculas), separados **28 px** entre sí.
  - En Figma las páginas interiores muestran 6 enlaces (Proyectos, Estudio, Filosofía, Método, Servicios, Contacto), pero Filosofía, Método y Servicios no existen como página. Usa solo **Proyectos · Estudio · Contacto**, como en la Home.
- **Indicador de página actual**: línea de **2 px** de alto, del mismo ancho que la palabra, **6 px** por debajo del texto (en CSS: `border-bottom: 2px solid` o un `::after`).
- Derecha (226 px de ancho): "Sevilla — ES" y, **24 px** a su derecha, el botón "Contactar ↗" de **120 × 40**.
- En la Home no aparece el logo (el hero ya muestra la marca) ni "Sevilla — ES": solo el menú y el botón.

## 2. Botones y campos

- Botón: **40 px** de alto, fondo `#141414`, texto blanco Montserrat 500 10 px mayúsculas, padding lateral ~20 px, sin bordes redondeados.
  - Anchos de Figma: "Contactar ↗" 120, "Ver todos los proyectos ↗" 220, "Hablemos de tu proyecto ↗" 224, "Enviar mensaje →" 154.
- Campo de formulario (61 px de alto en total): etiqueta (label 10 px) arriba y, debajo, la línea de escritura con solo un **borde inferior de 1 px**, sin caja.
- Filtros de Proyectos: "pastillas" de **28–29 px** de alto, texto de 16 px de alto, separadas **26 px**. El activo con fondo negro y texto blanco; los demás solo con borde.

## 3. Título de página (Estudio, Proyectos, Contacto)

Bloque de **477 px** de alto bajo la cabecera, con margen lateral de 40 px:
- Fila superior a **96 px** del inicio del bloque: etiqueta "(0N) Nombre" a la izquierda y dato ("Sevilla — España" / "10 obras") a la derecha (`justify-content: space-between`).
- H1 a **56 px** de la fila superior: ancho completo (1360), **160 px** de alto. Inter Light 168 px, mayúsculas, `letter-spacing: -0.05em`, `line-height: 0.95`.
- Entradilla a **56 px** del H1: **560 px** de ancho máximo, Montserrat 12 px.
- 57 px de espacio hasta el final del bloque.

## 4. Footer (245 px de alto)

- Padding lateral 64 px, padding superior 60 px.
- Marca grande "bozzo arquitectos": Inter Light **92 px**, una línea (697 × 96).
- **30 px** más abajo, una fila de 5 textos repartidos a lo ancho (`display:flex; justify-content:space-between`): "© 2026 bozzo arquitectos", "Estudio · Método · Proyectos · Contacto", "Facebook · Twitter · Instagram", "Aviso legal · Privacidad", "Volver arriba ↑". Todos de 14 px de alto (Montserrat 10–11 px).
- Línea fina de 1 px encima de esa fila.
- En la Home el footer es más bajo (103 px): no lleva marca grande, solo la fila.

---

## 5. Home (index.html)

Todo con margen lateral de **64 px** (contenido de 1312 px).

1. **Hero** (811 px de alto, justo debajo de la cabecera)
   - Fila del titular (215 px de alto):
     - Izquierda: "bozzo arquitectos", Inter Light **103 px**, una línea (780 × 111), con su parte de arriba a 62 px del inicio del hero.
     - Derecha: subtítulo "Arquitectura e ingeniería con un enfoque integral" en una caja de **342 px** de ancho (2 líneas, Inter Light 24 px), alineado al borde derecho.
   - Foto I.E.S. La Solana: **1312 × 596** (`width:100%; aspect-ratio: 1312/596; object-fit: cover`).
2. **Obra seleccionada** (739 px de alto, padding-top **96 px**)
   - Cabecera de 66 px: título "Obra seleccionada" (Inter Light 44 px) a la izquierda y botón de 220 × 40 a la derecha.
   - **30 px** más abajo, dos tarjetas con un hueco de **30 px** entre ellas:
     - Tarjeta 02: **802 px** de ancho; foto de 802 × 472 y, debajo, una franja de datos de 75 px.
     - Tarjeta 03: **480 px** de ancho; foto de 480 × 348 y franja de 75 px. Está **124 px más abajo** que la 02 (desplazada: `margin-top: 124px` o `align-self: end`).
     - En CSS: `grid-template-columns: 802fr 480fr; gap: 30px`.
   - Franja de datos (75 px): número, nombre (Inter Light 24 px) y "ciudad · tipología" (label 10 px).
3. **Quiénes somos** (347 px de alto, padding-top ~114 px)
   - Etiqueta "Quiénes somos" a la izquierda (columna de 242 px).
   - El texto empieza en x = 374 (310 px desde el margen): bloque de **1002 px** de ancho. Inter Light 24 px, unas 5 líneas (175 px de alto).
   - "Ver estudio →" **20 px** debajo del texto.
4. **Proyectos destacados** (315 px de alto; sustituye al antiguo bloque de contacto)
   - Fondo `#ecebe7` a todo el ancho. Padding **72 px** arriba y abajo, **64 px** a los lados.
   - `display:flex; flex-direction:column; gap: 40px`.
   - Título "PROYECTOS DESTACADOS": Inter Light **44 px**, mayúsculas, `line-height: 1.08`, `letter-spacing: -0.66px`.
   - Bloque de obras (`flex-direction:column; gap: 24px`):
     - Línea de 1 px a todo el ancho, color `#141414` con opacidad 0.24.
     - Fila de 3 obras: `display:flex; gap: 56px`, cada obra `flex: 1` (400 px de ancho a 1440).
     - Cada obra: nombre en Inter Light **24 px** (`line-height: 1.25`, `letter-spacing: -0.12px`) y, **8 px** debajo, "ciudad / tipología" en Montserrat 12 px (`line-height: 1.65`). Todo en `#141414`, sin fotos.
5. **Footer corto** de 103 px (ver sección 4).

## 6. Estudio (estudio.html)

Margen lateral de 40 px. Alto total ~3040 px.

1. Título de página (sección 3).
2. **(02) Quiénes somos** (352 px, padding-top 120 px)
   - Cabecera de sección: etiqueta en la columna 1 (340 px) y título "Empresa con sede…" en 1020 px, Display M 44 px, 2 líneas (96 px de alto).
   - **56 px** más abajo, dos párrafos de **480 px** de ancho cada uno, separados **24 px**. El primero empieza en x = 404 (364 px desde el margen; deja vacía la 1ª columna). Montserrat 12 px, ~80 px de alto.
3. **(03) Cómo trabajamos** (815 px, padding-top 120 px)
   - Cabecera de sección: título "Una visión global en cada proyecto", 1 línea (48 px).
   - **56 px** más abajo, lista de 6 filas a ancho completo (1360): filas 1–4 de **95 px** y filas 5–6 de **105 px**, con una línea de 1 px entre filas.
   - Cada fila usa las 4 columnas: número | título (Inter Light 24 px) | etiqueta (label) | descripción (Montserrat 12).
4. **Fotos** (706 px, padding-top 120 px)
   - Foto "112 Granada" **898 × 560** y foto "I.E.S. Campo de Criptana" **438 × 560**, separadas **24 px**, la misma altura.
   - Pie de foto **12 px** debajo de cada una (label 10 px).
   - En CSS: `grid-template-columns: 898fr 438fr; gap: 24px`.
5. **Cierre** (364 px, padding-top 140 px)
   - Frase en una caja de **1100 px** de ancho, Inter Light de unos **42 px** con `line-height: 48px` (en Figma ocupa 3 líneas, 144 px de alto).
   - Botón de 224 × 40 **40 px** debajo.
6. Footer (sección 4).

## 7. Proyectos (proyectos.html)

Alto total ~4760 px.

1. Título de página (sección 3).
2. **Filtros** (68 px de alto): fila de 5 pastillas con margen lateral de 40 px, centradas en vertical, separadas 26 px.
3. **Rejilla de obras** (3138 px de alto, **SIN margen lateral**: ocupa los 1440 px)
   - **3 columnas de 480 px** sin hueco. Las tarjetas están desordenadas en vertical (efecto "escalonado").
   - Cada tarjeta: foto y, debajo, franja de datos de **74 px**.
   - Posiciones exactas (columna 1 = x 0, columna 2 = x 480, columna 3 = x 960; "y" desde el inicio de la rejilla):

     | Nº | Columna | y | Ancho | Alto de la foto |
     |----|---------|---|-------|-----------------|
     | 02 | 2 | 0 | 480 | 480 |
     | 03 | 1 | 472 | 480 | 438 |
     | 04 | 2 y 3 | 1004 | **960** | 470 |
     | 01 (solo texto) | 1 | 1150 | 380 (con 45 de margen) | caja de 104 de alto |
     | 06 | 1 | 1565 | 480 | 453 |
     | 05 (solo texto) | 2 | 1725 | 380 (con 44 de margen) | caja de 146 |
     | 07 | 3 | 1565 | 480 | 453 |
     | 09 | 2 | 2114 | 480 | 473 |
     | 08 (solo texto) | 1 | 2260 | 380 (con 45 de margen) | caja de 146 |
     | 10 | 3 | 2215 | 480 | 372 |

   - Forma sencilla en CSS (sin posiciones absolutas): `display:grid; grid-template-columns: repeat(3, 1fr)`, una fila por "piso", y `margin-top` en cada tarjeta para el desplazamiento. Las tarjetas de solo texto llevan `padding: 0 45px` y el nombre en Inter Light 34 px.
   - **Al filtrar con JS** el escalonado se pierde: cuando un filtro esté activo, quita los `margin-top` (por ejemplo con una clase `.rejilla--filtrada`).
   - Al final de la rejilla: foto "Obras seleccionadas" de **960 × 367** (columnas 1–2) y, a su derecha, el contador (380 px de ancho, con 42 px de margen): "Proyectos seleccionados" (17 px de alto) y, 18 px debajo, "10" en Inter ExtraLight **98 px**.
4. **(05) Índice** (751 px, padding-top 110 px)
   - Izquierda (x = 46, 365 px de ancho): "(05) Índice" y, 14 px debajo, "Todos los proyectos" en Display M 44 px en varias líneas (104 px de alto).
   - Derecha (x = 455, **939 px** de ancho): lista de 10 filas de **53 px** con una línea de 1 px entre filas.
   - Columnas de cada fila (`grid-template-columns: 30px 348px 172px 1fr 18px; column-gap: 13px`, alineadas al centro en vertical):
     número (label) | nombre (Inter Light 24 px) | ciudad (12 px) | tipología (12 px) | "→".
5. Footer (sección 4).

## 8. Contacto (contacto.html)

Alto total ~1940 px. Margen lateral de 40 px.

1. Título de página (sección 3).
2. **Bloque principal** (557 px, padding-top 96 px)
   - Dos columnas: texto de **720 px** y formulario de **560 px**, con **80 px** de hueco (formulario en x = 840).
   - "HABLEMOS DE TU PROYECTO": Display XL **72 px**, mayúsculas, 2 líneas (150 px de alto).
   - Cita **48 px** debajo, en una caja de **560 px** (Inter Light 20–24 px, 2 líneas).
   - **48 px** debajo, bloques "Estudio" (216 px de ancho) y "Redes", separados **48 px**.
   - Formulario: 4 campos de 61 px separados **36 px**; fila de envío **36 px** debajo.
3. **Plano de situación** (580 px, padding-top 140 px)
   - Caja de **1360 × 440**, fondo `#ecebe7`, `position: relative`.
   - Retícula: líneas verticales cada **136 px** y horizontales cada **44 px**, de 1 px y opacidad 0.1.
     En CSS, con un solo fondo:
     `background-image: linear-gradient(to right, rgba(20,20,20,.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,.1) 1px, transparent 1px); background-size: 136px 100%, 100% 44px;`
   - Ejes: una línea vertical en el centro (x = 680) y otra horizontal en el centro (y = 220), de 1 px y más oscuras.
   - Marcador: círculo negro de **22 px** centrado en el cruce de los ejes.
   - Texto "Parque PISA / Mairena del Aljarafe, Sevilla" **13 px** a la derecha del marcador (205 px de ancho, 2 líneas).
   - Rótulo "Plano de situación — esquemático" en la esquina superior izquierda, a **16 px** de los bordes.
4. Footer (sección 4).

## 9. Ficha (proyectos/luis-montoto.html)

Alto total ~1565 px. Margen lateral de **64 px**.

1. **Presentación** (401 px de alto)
   - Fila de navegación a **61 px** del inicio (45 px de alto): "← Volver a proyectos" a la izquierda (texto de 17 px de alto, la flecha 9 px separada) y "Proyecto 04" a la derecha.
   - Título "VIVIENDAS EN LUIS MONTOTO" **22 px** debajo: ancho completo (1312), Inter Light **104 px**, mayúsculas, 2 líneas (220 px de alto).
2. **Foto y ficha técnica** (839 px, padding-top 54 px)
   - Columna izquierda de **262 px**: "Ficha del proyecto" (Título 24 px) y, 30 px debajo, los pares "Ubicación" y "Tipología" (etiqueta + valor de 26 px de alto), con **30 px** entre pares.
   - Columna derecha de **1002 px**, **48 px** a la derecha de la columna izquierda: foto de **1002 × 668** y pie de foto **13 px** debajo.
   - En CSS: `grid-template-columns: 262px 1fr; gap: 48px`.
3. Footer (sección 4).

---

## 10. Responsive (Figma no tiene versión móvil)

- **≤ 1024 px**: margen lateral 24 px. El H1 de página baja a `clamp(56px, 11vw, 168px)`. Rejilla de proyectos a 2 columnas, sin escalonado.
- **≤ 768 px**: todo a 1 columna (cabeceras de sección, dos columnas de texto, formulario, fotos de Estudio, ficha). Menú con botón hamburguesa. Índice: oculta la columna de tipología.
- Las fotos siempre con `width:100%; height:auto` o `aspect-ratio` + `object-fit: cover`.
