import type { Reroute } from '@sveltejs/kit/hooks';
import { localeOf, translatePath } from '#lib/paths.ts';

/** /en/projects shows the same route as /projets: src/routes only holds the French paths. */
export const reroute: Reroute = ({ url }) => {
	if (localeOf(url.pathname) === 'en') return translatePath(url.pathname, 'fr');
};
