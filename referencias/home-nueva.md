# Home nueva (Figma "Web minimalista Bozzo Arquitectos")

Especificación de la nueva Home, sacada del diseño de Figma (archivo "Untitled", capa de código 1:3).
Sustituye al diseño anterior de la Home (sección "5. Home" de medidas-diseno.md y "1. Home" de textos-diseno.md).
Solo HTML, CSS y JavaScript sin librerías. Las imágenes están en assets/img/home/.

## Estilo global de la Home
- Fondo `#ffffff`, texto `#171717`. Grises de apoyo: `#474747` (texto secundario), `#515151` (etiquetas), `#616161` (hover de enlaces), `#d6d6d6` (líneas), `#e4e4e4` (bordes del menú), `#f5f5f5` (fondo de fotos mientras cargan).
- Una sola tipografía: **Montserrat** 300 (texto normal) y 400 (títulos y enlaces). Google Fonts: `family=Montserrat:wght@300;400`.
- `html { scroll-behavior: smooth }`. Foco visible: `outline: 2px solid currentColor; outline-offset: 2px`.
- `@media (prefers-reduced-motion: reduce)`: sin transiciones ni animaciones.
- Contenedor (`.contenedor`): `max-width: 1680px; margin: 0 auto; padding: 0 20px` → 40px desde 640px → 56px desde 1024px.
- Etiqueta (`.etiqueta`): 14px, peso 400, mayúsculas, `letter-spacing: 0.12em`, color `#515151`.
- Enlace subrayado (`.enlace`): `display:inline-flex; align-items:center; min-height:44px; border-bottom:1px solid currentColor;` 14px, peso 400; hover color `#616161`.
- Filtro suave en todas las fotos: `filter: saturate(.87) sepia(.075) contrast(1.025)`.
- Primero en el body: enlace "Saltar al contenido" (oculto hasta recibir foco) que lleva al carrusel.

## 1. Cabecera
- Dentro de `.contenedor`. `display:flex; justify-content:space-between; align-items:center; min-height:74px` (82px desde 640px). Fondo transparente.
- Izquierda: logo `assets/img/home/bozzo-logo.png` (width="199" height="33"), mostrado a 150px de ancho (176px desde 640px), enlazado a index.html.
- Derecha: botón (type="button") con el texto "Menú" + icono de 3 rayas (SVG 24×24, trazo 1.25). Al abrirse cambia a "Cerrar" + icono de aspa. `aria-expanded` y `aria-controls="menu-principal"`.
- Menú desplegable `nav#menu-principal` (oculto con `hidden` hasta abrirlo): `position:absolute; top:100%; right:0; margin-top:8px; width:256px` (288px desde 640px), fondo blanco, borde 1px `#e4e4e4`, padding 8px 20px.
  - Lista con línea `#e4e4e4` entre elementos. Enlaces de 16px, `min-height:48px`, subrayado al pasar el ratón (offset 4px):
    Inicio (index.html) · Estudio (estudio.html) · Proyectos (proyectos.html) · Contacto (contacto.html)
  - Se cierra: al pulsar un enlace, al hacer clic fuera, y con la tecla Escape (y el foco vuelve al botón).

## 2. Portada: carrusel de fotos
- Sección `#portada` con `max-width:1680px; margin:0 auto; padding: 0 10px` (16px desde 640px, 24px desde 1024px).
- `h1` solo para lectores de pantalla (clase visually-hidden): "Arquitectura en diálogo con el paisaje".
- Caja de la foto: `position:relative; overflow:hidden; background:#f5f5f5; height: min(55svh, 32rem); min-height: 14rem;` desde 640px `height: min(66svh, 48rem)`. La foto ocupa toda la caja (`object-fit: cover`).
- 4 diapositivas (solo se ve una):
  1. `portada-112-granada.webp` — "Centro de Emergencias 112" · "Granada" — alt "Cubierta ajardinada y patio del Centro de Emergencias 112 de Granada"
  2. `campo-de-criptana.webp` — "I.E.S. Campo de Criptana" · "Ciudad Real" — alt "Fachada horizontal de hormigón y rampa de acceso"
  3. `colegio-aljarafe.webp` — "Rampa en el Colegio Aljarafe" · "Sevilla" — alt "Pasarela exterior del colegio entre árboles"
  4. `112-jaen.webp` — "Centro de Emergencias 112" · "Jaén" — alt "Detalle de la fachada del centro de emergencias"
- Debajo de la foto, una fila (`display:grid; grid-template-columns: 1fr auto; align-items:center; column-gap:24px; padding: 6px 0`; en móvil una columna):
  - Izquierda: enlace a proyectos.html con "Título" (peso 400) + " · Lugar" (color `#474747`), 14px, en una línea con puntos suspensivos si no cabe.
  - Derecha: botones de texto "Anterior" y "Siguiente" y enlace "Ver proyectos" (a proyectos.html), 14px, peso 400, `min-height:44px`, separados 20px, subrayado al pasar el ratón.
- JavaScript:
  - Anterior/Siguiente cambian de diapositiva en bucle (de la 4 vuelve a la 1).
  - Flechas ← y → del teclado cuando el foco está en el carrusel.
  - Deslizar con el dedo en móvil (más de 48px en horizontal).
  - Un párrafo oculto con `aria-live="polite"` anuncia "Título, Lugar" al cambiar.
  - La primera foto con `fetchpriority="high"`; el resto `loading="lazy"`.

## 3. El estudio
- Dentro de `.contenedor`. Padding: 64px arriba y 56px abajo; desde 640px 88px / 80px; desde 1024px 112px arriba.
- Móvil: una columna con 28px de hueco. Desde 768px: `grid-template-columns: 0.95fr 1.05fr; align-items:center; gap:48px` (64px desde 1024px).
- Izquierda:
  - Etiqueta "El estudio" (margin-bottom 16px).
  - `h2` "Arquitectura<br>desde Sevilla." — `font-size: clamp(2.65rem, 5.8vw, 6rem); line-height:1.02; font-weight:400; letter-spacing:-0.05em`.
- Derecha:
  - Párrafo grande: "Diseñamos espacios contemporáneos y funcionales, desde el proyecto hasta la obra." — `max-width:29ch; font-size: clamp(1.4rem, 2.85vw, 2.85rem); line-height:1.2; font-weight:300; letter-spacing:-0.035em`.
  - Párrafo: "Somos un estudio de arquitectura e ingeniería con vocación internacional. Reunimos a profesionales de distintas disciplinas para abordar cada proyecto con una visión integral." — `margin-top:20px; max-width:48ch;` 14px (16px desde 640px), `line-height:1.7`, color `#474747`.
  - Enlace `.enlace` "Conocer el estudio" a estudio.html, `margin-top:12px`.

## 4. Espacios en detalle (galería)
- Dentro de `.contenedor`. Línea superior 1px `#d6d6d6`. Padding: 28px arriba y 64px abajo (36px / 96px desde 640px).
- Cabecera: `display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:16px; margin-bottom:32px` (48px desde 640px, 64px desde 1024px).
  - Etiqueta "Selección de proyectos" (margin-bottom 12px) y `h2` "Espacios en detalle" — `font-size: clamp(2rem, 4.4vw, 4.5rem); line-height:1.08; font-weight:400; letter-spacing:-0.045em`.
  - Enlace `.enlace` "Todos los proyectos" a proyectos.html.
- Lista `ul` en rejilla, `align-items:start`:
  - Móvil: 1 columna, `row-gap:36px`. Desde 640px: 2 columnas, `column-gap:24px; row-gap:48px`.
  - Desde 1024px: **12 columnas**, `column-gap:28px; row-gap:64px`, y cada obra en su sitio:

| # | Foto | Título | Lugar · tipo | Columnas (desde 1024px) | Bajada | Proporción |
|---|------|--------|--------------|--------------------------|--------|------------|
| 1 | la-solana-interior.webp | I.E.S. La Solana | Ciudad Real · Equipamiento educativo | 1 / span 7 | 0 | 1.85 / 1 |
| 2 | luis-montoto.webp | Viviendas en Luis Montoto | Sevilla · Residencial | 9 / span 4 | 80px | 4 / 5 |
| 3 | 112-jaen-interior.webp | Centro de Emergencias 112 | Jaén · Equipamiento público | 2 / span 4 | 48px | 4 / 3 |
| 4 | colegio-aljarafe.webp | Rampa en el Colegio Aljarafe | Sevilla · Accesibilidad | 7 / span 6 | 0 | 3 / 2 |
| 5 | campo-de-criptana.webp | I.E.S. Campo de Criptana | Ciudad Real · Equipamiento educativo | 1 / span 7 | 0 | 1.8 / 1 |
| 6 | medicina-legal.webp | Instituto de Medicina Legal | Granada · Equipamiento público | 9 / span 4 | 64px | 5 / 4 |

  - "Bajada" = `margin-top` solo desde 1024px. Por debajo de 1024px todas las fotos con proporción 3 / 2.
  - Alts: 1 "Interior del instituto, con vigas vistas y ventanas horizontales"; 2 "Patio de luces visto desde abajo"; 3 "Escalera del centro de emergencias vista a través de una mampara"; 4 "Pasarela exterior del colegio entre árboles"; 5 "Fachada horizontal de hormigón y rampa de acceso"; 6 "Galería iluminada por una fachada acristalada".
- Cada obra es un enlace (a proyectos.html; la 2 a proyectos/luis-montoto.html):
  - Caja de la foto con `overflow:hidden; background:#f5f5f5; aspect-ratio` de la tabla; foto `object-fit:cover`. Al pasar el ratón la foto crece a `scale(1.025)` en 0.5s.
  - Pie: `margin-top:8px; display:flex; flex-wrap:wrap; align-items:baseline; column-gap:12px;` 14px, `line-height:1.625`. `h3` con el título (peso 400, subrayado al pasar el ratón) y `p` con "Lugar · tipo" en `#515151`.

## 5. Pie
- Fondo blanco, dentro de `.contenedor`. Línea superior 1px `#d6d6d6`, padding 24px arriba y abajo (32px desde 640px).
- `display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; column-gap:32px; row-gap:16px`. Todo 14px, color `#474747`:
  - Logo (igual que la cabecera) y debajo "© 2026 Bozzo Arquitectos".
  - `address` (sin cursiva): "C/ Industria, 3 · Edificio Metropol 2, módulo 26<br>Parque PISA · Mairena del Aljarafe, Sevilla".
  - Enlace "Contacto" a contacto.html (peso 400, subrayado al pasar el ratón).
- Añadir debajo, pequeño: "Rediseño conceptual no oficial. © bozzo arquitectos."
