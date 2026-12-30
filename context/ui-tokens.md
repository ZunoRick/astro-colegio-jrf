# UI Tokens — Sitio Público

**Única fuente de verdad de estilo.** Nada de valores sueltos (hex, px de espaciado, radios) en el JSX o el CSS: todo sale de aquí. Los tokens se declaran una vez en `src/styles/global.css` y se consumen como variables CSS y utilidades Tailwind.

---

## Paleta oficial

```css
--color-azul:          #1B458C;
--color-azul-oscuro:   #132f61;
--color-azul-claro:    #2a5ab5;
--color-azul-suave:    #e8eef8;
--color-dorado:        #F2AA24;
--color-dorado-oscuro: #c9891a;
--color-dorado-claro:  #f7c96a;
--color-gris:          #F4F4F4;
--color-texto:         #1A1A1A;
--color-error:         #B91C1C;
--color-whatsapp:      #128C4A;
```

### Roles de cada color

| Token | Rol | Uso típico |
| --- | --- | --- |
| `--color-azul` | **Primario / marca** | Header, títulos de sección, fondos de bloque primario |
| `--color-azul-oscuro` | Primario intenso | Footer, hovers de primario, texto sobre azul-suave |
| `--color-azul-claro` | Primario suave | Acentos, estados, degradados con azul |
| `--color-azul-suave` | Primario tenue | Fondos de sección alternos, tarjetas, superficies |
| `--color-dorado` | **Acento / CTA** | Botones de acción, subrayados, íconos destacados |
| `--color-dorado-oscuro` | Acento intenso | Hover/active de CTA dorado |
| `--color-dorado-claro` | Acento suave | Fondos de realce, badges, detalles |
| `--color-gris` | Neutro superficie | Fondos neutros, separadores suaves |
| `--color-texto` | **Texto base** | Cuerpo de texto y titulares sobre fondos claros |
| `--color-error` | Error de formulario | Mensajes y borde de campo inválido; nunca como acento |
| `--color-whatsapp` | Botón flotante de WhatsApp | Solo ese botón, con ícono blanco |

**Reglas de uso**
- **Azul = estructura y marca. Dorado = acción y realce.** No inviertas los roles (el dorado no es fondo de página; el azul no es el color de todos los botones).
- CTAs primarios en **dorado**; sobre dorado, el texto va en `--color-azul-oscuro` o blanco según contraste.
- Texto de cuerpo siempre `--color-texto` sobre fondos claros; blanco sobre azul.
- Verifica contraste AA en cada combinación (ver `ui-rules.md`).

---

## Mapeo en Tailwind v4 (`global.css`)

```css
@import "tailwindcss";

@theme {
  --color-azul:          #1B458C;
  --color-azul-oscuro:   #132f61;
  --color-azul-claro:    #2a5ab5;
  --color-azul-suave:    #e8eef8;
  --color-dorado:        #F2AA24;
  --color-dorado-oscuro: #c9891a;
  --color-dorado-claro:  #f7c96a;
  --color-gris:          #F4F4F4;
  --color-texto:         #1A1A1A;

  /* Tipografía — oficial del Colegio JRF */
  --font-display: "Baloo 2", cursive;               /* títulos y marca (700–800) */
  --font-sans: "Nunito", system-ui, sans-serif;     /* texto corrido e interfaz (400–700) */

  /* Radios — marca "muy redondeada" (16–24px) */
  --radius-sm: 0.75rem;   /* 12px */
  --radius-md: 1rem;      /* 16px */
  --radius-lg: 1.375rem;  /* 22px */
  --radius-full: 9999px;

  /* Sombras — incl. la sombra sólida inferior característica de los botones */
  --shadow-sm: 0 1px 2px rgb(19 47 97 / 0.06);
  --shadow-md: 0 6px 20px rgb(19 47 97 / 0.10);
  --shadow-lg: 0 16px 40px rgb(19 47 97 / 0.14);
  --shadow-btn-azul:   0 5px 0 var(--color-azul-oscuro);
  --shadow-btn-dorado: 0 5px 0 var(--color-dorado-oscuro);
}
```

Con esto quedan disponibles utilidades como `bg-azul`, `text-texto`, `bg-azul-suave`, `text-dorado`, `rounded-md`, `shadow-md`, `font-display`. **Usa estas, no valores arbitrarios.**

Fuentes: cárgalas desde Google Fonts (`Baloo 2` 500–800, `Nunito` 400–700) con `preconnect` y
`display=swap` para no bloquear el render. **Baloo 2** solo para titulares y elementos de marca;
**Nunito** para todo el cuerpo e interfaz.

### Botón con sombra sólida inferior (patrón de marca)

Los botones llevan una **sombra sólida inferior** (no difusa) y se levantan en hover:

```css
/* primario azul */
background: var(--color-azul); color:#fff;
border-radius: var(--radius-md);
box-shadow: var(--shadow-btn-azul);       /* 0 5px 0 #132f61 */
/* :hover → background: var(--color-azul-claro); transform: translateY(-2px); */

/* CTA dorado */
background: var(--color-dorado); color: var(--color-azul-oscuro);
box-shadow: var(--shadow-btn-dorado);     /* 0 5px 0 #c9891a */
```

### Franja diagonal de "obra" (acento de marca)

Franja de rayas diagonales azul/dorado, usada como acento (cabecera del sitio en construcción, separadores):

```css
background-image: repeating-linear-gradient(135deg,
  var(--color-dorado) 0 28px, var(--color-azul-oscuro) 28px 56px);
background-size: 56px 100%;   /* animable con un keyframe de desplazamiento; respeta reduced-motion */
```

---

## Escala de espaciado

Usa la escala de Tailwind (múltiplos de 0.25rem). Ritmo vertical de secciones generoso:

- Padding vertical de sección: `py-16` (móvil) → `py-24`/`py-32` (desktop).
- Ancho de contenido: contenedor centrado, máx. ~`max-w-6xl`, con padding lateral `px-4 md:px-8`.
- Gap de grids (beneficios/valores/galerías): `gap-6` → `gap-8`.

## Tipografía (escala)

- `h1` (hero de página): grande y en `font-display`. Único por página, estático.
- `h2` (títulos de sección): medio, `font-display`.
- Etiqueta de sección (`etiqueta` de la API): pequeña, mayúsculas suaves, en `text-dorado` o `text-azul-claro`.
- Cuerpo: cómodo (`text-base`/`text-lg`), interlineado holgado, `text-texto`.

## Superficies y jerarquía

- Fondo de página: blanco o `--color-gris` muy sutil.
- Secciones alternas: alternar blanco / `--color-azul-suave` para separar bloques sin líneas duras.
- Tarjetas: fondo blanco, `rounded-md`, `shadow-sm` en reposo → `shadow-md` en hover.
- Bloques primarios (ej. CTA de "por qué elegir"): fondo `--color-azul` con texto blanco y CTA dorado.

> Cualquier token nuevo (más radios, más sombras, breakpoints custom) se agrega **aquí primero** y
> luego se usa. Nunca al revés.
