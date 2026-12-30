# Project Overview — Sitio Público

## Identidad

**Colegio Jesús Romero Flores** — escuela primaria en Ciudad de México, **fundada en 1988** (Acuerdo N.º 881963). Contenido en **español de México**.

**Datos reales (no inventar otros):**
- Dirección: Morelos 11, Santa Fe, Álvaro Obregón, C.P. 01210, Ciudad de México, CDMX
- Correo: colegiojrf@gmail.com · Teléfono: 55 55 70 59 39
- Facebook: https://www.facebook.com/ColeJRF/?rf=281981325186599
- Mensajes vigentes: inscripciones abiertas, promociones disponibles, recorridos por las instalaciones.

**Sitio en producción:** https://colegiojesusromero.edu.mx/ — hoy muestra la página "en construcción" (fuente en rama `main`, `src/pages/construccion.astro`). Es la referencia viva de la marca.

**Activos de marca** (`src/assets/img/`): `escudo.webp` / `escudo.avif` (escudo, cabecera/pie), `escudoJRF.webp` (escudo circular grande), `mascota.png` (Leo), `mascota-obra.png` (Leo en obra; solo en `main`). Fotos reales del colegio: `DSC_*.webp`, `img1-4.jpg`. Video: `src/assets/video/` (sin versionar).

> **Logo y escudo vienen de la API** (`ui/Logo`, `ui/Escudo`; nombres como en el panel):
> **logo** = heráldico con el libro (`/api/contenido/logo`, respaldo `escudo.webp`);
> **escudo** = sello circular con Leo (`/api/contenido/escudo`, respaldo `escudoJRF.webp`).
> Los archivos locales dicen lo contrario en su nombre: no deduzcas el mapeo de ahí.

> Nota: el escudo lleva "1917" por el legado del nombre (Jesús Romero Flores, constituyente de 1917), **no** por el año de fundación, que es **1988**. Usa "Desde 1988" en textos.

## Qué es

El sitio web público de una escuela primaria. Su trabajo es **presentar la escuela** de forma atractiva y **captar prospectos** (familias interesadas), guiándolas hacia la preinscripción y el contacto.

Es un proyecto **frontend independiente** construido con Astro. Consume la **API JSON** de la aplicación Laravel (backend + panel + API) y no comparte código con ella. Son dos repositorios y dos despliegues distintos que solo se comunican por HTTP.

```
┌──────────────────────┐        API JSON (solo lectura + POST preinscripción)        ┌─────────────────────┐
│  Sitio Público Astro │  ───────────────────────────────────────────────────────▶  │  Backend Laravel     │
│  (este proyecto)     │  ◀───────────────────────────────────────────────────────  │  (API + panel admin) │
└──────────────────────┘                    JSON / PDF                                └─────────────────────┘
```

## Para quién

Dos audiencias, ninguna técnica:

- **Visitantes** (familias): buscan conocer la escuela, sus valores, servicios e instalaciones, y quieren un camino claro para inscribir o contactar.
- **Administrador** (personal de la escuela): edita el contenido de cada página desde el panel de administración (Laravel + Inertia + MUI). **No sabe programar.** No debe necesitar a un desarrollador para publicar un cambio de contenido.

> La segunda audiencia define la arquitectura. Como el admin no puede reconstruir el sitio, el
> contenido gestionable se obtiene **en tiempo de ejecución (cliente)**, no en build. Ver
> `architecture.md`.

## Alcance

El sitio se compone de **páginas**, y **cada página tiene su propio contenido dinámico** servido por la API:

- **Inicio** — hero (galería), video (opcional), banners, "por qué elegir", valores.
- **Nosotros** — directivos y profesores.
- **Nuestros Servicios** — clases, talleres, after class.
- **Inscripciones** — formulario de preinscripción que **genera un PDF descargable** (el PDF lo produce Laravel con dompdf; el sitio envía el formulario y recibe el resultado).
- **Instalaciones** — galerías de imagen y video.
- **Contacto** — correo, teléfono, dirección y mapa.

Fuera de alcance en este proyecto: el panel administrativo, la generación del PDF, la base de datos, la autenticación. Todo eso vive en Laravel.

## Decisiones clave (y por qué)

- **Contenido en cliente, no en build.** Preserva la autonomía del admin no técnico: publica desde el panel y el cambio se ve al instante, sin rebuild ni redeploy.
- **Astro estático + islas.** La cáscara (layout, SEO, textos fijos) se prerenderiza; las secciones gestionadas se hidratan en cliente. Buen SEO + contenido siempre en vivo.
- **Islas de React.** El equipo domina React; las secciones dinámicas son islas React dentro de páginas Astro.
- **Media por Cloudinary.** Las imágenes/videos llegan como URLs de Cloudinary listas para usar (transformaciones `q_auto,f_auto` ya aplicadas del lado del backend). El sitio no sube media. Solo **elige variantes de entrega** cambiando la URL de Cloudinary en `lib/media.ts` (ancho, póster); no procesa archivos.
- **Nombres de dominio en español.** Los campos de la API van en español y así se tipan y consumen (`titulo`, `descripcion`, `beneficios`, `por_que_elegir`, `valores`…).
- **Salida estática sobre hosting compartido.** Sin Node en el servidor: se compila en local y se publica `dist/`.
- **Tailwind, no MUI/Minimal.** El panel admin usa Laravel + Inertia + MUI (kit Minimal, minimals.cc). En el sitio público **no** se adopta esa librería: MUI/Emotion es runtime pesado y de estética Material, que choca con Astro (JS mínimo) y con la marca JRF. La cohesión entre panel y sitio se logra **compartiendo tokens de diseño** (paleta, radios, tipografía), no componentes.
- **Seis secciones fijas.** Inicio, Nosotros, Nuestros Servicios, Inscripciones, Instalaciones, Contacto — alineadas con el módulo de contenido y la API del backend (`{pagina}`).
- **Emojis permitidos.** Se usan como ícono en `por_que_elegir.beneficios[]` (la API los sirve); `valores.items[]` usa Iconify.

## Relación con el backend

- **Base URL** de la API en `PUBLIC_API_URL` (variable de entorno de Astro): origen del backend **sin** `/api` ni `/` final; las rutas llevan el prefijo `/api/contenido/...`. Valor provisional: `https://deeppink-seal-392113.hostingersite.com` (cambiar por el dominio definitivo y reconstruir).
- **Envoltura de respuesta** uniforme: `{ success: boolean, data: T }`.
- **Endpoints por página.** `/home` está confirmado; el resto sigue el mismo patrón pero su ruta exacta se confirma con backend (`TODO(backend)`).
- **CORS**: el origen del sitio debe estar permitido por el backend en cada entorno.

## Estado

Backend ya sirve el contenido de **Inicio** (`/home`) con la forma documentada en `architecture.md`.

El repo contiene una **versión anterior (legado)**: landing de una sola página con componentes `.astro` de datos fijos y un cliente para WordPress. Esa versión **no** sigue esta arquitectura y se reemplaza siguiendo `build-plan.md`, empezando por Inicio como slice de validación completo. Detalle del legado en `ui-registry.md` §Legado; estado por tarea en `progress-tracker.md`.
