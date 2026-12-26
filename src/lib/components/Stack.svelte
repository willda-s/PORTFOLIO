<script lang="ts">
	let { items }: { items: string[] } = $props();
</script>

<ul>
	{#each items as item (item)}
		<li>{item}</li>
	{/each}
</ul>

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		font-family: var(--mono);
		font-variant-ligatures: none;
	}

	li:not(:last-child)::after {
		content: '/';
		margin-inline: 0.55em;
		color: var(--soft);
	}
</style>
