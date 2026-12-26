<script lang="ts">
	import AsciiField from '#lib/components/AsciiField.svelte';
	import Head from '#lib/components/Head.svelte';
	import { link, t } from '#lib/i18n.ts';
	import { profile } from '#lib/profile.ts';

	// Names floating on the right of the page: position in %, duration of one loop in seconds.
	const floating = [
		{ name: 'C', left: 66, top: 16, time: 9 },
		{ name: 'TypeScript', left: 80, top: 27, time: 12 },
		{ name: 'Docker', left: 62, top: 42, time: 10 },
		{ name: 'C++', left: 87, top: 50, time: 8 },
		{ name: 'SvelteKit', left: 71, top: 64, time: 11 },
		{ name: 'Linux', left: 85, top: 79, time: 9.5 }
	];
</script>

<Head
	title="{profile.name}, {t({ fr: 'développeur logiciel', en: 'software developer' })}"
	description="{t(profile.job)} {t(profile.search)}"
/>

<main id="contenu">
	<AsciiField />
	<div class="floating" aria-hidden="true">
		{#each floating as { name, left, top, time }, i (name)}
			<span class="enter" style:--i={i + 6} style:left="{left}%" style:top="{top}%">
				<span style:--time="{time}s">{name}</span>
			</span>
		{/each}
	</div>

	<div class="wrap">
		<h1>
			<!-- One line per word. The space between the lines is read by screen readers. -->
			{#each ['William', 'Da Silva', 'Guerreiro'] as word, i (word)}
				<span class="mask" style:--i={i}><span>{word}</span></span>{' '}
			{/each}
		</h1>
		<p class="search enter" style:--i={4}>{t(profile.search)}</p>
		<div class="actions enter" style:--i={5}>
			<a class="button main" href={link('projects')}>{t({ fr: 'Voir mes projets', en: 'See my projects' })}</a>
			<a class="button" href={profile.cv}>{t({ fr: 'Lire mon CV (PDF)', en: 'Read my CV (PDF, in French)' })}</a>
		</div>
	</div>
</main>

<style>
	main {
		position: relative;
		display: grid;
		align-items: center;
		overflow: clip;
		background: var(--hero);
		color: #fff;
	}

	.wrap {
		position: relative;
		width: 100%;
		padding-block: 32px 64px;
	}

	h1 {
		display: grid;
		font-size: clamp(3.2rem, min(11vw, 15.5svh), 8.6rem);
		font-weight: 780;
		letter-spacing: -0.04em;
		line-height: 0.96;
	}

	.mask {
		display: block;
		width: fit-content;
	}

	.search {
		margin-top: 28px;
		font-size: 1.35rem;
		font-weight: 650;
		line-height: 1.35;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 32px;
	}

	.button {
		background: var(--hero);
	}

	.main {
		border-color: #fff;
		background: #fff;
		color: var(--blue);
	}

	.button:hover {
		border-color: var(--lavender);
		background: var(--lavender);
		color: var(--blue);
	}

	.floating > span {
		position: absolute;
		font: 600 1.05rem var(--mono);
		font-variant-ligatures: none;
		color: var(--lavender);
	}

	.floating > span > span {
		display: block;
		padding: 6px 14px;
		border: 2px solid rgb(214 215 246 / 0.55);
		background: var(--hero);
		animation: float var(--time) ease-in-out infinite;
	}

	@keyframes float {
		50% {
			transform: translate(-22px, 24px);
		}
	}

	@media (max-width: 960px) {
		.floating {
			display: none;
		}
	}
</style>
