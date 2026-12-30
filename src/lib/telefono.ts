/** Teléfonos de México: 10 dígitos, sin lada internacional ni signos. */
export const DIGITOS_TELEFONO = 10;

export const AVISO_TELEFONO = `Escribe un teléfono de ${DIGITOS_TELEFONO} dígitos, solo números.`;

/** Deja solo dígitos y recorta a 10 (lo que escribe o pega la persona). */
export const limpiarTelefono = (v: string) =>
	v.replace(/\D/g, '').slice(0, DIGITOS_TELEFONO);

export const telefonoValido = (v: string) =>
	new RegExp(`^\\d{${DIGITOS_TELEFONO}}$`).test(v);

/** Enlace de chat: wa.me exige lada de país, así que a un número de 10 dígitos se le antepone 52. "" si no hay número. */
export function enlaceWhatsapp(v: string) {
	const digitos = (v ?? '').replace(/\D/g, '');
	if (!digitos) return '';
	return `https://wa.me/${digitos.length === DIGITOS_TELEFONO ? '52' : ''}${digitos}`;
}
