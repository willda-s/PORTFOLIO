<script lang="ts">
	import { link, t } from '#lib/i18n.ts';
	import { tilt } from '#lib/motion.ts';
	import type { Project } from '#lib/projects.ts';
	import Cover from './Cover.svelte';
	import Stack from './Stack.svelte';

	/** flip: the picture is on the right. Only used by featured projects. */
	let { project, flip = false }: { project: Project; flip?: boolean } = $props();
</script>

<!-- The link of the title covers the whole card: see h2 a::after. -->
<article class={{ featured: project.featured, flip }}>
	<div class="cover" aria-hidden="true" style:view-transition-name="cover-{project.slug}" {@attach tilt(5)}>
		<Cover cover={project.cover} />
	</div>
	<div class="text">
		<h2><a href={link('projects', project.slug)}>{t(project.name)}</a></h2>
		<p class="tagline">{t(project.tagline)}</p>
		{#if project.featured}
			<p class="summary">{t(project.summary)}</p>
		{/if}
		<div class="stack"><Stack items={project.stack} /></div>
		{#if project.featured}
			<div class="actions">
				<span class="more" aria-hidden="true">{t({ fr: 'Voir le projet', en: 'View the project' })}</span>
				{#if project.site}
					<a class="site" href={project.site.href}>{t(project.site.label)}</a>
				{/if}
			</div>
		{/if}
	</div>
</article>

<style>
	article {
		position: relative;
	}

	.cover {
		overflow: hidden;
		transition: transform 0.25s ease-out;
	}

	.cover > :global(*) {
		transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	article:hover .cover > :global(*) {
		transform: scale(1.035);
	}

	.text {
		padding-top: 18px;
	}

	h2 {
		font-size: 1.55rem;
		letter-spacing: -0.015em;
		color: inherit;
	}

	h2 a {
		text-decoration: none;
		background: linear-gradient(currentColor, currentColor) no-repeat 0 100% / 0 2px;
		transition: background-size 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	article:hover h2 a {
		background-size: 100% 2px;
	}

	h2 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	h2 a:focus-visible {
		outline: 0;
	}

	h2 a:focus-visible::after {
		outline: 3px solid var(--accent);
		outline-offset: 6px;
	}

	.tagline {
		margin-top: 6px;
		font-weight: 600;
		color: var(--accent);
	}

	.stack {
		margin-top: 10px;
		font-size: 0.86rem;
		color: var(--soft);
	}

	/* Featured: the picture and the text side by side, over a coloured panel. */
	.featured {
		display: grid;
		grid-template-columns: minmax(0, 1.62fr) minmax(0, 1fr);
		align-items: center;
		background: var(--panel);
	}

	.featured .text {
		padding: clamp(24px, 3.4vw, 48px);
	}

	/* The picture fills the panel when the text is taller. */
	.featured .cover {
		align-self: stretch;
	}

	.featured .cover > :global(*) {
		height: 100%;
	}

	.flip {
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.62fr);
	}

	.flip .cover {
		order: 2;
	}

	.featured h2 {
		font-size: clamp(1.8rem, 2.9vw, 2.6rem);
		letter-spacing: -0.03em;
	}

	.featured .tagline {
		margin-top: 10px;
		font-size: 1.1rem;
	}

	.summary {
		margin-top: 14px;
	}

	.featured .stack {
		margin-top: 18px;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 22px;
		margin-top: 26px;
	}

	/* Above the link that covers the card. */
	.site {
		position: relative;
		z-index: 1;
		padding-block: 10px;
		font-weight: 650;
	}

	.more {
		padding: 10px 20px;
		border: 2px solid currentColor;
		font-weight: 650;
		transition:
			background-color 0.25s,
			border-color 0.25s,
			color 0.25s;
	}

	article:hover .more {
		border-color: var(--blue);
		background: var(--blue);
		color: #fff;
	}

	@media (max-width: 900px) {
		.featured {
			grid-template-columns: minmax(0, 1fr);
		}

		.flip .cover {
			order: 0;
		}
	}
</style>
