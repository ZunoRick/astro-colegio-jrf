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
	direccion: Direccion;
	direccion_completa: string;
	coordenadas: { latitud: number; longitud: number } | null;
	horarios: Horario[];
	redes: Redes;
}

/** GET /api/contenido/whatsapp. */
export interface WhatsappData {
	/** "" si el panel no tiene número capturado. */
	whatsapp: string;
}

export interface MarcaData {
	/** URL de Cloudinary; "" si el panel no tiene imagen cargada. */
	url: string;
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
	comentario: string;
	/** 0 a 5. */
	puntuacion: number;
	/** Y-m-d; puede ser null. */
	fecha: string | null;
}

/** Payload del POST /api/testimonios (queda pendiente de aprobación). */
export interface NuevoTestimonio {
	nombre: string;
	email: string;
	comentario: string;
	/** Entero 0 a 5. */
	puntuacion: number;
	/** Honeypot: debe ir vacío; con valor la API responde 422. */
	sitio_web?: string;
}

export type Parentesco = 'madre' | 'padre' | 'tutor_legal' | 'otro';

export interface Domicilio {
	calle: string;
	numero_exterior: string;
	/** Opcional: "". */
	numero_interior: string;
	colonia: string;
	municipio: string;
	entidad: string;
	codigo_postal: string;
}

interface Persona {
	apellido_paterno: string;
	/** Opcional: "". */
	apellido_materno: string;
	nombre: string;
	edad: number;
	domicilio: Domicilio;
}

/** Cuerpo de POST /api/preinscripciones. */
export interface PreinscripcionInput {
	alumno: Persona & {
		/** 1 a 6. */
		grado: number;
		/** "AAAA-AAAA". */
		ciclo_escolar: string;
		/** "YYYY-MM-DD". */
		fecha_nacimiento: string;
		genero: 'F' | 'M';
		curp: string;
		lugar_nacimiento: string;
		religion: string;
		tipo_sangre: string;
		inscrito_otra_escuela: boolean;
		/** "" si no estuvo inscrito en otra escuela. */
		escuela_procedencia: string;
	};
	tutor: Persona & {
		parentesco: Parentesco;
		escolaridad: string;
		ocupacion: string;
	};
	contacto: {
		telefono_celular: string;
		telefono_fijo: string;
		telefono_oficina: string;
		email: string;
	};
	/** Cómo se enteró del colegio; se omite si no eligió. Nunca 'sitio_web' (422). */
	fuente?:
		| 'recomendacion_familiar'
		| 'familiar_inscrito'
		| 'preescolar_incorporado'
		| 'evento'
		| 'redes'
		| 'cartel_publicitario'
		| 'otro';
	/** Consentimiento expreso del aviso de privacidad; false → 422. */
	acepta_aviso: boolean;
	/** Anti-spam: debe viajar vacío. */
	sitio_web: string;
}

export interface PreinscripcionResultado {
	folio: string;
	/** null → el registro se guardó, pero el PDF falló. */
	pdf: { nombre: string; contenido_base64: string } | null;
	/** Endpoint temporal (24 h): un POST aquí hace que el backend envíe el PDF adjunto al correo del tutor. El correo lleva el PDF, no un enlace. */
	correo_url: string;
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

/** GET /api/contenido/nosotros. Los textos sin capturar llegan como "". */
export interface NosotrosData {
	historia: string;
	mision: string;
	vision: string;
	/** Sin imagen: `id` null y `url` "". */
	equipo: { id: number | null; url: string; descripcion: string };
	personal_administrativo: Integrante[];
}

export interface Integrante {
	id: number;
	url: string;
	nombre: string;
	puesto: string;
}

/** GET /api/contenido/instalaciones. */
export interface InstalacionesData {
	galeria_instalaciones: MediaItem[];
}

/** Cartel de un servicio (16:9, con texto dentro). Sin imagen o sin texto llegan como "". */
export interface Servicio {
	id: number | null;
	url: string;
	titulo: string;
	descripcion: string;
}

/** GET /api/contenido/servicios. */
export interface ServiciosData {
	intro: Servicio;
	clases: Servicio[];
	afterschool: Servicio[];
	/** El comedor no trae título. */
	comedor: Omit<Servicio, 'titulo'>;
}

/** Cuerpo de POST /api/contacto (confirmado). Solo llega al correo del colegio; no se guarda. */
export interface ContactoInput {
	nombre: string;
	email: string;
	/** "" si no lo dio; no se envía. */
	telefono?: string;
	asunto?: string;
	mensaje: string;
	/** Anti-spam: debe viajar vacío. */
	sitio_web: string;
}
