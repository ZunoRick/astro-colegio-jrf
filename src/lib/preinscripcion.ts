/** Opciones y reglas del formulario de preinscripción. Espejo de la validación del backend. */
import type { Parentesco } from './types';
import { AVISO_TELEFONO, telefonoValido } from './telefono';

export const PARENTESCOS: { valor: Parentesco; etiqueta: string }[] = [
	{ valor: 'madre', etiqueta: 'Madre' },
	{ valor: 'padre', etiqueta: 'Padre' },
	{ valor: 'tutor_legal', etiqueta: 'Tutor legal' },
	{ valor: 'otro', etiqueta: 'Otro' },
];

export const GENEROS = [
	{ valor: 'F', etiqueta: 'Femenino' },
	{ valor: 'M', etiqueta: 'Masculino' },
];

export const SI_NO = [
	{ valor: 'si', etiqueta: 'Sí' },
	{ valor: 'no', etiqueta: 'No' },
];

export const ESCOLARIDADES = [
	{ valor: 'sin_estudios', etiqueta: 'Sin estudios' },
	{ valor: 'primaria', etiqueta: 'Primaria' },
	{ valor: 'secundaria', etiqueta: 'Secundaria' },
	{ valor: 'bachillerato', etiqueta: 'Bachillerato' },
	{ valor: 'carrera_tecnica', etiqueta: 'Carrera técnica' },
	{ valor: 'licenciatura', etiqueta: 'Licenciatura' },
	{ valor: 'posgrado', etiqueta: 'Posgrado' },
];

export const ENTIDADES = [
	'Aguascalientes',
	'Baja California',
	'Baja California Sur',
	'Campeche',
	'Chiapas',
	'Chihuahua',
	'Ciudad de México',
	'Coahuila',
	'Colima',
	'Durango',
	'Estado de México',
	'Guanajuato',
	'Guerrero',
	'Hidalgo',
	'Jalisco',
	'Michoacán',
	'Morelos',
	'Nayarit',
	'Nuevo León',
	'Oaxaca',
	'Puebla',
	'Querétaro',
	'Quintana Roo',
	'San Luis Potosí',
	'Sinaloa',
	'Sonora',
	'Tabasco',
	'Tamaulipas',
	'Tlaxcala',
	'Veracruz',
	'Yucatán',
	'Zacatecas',
];

export const LUGARES_NACIMIENTO = [...ENTIDADES, 'Extranjero'];

/** Cómo se enteró del colegio. Valores = enum del backend (sin 'sitio_web': es el valor por defecto y se rechaza). */
export const FUENTES = [
	{
		valor: 'recomendacion_familiar',
		etiqueta: 'Recomendación por un familiar',
	},
	{ valor: 'familiar_inscrito', etiqueta: 'Familiar inscrito' },
	{ valor: 'preescolar_incorporado', etiqueta: 'Preescolar incorporado' },
	{ valor: 'evento', etiqueta: 'Evento del colegio' },
	{ valor: 'redes', etiqueta: 'Redes sociales' },
	{ valor: 'cartel_publicitario', etiqueta: 'Cartel publicitario' },
	{ valor: 'otro', etiqueta: 'Otro' },
];

export const GRADOS = [1, 2, 3, 4, 5, 6].map((g) => ({
	valor: String(g),
	etiqueta: `${g}.º`,
}));

/** Ciclo actual y siguiente. El ciclo empieza en agosto. */
export function ciclosEscolares(hoy = new Date()): [string, string] {
	const inicio =
		hoy.getMonth() >= 7 ? hoy.getFullYear() : hoy.getFullYear() - 1;
	return [`${inicio}-${inicio + 1}`, `${inicio + 1}-${inicio + 2}`];
}

const iso = (d: Date) =>
	`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Fecha de nacimiento válida: antes de hoy y no más de 18 años atrás (hora local). */
export function limitesNacimiento(hoy = new Date()): {
	min: string;
	max: string;
} {
	const [a, m, d] = [hoy.getFullYear(), hoy.getMonth(), hoy.getDate()];
	return { min: iso(new Date(a - 18, m, d)), max: iso(new Date(a, m, d - 1)) };
}

/** Años cumplidos a partir de "YYYY-MM-DD". */
export function edadDe(fecha: string, hoy = new Date()): number {
	const [a, m, d] = fecha.split('-').map(Number);
	const sinCumplir =
		hoy.getMonth() + 1 < m || (hoy.getMonth() + 1 === m && hoy.getDate() < d);
	return hoy.getFullYear() - a - (sinCumplir ? 1 : 0);
}

type Regla = (
	v: string,
	valor: (nombre: string) => string,
	hoy: Date,
) => string;

const texto =
	(falta: string, max = 100): Regla =>
	(v) =>
		!v ? falta : v.length > max ? `Usa ${max} caracteres como máximo.` : '';

const opcional =
	(max: number): Regla =>
	(v) =>
		v.length > max ? `Usa ${max} caracteres como máximo.` : '';

const entre =
	(min: number, max: number): Regla =>
	(v) =>
		/^\d+$/.test(v) && Number(v) >= min && Number(v) <= max
			? ''
			: `Escribe una edad de ${min} a ${max} años.`;

const unaDe =
	(valores: string[], falta: string): Regla =>
	(v) =>
		valores.includes(v) ? '' : falta;

const valores = (opciones: { valor: string }[]) => opciones.map((o) => o.valor);

const telefonoOpcional: Regla = (v) =>
	!v || telefonoValido(v) ? '' : AVISO_TELEFONO;

const domicilio = (de: string): Record<string, Regla> => ({
	[`${de}.domicilio.calle`]: texto('Escribe la calle.', 150),
	[`${de}.domicilio.numero_exterior`]: texto('Escribe el número exterior.', 20),
	[`${de}.domicilio.numero_interior`]: opcional(20),
	[`${de}.domicilio.colonia`]: texto('Escribe la colonia.'),
	[`${de}.domicilio.municipio`]: texto('Escribe la alcaldía o municipio.'),
	[`${de}.domicilio.entidad`]: unaDe(ENTIDADES, 'Elige la entidad.'),
	[`${de}.domicilio.codigo_postal`]: (v) =>
		/^\d{5}$/.test(v) ? '' : 'El código postal tiene 5 dígitos.',
});

/**
 * Cada regla recibe el valor sin espacios sobrantes y devuelve el motivo, o "" si es válido.
 * Las claves son los `name` de los campos y las mismas que usa la API en sus errores 422.
 */
export const REGLAS: Record<string, Regla> = {
	'alumno.grado': unaDe(valores(GRADOS), 'Elige el grado al que ingresa.'),
	'alumno.ciclo_escolar': (v, _, hoy) =>
		ciclosEscolares(hoy).includes(v) ? '' : 'Elige el ciclo escolar.',
	'alumno.apellido_paterno': texto('Escribe el apellido paterno.'),
	'alumno.apellido_materno': opcional(100),
	'alumno.nombre': texto('Escribe el nombre del alumno.'),
	'alumno.fecha_nacimiento': (v, _, hoy) => {
		const { min, max } = limitesNacimiento(hoy);
		if (!/^\d{4}-\d{2}-\d{2}$/.test(v))
			return 'Elige la fecha de nacimiento completa.';
		if (v > max) return 'La fecha debe ser anterior a hoy.';
		return v < min ? 'La fecha no puede ser de hace más de 18 años.' : '';
	},
	'alumno.edad': entre(4, 18),
	'alumno.genero': unaDe(valores(GENEROS), 'Elige una opción.'),
	'alumno.curp': (v) =>
		/^[A-Z]{4}\d{6}[HMX][A-Z]{5}[A-Z0-9]\d$/.test(v)
			? ''
			: 'Revisa la CURP: son 18 caracteres.',
	'alumno.lugar_nacimiento': unaDe(
		LUGARES_NACIMIENTO,
		'Elige el lugar de nacimiento.',
	),
	'alumno.religion': texto('Escribe la religión o “Ninguna”.'),
	'alumno.tipo_sangre': texto('Escribe el tipo de sangre, como O+.', 20),
	...domicilio('alumno'),
	'alumno.inscrito_otra_escuela': unaDe(valores(SI_NO), 'Elige sí o no.'),
	'alumno.escuela_procedencia': (v, valor, hoy) =>
		valor('alumno.inscrito_otra_escuela') === 'si'
			? texto('Escribe el nombre de la escuela.', 150)(v, valor, hoy)
			: '',

	'tutor.apellido_paterno': texto('Escribe el apellido paterno.'),
	'tutor.apellido_materno': opcional(100),
	'tutor.nombre': texto('Escribe el nombre del padre, madre o tutor.'),
	'tutor.parentesco': unaDe(valores(PARENTESCOS), 'Elige el parentesco.'),
	'tutor.edad': entre(18, 99),
	'tutor.escolaridad': unaDe(
		valores(ESCOLARIDADES),
		'Elige el último grado de estudios.',
	),
	'tutor.ocupacion': texto('Escribe la ocupación.'),
	...domicilio('tutor'),

	'contacto.telefono_celular': (v) => (telefonoValido(v) ? '' : AVISO_TELEFONO),
	'contacto.telefono_fijo': telefonoOpcional,
	'contacto.telefono_oficina': telefonoOpcional,
	'contacto.email': (v) =>
		v.length <= 255 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
			? ''
			: 'Escribe un correo válido, como nombre@correo.com.',

	fuente: (v) =>
		!v || valores(FUENTES).includes(v) ? '' : 'Elige una opción de la lista.',
	acepta_aviso: (v) =>
		v === 'si'
			? ''
			: 'Para enviar la preinscripción debes aceptar el aviso de privacidad.',
};
