# Architecture — Sitio Público

## Stack y versiones

| Pieza | Uso | Nota |
| --- | --- | --- |
| **Astro 6** (output estático) | Framework del sitio, ruteo por páginas, islas | Instalado `^6.0.5`. Verifica la versión antes de usar APIs nuevas |
| **React** (islas) | Secciones dinámicas hidratadas en cliente | `@astrojs/react` — **aún no instalado** |
| **Tailwind CSS v4** | Estilos, tokens vía `@theme` | Instalado (`@tailwindcss/vite`). Unificado con el panel Laravel en v4 |
| **GSAP** | Animaciones (usar vía skill `gsap-core`) | Instalado. Respeta `prefers-reduced-motion` |
| **Iconify** | Iconos (`iconify-icon` / `@iconify/react`) | **Aún no instalado.** Ver §Iconos |
| **TypeScript** | Tipado de toda la lógica y respuestas de API | `strict` (ya en `tsconfig.json`, alias `@/*` → `src/*`) |

> **Estado en `feat/layout-base` (2026-11-14):** todavía **no** se instaló React ni Iconify. Las
> secciones dinámicas son componentes `.astro` con un `<script>` TypeScript que consume `lib/api.ts`
> y pinta el DOM (esqueleto → datos / oculta la sección si viene vacío o falla). Mismo patrón de tres
> estados y misma regla de "fetch en cliente"; si más adelante se necesitan islas React (formulario de
> Inscripciones), se instalan entonces y las secciones se migran sin cambiar `lib/api.ts`.

> **Dependencias de legado:** `axios` y `photoswipe` siguen en `package.json` por la versión
> anterior. `axios` se retira junto con `src/lib/wordpress.js` (el cliente nuevo usa `fetch` nativo).
> `photoswipe` solo se conserva si la galería de Instalaciones lo necesita; decídelo en la Fase 2.

> **Video:** por límites del hosting/quota, el video puede venir como **archivo Cloudinary** o como
> **embed externo (YouTube/Vimeo)**. Soporta ambos. Confirma la forma final del slot `video` cuando
> se pueble → `TODO(backend)`.

---

## Estrategia de renderizado (decisión clave)

**Astro estático + contenido CMS hidratado en cliente.**

- La **cáscara** (layout, header, footer, estructura de la página, textos fijos, `<h1>`, meta tags) se prerenderiza estáticamente → buena base de SEO y carga rápida.
- Las **secciones gestionadas por el admin** obtienen su data **en el cliente** desde la API y se renderizan al recibirla, con estados de carga (skeleton) y de error.

**Por qué:** sin Node en el servidor no se puede reconstruir ahí; hornear la data en build obligaría a que un dev reconstruya en cada cambio del admin, lo que rompe su autonomía. El fetch en cliente mantiene el contenido siempre en vivo.

**Cómo:** islas de React.
- `client:load` para lo above-the-fold (hero de cada página).
- `client:idle` para lo below-the-fold (resto de secciones). _Cambio del 2026-11-13:_ antes `client:visible`. Todas las islas de una página comparten una sola petición (el cliente la deduplica por ruta), así que hidratar al quedar libre el navegador no cuesta más red y evita que el visitante vea skeletons al hacer scroll.
- La `<section>` es **estática** (cáscara) y la isla va dentro: el gate de `design-taste-frontend` mide `main > section`. Si la isla no tiene nada que mostrar renderiza `ui/Vacio` y el CSS oculta la sección entera (`.sec:has([data-vacio])`).
- **Modo maqueta:** sin `PUBLIC_API_URL`, `lib/api.ts` responde con `lib/mocks.ts`. En ese modo `?mock=error` y `?mock=vacio` fuerzan los estados de error y vacío.

Textos críticos para SEO (title, meta description, `<h1>` principal de cada página) deben ser **estáticos**, no depender del fetch en cliente.

> Si en el futuro se agrega un webhook/CI que reconstruya y suba `dist/` al publicar contenido,
> se podría migrar a fetch en build para mejor SEO. Por ahora: **cliente**.

---

## Patrón por página (regla general)

**Cada página es autónoma y sigue el mismo patrón.** Agregar una página = repetir estos cinco pasos, no inventar uno nuevo:

1. **Tipos** — define en `lib/types.ts` la interfaz de la data de esa página (derivada de la respuesta real de la API).
2. **Método de API** — agrega un método tipado al cliente `lib/api.ts` (`api.getNosotros()`, etc.). Un método por endpoint.
3. **Página Astro** — `src/pages/<pagina>.astro` compone la cáscara estática (SEO, `<h1>`, header, footer) e inserta las islas.
4. **Islas** — una isla React por sección dinámica en `src/components/<pagina>/`, cada una con sus tres estados.
5. **Registro** — anota los componentes nuevos en `ui-registry.md` y marca la página en `progress-tracker.md`.

Cada isla dinámica maneja **tres estados**, siempre:
1. **Cargando** → `Skeleton` con la forma aproximada del contenido (evita saltos de layout).
2. **Error** → `SectionError` discreto; el resto de la página sigue funcionando.
3. **Vacío o datos** → si el array/objeto viene vacío, **oculta la sección**; si no, renderiza.

---

## Estructura de carpetas

> Esta es la estructura **objetivo**. Hoy `src/` tiene la versión de legado (componentes `.astro`
> sueltos en `src/components/`, `layouts/Layout.astro`, `lib/wordpress.js`, una sola página). Ver
> `ui-registry.md` §Legado.

```
sitio-publico/
├── CLAUDE.md
├── context/                      → Este documento y los demás archivos de contexto
├── src/
│   ├── pages/                    → Una ruta por página del sitio
│   │   ├── index.astro           → Inicio        (/)
│   │   ├── nosotros.astro        → Nosotros       (/nosotros)
│   │   ├── servicios.astro       → Servicios      (/servicios)
│   │   ├── inscripciones.astro   → Inscripciones  (/inscripciones)
│   │   ├── instalaciones.astro   → Instalaciones  (/instalaciones)
│   │   └── contacto.astro        → Contacto       (/contacto)
│   ├── layouts/
│   │   └── BaseLayout.astro       → <html lang="es">, head, SEO, header, footer
│   ├── components/
│   │   ├── home/                  → Islas de Inicio (Hero, Banners, PorQueElegir, Valores, VideoSection)
│   │   ├── nosotros/              → Islas de Nosotros
│   │   ├── servicios/             → …
│   │   ├── inscripciones/         → Formulario de preinscripción
│   │   ├── legal/                 → Aviso de privacidad (texto + modal)
│   │   ├── instalaciones/         → Galerías
│   │   ├── contacto/              → Formulario de contacto (datos y mapa en la página)
│   │   ├── layout/                → Header, Footer, Nav (compartidos)
│   │   └── ui/                     → Icon, Skeleton, SectionError, Button… (primitivos)
│   ├── lib/
│   │   ├── api.ts                  → Cliente ÚNICO de la API de Laravel (con modo maqueta)
│   │   ├── types.ts               → Interfaces de las respuestas de la API
│   │   ├── mocks.ts               → Datos de ejemplo con la forma de la API
│   │   ├── useApi.ts              → Hook de tres estados para las islas
│   │   └── colegio.ts             → Datos fijos reales del colegio (cabecera, pie, enlaces)
│   ├── styles/
│   │   ├── global.css             → Tailwind v4 (@theme con los tokens de ui-tokens.md) + sistema base
│   │   ├── home.css               → Estilos de las islas de Inicio
│   │   └── paginas.css            → Estilos de las islas de las páginas interiores
│   └── assets/                    → Imágenes/video propios que procesa Astro (`astro:assets`)
├── public/                        → Assets estáticos propios del sitio (favicon, og-image…)
│   ├── fotos/                     → Fotografías reales del colegio ya optimizadas (webp)
│   └── assets/moments/            → "Momentos" de `design-taste-frontend` (se copian aquí; no se editan)
├── .taste-skill/                  → Historial, perfil de Chrome y waivers del gate de la skill
├── astro.config.mjs
├── tsconfig.json
└── .env                           → PUBLIC_API_URL (NUNCA se versiona con valores reales)
```

---

## Límites del sistema

| Carpeta | Responsabilidad |
| --- | --- |
| `src/pages/` | Cáscara estática de cada página + composición de islas. SEO aquí. |
| `src/components/<pagina>/` | Islas dinámicas de esa página. Fetch + 3 estados + render. |
| `src/components/ui/` | Primitivos reutilizables sin lógica de dominio. |
| `src/components/layout/` | Header, Footer, Nav compartidos. |
| `src/lib/api.ts` | **Único** punto de acceso a la API. |
| `src/lib/types.ts` | Contratos tipados de la API. |
| `src/styles/global.css` | Tokens y base Tailwind. Sin colores sueltos. |

---

## API: cliente y contrato

**Envoltura uniforme** de toda respuesta:

```ts
interface ApiResponse<T> {
  success: boolean;
  data: T;
}
```

**Cliente único** (`lib/api.ts`) — un método tipado por endpoint:

```ts
// PUBLIC_API_URL = origen del backend SIN "/api" (ej. https://dominio.com). Las rutas llevan el prefijo.
const BASE = import.meta.env.PUBLIC_API_URL;

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Accept: "application/json" },
    signal,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);
  const json = (await res.json()) as ApiResponse<T>;
  if (!json.success) throw new Error(`API respondió success=false en ${path}`);
  return json.data;
}

export const api = {
  getHome:          (signal?: AbortSignal) => getJson<HomeData>("/home", signal),
  // TODO(backend): confirmar rutas exactas de las demás páginas
  getNosotros:      (signal?: AbortSignal) => getJson<NosotrosData>("/nosotros", signal),
  getServicios:     (signal?: AbortSignal) => getJson<ServiciosData>("/servicios", signal),
  getInstalaciones: (signal?: AbortSignal) => getJson<InstalacionesData>("/instalaciones", signal),
  getContacto:      (signal?: AbortSignal) => getJson<ContactoData>("/contacto", signal),
  // POST confirmados (ver tabla): preinscripción (devuelve folio + PDF) y contacto
  enviarPreinscripcion: (datos: PreinscripcionInput, signal?: AbortSignal) => post<PreinscripcionResultado>("/api/preinscripciones", datos, signal),
  enviarContacto:       (datos: ContactoInput, signal?: AbortSignal) => post<null>("/api/contacto", datos, signal),
};
```

### Mapa de endpoints

| Endpoint | Método | Estado | Devuelve |
| --- | --- | --- | --- |
| `/api/contenido/inicio` | GET | **Confirmado** | `hero[]`, `video[]`, `banners[]`, `por_que_elegir`, `valores`, `historia`, `galeria_colegio[]` |
| `/api/contenido/contacto` | GET | **Confirmado** | `institucional`, `correo_principal`, `telefono_principal`, `whatsapp`, `direccion`, `direccion_completa`, `coordenadas`, `horarios[]`, `redes` |
| `/api/contenido/logo` | GET | **Confirmado** (2026-12-28) | `{url}`: logo institucional (heráldico). Cloudinary `f_auto,q_auto`, sin `alt` ni medidas; `""` sin imagen |
| `/api/contenido/escudo` | GET | **Confirmado** (2026-12-28) | `{url}`: escudo del colegio (sello circular con Leo). Misma forma que `logo` |
| `/api/contenido/whatsapp` | GET | **Confirmado** (2026-12-23) | `{whatsapp: string}`; `""` sin número capturado |
| `/home` | GET | _Ruta antigua del contexto_ | Sustituida por `/api/contenido/inicio` |
| `/api/contenido/nosotros` | GET | **Confirmado** (2026-12-23) | `historia`, `mision`, `vision`, `equipo{id,url,descripcion}`, `personal_administrativo[{id,url,nombre,puesto}]`. Textos sin capturar `""`; sin foto `id: null`, `url: ""`; 404 sin contenido |
| `/api/contenido/servicios` | GET | **Confirmado** (2026-12-28) | `intro{id,url,titulo,descripcion}`, `clases[]`, `afterschool[]` (misma forma), `comedor{id,url,descripcion}`. Imágenes = carteles 16:9 con texto |
| `/api/contenido/instalaciones` | GET | **Confirmado** (2026-12-23) | `galeria_instalaciones: MediaItem[]` (ordenada desde el panel, puede ser `[]`); 404 sin contenido de Nosotros. Sin vídeos por ahora |
| `/api/preinscripciones` | POST | **Confirmado** (2026-12-10, forma en `lib/types.ts`) | Pide `acepta_aviso: true`; CURP única por ciclo. 201 `{folio, pdf{nombre, contenido_base64}\|null, correo_url}` · 422 `errors` con notación de punto · 429 (5/min por IP). POST a `correo_url` envía el PDF adjunto por correo, no un enlace (3/h, caduca en 24 h) |
| `/api/contacto` | POST | **Confirmado** (forma en `lib/types.ts`, `ContactoInput`) | Envía el mensaje al correo del colegio; no se guarda. Campo `sitio_web` (honeypot) debe ir vacío. 201 · 422 `errors` · 429 · 502 si falla el correo |
| `/api/testimonios` | GET | **Confirmado** (forma en `lib/types.ts`, `Testimonio`) | Solo aprobados, del más reciente al más antiguo; puede ser `[]`. `id`, `nombre`, `comentario`, `puntuacion` 0–5, `fecha` `Y-m-d` o `null`. El correo nunca viene |
| `/api/testimonios` | POST | **Confirmado** (`NuevoTestimonio`) | `nombre`, `email`, `comentario`, `puntuacion` (entero 0–5), `sitio_web` (honeypot, vacío). Queda pendiente de aprobación. 201 · 422 `errors` · 429 (5/min por IP) |

> **Utilidades de cliente** (sin red): `lib/media.ts` deriva variantes de entrega de Cloudinary a partir de
> la URL de la API (`variantesVideo` → móvil 720 px ≈ 7.5 MB, escritorio 1280 px ≈ 13.8 MB, póster `so_0`;
> `imagenAncho` → miniatura/visor). El backend **no** necesita servir una versión móvil. `lib/toast.ts`
> (`mostrarToast`) es el aviso global reutilizable por Testimonios, Contacto y Preinscripción;
> `lib/dom.ts` agrupa helpers de DOM (`el`, `limpio`, `estrellas`). Íconos Iconify con `iconify-icon`.
>
> Los endpoints de contenido cuelgan de `/api/contenido/<pagina>`. `lib/api.ts` deduplica por ruta
> (`api.getInicio()` hace una sola petición aunque la usen Hero, galería, banners y mascota).
> Datos reales observados: `alt` y `titulo` de las fotos del hero vienen `""`; `redes` viene con las
> cuatro llaves vacías (el pie solo muestra las que traen URL); el texto del admin puede traer
> palabras pegadas y saltos de línea sueltos (se corrige en el panel, no en el sitio).

### Forma confirmada de `/api/contenido/inicio` (referencia de tipado)

```ts
export interface MediaItem {
  id: number;
  url: string;          // URL Cloudinary lista para usar
  alt: string;          // puede venir ""  → sin texto alternativo visible
  titulo: string;       // puede venir ""
  descripcion: string;  // puede venir ""
}

export interface Banner extends MediaItem {
  enlace: string;       // ""  → el banner NO es clickeable
}

export interface Beneficio {
  icono: string;        // EMOJI (ej. "📚")
  titulo: string;
  descripcion: string;
}

export interface PorQueElegir {
  etiqueta: string;
  titulo: string;
  subtitulo: string;
  cta_texto: string;    // ""  → no mostrar botón
  beneficios: Beneficio[];
}

export interface ValorItem {
  icono: string;        // NOMBRE ICONIFY (ej. "material-symbols:star-outline")
  titulo: string;
  descripcion: string;
}

export interface Valores {
  etiqueta: string;
  titulo: string;
  subtitulo: string;
  items: ValorItem[];
}

export interface VideoItem {
  id: number;
  url: string;          // MP4 de Cloudinary (confirmado 2026-11-14). Embed YouTube/Vimeo: fuera de alcance
  titulo: string;       // puede venir "" → la sección usa un texto fijo de respaldo
  descripcion: string;  // puede venir "" → se oculta
}

// Testimonio / NuevoTestimonio: contrato confirmado, ver `lib/types.ts`.

export interface HomeData {
  hero: MediaItem[];
  video: VideoItem[];   // actualmente []  → no renderizar si vacío
  banners: Banner[];
  por_que_elegir: PorQueElegir;
  valores: Valores;
}
```

---

## Iconos

Dos formatos conviven en la data y un componente `ui/Icon` los distingue:

- **Emoji** (ej. `beneficios[].icono = "📚"`): se renderiza tal cual como texto.
- **Iconify** (ej. `valores.items[].icono = "material-symbols:star-outline"`): se renderiza con Iconify.

Heurística: si el string **contiene `":"`** es un nombre Iconify; si no, es emoji. Centraliza esta lógica en `ui/Icon` y no la repartas por las secciones.

---

## Build y despliegue

- **Salida estática:** `astro build` genera `dist/` **en local**. `astro.config.mjs` aún no declara `output: 'static'` de forma explícita (es el valor por defecto); decláralo en la Fase 0.
- **Verificación en navegador:** el gate de `design-taste-frontend` corre sobre la página **compilada** (`--start dist/index.html --root dist`); reconstruye antes de cada corrida.
- **No hay Node en el servidor** → publicación **manual** (confirmado 2026-12-30): `npm run build` en local (Node ≥ 22.12) y subir el contenido de `dist/` al servidor desde el gestor de archivos del hosting.
  - Incluir `.htaccess` (archivo oculto; sin él no sale la página 404 propia).
  - El build de producción lee `.env` / `.env.production`, **no** `.env.development`.
- **`PUBLIC_API_URL`** se **hornea en el bundle** al compilar. Para producción, apunta a la API de producción (usa `.env` / `.env.production`). No commitees valores sensibles.
- **CORS (pendiente de configurar en el backend):** hoy solo permite `http://localhost:4321`; falta `https://colegiojesusromero.edu.mx`.
