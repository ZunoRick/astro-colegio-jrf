/** El admin puede dejar saltos de línea sueltos: se colapsan a espacios. */
export const limpio = (t: string) => t.replace(/\s*\n\s*/g, ' ').trim();

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, clase: string, texto?: string) {
	const e = document.createElement(tag);
	e.className = clase;
	if (texto) e.textContent = texto;
	return e;
}

const ESTRELLA =
	'<path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.5a.56.56 0 0 1 1.04 0l2.13 5.11a.56.56 0 0 0 .47.35l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 0 0-.19.56l1.29 5.39a.56.56 0 0 1-.84.61l-4.73-2.89a.56.56 0 0 0-.58 0L6.98 20.54a.56.56 0 0 1-.84-.61l1.29-5.39a.56.56 0 0 0-.18-.56l-4.2-3.6a.56.56 0 0 1 .32-.99l5.52-.44a.56.56 0 0 0 .48-.35L11.48 3.5Z"/>';

/** Fila de 5 estrellas de solo lectura (calificación entera 0–5). */
export function estrellas(calificacion: number, clase = 'h-5 w-5'): HTMLElement {
	const n = Math.max(0, Math.min(5, Math.round(calificacion)));
	const fila = el('span', 'inline-flex gap-0.5 text-dorado');
	fila.setAttribute('role', 'img');
	fila.setAttribute('aria-label', `${n} de 5 estrellas`);
	for (let i = 1; i <= 5; i++) {
		const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
		svg.setAttribute('viewBox', '0 0 24 24');
		svg.setAttribute('class', clase);
		svg.setAttribute('fill', i <= n ? 'currentColor' : 'none');
		svg.setAttribute('stroke', 'currentColor');
		svg.setAttribute('stroke-width', '1.5');
		svg.setAttribute('aria-hidden', 'true');
		svg.innerHTML = ESTRELLA;
		fila.append(svg);
	}
	return fila;
}
