import { resolve } from '$app/paths';

/** Base path sin barra final ('' en la raíz). */
export const base = resolve('/').replace(/\/$/, '');
