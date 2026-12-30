import type {
	ApiResponse,
	ContactoData,
	ContactoInput,
	InicioData,
	InstalacionesData,
	MarcaData,
	NosotrosData,
	NuevoTestimonio,
	PreinscripcionInput,
	PreinscripcionResultado,
	ServiciosData,
	Testimonio,
	WhatsappData,
} from './types';

const BASE = (import.meta.env.PUBLIC_API_URL ?? '').replace(/\/+$/, '');

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
	if (!BASE) throw new Error('PUBLIC_API_URL no está configurada');
	const res = await fetch(`${BASE}${path}`, {
		headers: { Accept: 'application/json' },
		signal,
	});
	if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);
	const json = (await res.json()) as ApiResponse<T>;
	if (!json.success) throw new Error(`API respondió success=false en ${path}`);
	return json.data;
}

/** Error de un envío: `status` 0 = sin conexión; `errores` usa claves "alumno.nombre". */
export class ApiError extends Error {
	constructor(
		readonly status: number,
		readonly errores: Record<string, string[]> = {},
		/** Campo `error` de la respuesta, si vino. */
		readonly mensaje = '',
	) {
		super(`HTTP ${status}`);
	}
}

type Respuesta<T> = ApiResponse<T> & {
	error?: string;
	errors?: Record<string, string[]>;
};

async function post<T>(
	url: string,
	cuerpo?: unknown,
	signal?: AbortSignal,
): Promise<T> {
	let res: Response;
	try {
		res = await fetch(url, {
			method: 'POST',
			headers: {
				Accept: 'application/json',
				...(cuerpo !== undefined && { 'Content-Type': 'application/json' }),
			},
			credentials: 'omit',
			body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
			signal,
		});
	} catch {
		throw new ApiError(0);
	}
	const json = (await res.json().catch(() => null)) as Respuesta<T> | null;
	if (!res.ok || !json?.success)
		throw new ApiError(res.status, json?.errors, json?.error);
	return json.data;
}

const cache = new Map<string, Promise<unknown>>();

/** Una sola petición por ruta en la página: Hero y Banners comparten /inicio. */
function once<T>(path: string): Promise<T> {
	let p = cache.get(path) as Promise<T> | undefined;
	if (!p) {
		p = getJson<T>(path);
		p.catch(() => cache.delete(path));
		cache.set(path, p);
	}
	return p;
}

/** Cliente único de la API de Laravel: un método tipado por endpoint. */
export const api = {
	getContacto: () => once<ContactoData>('/api/contenido/contacto'),
	getWhatsapp: () => once<WhatsappData>('/api/contenido/whatsapp'),
	getLogo: () => once<MarcaData>('/api/contenido/logo'),
	getEscudo: () => once<MarcaData>('/api/contenido/escudo'),
	getInicio: () => once<InicioData>('/api/contenido/inicio'),
	/** Ambos responden 404 mientras no exista el contenido de Nosotros en el panel. */
	getNosotros: () => once<NosotrosData>('/api/contenido/nosotros'),
	getInstalaciones: () =>
		once<InstalacionesData>('/api/contenido/instalaciones'),

	getServicios: () => once<ServiciosData>('/api/contenido/servicios'),

	/** Guarda la preinscripción; el PDF lo genera el backend. */
	enviarPreinscripcion: async (
		datos: PreinscripcionInput,
		signal?: AbortSignal,
	) => {
		if (!BASE) throw new ApiError(0);
		return post<PreinscripcionResultado>(
			`${BASE}/api/preinscripciones`,
			datos,
			signal,
		);
	},

	/** Manda el mensaje del formulario de contacto al correo del colegio (no se guarda). 201 · 422 `errors` · 429 · 502 si falla el correo. */
	enviarContacto: async (datos: ContactoInput, signal?: AbortSignal) => {
		if (!BASE) throw new ApiError(0);
		return post<null>(`${BASE}/api/contacto`, datos, signal);
	},

	/** `url` es la `correo_url` temporal que devuelve la preinscripción; se usa tal cual. */
	enviarPdfPorCorreo: (url: string, signal?: AbortSignal) =>
		post<void>(url, undefined, signal),

	/** Solo aprobados, del más reciente al más antiguo; puede ser []. El correo nunca viene. */
	getTestimonios: (signal?: AbortSignal) =>
		getJson<Testimonio[]>('/api/testimonios', signal),

	/** Queda PENDIENTE de aprobación. 201 · 422 `errors` (nombre, email, comentario, puntuacion) · 429 (5/min por IP). */
	enviarTestimonio: async (datos: NuevoTestimonio, signal?: AbortSignal) => {
		if (!BASE) throw new ApiError(0);
		return post<null>(`${BASE}/api/testimonios`, datos, signal);
	},
};
