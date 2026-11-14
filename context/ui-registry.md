# UI Registry — Sitio Público

Inventario de componentes ya construidos. Se actualiza **después de construir cada componente**. Léelo **antes** de crear cualquier componente nuevo — iguala los patrones existentes antes de inventar otros.

---

## Cómo usarlo

Antes de construir un componente:

1. Verifica si ya existe uno similar aquí.
2. Si sí → iguala sus clases y su patrón (no crees una variante nueva sin razón).
3. Si no → constrúyelo siguiendo `ui-rules.md` y `ui-tokens.md`, luego agrégalo aquí.

Después de construir cualquier componente → registra nombre, ruta y clases/patrón usados.

---

## Legado (versión anterior — NO es patrón a igualar)

Componentes `.astro` de la landing anterior. **En la rama `test/Ai-solution-v2` ya están retirados**; siguen en `test/Ai-solution-v1`. Datos fijos en el markup, tipografía Outfit + PT Sans, animación con ScrollTrigger en cada sección. **No los uses como referencia**; se retiran conforme su reemplazo quede hecho. Lo aprovechable son sus activos y, a lo mucho, ideas de contenido.

| Archivo de legado | Qué es | Destino |
| --- | --- | --- |
| `layouts/Layout.astro` | Layout con fuentes Outfit/PT Sans | Lo sustituye `layouts/BaseLayout.astro` |
| `components/Navbar.astro` | Navbar fija con anclas de una sola página | Lo sustituye `layout/Header` (nav a 6 páginas) |
| `components/Footer.astro` | Pie azul oscuro | Lo sustituye `layout/Footer` |
| `components/Hero.astro` | Hero estático con escudo | Lo sustituye `home/Hero` (isla, `/home.hero`) |
| `components/Pilares.astro` | 4 tarjetas de valores fijas | Lo sustituye `home/Valores` (`/home.valores`) |
| `components/MascotaInfo.astro` | Bloque con la mascota | Sin equivalente en la API; revisar al planear Inicio |
| `components/SobreNosotros.astro` | Split con fotos + cifras | Contenido pasa a `/nosotros` |
| `components/Noticias.astro` | 3 noticias (WordPress) | **Se elimina**: Noticias no está en el alcance |
| `components/Galeria.astro` | Mosaico de fotos (PhotoSwipe) | Contenido pasa a `/instalaciones` |
| `components/InstalacionesShowcase.astro` | Showcase de instalaciones | Contenido pasa a `/instalaciones` |
| `components/InstalacionesVideo.astro` | Video local (`src/assets/video/`) | `home/VideoSection` o `/instalaciones`, según el slot `video` |
| `components/Contacto.astro` | Formulario + datos | Contenido pasa a `/contacto` (la API no define formulario de contacto) |
| `components/PromoModal.astro` | Modal de promoción | Sin equivalente en la API; revisar con el colegio |
| `lib/wordpress.js` | Cliente Axios para WordPress | **Se elimina**: lo sustituye `lib/api.ts` |
| `pages/index.astro` | Landing única que compone todo lo anterior | Se sustituye por Inicio (Fase 1). La página "en construcción" ya publicada vive en `main` |

---

## Sistema base (`src/styles/global.css`)

Clases de componente sobre los tokens. Se usan igual en `.astro` y en `.tsx`.

| Clase | Qué es |
| --- | --- |
| `.wrap` | Contenedor: 1280px máx., márgenes iguales (`--gut` 80 / 40 / 24) |
| `.sec` (+ `--h: 2`, `.sec--suave`) | Sección de una pantalla (`100svh`), `padding` 120/72; fondo `azul-suave` opcional |
| `.cabeza`, `.cabeza__lado` | Cabecera de sección partida en la línea central: `h2` a la izquierda, bajada/enlace a la derecha |
| `.etiqueta`, `.lead` | Etiqueta de sección (la que manda la API) y bajada |
| `.btn` + `--dorado` / `--azul` / `--blanco` | Botón de marca: sombra sólida inferior, sube 2px en hover, se hunde al presionar. **No hay componente `Button`: es la clase** |
| `.btn-fila` | Fila de hasta dos botones; columna y ancho completo en móvil |
| `.enlace` | Enlace de texto: el subrayado se dibuja, la flecha avanza 3px |
| `.tarjeta` | Tarjeta blanca `rounded-md`; si es `<a>` sube 2px |
| `.icono` (+ `--dorado`) | Marco de 56px para emoji o Iconify |
| `.foto` (+ `--zoom`, `--llena`) | Marco de fotografía redondeado; zoom 1.03 dentro del marco; llenar el alto libre |
| `.franja`, `.franja--corta` | Franja diagonal de obra (acento de marca) |
| `.sk` | Bloque de skeleton |
| `.error-seccion` | Aviso de error local |
| `.sobre-azul` | Contenido sobre fondo azul |
| `[data-vacio]` | Marcador que oculta la sección que lo contiene |

## Primitivos (`src/components/ui/`)

| Componente | Ruta | Patrón |
| --- | --- | --- |
| Icon | `ui/Icon.tsx` | Emoji vs Iconify según `":"`. Decorativo (`aria-hidden`) |
| Skeleton, Cargando | `ui/Skeleton.tsx` | `Skeleton` = bloque; cada isla compone varios con su forma. `Cargando` anuncia la carga |
| SectionError | `ui/SectionError.tsx` | Aviso local + "Intentar de nuevo" (`onRetry`) |
| Vacio | `ui/Vacio.tsx` | Marcador `[data-vacio]` |
| Flecha | `ui/Flecha.astro` | SVG de flecha para `.enlace` |

## Layout compartido (`src/components/layout/`)

| Componente | Ruta | Patrón |
| --- | --- | --- |
| BaseLayout | `layouts/BaseLayout.astro` | `<html lang="es-MX">`, SEO, fuentes, entrada del hero con GSAP, carga de momentos (`momentos`) |
| Header | `layout/Header.astro` | Barra fija opaca de 72px; marca, 5 páginas, botón dorado. Menú a pantalla completa bajo 1180px |
| Footer | `layout/Footer.astro` | `footer.closing`: cierre con CTA y Leo + dirección grande, contacto y sitio. Fondo azul coronado por la franja |
| PageHero | `layout/PageHero.astro` | Hero "split" de todas las páginas: `h1` estático a la izquierda, fotografía a la derecha (`foto` o slot `media`), `aviso`, `datos`, slot `acciones` |

## Islas por página (`src/components/<pagina>/`)

Todas: `useApi` → cargando (skeleton) / error (`SectionError`) / vacío (`Vacio`) o datos.

| Página | Componente | Hidratación | Fuente |
| --- | --- | --- | --- |
| Inicio | `home/HeroMedia.tsx` | `client:load` | `/home → hero[]`; varias fotos se cambian con puntos, sin carrusel automático |
| Inicio | `home/PorQueElegir.tsx` | `client:idle` | `/home → por_que_elegir`; CTA solo si `cta_texto` |
| Inicio | `home/Valores.tsx` | `client:idle` | `/home → valores` |
| Inicio | `home/Banners.tsx` | `client:idle` | `/home → banners[]`; sin `enlace` es bloque, no `<a>` |
| Inicio | `home/VideoSection.tsx` | `client:idle` | `/home → video[]`; opcional: sin skeleton ni error, solo existe con video |
| Nosotros | `nosotros/Equipo.tsx` | `client:idle` | `/nosotros → directivos[]` o `profesores[]` (prop `grupo`) |
| Servicios | `servicios/ListaServicios.tsx` | `client:idle` | `/servicios` (props `grupo`, `variante` filas/tarjetas, `foto`) |
| Instalaciones | `instalaciones/Galerias.tsx` | `client:idle` | `/instalaciones → galerias[]`; mosaico + visor en `<dialog>` nativo |
| Inscripciones | `inscripciones/FormPreinscripcion.tsx` | `client:idle` | POST de preinscripción; valida al enviar, errores bajo cada campo |
| Contacto | `contacto/DatosContacto.tsx` | `client:idle` | `/contacto`; enlace al mapa, sin mapa incrustado |

Momentos de `design-taste-frontend` en Inicio (marcado estático, no islas): `picture-develops` en `#instalaciones` y `word-highlight` en `#colegio`.

---

> Estado: maqueta v2 (rama `test/Ai-solution-v2`). Las formas de datos distintas de `/home` son provisionales.
