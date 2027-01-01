import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Versión publicada, la pasa el CI al hacer docker build. En local queda 'dev'.
const version = process.env.APP_VERSION || 'dev';
if (version !== 'dev' && !/^\d+\.\d+\.\d+$/.test(version)) {
	throw new Error(`APP_VERSION no válida: "${version}" (se espera X.Y.Z)`);
}

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: 'index.html',
				precompress: false,
				strict: true
			}),
			paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` },
			compilerOptions: { runes: true }
		})
	],
	define: { __APP_VERSION__: JSON.stringify(version) }
});
