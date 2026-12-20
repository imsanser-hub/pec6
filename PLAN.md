# Plan e historial del proyecto (PEC 06)

Historial completo de la PEC 06, de la idea a la entrega. El detalle de cada prompt está en `PROMPTS.md`;
los cambios exactos de código, en el historial de commits de GitHub.

## Objetivo
Hacer con IA (opencode) una segunda web completa y compararla con el proyecto manual (PEC 5):
4 páginas o más con navegación, cabecera y pie, responsive, al menos una interacción con JavaScript y README.

## Plan
| Fase | Qué | Estado |
|------|-----|--------|
| 0 | Elegir diseño y preparar referencias | Hecho |
| 1 | Instalar opencode y conectarlo a VS Code | Hecho |
| 2 | Reglas (Prompt 0) y estructura base: cabecera, pie, 5 páginas | Hecho |
| 3 | Maquetar Home, Proyectos, Estudio, Contacto y ficha | Hecho |
| 4 | JavaScript: carrusel de la Home y filtros de Proyectos | Hecho |
| 5 | Responsive (1024 y 768 px) | En revisión |
| 6 | Git, archivos markdown (plan, agentes, skills) y README | En curso |
| 7 | Publicar en GitHub Pages y entregar | Pendiente |

## Historial

### 17 de diciembre de 2026: arranque
- Primera idea: web-juego "El taller de Isa Sans" a partir del wireframe de Figma (página IA_WIREFRAME).
- Instalación de opencode en Windows (npm bloqueaba los scripts de instalación: se usó `--allow-scripts`) y de su extensión de VS Code.
- Creación del repositorio `pec6` en GitHub y primeros archivos (reglas, diario de prompts, README).
- Imagen de fondo del taller convertida a WebP para un parallax.

### 18 de diciembre: cambio de proyecto
- **Decisión:** cambiar al rediseño de **bozzo arquitectos** (página IA_pec6 de Figma: Home, Estudio, Proyectos, Contacto y ficha), porque tiene un diseño cerrado de 5 páginas y permite comparar mejor IA y trabajo manual.
- **Decisión:** no usar `AGENTS.md` para las reglas; se pegan como primer mensaje ("Prompt 0") en opencode.
- Exportación de los diseños a `referencias/diseno/`.
- **Problema:** el modelo gratuito Big Pickle (y Nemotron VL) no ve imágenes.
  **Solución:** pasar el diseño a texto: `referencias/textos-diseno.md` (textos) y `referencias/medidas-diseno.md` (medidas exactas a 1440 px).
- Home: el bloque de contacto se sustituye por "Proyectos destacados" (cambio en Figma).
- Tipografía: Montserrat e Inter desde Google Fonts en lugar de archivos locales.
- Primer ajuste de tamaños de imágenes.

### 18 de diciembre (tarde): Home nueva
- Diseño de una Home minimalista con **Figma Make** (fondo blanco, carrusel, galería "Espacios en detalle").
- Su código (React + Tailwind) se pasó a una especificación en texto, `referencias/home-nueva.md`, para que opencode la hiciera en HTML, CSS y JS sin librerías. Imágenes en `assets/img/home/`.

### 20 de diciembre: cierre
- Revisión en GitHub: faltaba JavaScript, había enlaces rotos y el README seguía siendo el del taller.
- Home nueva construida con `css/home.css` y **carrusel** en `js/main.js`.
- Proyectos completado: título, **filtros con JavaScript**, contador e índice.
- **Problema:** las fotos de proyectos salían diminutas. Las PNG exportadas de Figma tenían la foto en una esquina de unos 560 px y el resto transparente.
  **Solución:** sustituirlas por las fotos del diseño de Figma y recortar las demás a su contenido.
- Rejilla de Proyectos colocada como en Figma (3 columnas con posiciones y desplazamientos).
- Cabecera de la Home igualada a la de las páginas interiores.
- Añadidos `.gitignore`, `.gitattributes`, este `PLAN.md`, `AGENTES.md` con `.opencode/agents/` y las skills en `.opencode/skills/`.

## Pendiente antes de entregar
- [ ] Cabecera de la Home con estilos en `home.css`, margen del bloque "El estudio" y rejilla de Proyectos en móvil.
- [ ] Revisión responsive con la skill `responsive-a-detalle`.
- [ ] README completo y enlace de GitHub Pages.
