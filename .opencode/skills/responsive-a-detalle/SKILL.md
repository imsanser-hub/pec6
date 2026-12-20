---
name: responsive-a-detalle
description: Lista de ajustes responsive que suelen fallar (desbordes, rejillas con posiciones fijas, textos gigantes, menú) para tablet 1024 px y móvil 768 px.
---

# Responsive a detalle

Revisa cada página a 1440, 1024, 768 y 390 px (DevTools, `Ctrl+Shift+M`).

1. **Nada se sale de la pantalla:** sin scroll horizontal. Busca anchos fijos en px y cámbialos por `max-width` o `%`.
2. **Rejillas con posición fija:** en tablet y móvil, `grid-column:auto; grid-row:auto; margin-top:0` en los elementos colocados a mano (rejilla de Proyectos).
3. **Columnas:** a 768 px o menos, todo a una columna (cabeceras de sección, textos en dos columnas, formulario, fotos, ficha).
4. **Titulares gigantes:** `font-size` con `clamp()` (p. ej. `clamp(56px, 11vw, 168px)`) y `overflow-wrap: anywhere` si hace falta.
5. **Márgenes laterales:** 24 px en tablet y móvil.
6. **Imágenes:** `width:100%` y sin desplazamientos (`margin-top:0`).
7. **Navegación:** el menú cabe en una línea o pasa a botón; los enlaces miden al menos 44 px de alto.
8. **Tablas e índices:** ocultar columnas secundarias (tipología) en móvil.
9. **Formularios:** campos a ancho completo.
10. Media queries siempre **al final** de la hoja de estilos.
