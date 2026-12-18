# Textos y estructura del diseño (bozzo arquitectos)

Este archivo sustituye a las capturas para los modelos de IA que no ven imágenes.
Contiene TODOS los textos de Figma (página IA_pec6), en el orden en que aparecen,
y notas de maquetación. Copia los textos tal cual: no inventes ninguno.

> Rediseño conceptual no oficial con fines educativos. Textos y fotografías © bozzo arquitectos.

---

## Estilo común

- Colores: fondo `#f6f5f3`, tinta `#141414`, gris `#76756f`, fondo alternativo `#ecebe7`, blanco roto `#f7f6f2`.
- Títulos: **Inter Light (300)**. Tamaños de Figma a 1440 px:
  - titular de página: 168 px, MAYÚSCULAS, letter-spacing -8.4 px (-0.05em)
  - Display XL 72 px · Display M 44 px · Título 24 px
- Texto: **Montserrat 400**, 12 px, line-height 1.65.
- Etiquetas (label): Montserrat 500, 10 px, MAYÚSCULAS, letter-spacing 1 px.
- Texto en mayúsculas: Montserrat 11 px, line-height 1.75, letter-spacing 0.33 px.
- Números grandes (contador): Inter ExtraLight (200), 98 px.
- Líneas finas de 1 px en color tinta o gris separan bloques y filas.
- Las secciones llevan un número entre paréntesis: (01), (02)...
- Flechas: ↗ en botones que llevan a otra página, → en enlaces de texto, ← para volver, ↑ volver arriba.

## Cabecera (todas las páginas interiores)

- Izquierda: logo = caja negra con la palabra "bozzo" en blanco + "arquitectos" en gris (Inter Light 17 px).
- Centro: menú "Proyectos · Estudio · Contacto". La página actual lleva debajo un indicador (línea de 2 px).
- Derecha: "Sevilla — ES" y botón "Contactar ↗".

## Pie (todas las páginas)

- Marca grande "bozzo arquitectos" (92 px, Inter Light) ocupando el ancho.
- Enlaces: "Estudio · Método · Proyectos · Contacto"
- "© 2026 bozzo arquitectos"
- "Facebook · Twitter · Instagram"
- "Aviso legal · Privacidad"
- "Volver arriba ↑"
- Añadir: "Rediseño conceptual no oficial. © bozzo arquitectos."

---

## 1. Home (index.html)

1. **Hero**
   - Título gigante (103 px, Inter Light): "bozzo" en tinta + " arquitectos" en gris, en la misma línea.
   - Subtítulo: "Arquitectura e ingeniería con un enfoque integral"
   - Foto grande a todo el ancho: I.E.S. La Solana.
2. **Obra seleccionada**
   - Título: "Obra seleccionada" · botón a la derecha: "Ver todos los proyectos ↗" (enlaza a proyectos.html)
   - Dos tarjetas en dos columnas, cada una: foto, número, nombre, "ciudad · tipología":
     - 02 · "32 viviendas en Puerto Real" · "Cádiz · Residencial"
     - 03 · "Centro Cívico en Puerto Real" · "Cádiz · Equipamiento"
3. **Quiénes somos**
   - Etiqueta: "Quiénes somos"
   - Texto: "bozzo arquitectos es una empresa con sede en Sevilla, España, y vocación internacional. Dedicada a la prestación de servicios de arquitectura e ingeniería, dentro de un enfoque integral, comprometida con la calidad, el cumplimiento y la eficiencia en la realización de cada una de sus actividades. Con más de 20 años de experiencia, hemos concebido proyectos innovadores, contemporáneos y funcionales."
   - Enlace: "Ver estudio →" (a estudio.html)
4. **Hablemos de tu proyecto** (dos columnas)
   - Izquierda: título "Hablemos de tu proyecto"; bloque "Estudio": "C/ Industria, nº 3. Edificio Metropol 2 / 2ª planta, módulo 26. Parque PISA / Mairena del Aljarafe, Sevilla"
   - Derecha: formulario
     - Nombre * (placeholder "Tu nombre")
     - Email * (placeholder "tu@correo.com")
     - Asunto (placeholder "Nuevo proyecto")
     - Mensaje (placeholder "Cuéntanos qué quieres construir…")
     - Casilla: "Acepto la política de privacidad"
     - Botón: "Enviar mensaje →"
5. **Pie** (ver arriba)

---

## 2. Estudio (estudio.html)

1. **Cabecera de página**
   - Arriba, en una fila: "(01) El Estudio" a la izquierda · "Sevilla — España" a la derecha
   - Titular de página: "EL ESTUDIO"
   - Entradilla: "Servicios de arquitectura e ingeniería, dentro de un enfoque integral, comprometidos con la calidad, el cumplimiento y la eficiencia."
2. **(02) Quiénes somos**
   - Título: "Empresa con sede en Sevilla y vocación internacional"
   - Dos columnas de texto:
     - "Con más de 20 años de experiencia, hemos concebido proyectos innovadores, contemporáneos y funcionales. Formamos un equipo interdisciplinar, dinámico y eficiente, integrado por arquitectos, arquitectos técnicos, ingenieros y diseñadores que aportan una visión global a cada proyecto."
     - "Contamos con herramientas de alta tecnología que nos permiten brindar el mejor servicio en términos de diseño, estructura y administración de proyectos. Utilizamos metodologías de trabajo colaborativo (Building Information Modeling) para concebir diseños arquitectónicos de mayor calidad y precisión."
   - Foto: "112 Granada" (proporción 898 × 560)
3. **(03) Cómo trabajamos**
   - Título: "Una visión global en cada proyecto"
   - Lista de 6 filas separadas por líneas finas. Cada fila: número · título · etiqueta · descripción.
     | Nº | Título | Etiqueta | Descripción |
     |----|--------|----------|-------------|
     | 01 | Más de 20 años | Experiencia | Proyectos innovadores, contemporáneos y funcionales. |
     | 02 | Equipo interdisciplinar | Equipo | Arquitectos, arquitectos técnicos, ingenieros y diseñadores con una visión global. |
     | 03 | Alta tecnología | Herramientas | Diseño, estructura y administración de proyectos con herramientas de alta tecnología. |
     | 04 | Building Information Modeling | Metodología | Trabajo colaborativo para concebir diseños de mayor calidad y precisión. |
     | 05 | Control de obra | Gestión | Programa de control y gestión administrativa con seguimiento diario de cada obra, compartido con el cliente. |
     | 06 | Alianzas estratégicas | Clientes | Relaciones sólidas y permanentes basadas en la calidad y en el cumplimiento de plazos y presupuestos. |
   - Foto: "I.E.S. Campo de Criptana"
4. **Cierre**
   - Frase grande: "Sus objetivos de negocio e imagen se convierten en estimulantes desafíos a nuestra creatividad."
   - Botón: "Hablemos de tu proyecto ↗" (a contacto.html)

---

## 3. Proyectos (proyectos.html)

1. **Cabecera de página**
   - Fila: "(04) Proyectos" · "10 obras"
   - Titular de página: "PROYECTOS"
   - Entradilla: "Obra seleccionada: equipamiento, educación y vivienda en Granada, Jaén, Sevilla, Cádiz y Ciudad Real."
2. **Filtros** (botones en fila, el activo relleno en negro):
   "Todos (10)" · "Educativo (3)" · "Residencial (3)" · "Equipamiento (3)" · "Institucional (1)"
3. **Rejilla de proyectos** (3 columnas a 1440 px; el 04 ocupa 2 columnas). Cada tarjeta: foto, número, nombre, "ciudad · tipología". Los marcados "solo texto" no tienen foto: son una celda con el nombre en grande (34 px, Inter Light).
   | Nº | Nombre | Ciudad · tipología | data-tipo | Foto |
   |----|--------|--------------------|-----------|------|
   | 01 | 112 Granada | Granada · Equipamiento | equipamiento | solo texto |
   | 02 | 32 viviendas en Puerto Real | Cádiz · Residencial | residencial | sí |
   | 03 | Centro Cívico en Puerto Real | Cádiz · Equipamiento | equipamiento | sí |
   | 04 | Viviendas en Luis Montoto | Sevilla · Rehabilitación | residencial | sí (ancha, 2 columnas) |
   | 05 | Rampa en el Colegio Aljarafe | Sevilla · Educativo | educativo | solo texto |
   | 06 | 112 Jaén | Jaén · Equipamiento | equipamiento | sí |
   | 07 | I.E.S. La Solana | Ciudad Real · Educativo | educativo | sí |
   | 08 | Instituto de Medicina Legal | Granada · Institucional | institucional | solo texto |
   | 09 | I.E.S. Campo de Criptana | Ciudad Real · Educativo | educativo | sí |
   | 10 | 20+20 viviendas en Camas | Sevilla · Residencial | residencial | sí |
   - Cada tarjeta enlaza a su ficha en proyectos/ (la 04 a proyectos/luis-montoto.html).
4. **Contador**: foto "Obras seleccionadas" + texto "Proyectos seleccionados" con el número "10" muy grande (Inter ExtraLight 98 px).
5. **(05) Índice — Todos los proyectos**
   - Tabla/lista con filas separadas por líneas: número · nombre · ciudad · tipología · →
   - Mismos 10 proyectos. Ciudades del índice que cambian respecto a la rejilla:
     02 "Puerto Real, Cádiz" · 03 "Puerto Real, Cádiz" · 04 "Sevilla" con tipología "Residencial · Rehabilitación" · 10 "Camas, Sevilla".

---

## 4. Contacto (contacto.html)

1. **Cabecera de página**
   - Etiqueta: "(06) Contacto"
   - Titular de página: "CONTACTO"
   - Entradilla: "C/ Industria, nº 3. Edificio Metropol 2 / 2ª planta, módulo 26. Parque PISA / Mairena del Aljarafe, Sevilla"
2. **Bloque principal** (dos columnas)
   - Izquierda:
     - Título "HABLEMOS DE TU PROYECTO" (72 px, mayúsculas)
     - Cita: "“Sus objetivos de negocio e imagen se convierten en estimulantes desafíos a nuestra creatividad.”"
     - Bloque "Estudio": la dirección de arriba
     - Bloque "Redes": Facebook · Twitter · Instagram
   - Derecha: el mismo formulario que la Home (Nombre *, Email *, Asunto, Mensaje, casilla de privacidad, "Enviar mensaje →").
3. **Plano de situación** (solo CSS, sin imágenes ni mapas externos)
   - Caja de 440 px de alto, fondo `#ecebe7`.
   - Retícula de líneas finas: verticales cada 136 px y horizontales cada 44 px, opacidad 0.1.
   - Dos ejes más marcados (una calle horizontal y una vertical).
   - Marcador: cuadrado/círculo negro de 22 px, con el texto al lado "Parque PISA / Mairena del Aljarafe, Sevilla".
   - Rótulo abajo: "Plano de situación — esquemático".

---

## 5. Ficha de proyecto (proyectos/luis-montoto.html)

1. Enlace arriba: "← Volver a proyectos" (12 px, subrayado; a ../proyectos.html)
2. Etiqueta: "Proyecto 04"
3. Título: "VIVIENDAS EN LUIS MONTOTO" (104 px, mayúsculas, Inter Light)
4. Bloque "Ficha del proyecto" (pares etiqueta / valor):
   - Ubicación — Sevilla
   - Tipología — Residencial · Rehabilitación
5. Foto grande (668 px de alto a 1440) con un pie de foto corto (nombre del proyecto y ciudad).

Las otras 9 fichas copian esta estructura cambiando número, nombre, ubicación y tipología con los datos de la tabla de Proyectos. No inventes descripciones: si una ficha necesita más texto, deja "[texto pendiente]".
