import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// Every page is known at build time: the site is plain files, for any static host.
			adapter: adapter({ fallback: '404.html' })
		})
	]
});
