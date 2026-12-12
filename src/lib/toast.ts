import gsap from 'gsap';
import { crearIcono } from '@/components/ui/icons/iconos';

export type TipoToast = 'exito' | 'error' | 'info';

interface Opciones {
	tipo?: TipoToast;
	/** ms; 0 = no se cierra solo. */
	duracion?: number;
}

const MAX = 3;

const COLOR: Record<TipoToast, string> = {
	exito: 'bg-emerald-100 text-emerald-700',
	error: 'bg-red-100 text-red-700',
	info: 'bg-azul-suave text-azul',
};

const reducido = () =>
	window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Notificación breve. Reutilizable en cualquier formulario:
 *   mostrarToast('Mensaje enviado');
 *   mostrarToast('No se pudo enviar', { tipo: 'error' });
 * Vive en el contenedor `#toaster` (popover) de BaseLayout, así queda por encima de un <dialog> abierto.
 */
export function mostrarToast(
	mensaje: string,
	{ tipo = 'exito', duracion = 5000 }: Opciones = {},
) {
	const cont = document.getElementById('toaster');
	if (!cont) return;

	while (cont.children.length >= MAX) cont.firstElementChild?.remove();

	const color = COLOR[tipo];
	const toast = document.createElement('div');
	toast.className =
		'pointer-events-auto flex items-start gap-3 rounded-2xl border border-azul/10 bg-white p-4 pr-3 shadow-xl shadow-azul-oscuro/15';
	toast.setAttribute('role', tipo === 'error' ? 'alert' : 'status');

	const icono = document.createElement('span');
	icono.className = `flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${color}`;
	icono.append(crearIcono(tipo, { clase: 'h-5 w-5' }));

	const texto = document.createElement('p');
	texto.className =
		'flex-1 py-1.5 font-body text-[0.95rem] leading-snug text-texto';
	texto.textContent = mensaje;

	const cerrar = document.createElement('button');
	cerrar.type = 'button';
	cerrar.setAttribute('aria-label', 'Cerrar notificación');
	cerrar.className =
		'flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-texto/50 transition-colors hover:bg-gris hover:text-texto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul';
	cerrar.append(crearIcono('cerrar', { clase: 'h-4 w-4' }));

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
			if (!cont.childElementCount && cont.matches(':popover-open'))
				cont.hidePopover();
		};
		if (reducido()) fin();
		else
			gsap.to(toast, {
				autoAlpha: 0,
				y: 12,
				duration: 0.2,
				ease: 'power2.in',
				onComplete: fin,
			});
	};
	const armar = () => {
		if (duracion > 0) timer = window.setTimeout(quitar, duracion);
	};

	cerrar.addEventListener('click', quitar);
	toast.addEventListener('mouseenter', () => window.clearTimeout(timer));
	toast.addEventListener('mouseleave', armar);
	toast.addEventListener('focusin', () => window.clearTimeout(timer));
	toast.addEventListener('focusout', armar);

	if (!reducido())
		gsap.from(toast, {
			autoAlpha: 0,
			y: 20,
			duration: 0.35,
			ease: 'power3.out',
			clearProps: 'all',
		});
	armar();
}
