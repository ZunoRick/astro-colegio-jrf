import { crearIcono } from '@/components/ui/icons/iconos';

/** El admin puede dejar saltos de línea sueltos: se colapsan a espacios. */
export const limpio = (t: string) => t.replace(/\s*\n\s*/g, ' ').trim();

export function el<K extends keyof HTMLElementTagNameMap>(
	tag: K,
	clase: string,
	texto?: string,
) {
	const e = document.createElement(tag);
	e.className = clase;
	if (texto) e.textContent = texto;
	return e;
}

/** Fila de 5 estrellas de solo lectura (calificación entera 0–5). */
export function estrellas(
	calificacion: number,
	clase = 'h-5 w-5',
): HTMLElement {
	const n = Math.max(0, Math.min(5, Math.round(calificacion)));
	const fila = el('span', 'inline-flex gap-0.5 text-dorado');
	fila.setAttribute('role', 'img');
	fila.setAttribute('aria-label', `${n} de 5 estrellas`);
	for (let i = 1; i <= 5; i++) {
		const svg = crearIcono('estrella', { clase, grosor: 1.5, relleno: i <= n });
		fila.append(svg);
	}
	return fila;
}
