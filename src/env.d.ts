interface ImportMetaEnv {
	/** URL base de la API de Laravel, sin "/" final. */
	readonly PUBLIC_API_URL: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
