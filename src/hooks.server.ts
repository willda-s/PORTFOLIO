import type { Handle } from '@sveltejs/kit/hooks';
import { localeOf } from '#lib/paths.ts';

/** Writes the language of the page in <html lang>. */
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', localeOf(event.url.pathname))
	});
