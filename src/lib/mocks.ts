import type { Testimonio } from './types';

/** Datos de EJEMPLO para maquetar la UI. Solo se cargan en desarrollo (ver api.getTestimonios). */
export const TESTIMONIOS_EJEMPLO: Testimonio[] = [
	{ id: 1, nombre: 'Familia Ejemplo A', calificacion: 5, opinion: 'Texto de ejemplo: mi hijo llega contento cada día y se nota el cariño de sus maestros.' },
	{ id: 2, nombre: 'Familia Ejemplo B', calificacion: 5, opinion: 'Texto de ejemplo: la comunicación con la escuela es constante y clara. Siempre nos sentimos informados.' },
	{ id: 3, nombre: 'Familia Ejemplo C', calificacion: 4, opinion: 'Texto de ejemplo: las actividades deportivas y artísticas ayudaron mucho a su confianza.' },
	{ id: 4, nombre: 'Familia Ejemplo D', calificacion: 5, opinion: 'Texto de ejemplo: instalaciones limpias y seguras. Recomendamos el colegio sin dudarlo.' },
];
