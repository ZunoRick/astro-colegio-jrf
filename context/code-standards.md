# Code Standards — Sitio Público

Reglas de código no negociables. Si un PR las rompe, no está listo.

## TypeScript

- **TypeScript en todo**: `lib/`, islas React y cualquier lógica. `strict: true`.
- **Tipa las respuestas de la API** con las interfaces de `lib/types.ts` (derivadas de la forma real de la API, ver `architecture.md`).
- **Sin `any`** salvo justificación puntual y comentada en la línea.
- Nada de `@ts-ignore` sin comentario que explique por qué.

## Datos y API

- **Un solo lugar para el fetch**: el cliente `lib/api.ts`. **Cero `fetch()` sueltos** por el árbol de componentes.
- **Un método tipado por endpoint.** Pasa siempre un `AbortSignal` para poder cancelar en `useEffect`.
- **Maneja siempre los tres estados**: cargando / error / vacío-o-datos. Un fetch sin manejo de error **no se acepta**.
- **Nunca muestres datos crudos vacíos**: nada de comillas vacías, `undefined`, `null` ni "[object Object]" en pantalla. Si un campo viene `""`, oculta ese texto. Si un array viene `[]`, oculta la sección.

## Reglas de renderizado condicional (de la API)

- `cta_texto === ""` → no renderizar el botón.
- `enlace === ""` (banner) → no es clickeable (renderiza como bloque estático, no como `<a>`).
- `alt/titulo/descripcion === ""` → omite ese texto; no dejes el hueco ni el marcado vacío.
- Array de sección vacío → **oculta la sección completa** (incluidos títulos/etiquetas de esa sección).

## Nombres

- **Dominio en español** para lo que refleja la API: `titulo`, `descripcion`, `beneficios`, `por_que_elegir`, `valores`, `hero`, `banners`… No traduzcas estos campos.
- **Infraestructura en inglés** está bien: `api`, `getJson`, `MediaItem`, `signal`, `Skeleton`.
- Componentes en `PascalCase`; archivos de componente igual (`Hero.tsx`, `SectionError.tsx`).
- Rutas/páginas en minúscula y en español (`nosotros.astro`, `inscripciones.astro`).

## Estilos

- **Solo tokens** de `ui-tokens.md`. Prohibido meter hex sueltos en JSX/CSS. Los colores viven como variables CSS y clases Tailwind mapeadas en `@theme`.
- Móvil primero. Ver `ui-rules.md` para breakpoints y densidad.
- Sin estilos en línea salvo valores dinámicos calculados (ej. `style={{ transform }}` para animación).

## Accesibilidad (mínimos)

- `<html lang="es">`, jerarquía de headings correcta (un solo `<h1>` por página, en la cáscara estática).
- Imágenes con `alt` real cuando la API lo provee; decorativas con `alt=""`.
- Foco visible, navegación por teclado, `aria-*` donde aplique.
- Toda animación respeta `prefers-reduced-motion`.

## Componentes

- Antes de crear uno, **revisa `ui-registry.md`**. Si existe algo similar, iguala su patrón.
- Cada sección dinámica es **autónoma**: su fetch, sus tres estados, su render.
- Primitivos (`ui/`) sin lógica de dominio; reutilizables.
- Al terminar, **registra** el componente en `ui-registry.md`.

## Git

- Commits **pequeños y descriptivos**, en presente. Un commit = un cambio coherente.
- No commitees `.env` con valores reales, ni `dist/` durante desarrollo (salvo que el flujo de despliegue lo requiera; ver `architecture.md`).

## Definition of Done (por sección)

- [ ] Consume la API vía `lib/api.ts` (tipado, sin `fetch` suelto).
- [ ] Maneja carga (skeleton), error (fallback discreto) y vacío (oculta la sección).
- [ ] Sin hex sueltos: solo tokens de `ui-tokens.md`.
- [ ] Planeada y verificada con `design-taste-frontend` (gate en `PASS`, o FAILs con waiver justificado).
- [ ] Animación con `gsap-core` y respeta `prefers-reduced-motion`.
- [ ] Micro-interacciones pulidas con `emil-design-eng`.
- [ ] Accesible (headings, `alt`, foco, teclado).
- [ ] Compila (`astro build`) sin errores ni warnings de tipos.
- [ ] Pasada final con `impeccable`.
- [ ] Registrado en `ui-registry.md` y marcado en `progress-tracker.md`.
