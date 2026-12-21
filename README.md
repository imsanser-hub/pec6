# bozzo arquitectos · Rediseño con IA (PEC 06)

Rediseño conceptual **no oficial** de la web de bozzo arquitectos, estudio de arquitectura e ingeniería de Sevilla.
Ejercicio académico de Isa Sans. Textos y fotografías © bozzo arquitectos.

- **Web publicada:** [enlace de GitHub Pages]
- **Repositorio:** https://github.com/imsanser-hub/pec6
- **Diseño en Figma (PEC 3, "Proyecto F"):** https://www.figma.com/design/Nk8Wso6lr7UP7xWBwpGIxV/Proyecto-F
- **Diseño de esta web (página IA_pec6):** https://www.figma.com/design/Nk8Wso6lr7UP7xWBwpGIxV/Proyecto-F?node-id=364-1015
- **Diseño de la Home (Figma Make):** https://www.figma.com/design/9W6UPZhuUr4MBqTTsXYhh4/Untitled?node-id=1-3

## Rúbrica: dónde está cada cosa
| Criterio | Dónde |
|----------|-------|
| Responsive a detalle | Media queries al final de `css/styles.css` y `css/home.css` (1024 y 768 px). Lista de ajustes en la skill `.opencode/skills/responsive-a-detalle/` |
| Git (gitignore / gitattributes) | `.gitignore` y `.gitattributes` en la raíz; historial de commits en GitHub |
| Plan | `PLAN.md`: plan por fases e historial completo del proyecto |
| Agents | `AGENTES.md` y `.opencode/agents/maquetador.md`, `.opencode/agents/revisor.md` |
| Skills | `.opencode/skills/` (maquetar-desde-figma, imagenes-desde-figma, responsive-a-detalle, revision-entrega) |
| README | Este archivo |

## Páginas
| Página | Archivo | Contenido |
|--------|---------|-----------|
| Inicio | `index.html` | Carrusel de obras, el estudio, galería "Espacios en detalle" |
| Estudio | `estudio.html` | Quiénes somos, cómo trabajamos, fotos |
| Proyectos | `proyectos.html` | Filtros, rejilla de 10 obras, contador e índice |
| Contacto | `contacto.html` | Datos del estudio y plano de situación |
| Ficha | `proyectos/luis-montoto.html` | Ficha técnica de un proyecto |

Todas comparten cabecera (logo, Proyectos · Estudio · Contacto, Contactar) y pie.

## Interacciones con JavaScript (`js/main.js`, sin librerías)
- **Carrusel de la Home** (`// CARRUSEL`): botones Anterior / Siguiente, flechas del teclado y deslizar con el dedo en móvil; anuncia la obra con `aria-live`.
- **Filtros de Proyectos** (`// FILTROS`): Todos / Educativo / Residencial / Equipamiento / Institucional; filtran la rejilla y el índice y usan `aria-pressed`.

## Estructura
```
pec6/
├── index.html, estudio.html, proyectos.html, contacto.html
├── proyectos/luis-montoto.html
├── css/styles.css (páginas interiores) · css/home.css (Home)
├── js/main.js
├── assets/img/ (fotos y logo) · assets/img/home/ (fotos de la Home)
├── referencias/ (diseños exportados y el diseño en texto para la IA)
├── .opencode/agents/ · .opencode/skills/
├── PLAN.md · PROMPTS.md · AGENTES.md · README.md
└── .gitignore · .gitattributes
```

## Herramientas
| Herramienta | Para qué |
|-------------|----------|
| opencode 2.6 (terminal de VS Code) | Generar el HTML, CSS y JS (modo Plan para revisar, Build para escribir) |
| Big Pickle (modelo gratuito de opencode) | Modelo usado. No ve imágenes |
| Claude (chat) | Guía, prompts, diseño de Figma pasado a texto, revisión del repositorio |
| Figma | Diseño de las páginas (IA_pec6) y exportación de imágenes |
| Figma Make | Diseño de la Home generado con IA |
| VS Code + Live Server | Editar y ver la web en tiempo real |
| Git + GitHub | Control de versiones y publicación (GitHub Pages) |

## Cómo trabajé con la IA
1. **Prompt 0:** reglas del proyecto pegadas como primer mensaje en opencode (proyecto, páginas, estilo, código sin librerías, BEM, accesibilidad y marcas `/* IA */`).
2. **Un prompt por página o función**, revisando cada resultado en Live Server.
3. Como el modelo no ve imágenes, el diseño se le dio en texto: `referencias/textos-diseno.md`, `referencias/medidas-diseno.md` y `referencias/home-nueva.md`.
4. Cuando algo fallaba, prompt de corrección concreto (qué está mal, dónde y qué valor debe tener).

Todos los prompts, en orden, están en [PROMPTS.md](PROMPTS.md). El historial, en [PLAN.md](PLAN.md).

### Marcas en el código
- `/* IA */`, `<!-- IA -->`, `// IA`: generado por opencode.
- `/* IA + CORREGIDO */`: generado por la IA y corregido después.
- `/* MANUAL */`: escrito a mano.

## Qué hizo la IA y qué hice yo
| Hecho por la IA | Hecho o decidido por mí |
|-----------------|-------------------------|
| Estructura HTML de las 5 páginas, cabecera y pie | Elegir el proyecto y diseñar las páginas en Figma |
| CSS: variables, rejillas, tipografía y responsive | Exportar, nombrar y revisar las imágenes |
| Carrusel de la Home y filtros de Proyectos | Cambiar fuentes locales por Google Fonts |
| Diseño de la Home (Figma Make) | Sustituir el bloque de contacto por "Proyectos destacados" y luego por la Home nueva |
| Diseño pasado a texto y prompts (Claude) | Revisar en Live Server, decidir cada cambio y corregir a mano |

## Comparación con el proyecto manual (PEC 5)
| | PEC 5 (manual) | PEC 6 (con IA) |
|--|----------------|----------------|
| Tiempo | Varias semanas | 4 días |
| HTML y CSS | Escrito por mí, línea a línea | Generado por bloques y revisado |
| JavaScript | Carrusel, cursor con estela, footer con física y pestañas, hechos a mano | Carrusel y filtros generados por la IA |
| Fidelidad al diseño | Alta: lo ajusté todo viendo el diseño | Media: sin ver imágenes, la IA aproxima tamaños y espacios hasta que le das las medidas exactas |
| Errores típicos | Clases que no coinciden, media queries mal colocadas | Inventa rutas, deja `[texto pendiente]`, duplica reglas CSS, rejillas que se salen en móvil |
| Control | Total | Hay que revisar cada cambio; la IA cambia cosas que no pediste |

**Conclusión:** El trabajo de ia facilita el proceso a la hora de generar un código para el diseño realizado, sin embargo complica la comprension de la tematica y el desarrollo completo de un trabajo.
