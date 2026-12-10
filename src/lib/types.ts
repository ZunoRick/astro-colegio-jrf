export interface ApiResponse<T> {
	success: boolean;
	data: T;
}

export interface Institucional {
	id: number;
	url: string;
	nombre_oficial: string;
	cct: string;
	razon_social: string;
	rfc: string;
}

export interface EtiquetaValor {
	etiqueta: string;
	valor: string;
}

export interface Direccion {
	calle: string;
	colonia: string;
	ciudad: string;
	estado: string;
	codigo_postal: string;
}

export interface Horario {
	etiqueta: string;
	dias: string;
	apertura: string;
	cierre: string;
}

export interface Redes {
	facebook: string;
	x: string;
	instagram: string;
	youtube: string;
}

export interface ContactoData {
	institucional: Institucional;
	correo_principal: string;
	telefono_principal: string;
	whatsapp: string;
	correos_extra: EtiquetaValor[];
	telefonos_extra: EtiquetaValor[];
	direccion: Direccion;
	direccion_completa: string;
	coordenadas: { latitud: number; longitud: number } | null;
	horarios: Horario[];
	redes: Redes;
}

export interface MediaItem {
	id: number;
	url: string;
	/** Puede venir "". */
	alt: string;
	titulo: string;
	descripcion: string;
}

export interface Banner extends MediaItem {
	/** "" → el banner no es clickeable. */
	enlace: string;
}

export interface Estadistica {
	numero: string;
	etiqueta: string;
}

export interface Beneficio {
	/** Emoji (ej. "📚"). */
	icono: string;
	titulo: string;
	descripcion: string;
}

export interface PorQueElegir {
	etiqueta: string;
	titulo: string;
	subtitulo: string;
	/** "" → no mostrar el botón. */
	cta_texto: string;
	beneficios: Beneficio[];
}

export interface VideoItem {
	id: number;
	/** MP4 de Cloudinary (TODO(backend): confirmar si algún día llega un embed). */
	url: string;
	/** Puede venir "". */
	titulo: string;
	/** Puede venir "". */
	descripcion: string;
}

export interface ValorItem {
	/** Emoji ("📚") o nombre Iconify ("tabler:book"); puede venir "". */
	icono: string;
	titulo: string;
	descripcion: string;
}

export interface Valores {
	etiqueta: string;
	titulo: string;
	subtitulo: string;
	items: ValorItem[];
}

export interface Historia {
	etiqueta: string;
	titulo: string;
	/** Segunda parte del título, resaltada. Puede venir "". */
	titulo_acento: string;
	/** Párrafos separados por línea en blanco. */
	descripcion: string;
	destacado?: { numero: string; texto: string };
	checklist?: { texto: string }[];
	/** "" → no mostrar el botón. */
	cta_texto: string;
	estadisticas?: Estadistica[];
}

export interface Testimonio {
	id: number;
	nombre: string;
	/** 1 a 5. */
	calificacion: number;
	opinion: string;
}

export interface NuevoTestimonio {
	nombre: string;
	correo: string;
	calificacion: number;
	opinion: string;
}

/**
 * Respuesta de GET /api/contenido/inicio.
 * Solo se tipan los slots que ya se consumen.
 */
export interface InicioData {
	hero: MediaItem[];
	video?: VideoItem[];
	banners: Banner[];
	por_que_elegir?: PorQueElegir;
	valores?: Valores;
	historia?: Historia;
	galeria_colegio?: MediaItem[];
}
