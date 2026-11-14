# Progress Tracker — Sitio Público

Estado vivo del proyecto. **Actualízalo al terminar cada tarea.** Es lo primero que se revisa para saber dónde se quedó el trabajo.

Leyenda: ⬜ pendiente · 🟨 en progreso · ✅ hecho

---

## Punto de partida (2026-11-13)

Hay dos maquetas en ramas separadas:

- `test/Ai-solution-v1` — landing de una sola página, datos fijos, Outfit + PT Sans (legado).
- `test/Ai-solution-v2` — **este estado**: 6 páginas con la arquitectura de `context/` (islas React + `lib/api.ts`), en modo maqueta (datos de `lib/mocks.ts` porque no hay `PUBLIC_API_URL`).

Lo de abajo describe la v2. Es una **maqueta por aprobar**, no el sitio final.

---

## Fase 0 — Fundaciones

- ✅ Astro 6 con `output: 'static'` explícito
- ✅ React (`@astrojs/react`), Tailwind v4, Iconify (`@iconify/react`), GSAP
- ✅ `global.css` con todos los tokens de `ui-tokens.md` y el sistema base
- ✅ `.env.example` con `PUBLIC_API_URL`
- ✅ `lib/types.ts` (`/home` confirmado; el resto provisional)
- ✅ `lib/api.ts` (cliente único, envoltura `{success,data}`, modo maqueta) + `lib/useApi.ts`
- ✅ Retirados `lib/wordpress.js` y `axios`
- ✅ `BaseLayout.astro`, `Header`, `Footer`, `PageHero`
- ✅ Primitivos: Icon, Skeleton, SectionError, Vacio (Button es la clase `.btn`)
- ✅ Momentos de `design-taste-frontend` en `public/assets/moments/`
- ⬜ `photoswipe` sigue instalado sin uso (la galería usa `<dialog>` nativo): retirar si se aprueba

## Fase 0.5 — Página en construcción (index temporal)

- ✅ Página "en construcción" compilada y **en producción**: https://colegiojesusromero.edu.mx/
- ✅ Fuente en rama `main` → `src/pages/construccion.astro` (commit `930d285`)
- ⬜ Relevo por el sitio nuevo cuando Inicio esté aprobado

## Fase 1 — Inicio (maqueta)

- ✅ Plan con `design-taste-frontend` (tipo `service`; hero split; momentos picture-develops y word-highlight)
- ✅ `index.astro` (cáscara estática + SEO)
- ✅ Hero, PorQueElegir, Valores, Banners, VideoSection (3 estados; video oculto si vacío)
- ✅ Entrada del hero con GSAP (`matchMedia`, reduced-motion)
- ✅ Gate de `design-taste-frontend`: **`GATE: PASS`** (corrida 5; 24 → 5 → 1 → rearmado → 1 → 0). Últimos arreglos: alto del pie y tamaño del enunciado de `#colegio`. 4 waivers en `.taste-skill/waivers.json`
- ✅ `copy-lint` 0 FAIL / 0 WARN; detector de `impeccable` 0 hallazgos; `astro check` 0 errores
- ⬜ **Validación end-to-end contra `/home` real** (falta `PUBLIC_API_URL`)
- ⬜ Aprobación del diseño

## Fase 2 — Páginas restantes (maqueta, verificación ligera)

- 🟨 Nosotros — maquetada; forma de datos provisional; sin nombres ni fotos de personal
- 🟨 Servicios — maquetada; forma de datos provisional; contenido de ejemplo
- 🟨 Instalaciones — maquetada con las 12 fotos reales; forma de datos provisional
- 🟨 Contacto — maquetada con datos reales; forma de datos provisional

Verificadas con `copy-lint` y capturas a 1440 y 390. **No** pasaron por el gate completo.

## Fase 3 — Inscripciones

- ✅ Formulario + validación en cliente (errores bajo cada campo, foco al primero)
- 🟨 POST: en modo maqueta el envío es **simulado** (no manda nada). Contrato real `TODO(backend)`
- ✅ Estados de envío: idle / enviando / éxito / error

## Fase 4 — Pulido y publicación

- 🟨 Navegación coherente (cabecera con estado activo, menú móvil, pie)
- 🟨 SEO por página (title, description, Open Graph; falta `og-image` propia y `site` en `astro.config.mjs`)
- ⬜ Accesibilidad: revisión manual con teclado y lector de pantalla
- ⬜ Rendimiento / CLS medido
- ⬜ Build de producción + publicación de `dist/`

---

## Bitácora de decisiones

_Una línea por decisión, con fecha._

- 2026-11-13 — El código actual de `src/` se declara **legado**; se reemplaza siguiendo `build-plan.md`, no se extiende.
- 2026-11-13 — Se adopta la skill `design-taste-frontend` para plan de página, copy, composición, movimiento y verificación. Precedencias frente a la marca en `ui-rules.md`.
- 2026-11-13 — Animación: se eliminan los reveals con scroll por sección/tarjeta; quedan entrada del hero, bucles de marca y 1–2 momentos por página.
- 2026-11-13 — Nombres de skills corregidos a los reales: `gsap-core` (antes "gsap-skills") y `emil-design-eng` (antes "emilkowalski").
- 2026-11-13 — La página "en construcción" ya está en producción (colegiojesusromero.edu.mx); Fase 0.5 cerrada salvo el relevo.
- 2026-11-13 — Maqueta v2 en `test/Ai-solution-v2`. Tipo de página para `design-taste-frontend`: **`service`** (`place` exige fotos cuadradas y sin bucles).
- 2026-11-13 — Islas bajo el pliegue con `client:idle` en lugar de `client:visible` (una sola petición compartida; sin skeletons al hacer scroll).
- 2026-11-13 — El sistema visual vive en clases de componente de `global.css` (`.btn`, `.sec`, `.wrap`…) sobre tokens; Tailwind aporta `@theme` y el reset.
- 2026-11-13 — La `<section>` es estática y la isla va dentro; una isla vacía oculta su sección con `[data-vacio]`.
- 2026-11-13 — El panel admin es Laravel + Inertia + MUI; se quitaron las menciones a Filament.

## Bloqueos actuales

_Lo que impide avanzar (normalmente `TODO(backend)`)._

- Rutas y forma de datos de Nosotros / Servicios / Instalaciones / Contacto.
- Forma del slot `video` de Inicio.
- Contrato del POST de preinscripción y respuesta con el PDF.
- Mecanismo de publicación de `dist/` y CORS de producción.
- Valor de `PUBLIC_API_URL` (desarrollo y producción): sin él todo corre con datos de ejemplo.
- Fotos que faltan: retratos de directivos y docentes, fachada, alumnos en clase, talleres en curso.
- Textos reales de Nosotros y Servicios (hoy son de ejemplo en `lib/mocks.ts`).

## Decisiones abiertas

- ¿Qué maqueta se continúa: v1 o v2?
- `MascotaInfo`, `PromoModal` y el formulario de contacto de la v1 no existen en la v2 (sin equivalente en la API).
- ¿Se retira `photoswipe`?
- El botón "Solicitar un recorrido" abre un `mailto:` (igual que la página en producción). ¿Se queda así o lleva a un formulario?
