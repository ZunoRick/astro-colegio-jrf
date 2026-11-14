# Library Docs — Sitio Público

Patrones de uso de cada herramienta. **Verifica siempre la versión instalada** antes de usar una API concreta; este archivo describe el enfoque, no reemplaza la doc oficial.

---

## Astro (output estático)

- **Ruteo por archivos** en `src/pages/`. Un archivo = una ruta.
- **Cáscara estática**: layout, header, footer, SEO y textos fijos se prerenderizan.
- **Islas** para lo dinámico. Directivas de hidratación:
  - `client:load` → above-the-fold (hero de cada página).
  - `client:idle` → below-the-fold (resto de secciones). Ver el porqué en `architecture.md` §Renderizado.
- Astro pasa props del `.astro` a la isla; mantén el contrato simple.
- `output: 'static'` en `astro.config.mjs`. No uses SSR/adaptadores de servidor: **no hay Node en el server**.

## React (islas)

- Integración `@astrojs/react`.
- Cada isla dinámica: `useEffect` con fetch cancelable (`AbortController` + `signal`), estados `loading | error | data`.
- Limpia el efecto (aborta el fetch) en el `return` del `useEffect`.
- Sin librerías de estado global; el estado vive en cada isla. Si dos islas necesitan la misma data, considera pasarla desde la página o un fetch compartido — pero no montes un store para esto.

```tsx
function Hero() {
  const [state, setState] = useState<{status:"loading"|"error"|"ok"; data?:HomeData}>({status:"loading"});
  useEffect(() => {
    const c = new AbortController();
    api.getHome(c.signal)
      .then(data => setState({status:"ok", data}))
      .catch(() => setState({status:"error"}));
    return () => c.abort();
  }, []);
  if (state.status === "loading") return <Skeleton variant="hero" />;
  if (state.status === "error")   return <SectionError />;
  if (!state.data?.hero.length)   return null;      // vacío → oculta
  return /* … render … */;
}
```

## Tailwind CSS v4

- Configuración por CSS con `@theme` en `src/styles/global.css`. **Ahí** se mapean los tokens de `ui-tokens.md` a variables y utilidades.
- Usa **utilidades mapeadas a tokens**, no valores arbitrarios de color. (`bg-azul`, no `bg-[#1B458C]`.)
- Móvil primero; breakpoints estándar de Tailwind.
- Verifica que la versión sea v4 antes de usar sintaxis v4 (`@theme`, `@source`).

## GSAP — vía skill `gsap-core`

- **Toda animación pasa por la skill `gsap-core`.** Ábrela antes de animar.
- Patrones permitidos: timeline de entrada del hero (una vez, al cargar), bucles suaves de marca (mascota, franja) y **uno o dos "momentos"** por página dentro de su propia sección. **No** hay fade-in al hacer scroll en cada sección ni en cada tarjeta (ver `ui-rules.md` §Animación).
- Usa `gsap.matchMedia()` para `prefers-reduced-motion`.
- **`prefers-reduced-motion`**: si el usuario lo pide, desactiva o reduce a fundidos mínimos. Nunca bloquees el contenido tras una animación.
- Limpia las animaciones/ScrollTriggers al desmontar la isla.
- La animación es realce, no requisito: el contenido debe ser legible aun sin JS de animación.

## Iconify

- Dos formatos en la data (ver `architecture.md` §Iconos): **emoji** y **nombre Iconify**.
- Centraliza en `ui/Icon`: si el string contiene `":"` → Iconify; si no → emoji.
- Usa `iconify-icon` (web component) o `@iconify/react`; elige uno y sé consistente.

## TypeScript

- `strict`. Tipa las respuestas con `lib/types.ts`.
- Evita `any`; prefiere uniones discriminadas para estados (`{status:"loading"} | {status:"error"} | {status:"ok"; data:T}`).

---

## Skills — cuándo y cómo

Las skills son parte del estándar. Los nombres son los de invocación reales (`skills-lock.json` fija las del proyecto; `emil-design-eng` e `impeccable` son globales). Detalle de cuándo entra cada una en `ui-rules.md`; resumen operativo:

| Skill | Momento | Para qué |
| --- | --- | --- |
| **`design-taste-frontend`** | Antes de maquetar una página y al verificarla | Plan por pantallas, copy, fotografías, composición, hover, gate en navegador |
| **`interface-design`** | Al diseñar primitivos, formulario y estados | Jerarquía, estados, consistencia de tokens a nivel componente |
| **`gsap-core`** | Al animar cualquier cosa | Timelines, ScrollTrigger, stagger, reduced-motion |
| **`emil-design-eng`** | Al pulir interacciones | Micro-interacciones, hovers, transiciones con buen gusto y "feel" |
| **`impeccable`** | Pasada final de cada sección | Limpieza, precisión, sin cabos sueltos; barra de calidad |

| **`astro`** | Al tocar config/CLI/estructura | Referencia de Astro |

Flujo recomendado por página: **planear** (`design-taste-frontend`) → **diseñar componentes** (`interface-design`) → **construir** (estándares) → **animar** (`gsap-core`) → **pulir el feel** (`emil-design-eng`) → **verificar** (gate de `design-taste-frontend`) → **cerrar** (`impeccable`).

### `design-taste-frontend` en este proyecto

- **Proyecto existente:** se construye en el stack propio (Astro + Tailwind + islas React). El kit de la skill se copia a `public/assets/` y se carga como archivos planos; **nunca** se editan sus archivos.
- **Colores y tipografía no se "reparten":** la marca ya existe. Usa `start.mjs brand` con la paleta de `ui-tokens.md` en lugar de `start.mjs deal`/`css`. Baloo 2 + Nunito se mantienen.
- **Requisitos:** Node 22+ y Chrome/Edge/Chromium. Scripts uno a la vez, en primer plano, con `--profile .taste-skill/chrome-check`.
- **Gate:** `gate.mjs --start dist/index.html --root dist --kind <kind> …`; rebuild antes de cada corrida. Un FAIL que choque con el contexto se registra en `.taste-skill/waivers.json` con su razón (ver precedencias en `ui-rules.md`).

> Cada skill define su propio alcance y sus reglas. Ábrela y síguela; no asumas su contenido de memoria.
