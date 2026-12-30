# UI Rules — Sitio Público

Cómo se ve y se siente el sitio. Estas reglas, junto con `ui-tokens.md`, definen el estándar visual. Antes de maquetar una página, **abre la skill `design-taste-frontend`**; para componentes y estados, **`interface-design`**; antes de animar, **`gsap-core`**; para el feel, **`emil-design-eng`**; para cerrar, **`impeccable`**.

---

## Principios

1. **Amable e infantil, pero institucional.** Es una escuela primaria: cálido, cercano y con personalidad (mascota Leo, formas redondeadas, animaciones suaves), sin perder la seriedad que da confianza a las familias. Azul de marca = institución; dorado = calidez y acción.
2. **La acción siempre clara.** En cada página, el siguiente paso (agendar cita, inscribir, contactar) es visible y usa el acento dorado.
3. **Contenido primero.** La animación y el estilo realzan; nunca estorban ni retrasan la lectura.
4. **Consistencia sobre novedad.** Iguala patrones del `ui-registry.md` antes de inventar. Un sitio coherente se siente más profesional que uno lleno de ideas sueltas.
5. **Nada roto en pantalla.** Datos vacíos se ocultan con elegancia (ver `code-standards.md`).

---

## Lenguaje visual JRF

- **Formas muy redondeadas** (16–24px). Tarjetas, botones, badges: nada de esquinas duras.
- **Botones con sombra sólida inferior** (`0 5px 0 <tono oscuro>`), que se levantan en hover (`translateY(-2px)`). Ver el patrón en `ui-tokens.md`.
- **Franja diagonal azul/dorado de "obra"** como acento de marca (ver `ui-tokens.md`).
- **Mascota Leo** (`src/assets/img/mascota.png`) como recurso de calidez/ilustración; el **logo** (`ui/Logo`, heráldico) en cabecera y el **escudo** (`ui/Escudo`, sello con Leo) en hero y pie; ambos desde la API.
- **Animaciones suaves**: flotación (mascota), giro lento (engranajes), desplazamiento de la franja. Sutiles, en bucle, y **siempre** con `prefers-reduced-motion`. Orquesta vía `gsap-core`.
  - _Decisión del cliente (2026-11-14, rama `feat/layout-base`):_ se restauran las animaciones de v1 —
    resplandores, puntos, arcos y escudo flotando en el hero, flotado de Leo y vaivén de la burbuja—
    y **no** se pone botón de pausa: son sutiles y no estorban la interfaz. Esto **sustituye** la
    regla anterior "todo bucle de más de 5 s lleva botón de pausa". Reduced-motion las apaga todas.
- **Sin gradientes agresivos.** Se permiten fondos muy suaves (ej. `azul-suave → gris`).
- **Emojis: permitidos.** La API los sirve como ícono en `por_que_elegir.beneficios[]`; el componente `ui/Icon` los renderiza tal cual (emoji vs Iconify según `":"`, ver `architecture.md`).
- **Español de México** en todo el contenido de interfaz.

## Color (resumen operativo)

- **Azul = estructura/marca; dorado = acción/realce.** Ver roles en `ui-tokens.md`.
- CTA primario: fondo `dorado`, hover `dorado-oscuro`, texto `azul-oscuro`/blanco según contraste.
- Secciones alternas: blanco ↔ `azul-suave` para ritmo visual.
- Contraste **AA** obligatorio en texto. Verifica combinaciones críticas (texto sobre dorado, texto sobre azul).
- **Solo tokens.** Cero hex sueltos.

## Layout y responsive

- **Móvil primero.** Diseña la columna angosta y expande.
- Contenedor centrado (~`max-w-6xl`), padding lateral `px-4 md:px-8`.
- Ritmo vertical generoso entre secciones (`py-16` → `py-24/32`).
- Grids: 1 columna en móvil → 2/3/4 según contenido (beneficios y valores suelen ir a 2 en tablet, 4 en desktop).
- Header fijo o sticky con navegación a las seis páginas; footer con contacto y enlaces.

## Tipografía

- Un solo `h1` por página (estático, en la cáscara, para SEO).
- Jerarquía clara: `etiqueta` → `titulo` (h2) → `subtitulo` → contenido.
- Interlineado holgado en cuerpo; medida de línea legible (no líneas larguísimas en desktop).

## Estados (siempre presentes)

- **Cargando:** `Skeleton` con la forma aproximada de la sección (evita saltos de layout). No spinners genéricos a pantalla completa por sección.
- **Error:** `SectionError` discreto y local; el resto de la página funciona. Tono amable, sin tecnicismos.
- **Vacío:** oculta la sección completa (incluida su etiqueta/título). El usuario no debe ver huecos.

## Imágenes y media

- URLs de Cloudinary ya vienen optimizadas (`q_auto,f_auto`). Úsalas directo.
- `alt` real cuando la API lo da; decorativas con `alt=""`.
- Reserva el espacio (aspect-ratio) para evitar CLS al cargar.
- Video: soporta archivo Cloudinary **y** embed (YouTube/Vimeo). Si el slot viene vacío, no renderices el bloque. Autoplay solo silenciado y respetando reduced-motion.

## Iconos

- `ui/Icon` decide emoji vs Iconify por presencia de `":"`. No dupliques esa lógica.
- Tamaño y color de ícono desde tokens; los de acento en `dorado`, los estructurales en `azul`.

---

## Animación

**Toda animación pasa por `gsap-core`. El feel de las interacciones, por `emil-design-eng`.**

- **Propósito, no adorno.** Anima para guiar la atención (reveal al hacer scroll, énfasis en el CTA), no por moverse.
- **Sutil y rápido.** Duraciones cortas, easing natural. Nada que haga esperar al usuario.
- **`prefers-reduced-motion` obligatorio:** si está activo, reduce a fundidos mínimos o desactiva. El contenido nunca queda oculto esperando una animación.
- **Entrada del hero:** cada hero entra **una vez** al cargar.
- **Entrada de sección (v1):** la sección de la mascota conserva su entrada única al llegar (figura, contenido, tarjetas, burbuja). Es decisión del cliente; no se extiende a las demás secciones sin pedirlo.
- **Transición hero → fotos (momento ligado al scroll):** el contenido del hero se aleja y atenúa; cada foto de la galería se abre desde una ventana pequeña (`clip-path`) con parallax interno. Vive solo en esas dos secciones.
- **Uno o dos "momentos" por página** (dos en páginas largas), cada uno dentro de su propia sección. Son lo único que puede moverse por el scroll.
- **Sin fade-in al hacer scroll** en cada sección ni en cada tarjeta/fila; sin parallax en texto; sin scroll-jacking. _(Cambio del 2026-11-13 al adoptar `design-taste-frontend`: antes se pedían reveals con ScrollTrigger y stagger en grids.)_
- **Micro-interacciones** (dominio de `emil-design-eng`): tarjeta enlazada sube 2px, foto hace zoom 1.02–1.03 dentro de su marco, botones se levantan en hover y se hunden al presionar, subrayados que se dibujan. Sin tilt, carruseles automáticos ni pestañas con temporizador. Deben sentirse físicas, no bruscas.
- Limpia timelines/ScrollTriggers al desmontar la isla.

---

## Accesibilidad

- `<html lang="es">`, headings jerárquicos, un `h1` por página.
- Foco visible en todo lo interactivo; navegación completa por teclado.
- `alt` correcto; `aria-*` donde el patrón lo pida (menús, diálogos, etc.).
- Contraste AA. Área táctil cómoda en móvil (mín. ~44px).
- Respeta `prefers-reduced-motion`.

---

## Cuándo entra cada skill

| Fase | Skill | Qué resuelve |
| --- | --- | --- |
| **Planear** la página | `design-taste-frontend` | Tipo de página, copy, fotografías, secciones por pantalla, composición |
| **Diseñar** componentes y estados | `interface-design` | Jerarquía, estados (skeleton/error), formulario, consistencia de tokens |
| **Animar** entradas y scroll | `gsap-core` | Timelines, ScrollTrigger, stagger, reduced-motion |
| **Pulir** cómo se siente | `emil-design-eng` | Micro-interacciones, hovers, transiciones, "feel" |
| **Verificar** en navegador | `design-taste-frontend` | `copy-lint`, `consistency`, `check`, `perf` y `gate` sobre `dist/` |
| **Cerrar** la sección | `impeccable` | Limpieza y precisión final; barra de calidad |

Orden por página: planear → diseñar → construir → animar → pulir → verificar → cerrar. No saltes fases; cada skill define sus propias reglas, así que ábrela cuando corresponda.

---

## `design-taste-frontend` vs. este contexto: qué gana

La skill trae reglas pensadas para sitios nuevos sin marca. Aquí la marca, los datos y la arquitectura ya están decididos. Regla general: **marca, datos reales y arquitectura → gana el contexto; composición, copy, fotografía, movimiento y verificación → gana la skill.**

| Tema | La skill pide | En este proyecto |
| --- | --- | --- |
| Paleta y tipografía | Repartirlas (`start.mjs deal`) | **Contexto.** Paleta de `ui-tokens.md`, Baloo 2 + Nunito. Se pasan con `start.mjs brand` |
| Radios | Fotos cuadradas en sitios tipo "place" | **Contexto.** Formas muy redondeadas (16–24px) |
| Botones | Un solo estilo, repartido | **Contexto.** Botón con sombra sólida inferior; par dorado/azul |
| Bucles de marca | Sin bucles fuera de sitios "tech" | **Contexto.** Flotación de Leo, escudo y fondo del hero se conservan, sin botón de pausa (decisión del cliente) y con reduced-motion |
| Dirección, C.P., teléfono | Sin número, C.P. ni teléfono real | **Contexto.** Son datos reales del colegio (`project-overview.md`) y la página de Contacto los necesita |
| Textos y fotos | Escribir todo el copy antes; nada inventado | **Skill** para la cáscara estática. El contenido dinámico lo escribe el admin y llega por API: no se inventa ni se reescribe |
| Pies de foto | Ninguno bajo imágenes | **Skill**, salvo `titulo`/`descripcion` que la API sirva para un `MediaItem` (se muestran si no vienen vacíos) |
| Fotografías | Reales; stand-ins listados | **Skill.** Fotos reales del colegio (`src/assets/img/`, Cloudinary). Nunca stock presentado como el colegio |
| Una sección por pantalla, bordes iguales | Sí | **Skill** |
| Reveals con scroll | Prohibidos en cada sección/tarjeta | **Skill** (ver §Animación) |
| Hover y press | Capa de movimiento de la skill | **Skill**, implementada con tokens propios |
| Emojis como ícono | Íconos reales a color | **Contexto.** La API sirve emojis en `beneficios[]` |
| Violeta/lavanda | Nunca | **Skill** (la paleta tampoco lo tiene) |

Cada FAIL del gate que caiga en una fila "Contexto" se registra en `.taste-skill/waivers.json` con esta tabla como razón. No se edita el kit ni se esconde nada al checker.

> **Tipo de página para la skill:** pendiente de fijar al planear Inicio (candidatos: `place`, porque las familias visitan el colegio y las fotos de instalaciones mandan; o `service`). Anota la decisión en la bitácora de `progress-tracker.md`.
