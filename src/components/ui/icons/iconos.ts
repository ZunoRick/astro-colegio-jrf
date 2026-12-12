/**
 * Catálogo único de íconos del sitio (SVG de trazo, viewBox 24×24).
 * - En plantillas Astro: `<Icono nombre="cerrar" />`.
 * - En scripts de cliente: `crearIcono('cerrar')` (nodo) o `svgIcono('cerrar')` (texto para innerHTML).
 * Los íconos dinámicos del admin (Iconify, p. ej. `valores`) no pasan por aquí.
 */
export const ICONOS = {
	cerrar: 'M6 18 18 6M6 6l12 12',
	menu: 'M4 6h16M4 12h16M4 18h16',
	chevron: 'm6 9 6 6 6-6',
	flecha: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
	check: 'm5 12.5 4.5 4.5L19 7.5',
	estrella:
		'M11.48 3.5a.56.56 0 0 1 1.04 0l2.13 5.11a.56.56 0 0 0 .47.35l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 0 0-.19.56l1.29 5.39a.56.56 0 0 1-.84.61l-4.73-2.89a.56.56 0 0 0-.58 0L6.98 20.54a.56.56 0 0 1-.84-.61l1.29-5.39a.56.56 0 0 0-.18-.56l-4.2-3.6a.56.56 0 0 1 .32-.99l5.52-.44a.56.56 0 0 0 .48-.35L11.48 3.5Z',

	direccion:
		'M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
	telefono:
		'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
	whatsapp:
		'M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21zm6-12c0 3.5 3 6.5 6.5 6.5l1.5-1.5-2.5-1.5-1 1c-1-.5-2-1.5-2.5-2.5l1-1L11 6.5 9.5 8z',
	correo: 'M3 6h18v12H3zM3 7l9 6 9-6',
	horario: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',

	facebook: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
	instagram:
		'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01',
	x: 'M4 4l16 16M20 4L4 20',
	youtube:
		'M3 8a3 3 0 013-3h12a3 3 0 013 3v8a3 3 0 01-3 3H6a3 3 0 01-3-3zm7 1.5v5l4.5-2.5z',

	exito: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
	error:
		'M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z',
	info: 'm11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z',
} as const;

export type NombreIcono = keyof typeof ICONOS;

export interface OpcionesIcono {
	/** Clases del <svg> (tamaño y color; el trazo usa currentColor). */
	clase?: string;
	/** Grosor del trazo. Por defecto 2. */
	grosor?: number;
	/** Relleno sólido en lugar de solo trazo (p. ej. estrella marcada). */
	relleno?: boolean;
}

const NS = 'http://www.w3.org/2000/svg';

/** Nodo <svg> para scripts de cliente. Decorativo: `aria-hidden`. */
export function crearIcono(
	nombre: NombreIcono,
	{ clase = '', grosor = 2, relleno = false }: OpcionesIcono = {},
) {
	const s = document.createElementNS(NS, 'svg');
	s.setAttribute('viewBox', '0 0 24 24');
	s.setAttribute('fill', relleno ? 'currentColor' : 'none');
	s.setAttribute('stroke', 'currentColor');
	s.setAttribute('stroke-width', String(grosor));
	s.setAttribute('stroke-linecap', 'round');
	s.setAttribute('stroke-linejoin', 'round');
	if (clase) s.setAttribute('class', clase);
	s.setAttribute('aria-hidden', 'true');
	const p = document.createElementNS(NS, 'path');
	p.setAttribute('d', ICONOS[nombre]);
	s.append(p);
	return s;
}

/** Mismo ícono como texto, para `innerHTML` o plantillas de cadena. */
export function svgIcono(
	nombre: NombreIcono,
	{ clase = '', grosor = 2, relleno = false }: OpcionesIcono = {},
) {
	return `<svg viewBox="0 0 24 24" fill="${relleno ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round"${clase ? ` class="${clase}"` : ''} aria-hidden="true"><path d="${ICONOS[nombre]}"/></svg>`;
}
