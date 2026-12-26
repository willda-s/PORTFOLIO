<script lang="ts">
	import william from '#lib/assets/william.webp';
	import Head from '#lib/components/Head.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import { link, t } from '#lib/i18n.ts';
	import { reveal, tilt } from '#lib/motion.ts';
	import { interests, languages, profile } from '#lib/profile.ts';
</script>

<Head
	title={t({ fr: `À propos de ${profile.name}`, en: `About ${profile.name}` })}
	description={t(profile.about[0])}
/>

<PageHeader title={t({ fr: 'À propos', en: 'About' })} intro={t(profile.job)} />

<main id="contenu">
	<div class="wrap section about">
		<div class="photo enter" style:--i={3}>
			<img {@attach tilt(14)} src={william} width="413" height="413" alt={t({ fr: `Portrait de ${profile.name}`, en: `Portrait of ${profile.name}` })} />
		</div>
		<div class="text">
			{#each profile.about as paragraph, i (paragraph.fr)}
				<p class="enter" style:--i={i + 4}>{t(paragraph)}</p>
			{/each}
			<p class="search enter" style:--i={7}>{t(profile.search)}</p>
			<div class="actions enter" style:--i={8}>
				<a class="button main" href={link('contact')}>{t({ fr: 'Me contacter', en: 'Contact me' })}</a>
				<a class="button" href={link('journey')}>{t({ fr: 'Voir mon parcours', en: 'See my experience' })}</a>
			</div>
		</div>
	</div>

	<section class="band">
		<div class="wrap section columns">
			<div {@attach reveal({ x: -60, y: 0 })}>
				<h2>{t({ fr: 'Langues', en: 'Languages' })}</h2>
				<dl>
					{#each languages as language (language.name.fr)}
						<div>
							<dt>{t(language.name)}</dt>
							<dd>{t(language.level)}</dd>
						</div>
					{/each}
				</dl>
			</div>
			<div {@attach reveal({ x: 60, y: 0, delay: 120 })}>
				<h2>{t({ fr: 'En dehors du code', en: 'Outside of code' })}</h2>
				<p class="interests">{t(interests)}</p>
			</div>
		</div>
	</section>
</main>

<style>
	.about {
		display: grid;
		grid-template-columns: minmax(0, 380px) minmax(0, 1fr);
		gap: clamp(32px, 6vw, 88px);
		align-items: center;
	}

	img {
		width: 100%;
		background: light-dark(var(--lavender), #c3c6f5);
		transition: transform 0.25s ease-out;
	}

	.text {
		font-size: 1.2rem;
	}

	.text p + p {
		margin-top: 18px;
	}

	.search {
		font-weight: 650;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 32px;
		font-size: 1.05rem;
	}

	.button {
		transition:
			background-color 0.2s,
			color 0.2s;
	}

	.main,
	.button:hover {
		border-color: var(--blue);
		background: var(--blue);
		color: #fff;
	}

	.main:hover {
		border-color: var(--navy);
		background: var(--navy);
	}

	.band {
		background: light-dark(var(--lavender), #181a28);
	}

	.columns {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(40px, 6vw, 88px);
	}

	h2 {
		margin-bottom: 20px;
		font-size: clamp(1.8rem, 3.4vw, 2.5rem);
	}

	.interests {
		font-size: 1.2rem;
	}

	dl > div {
		display: flex;
		justify-content: space-between;
		padding-block: 12px;
		border-top: 1px solid light-dark(#a9abdc, #34374f);
	}

	dt {
		font-weight: 650;
	}

	@media (max-width: 820px) {
		.about,
		.columns {
			grid-template-columns: minmax(0, 1fr);
		}

		.photo {
			max-width: 260px;
		}
	}
</style>
