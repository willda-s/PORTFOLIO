<script lang="ts">
	import { t } from '#lib/i18n.ts';

	interface Props {
		title: string;
		description: string;
		type?: 'website' | 'article';
	}

	let { title, description, type = 'website' }: Props = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:locale" content={t({ fr: 'fr_FR', en: 'en_GB' })} />
</svelte:head>
