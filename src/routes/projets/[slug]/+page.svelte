<script lang="ts">
	import Cover from '#lib/components/Cover.svelte';
	import Head from '#lib/components/Head.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import { link, t } from '#lib/i18n.ts';
	import { reveal } from '#lib/motion.ts';
	import { profile } from '#lib/profile.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const project = $derived(data.project);
</script>

<Head
	title="{t(project.name)}, {t({ fr: 'projet de', en: 'a project by' })} {profile.name}"
	description={t(project.summary)}
	type="article"
/>

<!-- The key replays the entrances when going from one project to the next. -->
{#key project.slug}
	<header>
		<div class="wrap title">
			<h1 class="mask"><span>{t(project.name)}</span></h1>
			<p class="enter" style:--i={2}>{t(project.tagline)}</p>
			{#if project.site}
				<div class="play enter" style:--i={3}>
					<a class="button" href={project.site.href}>{t(project.site.label)}</a>
				</div>
			{/if}
		</div>
	</header>

	<main id="contenu" class="wrap">
		<figure class="main-picture">
			<div style:view-transition-name="cover-{project.slug}">
				<Cover cover={project.cover} eager />
			</div>
			<figcaption>{t(project.cover.caption)}</figcaption>
		</figure>

		<div class="body">
			<div>
				<p class="summary">{t(project.summary)}</p>
				{#each project.description as paragraph (paragraph.fr)}
					<p class="paragraph">{t(paragraph)}</p>
				{/each}
				{#each project.sections as section (section.title.fr)}
					<h2 {@attach reveal()}>{t(section.title)}</h2>
					<ul>
						{#each section.items as item (item.title.fr)}
							<li {@attach reveal()}>
								<h3>{t(item.title)}</h3>
								<p>{t(item.text)}</p>
							</li>
						{/each}
					</ul>
				{/each}
				{#if project.extract}
					<figure class="extract" {@attach reveal()}>
						<div role="img" aria-label={t(project.extract.alt)}>
							<pre aria-hidden="true">{project.extract.text}</pre>
						</div>
						<figcaption>{t(project.extract.caption)}</figcaption>
					</figure>
				{/if}
			</div>
			<dl {@attach reveal({ x: 60, y: 0 })}>
				<dt>{t({ fr: 'Contexte', en: 'Context' })}</dt>
				<dd>{t(project.context)}</dd>
				<dt>{t({ fr: 'Mon rôle', en: 'My role' })}</dt>
				<dd>{t(project.role)}</dd>
				<dt>{t({ fr: 'Technologies', en: 'Technologies' })}</dt>
				<dd><Stack items={project.stack} /></dd>
				{#if project.site}
					<dt>{t({ fr: 'En ligne', en: 'Online' })}</dt>
					<dd><a href={project.site.href}>{project.site.href.replace('https://', '')}</a></dd>
				{/if}
				<dt>Code</dt>
				<dd>
					{#if project.repo}
						<a href={project.repo}>{t({ fr: 'Voir le dépôt GitHub', en: 'See the GitHub repository' })}</a>
					{:else}
						{t({ fr: 'Le dépôt est privé.', en: 'The repository is private.' })}
					{/if}
				</dd>
			</dl>
		</div>

		<p class="more">
			<a href={link('projects')}>{t({ fr: 'Tous les projets', en: 'All projects' })}</a>
			<a href={link('projects', data.next.slug)}
				>{t({ fr: 'Projet suivant :', en: 'Next project:' })} {t(data.next.name)}</a
			>
		</p>
	</main>
{/key}

<style>
	.title {
		padding-top: clamp(24px, 4vw, 56px);
	}

	h1 {
		font-size: clamp(2rem, 9.5vw, 5rem);
		font-weight: 780;
		letter-spacing: -0.03em;
		line-height: 1;
		color: var(--accent);
	}

	.title p {
		margin-top: 14px;
		font-size: 1.3rem;
		font-weight: 600;
	}

	.play {
		margin-top: 26px;
	}

	.play .button {
		border-color: var(--blue);
		background: var(--blue);
		color: #fff;
		transition: background-color 0.2s;
	}

	.play .button:hover {
		border-color: var(--navy);
		background: var(--navy);
	}

	.main-picture {
		margin-top: clamp(28px, 4vw, 56px);
	}

	.extract {
		margin-top: 32px;
	}

	.extract div {
		padding: clamp(18px, 3vw, 32px);
		overflow-x: auto;
		background: var(--navy);
		color: var(--lavender);
	}

	pre {
		font: clamp(0.72rem, 1.6vw, 1rem) / 1.6 var(--mono);
		font-variant-ligatures: none;
	}

	figcaption {
		margin-top: 10px;
		font-size: 0.95rem;
		color: var(--soft);
	}

	.body {
		display: grid;
		grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
		gap: clamp(32px, 6vw, 88px);
		margin-top: clamp(32px, 5vw, 64px);
	}

	.summary {
		font-size: 1.3rem;
		line-height: 1.45;
	}

	.paragraph {
		margin-top: 18px;
	}

	h2 {
		margin-block: clamp(44px, 5vw, 64px) 14px;
		font-size: 2rem;
	}

	li {
		max-width: 62ch;
		padding-block: 20px;
		border-top: 1px solid var(--line);
	}

	h3 {
		margin-bottom: 6px;
		font-size: 1.2rem;
		font-weight: 700;
		line-height: 1.3;
	}

	/* The facts stay in view while the text scrolls. */
	dl {
		position: sticky;
		top: 96px;
		align-self: start;
	}

	dt {
		font-weight: 700;
		color: var(--accent);
	}

	dd {
		margin-bottom: 20px;
	}

	.more {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 32px;
		max-width: none;
		margin-block: clamp(32px, 5vw, 64px);
		font-weight: 650;
	}

	.more a {
		padding-block: 10px;
	}

	@media (max-width: 820px) {
		.body {
			grid-template-columns: minmax(0, 1fr);
		}

		dl {
			position: static;
		}
	}
</style>
