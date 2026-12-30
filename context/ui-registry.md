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
| Foto | `ui/Foto.astro` | Imagen local: `<picture>` con AVIF prioritario y WebP de respaldo (`avif`, `webp`, `alt` + atributos de `<img>`). Usar para todo activo de `assets/img/` (salvo logo y escudo) |
| Logo, Escudo | `ui/Logo.astro`, `ui/Escudo.astro` + `lib/marca.ts` | Imagen desde `/api/contenido/logo` (heráldico) y `/api/contenido/escudo` (sello con Leo); `alt`, `width`, `height` obligatorios. Vacío, error o imagen rota: `escudo.webp` / `escudoJRF.webp` local |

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
| Contacto | `contacto/DatosContacto.tsx` | `client:idle` | `/contacto`; enlace al mapa, sin mapa incrustado _(v2, legado)_ |

Momentos de `design-taste-frontend` en Inicio (marcado estático, no islas): `picture-develops` en `#instalaciones` y `word-highlight` en `#colegio`.

---

---

## Versión efectiva — `feat/layout-base` (diseño de v1, arquitectura de `context/`)

Componentes `.astro` con `<script>` TypeScript (sin React por ahora). Colores solo con tokens del `@theme`; fuentes de v1 (Outfit + PT Sans). Datos vía `lib/api.ts`.

| Componente | Ruta | Patrón |
| --- | --- | --- |
| BaseLayout | `layouts/BaseLayout.astro` | `<html lang="es-MX">`, SEO básico, fuentes, enlace "Saltar al contenido", Header + `<main id="contenido">` + Footer |
| Página 404 | `pages/404.astro` + `public/.htaccess` | Centrada sobre blanco: `<picture>` (avif + webp de `assets/img/404.*`), h1 azul, texto, botón dorado "Ir al inicio". Entrada GSAP con `matchMedia` |
| Header | `components/layout/Header.astro` | Barra sticky `bg-azul-oscuro`; `Logo` + nombre, 5 enlaces con subrayado que se dibuja y `aria-current`, botón dorado "Inscripciones"; menú móvil con `aria-expanded` y `Esc` |
| Footer | `components/layout/Footer.astro` | `Escudo` + nombre + navegación + **contacto desde `/api/contenido/contacto`** (dirección con enlace a mapa, teléfono, WhatsApp, correo, horarios, redes solo si hay URL). Esqueleto → datos; error → enlace a `/contacto`; sin datos → columna oculta |
| Hero | `components/home/Hero.astro` | Diseño v1: fondo azul, `Escudo` con anillos, h1, CTAs, cifras de `historia.estadisticas` (ocultas si no hay). Entrada GSAP + bucles de ambiente + parallax del mouse; salida ligada al scroll. Todo en `matchMedia` (reduced-motion) |
| HeroGaleria | `components/home/HeroGaleria.astro` | `#galeria`: mosaico de las fotos de `hero[]` (1 / 2 / 3 / +3 fotos), apertura con `clip-path` y parallax por scroll, zoom 1.03 al hover. Sin fotos o con error → sección oculta |
| PorQueElegir | `components/home/PorQueElegir.astro` | `#bienvenida`: Leo (flotado, burbuja con vaivén) + `por_que_elegir` (etiqueta, título, subtítulo, 4 tarjetas con emoji, CTA si `cta_texto`). Fondo `azul-suave` |
| VideoRecorrido | `components/home/VideoRecorrido.astro` + `lib/media.ts` | `#recorrido`: marco 16:9 con video ambiental (muted, loop), póster ligero, botón play/pausa. Oculta si `video[]` vacío. Ancho completo, 16:9 con tope de 78 vh. Título de respaldo si viene "". Variantes Cloudinary 720/1280 por URL |
| Valores | `components/home/Valores.astro` | `#valores`: `valores` (etiqueta, título, subtítulo, 4 tarjetas con ícono Iconify o emoji). Fondo `gris` |
| Historia | `components/home/Historia.astro` | `#historia`: `historia` (título + acento, párrafos, checklist, CTA) + `Escudo` y dato destacado |
| GaleriaColegio | `components/home/GaleriaColegio.astro` | `#galeria-colegio`: mosaico de `galeria_colegio[]` (1/5/9 fotos) + visor PhotoSwipe. Fondo `azul-suave`, título `azul` |
| Testimonios | `components/home/Testimonios.astro` | `#testimonios`: slides horizontales + `<dialog>` de formulario con estrellas. Fondo `azul-oscuro`, título blanco, etiqueta y botón dorados, tarjetas blancas. Sin datos: muestra mensaje de vacío (no se oculta); error de carga: aviso. |
| Toast | `lib/toast.ts` + `#toaster` (BaseLayout) | `mostrarToast(msg, {tipo: 'exito'\|'error'\|'info'})`; popover (queda sobre `<dialog>`), cierre manual, pausa al hover |
| BannerModal | `components/home/BannerModal.astro` | `<dialog>` nativo con `banners[]`: imagen + panel (insignia "Aviso importante", título, descripción, botón si hay `enlace`), barra inferior con "Cerrar" y navegación si hay varios. Se abre **en cada carga**; entrada/salida con GSAP |

| FormPreinscripcion | `components/inscripciones/` (`FormPreinscripcion`, `Selector`, `Opciones`, `Domicilio`; `Campo` vive en `components/ui/`, compartido con Contacto) + `pages/inscripciones.astro` + `lib/preinscripcion.ts` | 3 pasos (alumno, tutor, contacto), un solo POST. Estilos globales bajo `#preinscripcion` (`.control`, `.rotulo-campo`, `.opcion`/`.salon`, `.subtitulo`, `.boton`). Error bajo cada campo, aviso `role="alert"`, éxito con folio, descarga del PDF (Blob en memoria, nunca en storage) y envío por correo |
| Aviso de privacidad | `components/legal/AvisoTexto.astro` (texto único) + `components/legal/AvisoModal.astro` (`<dialog>` en `/inscripciones`) + `pages/aviso-de-privacidad.astro` | En el formulario se abre en modal (pedido del usuario: no perder la atención); la página queda para el resto del sitio y sin JS. Datos desde `/api/contenido/contacto` con respaldo de `lib/colegio.ts`. Fuente: jrf-site `context/aviso-privacidad.md` |
| Contacto | `pages/contacto.astro` + `components/contacto/FormContacto.astro` | Tarjetas de dato (ícono + rótulo) desde `getContacto()`, redes solo con URL, iframe de Google Maps con `coordenadas` + enlace «Cómo llegar». Error → datos de respaldo + aviso. Formulario (nombre, email, teléfono y asunto opcionales, mensaje) → `api.enviarContacto` (POST `/api/contacto`, solo manda correo, no se guarda); honeypot `sitio_web`; errores 422 bajo cada campo; éxito con toast |
| Íconos | `components/ui/icons/iconos.ts` (catálogo `ICONOS`, `crearIcono`, `svgIcono`) + `Icono.astro` | Único lugar donde se declaran paths SVG de trazo: cerrar, menú, chevron, flecha, check, estrella, contacto (dirección, teléfono, WhatsApp, correo, horario), redes y avisos (éxito, error, info). Plantillas: `<Icono nombre="cerrar" class="h-5 w-5" grosor={2.5} />`; scripts: `crearIcono(nombre, { clase })`. Los de `valores` siguen en Iconify (vienen del admin) |

| Nosotros | `pages/nosotros.astro` + `components/nosotros/` (`Portada`, `MisionVision`, `Personal`) | Portada a dos columnas (texto + foto 4:3; sin foto, `Escudo`), misión/visión en tarjetas blancas sobre `azul`, personal en tarjetas 4:5 centradas sobre `azul-suave`. Campo vacío → se oculta su bloque |
| Instalaciones | `pages/instalaciones.astro` + `components/instalaciones/Galeria.astro` | Sección `azul` con todas las fotos (1 / 2 / 3 columnas, filas centradas), título y descripción bajo la foto si vienen; visor PhotoSwipe con pie. Sin fotos o error → mensaje (la página no queda vacía) |
| Servicios | `pages/servicios.astro` + `components/servicios/Servicios.astro` | Intro (texto + cartel), clases (3 col, `azul-suave`), extraescolares (4 col, `azul`), comedor. Carteles `aspect-video` con `object-contain` + visor PhotoSwipe. Sección sin datos → oculta; error → aviso bajo el h1 |
| Invitacion | `components/ui/Invitacion.astro` | Cierre de página con botón dorado a `/contacto` |
| BotonWhatsapp | `components/layout/BotonWhatsapp.astro` (en `BaseLayout`) | Flotante abajo a la derecha, `z-40`, en todas las páginas. `api.getWhatsapp()` + `enlaceWhatsapp()` de `lib/telefono.ts` (antepone 52 a 10 dígitos). Sin número o con error → oculto |

Compartido: `lib/entrada.ts` (`entradaPortada()`, entrada única de `[data-entrada]`), `medirRazon` en `lib/media.ts`, `styles/photoswipe.css` (paleta del visor).

Librería: `lib/api.ts` (cliente único + `getInicio()` deduplicado), `lib/types.ts`, `lib/colegio.ts` (enlaces de navegación compartidos).

Pendientes de v1 por portar a esta versión: Pilares (`valores`), video (`video[]`), Sobre nosotros (`historia`), galería del colegio (`galeria_colegio[]`). Ver `progress-tracker.md`.
