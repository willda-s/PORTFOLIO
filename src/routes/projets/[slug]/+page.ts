import { error } from '@sveltejs/kit';
import { projects } from '#lib/projects.ts';
import type { EntryGenerator, PageLoad } from './$types';

/** Lists the pages to build: one per project. */
export const entries: EntryGenerator = () => projects.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const index = projects.findIndex((project) => project.slug === params.slug);
	if (index === -1) error(404, 'Ce projet n’existe pas');
	return { project: projects[index], next: projects[(index + 1) % projects.length] };
};
