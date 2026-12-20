---
name: imagenes-desde-figma
description: Ajustes para exportar, nombrar y colocar las imágenes de Figma sin que salgan pequeñas, borrosas o deformadas.
---

# Imágenes desde Figma

## Exportar
- Exporta cada foto seleccionando la **capa de la foto**, no un marco más grande: si el marco es mayor, el PNG sale con la foto en una esquina y el resto transparente (fallo real de este proyecto).
- 2x, JPG o PNG. Comprueba el tamaño del archivo resultante antes de subirlo.
- Nombres en minúsculas, con guiones y sin espacios: `viviendas-luis-montoto.png`.

## Colocar
- `width` y `height` en el HTML con el tamaño del hueco; `alt` descriptivo.
- `loading="lazy"` en todas menos la primera de la página (`fetchpriority="high"`).
- CSS: `width:100%; height:auto; display:block; object-fit:cover; aspect-ratio: ancho / alto`.
- El logo: `height` fija (33 px) y `width:auto`; nunca estirarlo.

## Comprobar
- Ninguna imagen rota en la consola del navegador.
- Ninguna foto deformada ni pixelada a 1440 px.
