# Progress Tracker — Sitio Público

Estado vivo del proyecto. **Actualízalo al terminar cada tarea.** Es lo primero que se revisa para saber dónde se quedó el trabajo.

Leyenda: ⬜ pendiente · 🟨 en progreso · ✅ hecho

---

## Versión efectiva — rama `feat/layout-base` (desde 2026-11-14)

Decisión del cliente: de las maquetas se eligió **`test/Ai-solution-v1` como referencia de diseño** (Outfit + PT Sans, escudo en el hero, mascota, animaciones de v1). Se desarrolla **por fases** sobre la arquitectura de `context/` (cliente único `lib/api.ts`, `PUBLIC_API_URL`, contenido en cliente). Esta rama es la que se continúa; v2 queda como referencia de arquitectura.

### Fase 1 — Layout + Inicio (en curso)

- ✅ `.env` / `.env.example` con `PUBLIC_API_URL=https://deeppink-seal-392113.hostingersite.com` (provisional; ver Bloqueos)
- ✅ `lib/api.ts` (`getContacto`, `getInicio` deduplicado), `lib/types.ts`, `lib/colegio.ts`, `env.d.ts`
- ✅ `BaseLayout`, `Header` (sticky, activo, menú móvil), `Footer` (contacto desde `/api/contenido/contacto`)
- ✅ Hero (diseño v1 con escudo, cifras de `historia.estadisticas`, animaciones de v1 sin botón de pausa)
- ✅ `HeroGaleria`: fotos de `hero[]` debajo del hero, transición ligada al scroll (clip-path + parallax)
- ✅ `BannerModal`: banners de `inicio`, diseño v1, se abre en cada carga
- ✅ `PorQueElegir` (sección de la mascota): `por_que_elegir`, flotado de Leo y burbuja de v1
- ✅ Valores / Pilares (`Valores.astro`, íconos con `iconify-icon`; emoji si no hay ":")
- ✅ Video de recorrido (ancho completo, 16:9 con tope de 78 vh) (`VideoRecorrido.astro`): variantes móvil/escritorio/póster derivadas en `lib/media.ts`, carga diferida con IntersectionObserver, sin autoplay con reduced-motion/ahorro de datos. Falta verificar en navegador (Network a 390/1440)
- ✅ Historia (`Historia.astro`) y galería del colegio (`GaleriaColegio.astro`, visor con **PhotoSwipe**: gestos, pellizco, zoom, teclado; proporciones medidas con miniatura de 120 px)
- 🟨 Testimonios (**sección habilitada** 2026-12-17) (`Testimonios.astro`): slides con scroll-snap + modal con formulario (nombre, correo, estrellas, opinión). Conectada a la API (`GET/POST /api/testimonios`; POST: `nombre, email, comentario, puntuacion`, queda pendiente de aprobación; 422 por campo, 429 5/min). Sin aprobados la sección muestra mensaje de vacío ("Aún no hay opiniones publicadas") + CTA; error de carga muestra aviso.
- ✅ Toast global reutilizable (`lib/toast.ts` + `#toaster` en `BaseLayout`): `mostrarToast(msg, {tipo})` para Contacto y Preinscripción
- ✅ Página 404 (`pages/404.astro`) + `public/.htaccess` (`ErrorDocument`). Falta comprobar en el hosting real
- ⬜ Gate completo de `design-taste-frontend`, pasada de `impeccable` y registro de waivers (solo se verificó con capturas a 1440 y 390)
- ⬜ Prueba real en móvil del menú, del modal con varios banners y del cierre animado del modal
- ✅ Inscripciones (`/inscripciones`): campos del formulario anterior del colegio (2026-12-10). Probado en Brave con API falsa (422/429, `pdf` null, correo) y de extremo a extremo con Laravel local (201, PDF descargado, correo aceptado). `copy-lint` 0/0
- ✅ Aviso de privacidad (`/aviso-de-privacidad`, versión 2026-12, enlace en el pie) + casilla de consentimiento (`acepta_aviso`). CURP única por ciclo (422 en `alumno.curp`). Probado de extremo a extremo con Laravel local
- 🟨 Inscripciones, pendiente: **revisión legal del aviso (BORRADOR) antes de producción**, confirmar razón social en el panel, gate completo y pasada de `impeccable`, prueba en móvil real
- ✅ Contacto: formulario (`FormContacto`, POST `/api/contacto`, solo envía correo; honeypot `sitio_web`; 422/429/502) junto a datos y mapa
- ⬜ Contacto, pendiente: enlazar el aviso de privacidad en el formulario (hoy no lo enlaza) y probarlo de extremo a extremo con Laravel local
- 🟨 Logo y escudo desde la API (2026-12-28): `ui/Logo` (heráldico: Header, construccion) y `ui/Escudo` (sello con Leo: Hero, Historia, Footer, Nosotros) desde `/api/contenido/logo` y `/escudo`; respaldo local si la petición falla o `url` viene vacía. Verificado contra el backend desplegado desde `localhost:4321`. Pendiente: CORS de producción; en el backend local las dos imágenes dan 404 en Cloudinary (volver a subirlas).
- 🟨 Nosotros (`/nosotros`, 2026-12-23): historia + foto de equipo (sin foto: escudo), misión/visión, personal administrativo, cierre a Contacto. Contrato de `/api/contenido/nosotros` confirmado
- 🟨 Instalaciones (`/instalaciones`, 2026-12-23): mosaico de `galeria_instalaciones` + visor PhotoSwipe con título y descripción. Sin vídeos todavía (el backend solo trae galería)
- ⬜ Nosotros e Instalaciones, pendiente: probar con fotos reales (hoy el backend local no tiene imágenes; se probó con datos falsos), gate de `design-taste-frontend` (solo `copy-lint` 0/0 y capturas a 1440 y 390), prueba en móvil real y despliegue del backend (rama `develop`, sin desplegar)
- 🟨 Servicios (`/servicios`, 2026-12-28): intro, clases, actividades extraescolares y comedor desde `/api/contenido/servicios`; carteles 16:9 sin recorte con visor PhotoSwipe. `astro build` y `copy-lint` 0/0; capturas 1440 y 390 con la API real
- ⬜ Servicios, pendiente: corregir en el panel carteles cruzados (Regularización ↔ Tareas dirigidas; "Lenguaje de señas" tiene el cartel de Terapia de Lenguaje) y textos ("Ingles", "sicologica"); gate completo, `impeccable`, prueba en móvil real (visor incluido). La API no trae talleres

### Decisiones de esta rama

- 2026-11-14 — Rama `feat/layout-base` creada desde `main`; diseño de referencia = v1 (el contexto declaraba v1 legado: se aclara en `CLAUDE.md`).
- 2026-11-14 — Fuentes: se queda **Outfit + PT Sans** (v1) en vez de Baloo 2 + Nunito de `ui-tokens.md`. Cambiar = `<link>` de Google Fonts en `BaseLayout` + `--font-display` / `--font-body` en `global.css`.
- 2026-11-14 — Secciones dinámicas como `.astro` + `<script>` TS (sin React por ahora). Mismo patrón de tres estados.
- 2026-11-14 — Header sólido y sticky (en v1 era transparente sobre el hero).
- 2026-11-14 — Animaciones de v1 restauradas; **sin botón de pausa** (decisión explícita del cliente, anula la regla de pausa para bucles > 5 s). Con `prefers-reduced-motion` todo queda quieto.
- 2026-11-14 — Banner modal: se abre en cada recarga (sin recordar cierre). El panel de texto va **debajo** del cartel para no tapar su información (en v1 iba encima).
- 2026-11-14 — Nombre de la mascota en la burbuja: "León JRF" (como v1); el contexto la llama "Leo" (pendiente de unificar).
- 2026-11-14 — Video: el backend NO devuelve versión móvil; `lib/media.ts` deriva variantes de Cloudinary por URL (720 ≈ 7.5 MB, 1280 ≈ 13.8 MB, original 24.6 MB). Ambiental + botón, sin scroll-scrub (v1).
- 2026-11-14 — Video: si `titulo` viene vacío se usa el texto fijo "Conoce nuestras instalaciones".
- 2026-11-14 — Se añadió la dependencia `iconify-icon`.
- 2026-11-14 — Gate de `design-taste-frontend` sobre Inicio (dev server, `--kind service`): 86 → 56 FAIL en 3 rondas, **`GATE: OPEN`**. 5 waivers en `.taste-skill/waivers.json` (carrusel de testimonios pedido por el cliente; teléfono y coordenadas reales; par de botones de marca). Abiertos: estructura de pantallas del hero/`#galeria` (heredados), `effect-kind` (ScrollTrigger en hero/PQE/HeroGaleria), `.pswp:focus` (CSS de PhotoSwipe), footer a 0.5 pantallas. Las 5 secciones nuevas ya no usan reveals por scroll. `impeccable detect`: 0 hallazgos.
- 2026-11-14 — Contenido a corregir en el panel: "valores,desarrollar", "cadaalumno", "lamano" (por_que_elegir).
- 2026-11-14 — Pie: "desde 1988" (v1 decía 1985).
- 2026-12-17 — Testimonios habilitada; eliminados los testimonios de prueba (`lib/mocks.ts` borrado). Arreglo vacío → mensaje visible, ya no se oculta la sección (excepción acordada con el cliente a la regla de ocultar secciones vacías).
- 2026-12-09 — Testimonios comentada en `pages/index.astro` hasta que exista el backend para registrarlos. El componente se conserva; para reactivarla, descomentar `<Testimonios />` y conectar `api.getTestimonios` / `api.enviarTestimonio`.

---

## Punto de partida (2026-11-13) — maqueta v2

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
- ✅ Contacto (`pages/contacto.astro`) — datos de `/api/contenido/contacto` (dirección, teléfonos, WhatsApp, correos, horarios, redes si hay URL) + mapa incrustado con `coordenadas`; tres estados; sin datos → respaldo de `lib/colegio.ts`
- ✅ Botón flotante de WhatsApp en todas las páginas — `/api/contenido/whatsapp` (2026-12-23). Falta capturar el número en el panel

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

## Decisiones abiertas por cerrar

_Necesitan respuesta del cliente o del backend antes de dar Inicio por terminado. Al cerrar una, muévela a "Decisiones de esta rama" con fecha._

**Con el cliente / diseño**
1. **Cierre del gate de Inicio.** Hoy `GATE: OPEN` (56 FAIL). Opciones: (a) aceptar y cerrar con `gate.mjs --done`; (b) rehacer hero, `#galeria` y pie a pantallas exactas de 100 vh, lo que **cambia el diseño de v1** que el cliente eligió.
2. **Reveals por scroll.** Hero, "Por qué elegir" y `HeroGaleria` usan ScrollTrigger (animaciones de v1 restauradas por decisión del cliente); `ui-rules.md` los prohíbe por sección/tarjeta y el gate marca `effect-kind`. Las 5 secciones nuevas ya **no** los usan. Decidir: unificar quitándolos o documentar la excepción.
3. **Tipo de página.** El gate corrió como `service`; `ui-rules.md` aún dice "pendiente de fijar" (`service` vs `place`). Confirmar y registrar.
4. **h1 del hero** ("COLEGIO JESÚS ROMERO FLORES") no nombra la categoría; el gate pide un sustantivo (p. ej. "Escuela primaria…"). Confirmar copy.
5. **Nombre de la mascota:** "León JRF" (burbuja) vs "Leo" (contexto).
6. **Altura del video en pantallas muy grandes:** 16:9 con tope de 78 vh; ajustar si se ve recortado.

**Con backend**
7. **Testimonios:** ruta y forma del GET; contrato del POST; si los envíos pasan por **moderación** (el modal promete "la revisaremos antes de publicarla"); validación y límites; **antispam** (honeypot/captcha/rate limit); respuestas de error por campo.
8. **Correo en testimonios y formularios:** qué se guarda, quién lo ve y **aviso de privacidad** (LFPDPPP) enlazado en los tres formularios (testimonio, contacto, preinscripción).
9. **Variantes de video en Cloudinary:** hoy se piden por URL (`w_720`, `w_1280`, póster) y cada transformación nueva cuenta contra la cuota. Valorar que el backend las **pre-genere** (eager) o confirmar que la cuota lo permite.
10. **`alt` en `galeria_colegio[]` y `hero[]`:** vienen `""`; el sitio usa un texto genérico. Pedir al admin campo `alt` obligatorio.
11. **Textos del admin con errores:** "valores,desarrollar", "cadaalumno", "lamano" en `por_que_elegir`. Corregir en el panel.
12. **Endpoints de Nosotros, Servicios e Instalaciones:** rutas y forma (ver Bloqueos).

**Técnicas**
13. **Íconos Iconify en runtime:** `iconify-icon` pide cada ícono a `api.iconify.design`. Decidir si se acepta (CDN externo, privacidad, CSP) o se embeben los íconos usados.
14. **Foco de PhotoSwipe:** su CSS quita `outline` en `.pswp:focus` y el gate lo marca; decidir si se sobreescribe o se acepta.
15. **Código legado:** `astro check` falla en `src/types/index.ts` (`z` de `astro:content`); retirar el legado.
16. **Banners:** el modal ya no se muestra (sin banners en el backend); reevaluar su UX antes de que vuelvan.

## Bloqueos actuales

_Lo que impide avanzar (normalmente `TODO(backend)`)._

- CORS del backend solo permite `http://localhost:4321`: falta el dominio de producción (`https://colegiojesusromero.edu.mx`; comprobado 2026-12-28 en el backend desplegado).
- ~~Forma del slot `video` de Inicio~~ (resuelto 2026-11-14).
- Endpoint de testimonios (GET/POST) sin contrato.
- Preinscripción: el endpoint debe estar desplegado en el backend de `PUBLIC_API_URL`, con CORS y correo configurados.
- Mecanismo de publicación de `dist/` y CORS de producción.
- Valor de `PUBLIC_API_URL` **definitivo**: hoy apunta al hosting de pruebas (`deeppink-seal-392113.hostingersite.com`); se espera el dominio correcto. Está horneado en el bundle: hay que reconstruir al cambiarlo. Verificar CORS del dominio de producción.
- Fotos que faltan: retratos de directivos y docentes, fachada, alumnos en clase, talleres en curso.
- Textos reales de Nosotros y Servicios (hoy son de ejemplo en `lib/mocks.ts`).

## Decisiones abiertas

- (`feat/layout-base`) ¿Se unifica el nombre de la mascota: "Leo" (contexto) o "León JRF" (v1)?
- (`feat/layout-base`) ¿Fuentes finales: Outfit + PT Sans (v1) o Baloo 2 + Nunito (marca documentada y página en producción)?
- (`feat/layout-base`) Textos de `por_que_elegir` traen palabras pegadas ("transmitirconocimientos", "cadaalumno", "lamano"): corregir en el panel de administración.
- (`feat/layout-base`) Textos fijos escritos por el agente en la galería ("Así se vive en JRF", "Un colegio para crecer con orgullo"): confirmar con el colegio.
- (`feat/layout-base`) El botón de `por_que_elegir.cta_texto` lleva a `/contacto`: ¿o a `/inscripciones`?

- ¿Qué maqueta se continúa: v1 o v2?
- `MascotaInfo` y `PromoModal` de la v1 no existen en la v2 (sin equivalente en la API). El formulario de contacto sí existe en `feat/layout-base` (`FormContacto`, POST `/api/contacto`).
- ¿Se retira `photoswipe`?
- El botón "Solicitar un recorrido" abre un `mailto:` (igual que la página en producción). ¿Se queda así o lleva a un formulario?
