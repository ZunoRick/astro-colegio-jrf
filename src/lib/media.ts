export interface VariantesVideo {
	/** Ligera para móvil (~720 px de ancho). */
	movil: string;
	/** Para pantallas ≥ 768 px (~1280 px de ancho). */
	escritorio: string;
	/** Fotograma inicial; "" si no se puede derivar. */
	poster: string;
}

const CLOUDINARY_VIDEO = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/video\/upload\/)(.+)$/;
/** Segmento de transformación: "q_auto", "w_720,vc_auto"… (prefijo de 1–3 letras + "_"). */
const TRANSFORMACION = /^[a-z]{1,3}_[^/]*\//;

/**
 * Deriva variantes de entrega de un video de Cloudinary cambiando solo la URL.
 * Si la URL no es de Cloudinary se usa tal cual (sin póster).
 */
export function variantesVideo(url: string): VariantesVideo | null {
	if (!url) return null;
	const m = url.match(CLOUDINARY_VIDEO);
	if (!m) return { movil: url, escritorio: url, poster: '' };

	const [, base, resto] = m;
	// Se descarta la transformación previa (p. ej. "q_auto") y se reaplica con el ancho.
	const ruta = resto.replace(TRANSFORMACION, '').replace(/\.[a-z0-9]+$/i, '');
	return {
		movil: `${base}q_auto,w_720,vc_auto/${ruta}.mp4`,
		escritorio: `${base}q_auto,w_1280,vc_auto/${ruta}.mp4`,
		poster: `${base}so_0,w_1280,q_auto,f_auto/${ruta}.jpg`,
	};
}

const CLOUDINARY_IMAGEN = /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(.+)$/;

/** Imagen de Cloudinary al ancho pedido (miniatura vs. visor). Otras URLs pasan sin cambio. */
export function imagenAncho(url: string, ancho: number): string {
	const m = url.match(CLOUDINARY_IMAGEN);
	if (!m) return url;
	return `${m[1]}q_auto,f_auto,w_${ancho}/${m[2].replace(TRANSFORMACION, '')}`;
}

/** Proporción alto/ancho medida con una miniatura de pocos KB (PhotoSwipe la necesita); 0.75 si falla. */
export function medirRazon(url: string): Promise<number> {
	return new Promise((ok) => {
		const i = new Image();
		i.onload = () => ok(i.naturalWidth ? i.naturalHeight / i.naturalWidth : 0.75);
		i.onerror = () => ok(0.75);
		i.src = imagenAncho(url, 120);
	});
}
