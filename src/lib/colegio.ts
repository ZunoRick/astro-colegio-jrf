/** Navegación compartida por Header y Footer. */
export const enlaces = [
	{ label: 'Inicio', href: '/' },
	{ label: 'Nosotros', href: '/nosotros' },
	{ label: 'Nuestros Servicios', href: '/servicios' },
	{ label: 'Instalaciones', href: '/instalaciones' },
	{ label: 'Contacto', href: '/contacto' },
] as const;

export const cta = { label: 'Inscripciones', href: '/inscripciones' } as const;

/** Datos reales del colegio: respaldo cuando la API de contacto no responde (nunca huecos). */
export const colegio = {
	nombre: 'Colegio Jesús Romero Flores',
	direccion:
		'Morelos 11, Santa Fe, Álvaro Obregón, C.P. 01210, Ciudad de México',
	correo: 'colegiojrf@gmail.com',
	telefono: '55 55 70 59 39',
} as const;

export const aviso = {
	label: 'Aviso de privacidad',
	href: '/aviso-de-privacidad',
} as const;
