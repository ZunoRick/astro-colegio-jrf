import type { ApiResponse, ContactoData, InicioData, NuevoTestimonio, Testimonio } from './types';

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
	getContacto: (signal?: AbortSignal) =>
		getJson<ContactoData>('/api/contenido/contacto', signal),
	getInicio: () => once<InicioData>('/api/contenido/inicio'),

	/**
	 * TODO(backend): endpoint de testimonios aún no existe (forma y ruta sin confirmar).
	 * Mientras tanto, datos de ejemplo SOLO en desarrollo; en producción devuelve []
	 * y la sección se oculta. Al conectar: reemplazar por getJson<Testimonio[]>(...).
	 */
	getTestimonios: async (): Promise<Testimonio[]> => {
		if (!import.meta.env.DEV) return [];
		return (await import('./mocks')).TESTIMONIOS_EJEMPLO;
	},

	/**
	 * TODO(backend): POST de testimonio sin contrato todavía. Happy path simulado:
	 * resuelve siempre. Al conectar: POST JSON y propagar el error de validación.
	 */
	enviarTestimonio: async (_datos: NuevoTestimonio): Promise<void> => {
		await new Promise((r) => setTimeout(r, 700));
	},
};
