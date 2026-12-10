import gsap from 'gsap';

export type TipoToast = 'exito' | 'error' | 'info';

interface Opciones {
	tipo?: TipoToast;
	/** ms; 0 = no se cierra solo. */
	duracion?: number;
}

const MAX = 3;

const ICONO: Record<TipoToast, { color: string; path: string }> = {
	exito: {
		color: 'bg-emerald-100 text-emerald-700',
		path: 'M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
	},
	error: {
		color: 'bg-red-100 text-red-700',
		path: 'M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z',
	},
	info: {
		color: 'bg-azul-suave text-azul',
		path: 'm11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z',
	},
};

const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function svg(path: string, clase: string) {
	const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	s.setAttribute('viewBox', '0 0 24 24');
	s.setAttribute('fill', 'none');
	s.setAttribute('stroke', 'currentColor');
	s.setAttribute('stroke-width', '2');
	s.setAttribute('stroke-linecap', 'round');
	s.setAttribute('stroke-linejoin', 'round');
	s.setAttribute('class', clase);
	s.setAttribute('aria-hidden', 'true');
	const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
	p.setAttribute('d', path);
	s.append(p);
	return s;
}

/**
 * Notificación breve. Reutilizable en cualquier formulario:
 *   mostrarToast('Mensaje enviado');
 *   mostrarToast('No se pudo enviar', { tipo: 'error' });
 * Vive en el contenedor `#toaster` (popover) de BaseLayout, así queda por encima de un <dialog> abierto.
 */
export function mostrarToast(mensaje: string, { tipo = 'exito', duracion = 5000 }: Opciones = {}) {
	const cont = document.getElementById('toaster');
	if (!cont) return;

	while (cont.children.length >= MAX) cont.firstElementChild?.remove();

	const { color, path } = ICONO[tipo];
	const toast = document.createElement('div');
	toast.className =
		'pointer-events-auto flex items-start gap-3 rounded-2xl border border-azul/10 bg-white p-4 pr-3 shadow-xl shadow-azul-oscuro/15';
	toast.setAttribute('role', tipo === 'error' ? 'alert' : 'status');

	const icono = document.createElement('span');
	icono.className = `flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${color}`;
	icono.append(svg(path, 'h-5 w-5'));

	const texto = document.createElement('p');
	texto.className = 'flex-1 py-1.5 font-body text-[0.95rem] leading-snug text-texto';
	texto.textContent = mensaje;

	const cerrar = document.createElement('button');
	cerrar.type = 'button';
	cerrar.setAttribute('aria-label', 'Cerrar notificación');
	cerrar.className =
		'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-texto/50 transition-colors hover:bg-gris hover:text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul';
	cerrar.append(svg('M6 18 18 6M6 6l12 12', 'h-4 w-4'));

	toast.append(icono, texto, cerrar);
	cont.append(toast);
	if (!cont.matches(':popover-open')) cont.showPopover();

	let timer: number | undefined;
	let cerrado = false;
	const quitar = () => {
		if (cerrado) return;
		cerrado = true;
		window.clearTimeout(timer);
		const fin = () => {
			toast.remove();
			if (!cont.childElementCount && cont.matches(':popover-open')) cont.hidePopover();
		};
		if (reducido()) fin();
		else gsap.to(toast, { autoAlpha: 0, y: 12, duration: 0.2, ease: 'power2.in', onComplete: fin });
	};
	const armar = () => {
		if (duracion > 0) timer = window.setTimeout(quitar, duracion);
	};

	cerrar.addEventListener('click', quitar);
	toast.addEventListener('mouseenter', () => window.clearTimeout(timer));
	toast.addEventListener('mouseleave', armar);
	toast.addEventListener('focusin', () => window.clearTimeout(timer));
	toast.addEventListener('focusout', armar);

	if (!reducido()) gsap.from(toast, { autoAlpha: 0, y: 20, duration: 0.35, ease: 'power3.out', clearProps: 'all' });
	armar();
}
