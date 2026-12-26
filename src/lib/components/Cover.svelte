<script lang="ts">
	import { t } from '#lib/i18n.ts';
	import type { Cover } from '#lib/projects.ts';

	let { cover, eager = false }: { cover: Cover; eager?: boolean } = $props();
</script>

{#if cover.kind === 'image'}
	<img
		src={t(cover.src)}
		width={cover.width}
		height={cover.height}
		alt={t(cover.alt)}
		loading={eager ? 'eager' : 'lazy'}
	/>
{:else}
	<div role="img" aria-label={t(cover.alt)}>
		<cover.drawing />
	</div>
{/if}

<style>
	img,
	div {
		width: 100%;
		aspect-ratio: 15 / 8;
	}

	img {
		object-fit: cover;
	}

	div > :global(svg) {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
