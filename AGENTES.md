# Agentes que han trabajado en el proyecto

Definición de cada agente (persona o IA) que ha intervenido en la PEC 06, qué hizo y con qué límites.
Los agentes de opencode también están definidos como archivos en `.opencode/agents/`, que opencode carga automáticamente.

| Agente | Herramienta / modelo | Rol | Archivo |
|--------|----------------------|-----|---------|
| Maquetador | opencode, modo **Build**, modelo Big Pickle (gratuito) | Escribe el HTML, CSS y JS | `.opencode/agents/maquetador.md` |
| Revisor | opencode, modo **Plan** (solo lectura) | Revisa sin tocar archivos y propone correcciones | `.opencode/agents/revisor.md` |
| Guía y prompts | Claude (chat) | Plan paso a paso, redacción de prompts, paso del diseño de Figma a texto (`referencias/*.md`), revisión en GitHub y arreglo de imágenes | — |
| Diseño de la Home | Figma Make (IA de Figma) | Generó el diseño de la Home minimalista (`referencias/home-nueva.md`) | — |
| Isa Sans | Persona | Dirección del proyecto: diseño en Figma, elección y exportación de imágenes, decisiones, revisión en Live Server y correcciones manuales | — |

## Maquetador (opencode · Build)
- **Entrada:** el Prompt 0 (reglas) y un prompt por página o función (ver `PROMPTS.md`).
- **Fuentes:** `referencias/textos-diseno.md`, `referencias/medidas-diseno.md`, `referencias/home-nueva.md`.
- **Límite conocido:** Big Pickle no ve imágenes; por eso el diseño se le da en texto.
- **Salida:** código marcado con `/* IA */`, `<!-- IA -->` y `// IA`.

## Revisor (opencode · Plan)
- Solo lee. Lista fallos con archivo y línea, y propone prompts para el maquetador.

## Guía y prompts (Claude)
- Preparó la guía de trabajo, los prompts de cada paso y los archivos de referencia en texto.
- Revisó el repositorio en GitHub y detectó: imágenes exportadas con la foto en una esquina y el resto transparente, enlaces rotos y falta de JavaScript.

## Diseño de la Home (Figma Make)
- Generó una Home minimalista (fondo blanco, Montserrat, carrusel y galería de 12 columnas). Se pasó a texto en `referencias/home-nueva.md` para que el maquetador la construyera sin librerías.

## Isa Sans
- Decide qué se hace y revisa cada resultado. Corrige a mano lo que la IA hace mal y lo marca con `/* MANUAL */` o `/* IA + CORREGIDO */`.
