<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { t } from '#lib/i18n.ts';
	import { reveal } from '#lib/motion.ts';
	import { projects } from '#lib/projects.ts';
	import { profile } from '#lib/profile.ts';

	const intro = {
		fr: 'Une sélection de projets en développement logiciel, web et système, menés seul ou en équipe.',
		en: 'A selection of software, web and systems projects, built alone or as part of a team.'
	};
</script>

<Head
	title={t({ fr: `Projets de ${profile.name}`, en: `Projects by ${profile.name}` })}
	description={t(intro)}
/>

<PageHeader title={t({ fr: 'Projets', en: 'Projects' })} intro={t(intro)} />

<main id="contenu" class="wrap">
	<ul>
		{#each projects as project, i (project.slug)}
			<li
				class={['enter', { featured: project.featured }]}
				style:--i={(i % 4) + 3}
				{@attach reveal({ y: 56, delay: project.featured ? 0 : ((i + 1) % 3) * 100 })}
			>
				<ProjectCard {project} flip={project.featured && i % 2 === 1} />
			</li>
		{/each}
	</ul>
</main>

<style>
	main {
		padding-block: clamp(32px, 4vw, 56px) clamp(64px, 8vw, 120px);
	}

	ul {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(40px, 4.4vw, 64px) clamp(24px, 2.6vw, 36px);
	}

	.featured {
		grid-column: 1 / -1;
	}

	@media (max-width: 1000px) {
		ul {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 620px) {
		ul {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
