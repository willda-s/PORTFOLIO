<script lang="ts">
	import { page } from '$app/state';
	import { link, t } from '#lib/i18n.ts';
</script>

<svelte:head>
	<title>{t({ fr: 'Page introuvable', en: 'Page not found' })}</title>
</svelte:head>

<main id="contenu" class="wrap section">
	<h1>
		{page.status === 404
			? t({ fr: 'Cette page n’existe pas', en: 'This page does not exist' })
			: t({ fr: 'Une erreur est survenue', en: 'Something went wrong' })}
	</h1>
	<p><a href={link('home')}>{t({ fr: 'Revenir à l’accueil', en: 'Back to the home page' })}</a></p>
</main>

<style>
	h1 {
		margin-bottom: 20px;
		font-size: clamp(2.2rem, 5vw, 3.4rem);
	}
</style>
