# bozzo arquitectos · Rediseño con IA (PEC 06)

Rediseño conceptual **no oficial** de la web de bozzo arquitectos, estudio de arquitectura e ingeniería de Sevilla.
Ejercicio académico de Isa Sans. Textos y fotografías © bozzo arquitectos.

- Web publicada: [enlace de GitHub Pages]
- Repositorio: https://github.com/imsanser-hub/pec6
- Diseño en Figma (PEC 3, "Proyecto F"): https://www.figma.com/design/Nk8Wso6lr7UP7xWBwpGIxV/Proyecto-F
- Diseño de esta web (página IA_pec6): https://www.figma.com/design/Nk8Wso6lr7UP7xWBwpGIxV/Proyecto-F?node-id=364-1015

## Por qué este proyecto
[Explica con tus palabras por qué cambiaste del wireframe "El taller de Isa Sans" a la web de bozzo:
por ejemplo, un diseño con 5 páginas cerradas en Figma permitía comparar mejor el trabajo de la IA
con el manual en el tiempo de la PEC.]

## Páginas
| Página | Archivo | Contenido |
|--------|---------|-----------|
| Inicio | index.html | Portada, obra seleccionada, quiénes somos, proyectos destacados |
| Estudio | estudio.html | Quiénes somos, cómo trabajamos, fotos |
| Proyectos | proyectos.html | Rejilla de 10 obras, filtros por tipología e índice |
| Contacto | contacto.html | Datos del estudio y plano de situación |
| Ficha | proyectos/luis-montoto.html | Ficha técnica de un proyecto |

Todas comparten cabecera y pie. Son responsive (puntos de corte 1024 y 768 px).

## Interacciones con JavaScript
- [Filtros de proyectos: botones Todos / Educativo / Residencial / Equipamiento / Institucional]
- [Menú móvil]
- [Añade aquí las que tenga tu js/main.js]

## Herramientas
| Herramienta | Para qué |
|-------------|----------|
| opencode (agente de IA en la terminal de VS Code) | Generar el HTML, CSS y JS |
| Modelo Big Pickle (gratuito, opencode) | Modelo usado en opencode. No ve imágenes |
| Claude (chat) | Guía del proyecto, redactar prompts, pasar el diseño de Figma a texto (textos y medidas) |
| Figma | Diseño de las páginas y exportación de imágenes |
| VS Code + Live Server | Editar y ver la web en tiempo real |
| GitHub | Control de versiones y publicación |

## Cómo trabajé con la IA
1. Primer mensaje de reglas ("Prompt 0") pegado en opencode: proyecto, páginas, estilo, código sin librerías, BEM, accesibilidad y marcas /* IA */.
2. Un prompt por página o por función, en modo Plan para revisar y en Build para escribir.
3. El modelo no podía ver las capturas de `referencias/diseno/`, así que le di el diseño en texto:
   `referencias/textos-diseno.md` (todos los textos) y `referencias/medidas-diseno.md` (medidas exactas en px a 1440).
4. Reviso cada cambio en Live Server y corrijo a mano lo que falla.

Todos los prompts, en orden, están en [PROMPTS.md](PROMPTS.md).

### Marcas en el código
- `/* IA */`, `<!-- IA -->`, `// IA`: generado por opencode sin cambios.
- `/* IA + CORREGIDO */`: generado por la IA y corregido por mí.
- `/* MANUAL */`: escrito a mano.

## Qué hizo la IA y qué hice yo
| Hecho por la IA | Hecho o corregido a mano |
|-----------------|--------------------------|
| Estructura HTML de las páginas, cabecera y pie | Elegir el proyecto y preparar el diseño en Figma |
| CSS base, :root, rejillas y responsive | Exportar y renombrar las imágenes con las medidas de cada hueco |
| Sección "Proyectos destacados" de la Home | Cambiar las fuentes locales por Google Fonts (Montserrat e Inter) |
| [JS: filtros / menú] | Revisar textos, enlaces y rutas de imágenes |
| | [Añade tus correcciones de CSS] |

## Comparación con el proyecto manual (PEC 5)
| | PEC 5 (manual) | PEC 6 (con IA) |
|--|----------------|----------------|
| Tiempo | [semanas] | [días / horas] |
| HTML y CSS | Escrito por mí, línea a línea | Generado en bloques, revisado por mí |
| JavaScript | Carrusel, cursor con estela, footer con física, pestañas: hecho a mano | [lo que generó la IA] |
| Fidelidad al diseño | [alta / media] | Media: sin ver las imágenes, la IA aproxima tamaños y espacios |
| Errores típicos | [los tuyos] | Inventa rutas o nombres de archivo, deja [texto pendiente], cambia cosas que no pediste |
| Qué aprendí | [ ] | Que el resultado depende de lo concreto que sea el prompt: con textos y medidas exactas acierta mucho más |

**Conclusión:** [3-4 frases con tu opinión: qué fue más rápido, qué fue más difícil de controlar y qué harías distinto.]
