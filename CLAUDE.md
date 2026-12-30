# CLAUDE.md

Instrucciones raíz para el agente de IA que construye el **Sitio Público** de la Plataforma Escolar (Astro). Léelo completo al inicio de **cada** sesión, antes de escribir una sola línea de código.

Este proyecto es **independiente** del backend Laravel. Vive en su propio repositorio, se compila por separado y **solo consume la API JSON de Laravel** — nunca toca la base de datos ni comparte código con el panel.

---

## Qué es este proyecto

Sitio web público de una escuela primaria, construido con **Astro**. Presenta la escuela y capta prospectos. Se compone de varias **páginas**, y **cada página tiene su propio contenido dinámico** que el administrador edita desde el panel de Laravel y que este sitio obtiene por API.

Páginas del sitio:

| Página | Ruta | Contenido dinámico |
| --- | --- | --- |
| Inicio | `/` | hero, video, banners, por_que_elegir, valores |
| Nosotros | `/nosotros` | directivos y profesores |
| Nuestros Servicios | `/servicios` | clases, talleres, after class |
| Inscripciones | `/inscripciones` | formulario de preinscripción → PDF (lo genera el backend) |
| Instalaciones | `/instalaciones` | galerías de imagen y video |
| Contacto | `/contacto` | correo, teléfono, dirección, mapa |

> El contenido lo administra una persona **no técnica**. Esa restricción manda: el contenido se
> obtiene **en el cliente** (no en build) para que sus cambios se vean sin que un dev reconstruya
> y vuelva a subir el sitio. Ver `context/architecture.md` §Renderizado.

**Marca:** Colegio Jesús Romero Flores, primaria en CDMX **fundada en 1988** (Acuerdo N.º 881963).
Tono amable e infantil pero institucional; tipografía Baloo 2 (marca) + Nunito (texto); mascota Leo.
Identidad, datos reales y activos en `context/project-overview.md`; estilo en `context/ui-tokens.md`
y `context/ui-rules.md`. **Español de México** en todo.

**Sobre el panel admin:** el backend usa Laravel + Inertia + **MUI (kit Minimal, minimals.cc)**.
En este sitio público **no** se usa MUI: se mantiene **Astro + Tailwind** y la cohesión de marca se
logra **compartiendo tokens** (paleta/radios/tipografía), no componentes.

**Página temporal (en producción):** la página de "sitio en construcción" ya está compilada y
publicada en **https://colegiojesusromero.edu.mx/**. Es la landing vigente hasta que Inicio esté
listo. Su fuente vive en la rama `main` (`src/pages/construccion.astro`), no en las ramas de
maqueta. Es la **referencia viva de la marca** (Baloo 2 + Nunito, franja de obra, botón con sombra
sólida, Leo). Ver `context/build-plan.md` (Fase 0.5).

---

## Estado real del repo (léelo antes de tocar código)

Depende de la rama:

- **`main`** — página "en construcción" publicada + restos de la integración con WordPress.
- **`test/Ai-solution-v1`** — maqueta anterior (**legado**): landing de una sola página, componentes
  `.astro` con datos fijos, Outfit + PT Sans, `src/lib/wordpress.js`. **No es referencia de patrones.**
- **`test/Ai-solution-v2`** — maqueta que **sí** sigue este contexto: 6 páginas, islas React,
  `lib/api.ts` con modo maqueta (datos de `lib/mocks.ts` mientras no haya `PUBLIC_API_URL`).
- **`feat/layout-base`** — **versión efectiva** (nació de `main`, 2026-11-14; su trabajo ya está en `main` y la rama ya no existe). Decisión del
  cliente: el **diseño visual de referencia es el de `test/Ai-solution-v1`** (Outfit + PT Sans, escudo en
  el hero, mascota, animaciones suaves de v1); la **arquitectura sigue siendo la de `context/`** (cliente
  único `lib/api.ts`, `PUBLIC_API_URL`, contenido en cliente, tres estados). Se desarrolla **por fases**;
  ver `context/progress-tracker.md` §Versión efectiva.

Reglas:

- La arquitectura vigente es la de `context/`. El legado se **reemplaza**, no se extiende.
- No copies patrones **de datos** del legado (fetch con Axios, textos fijos). El **aspecto** de v1 sí se
  conserva en `feat/layout-base` por decisión del cliente (incluidas sus fuentes y animaciones).
- En la v2, los datos de `lib/mocks.ts` son de **ejemplo**: no los trates como contenido real.
- Componentes y clases ya construidos: `context/ui-registry.md`. Estado por tarea: `context/progress-tracker.md`.

---

## Orden de lectura del contexto

Lee estos archivos en este orden antes de trabajar. Son la **fuente de verdad**: si algo del código contradice al contexto, gana el contexto (o se actualiza el contexto de forma explícita).

1. `context/project-overview.md` — qué es, para quién, alcance y decisiones clave.
2. `context/architecture.md` — carpetas, estrategia de renderizado, patrón por página, API, despliegue.
3. `context/code-standards.md` — TypeScript, estados, nombres, commits.
4. `context/library-docs.md` — Astro, React (islas), Tailwind v4, GSAP, Iconify, y **las skills**.
5. `context/ui-tokens.md` — **paleta de color oficial**, tipografía, espaciado, radios, sombras.
6. `context/ui-rules.md` — principios de diseño, animación, accesibilidad y **cuándo usar cada skill**.
7. `context/ui-registry.md` — componentes ya construidos (igualar antes de inventar).
8. `context/build-plan.md` — plan por fases y el primer slice de validación.
9. `context/progress-tracker.md` — estado actual; actualízalo al terminar cada tarea.

---

## Skills obligatorias

El agente **debe** apoyarse en estas skills. No son opcionales: son el estándar de calidad del sitio. Consulta la skill correspondiente **antes** de diseñar o animar, no después.

Los nombres de abajo son los **nombres reales de invocación** (los del proyecto están fijados en
`skills-lock.json`; `emil-design-eng` e `impeccable` son skills globales del usuario).

- **`design-taste-frontend`** ("taste") — dirección visual del sitio como **sitio de marketing**: plan de la página por pantallas, copy, fotografías reales, composición de secciones, capa de hover y **verificación en navegador** (`copy-lint`, `consistency`, `check`, `gate`). Úsala al planear y al verificar cada página.
- **`interface-design`** — decisiones de interfaz a nivel de componente: jerarquía, estados, consistencia de tokens. Úsala al diseñar los primitivos (`ui/`), el formulario de Inscripciones y los estados de cada isla.
- **`gsap-core`** — todas las animaciones con GSAP: timelines, entrada del hero, `matchMedia`/reduced-motion. Úsala siempre que animes algo.
- **`emil-design-eng`** — micro-interacciones y "feel": transiciones, hovers, press, foco. Úsala para pulir cómo se siente cada interacción.
- **`impeccable`** — barra de calidad y ejecución: sin cabos sueltos. Úsala como pasada final de cada sección antes de darla por hecha.
- **`astro`** — apoyo para CLI, estructura y configuración de Astro.

Cada skill define su propio alcance: ábrela y síguela. En `context/ui-rules.md` está el detalle de en qué momento entra cada una **y qué gana cuando `design-taste-frontend` choca con el contexto** (marca, datos reales y arquitectura los manda el contexto).

---

## Cómo trabaja el agente

1. **Lee el contexto** (arriba) al iniciar sesión.
2. **Revisa `ui-registry.md`** antes de crear un componente. Si ya existe uno similar, iguala su patrón; no inventes uno nuevo.
3. **Sigue `build-plan.md`**: una sección/página real de punta a punta antes de expandir el patrón.
4. **Aplica las skills** en el momento correcto (plan de página → `design-taste-frontend`; componentes y estados → `interface-design`; animación → `gsap-core` + `emil-design-eng`; verificación → gate de `design-taste-frontend`; cierre → `impeccable`).
5. **Actualiza** `progress-tracker.md` y `ui-registry.md` al terminar.
6. Ante ambigüedad de datos (endpoint o forma de un slot aún sin confirmar), **pregunta o marca `TODO(backend)`**; no inventes la forma de la respuesta.

---

## Restricciones duras (no negociables)

- **Salida estática.** `astro build` genera `dist/` en local. **No hay Node en el servidor.**
- **Contenido en cliente**, no en build (autonomía del admin no técnico).
- **Un solo lugar para el fetch**: el cliente `lib/api.ts`. Nada de `fetch()` sueltos por el árbol.
- **Sin secretos en el cliente.** La API pública es de solo lectura; no metas tokens.
- **Nombres de dominio en español** (coinciden con la API: `titulo`, `descripcion`, `beneficios`…). El código de infraestructura puede ir en inglés.
- **Paleta oficial**: usa **solo** los tokens de `ui-tokens.md`. Nada de colores sueltos hex en el JSX/CSS.
- **`prefers-reduced-motion`**: toda animación debe respetarlo.
- Cada isla dinámica maneja sus **tres estados**: cargando / error / vacío-o-datos.

---

## Reglas de oro

- El contexto es la verdad. Si te desvías, primero actualiza el contexto.
- Iguala patrones existentes antes de crear nuevos.
- Nada de `undefined`, comillas vacías ni campos crudos en pantalla: si un dato viene vacío, se oculta con elegancia.
- Si un array de una sección viene vacío, **oculta la sección completa**.
- Compila (`astro build`) antes de dar por terminada cualquier sección.
