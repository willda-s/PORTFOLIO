<script lang="ts">
	let { title, intro }: { title: string; intro?: string } = $props();
</script>

<header>
	<div class="wrap">
		<h1 class="mask"><span>{title}</span></h1>
		{#if intro}
			<p class="enter" style:--i={2}>{intro}</p>
		{/if}
	</div>
</header>

<style>
	header {
		padding-top: clamp(32px, 6vw, 88px);
	}

	h1 {
		font-size: clamp(2.8rem, 9vw, 6.5rem);
		font-weight: 780;
		letter-spacing: -0.035em;
		line-height: 1;
		color: var(--accent);
	}

	p {
		margin-top: 18px;
		font-size: 1.25rem;
		line-height: 1.45;
	}
</style>
