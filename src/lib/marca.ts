// Logo y escudo desde la API. Sin URL, con error o si la imagen no carga:
// se usa el archivo local (`data-respaldo`), la marca nunca queda en blanco.
import { api } from './api';
import { imagenAncho } from './media';

const PEDIR = { logo: api.getLogo, escudo: api.getEscudo };

export async function pintarMarca(tipo: keyof typeof PEDIR) {
	let url = '';
	try {
		url = (await PEDIR[tipo]()).url;
	} catch {
		// Respaldo local.
	}
	document.querySelectorAll<HTMLImageElement>(`img[data-marca="${tipo}"]`).forEach((img) => {
		const respaldo = img.dataset.respaldo!;
		img.onerror = () => {
			img.onerror = null;
			img.src = respaldo;
		};
		// Doble del ancho mostrado, para pantallas de alta densidad.
		img.src = url ? imagenAncho(url, img.width * 2 || 800) : respaldo;
	});
}
