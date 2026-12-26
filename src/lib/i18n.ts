// The language comes from the URL. Every text is a { fr, en } pair, written where it is used.
import { page } from '$app/state';
import { localeOf, paths, type Locale, type Route } from './paths.ts';

export type Text = Record<Locale, string>;

export const locale = () => localeOf(page.url.pathname);

/** Picks the current language: t({ fr: 'Projets', en: 'Projects' }). */
export const t = <T>(text: Record<Locale, T>): T => text[locale()];

/** The URL of a page in the current language. */
export const link = (route: Route, slug?: string) =>
	slug ? `${paths[route][locale()]}/${slug}` : paths[route][locale()];
