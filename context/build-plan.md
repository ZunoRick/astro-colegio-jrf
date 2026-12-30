# Build Plan — Sitio Público

Plan por fases. Principio rector: **construye una sección real de punta a punta antes de expandir el patrón.** No maquetes las seis páginas a la vez; valida el ciclo completo con Inicio y luego replica.

---

> **Rama `feat/layout-base` (2026-11-14):** la versión efectiva se construye por fases con el **diseño de
> `test/Ai-solution-v1`**. Fase 1 de esa rama = layout (Header/Footer) → Hero + galería + banners → sección
> de la mascota. Estado detallado en `progress-tracker.md` §Versión efectiva.

## Fase 0 — Fundaciones

> El repo ya tiene un scaffold de Astro 6 con Tailwind v4 y GSAP, pero con código de **legado**
> (ver `ui-registry.md` §Legado). La Fase 0 parte de ahí: completa lo que falta y retira lo viejo.

- [x] Scaffold de Astro con Tailwind v4 y GSAP (ya existe).
- [ ] Declarar `output: 'static'` explícito en `astro.config.mjs`.
- [x] Integrar React (`@astrojs/react`) e Iconify. _(hecho en `test/Ai-solution-v2`; el detalle por tarea está en `progress-tracker.md`)_
- [ ] `src/styles/global.css`: la paleta ya coincide; **faltan** tipografía (Baloo 2 + Nunito en lugar de Outfit + PT Sans), radios y sombras de `ui-tokens.md`. Quitar hex sueltos y utilidades de legado.
- [x] `.env` / `.env.example` con `PUBLIC_API_URL` _(en `feat/layout-base`; `.env.example` lleva la URL provisional del backend de pruebas)_.
- [ ] Retirar `src/lib/wordpress.js` y la dependencia `axios`.
- [ ] Copiar el kit de `design-taste-frontend` a `public/assets/` y armar el gate.
- [ ] `lib/types.ts` — interfaces de `/home` (forma confirmada en `architecture.md`).
- [x] `lib/api.ts` — cliente único con envoltura `{success,data}` _(en `feat/layout-base`: `getInicio()` y `getContacto()`)_.
- [x] `BaseLayout.astro` — `<html lang="es-MX">`, `<head>` con SEO estático, `Header`, `Footer` _(en `feat/layout-base`)_.
- [ ] Primitivos base: `ui/Icon`, `ui/Skeleton`, `ui/SectionError`, `ui/Button`.

## Fase 0.5 — Página "en construcción" (index temporal)

**Hecha y en producción:** https://colegiojesusromero.edu.mx/ (fuente: rama `main`, `src/pages/construccion.astro`, commit `930d285`). Landing temporal mientras se construye el sitio real. **Estática pura**, sin API. Se sustituye por Inicio cuando esté listo; sus tokens y activos ya quedan para el resto del sitio. No hay que reconstruirla: solo conservarla publicada hasta el relevo.

- [x] Página con el diseño de marca (Baloo 2/Nunito, escudo, mascota Leo, franja de obra, botón con sombra sólida).
- [x] Activos: `src/assets/img/escudo.webp` y `src/assets/img/mascota-obra.png` (este último solo en `main`; tráelo con `git show main:src/assets/img/mascota-obra.png` cuando una rama lo necesite).
- [x] CTAs reales: correo (recorrido), teléfono, Facebook. Badge de "Inscripciones abiertas".
- [x] Animaciones (flotación/giro/franja) con `prefers-reduced-motion`.
- [x] **No** listar las secciones futuras del sitio.
- [x] Textos con **1988** como año de fundación.
- [ ] Relevo: cuando Inicio esté aprobado, publicar el sitio nuevo en su lugar.

## Fase 1 — Inicio como slice de validación (endpoint confirmado)

Objetivo: cerrar el ciclo completo con datos reales antes de escalar.

- [x] `src/pages/index.astro` — cáscara estática (SEO, `<h1>`, header, footer) _(en `feat/layout-base`)_.
- [ ] `Hero` (`client:load`) con sus **3 estados** y una animación GSAP simple (reduced-motion ok).
- [ ] Validar contra la API real `/home`: fetch tipado → estados → render → animación → `astro build`.
- [ ] Si el ciclo completo funciona, replicar el patrón en el resto de Inicio:
  - [ ] `Banners` (`client:visible`) — `enlace===""` → no clickeable.
  - [ ] `PorQueElegir` (`client:visible`) — grid de `beneficios` (ícono = emoji), CTA si `cta_texto!==""`.
  - [ ] `Valores` (`client:visible`) — grid de `items` (ícono = Iconify).
  - [ ] `VideoSection` (`client:visible`) — oculta si `video === []`.
- [ ] Plan de la página con `design-taste-frontend` **antes** de maquetar (tipo de página, copy, fotografías, pantallas).
- [ ] Pasada de componentes (`interface-design`), animación (`gsap-core`), feel (`emil-design-eng`), gate (`design-taste-frontend`), cierre (`impeccable`).
- [ ] Retirar los componentes de legado que Inicio sustituye (ver `ui-registry.md` §Legado).
- [ ] Registrar componentes y actualizar el tracker.

## Fase 2 — Páginas restantes (mismo patrón)

Para cada una: confirmar endpoint y forma con backend → tipos → método de API → página → islas → skills → registro. (Ver "patrón por página" en `architecture.md`.)

- [x] **Nosotros** (`/nosotros`) — historia, misión, visión y personal desde `/api/contenido/nosotros`.
- [x] **Nuestros Servicios** (`/servicios`) — clases, extraescolares y comedor desde `/api/contenido/servicios`.
- [x] **Instalaciones** (`/instalaciones`) — galería de imágenes desde `/api/contenido/instalaciones` (sin video todavía).
- [x] **Contacto** (`/contacto`) — datos desde `/api/contenido/contacto`, mapa y formulario (POST `/api/contacto`).

## Fase 3 — Inscripciones (formulario → PDF)

- [x] **Inscripciones** (`/inscripciones`) — formulario de preinscripción.
  - [x] Validación en cliente antes de enviar.
  - [x] POST a `/api/preinscripciones`; **el PDF lo genera Laravel** (dompdf). El sitio descarga el PDF (base64) o lo manda por correo.
  - [x] Estados de envío: idle / enviando / éxito (con descarga) / error.
  - [x] Contrato del POST confirmado (ver `architecture.md`).

## Fase 4 — Pulido global y publicación

- [ ] Navegación coherente entre páginas (header/footer, estados activos).
- [ ] SEO por página (title, meta description, Open Graph, favicon, og-image).
- [ ] Revisión de accesibilidad (headings, foco, teclado, contraste, reduced-motion).
- [ ] Rendimiento (imágenes con aspect-ratio, hidratación mínima, sin CLS).
- [ ] `PUBLIC_API_URL` de producción; verificar CORS.
- [ ] `astro build` limpio → publicar `dist/` según el flujo del proyecto.

---

## Pendientes de confirmar con backend (`TODO(backend)`)

1. ~~Rutas de Nosotros, Servicios e Instalaciones~~ — **resuelto** (`/api/contenido/<pagina>`).
2. ~~Forma de la data de Nosotros, Servicios e Instalaciones~~ — **resuelto** (ver `lib/types.ts`).
3. ~~Forma del slot `video`~~ — **resuelto (2026-11-14):** `{id, url, titulo, descripcion}` con MP4 de Cloudinary. Variantes móvil/escritorio/póster las deriva el sitio (`lib/media.ts`).
3b. ~~Endpoint de testimonios~~ — **resuelto** (`/api/testimonios`). Falta definir el tratamiento del correo.
4. ~~Contrato del POST de preinscripción~~ — **resuelto** (ver `architecture.md`).
5. Mecanismo de publicación de `dist/` (git + `git pull` o subida directa). **CORS de producción pendiente de configurar.**
