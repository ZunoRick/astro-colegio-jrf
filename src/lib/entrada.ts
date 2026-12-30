import gsap from 'gsap';

/** Entrada única de la cabecera de página (`[data-entrada]`). Con reduced-motion no hay movimiento. */
export function entradaPortada() {
	gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
		gsap.from('[data-entrada]', {
			autoAlpha: 0,
			y: 16,
			duration: 0.5,
			ease: 'power3.out',
			stagger: 0.06,
			clearProps: 'all',
		});
	});
}
