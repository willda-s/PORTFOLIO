// The URL of every page in both languages. French is at the root, English under /en.
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const paths = {
	home: { fr: '/', en: '/en' },
	projects: { fr: '/projets', en: '/en/projects' },
	journey: { fr: '/parcours', en: '/en/experience' },
	about: { fr: '/about', en: '/en/about' },
	contact: { fr: '/contact', en: '/en/contact' }
} satisfies Record<string, Record<Locale, string>>;
export type Route = keyof typeof paths;

export const localeOf = (pathname: string): Locale => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'fr');

/** The same page in another language, or undefined if the path is unknown. */
export function translatePath(pathname: string, to: Locale): string | undefined {
	const from = localeOf(pathname);
	const path = pathname.replace(/\/$/, '') || '/';
	if (path === paths.home[from]) return paths.home[to];
	for (const { [from]: base, [to]: target } of [paths.projects, paths.journey, paths.about, paths.contact]) {
		if (path === base || path.startsWith(`${base}/`)) return target + path.slice(base.length);
	}
}
