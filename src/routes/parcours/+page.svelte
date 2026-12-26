<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Stack from '#lib/components/Stack.svelte';
	import { t } from '#lib/i18n.ts';
	import { reveal } from '#lib/motion.ts';
	import { journey, profile, skills } from '#lib/profile.ts';

	const intro = {
		fr: 'Ma formation, mes expériences et les outils que j’utilise.',
		en: 'My education, my work experience and the tools I use.'
	};
</script>

<Head
	title={t({ fr: `Parcours de ${profile.name}`, en: `Experience of ${profile.name}` })}
	description={t(intro)}
/>

<PageHeader title={t({ fr: 'Parcours', en: 'Experience' })} intro={t(intro)} />

<main id="contenu">
	<div class="wrap section">
		<ol>
			{#each journey as step, i (step.title.fr)}
				<li>
					<div class="when enter" style:--i={i + 3} {@attach reveal({ y: 0, x: i % 2 ? 60 : -60 })}>
						<span class="kind">{t(step.kind)}</span>
						<span class="date">{t(step.date)}</span>
					</div>
					<div class="what enter" style:--i={i + 4} {@attach reveal({ y: 0, x: i % 2 ? -60 : 60, delay: 120 })}>
						<h2>{t(step.title)}</h2>
						<p class="place">{t(step.place)}</p>
						<p>{t(step.detail)}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>

	<section class="band">
		<div class="wrap section">
			<h2 {@attach reveal()}>{t({ fr: 'Compétences', en: 'Skills' })}</h2>
			<dl>
				{#each skills as group, i (group.label.fr)}
					<div {@attach reveal({ y: 24, delay: i * 90 })}>
						<dt>{t(group.label)}</dt>
						<dd><Stack items={group.items.map((item) => t(item))} /></dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>
</main>

<style>
	/* The timeline: dates and texts swap sides at each step, around a line in the middle. */
	ol {
		--gap: clamp(36px, 5vw, 72px);
		position: relative;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	ol::before {
		content: '';
		position: absolute;
		inset: 0 auto 0 calc(50% - 1.5px);
		width: 3px;
		background: var(--accent);
		transform-origin: top;
	}

	ol > li {
		position: relative;
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0 calc(2 * var(--gap));
		padding-block: clamp(20px, 3vw, 36px);
	}

	ol > li::before {
		content: '';
		position: absolute;
		top: calc(clamp(20px, 3vw, 36px) + 8px);
		left: calc(50% - 10px);
		z-index: 1;
		width: 20px;
		height: 20px;
		border: 4px solid var(--accent);
		background: var(--bg);
	}

	.when {
		text-align: right;
	}

	li:nth-child(even) .when {
		order: 2;
		text-align: left;
	}

	.kind,
	.date {
		display: block;
	}

	.kind {
		color: var(--soft);
	}

	.date {
		font-size: 1.4rem;
		font-weight: 700;
		line-height: 1.3;
	}

	.what h2 {
		font-size: clamp(1.6rem, 3vw, 2.2rem);
	}

	.place {
		margin-block: 6px;
		font-weight: 650;
	}

	/* Where the browser can link an animation to the scroll, the line is drawn while reading. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (animation-timeline: view()) {
			ol::before {
				animation: draw linear both;
				animation-timeline: view();
				animation-range: entry 20% cover 62%;
			}

			ol > li::before {
				animation: pop linear both;
				animation-timeline: view();
				animation-range: entry 0% entry 100%;
			}
		}
	}

	@keyframes draw {
		from {
			transform: scaleY(0);
		}
	}

	@keyframes pop {
		from {
			transform: rotate(-90deg) scale(0);
		}
	}

	.band {
		background: light-dark(var(--lavender), #181a28);
	}

	dl {
		margin-top: 28px;
	}

	dl > div {
		display: grid;
		grid-template-columns: 9em minmax(0, 1fr);
		gap: 4px 24px;
		align-items: baseline;
		padding-block: 18px;
		border-top: 1px solid light-dark(#a9abdc, #34374f);
	}

	dt {
		font-weight: 650;
	}

	dd {
		font-size: clamp(1.05rem, 1.8vw, 1.35rem);
	}

	@media (max-width: 820px) {
		ol::before {
			left: 8.5px;
		}

		ol > li {
			grid-template-columns: minmax(0, 1fr);
			padding-left: 44px;
		}

		ol > li::before {
			left: 0;
		}

		.when,
		li:nth-child(even) .when {
			order: 0;
			margin-bottom: 10px;
			text-align: left;
		}

		dl > div {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
