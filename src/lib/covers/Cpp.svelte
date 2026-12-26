<script lang="ts">
	const WIDTH = 150;
	const STEP = 176;
	const values = [3, 5, 9, 7, 4];
	const sorted = values.toSorted((a, b) => a - b);
</script>

<svg viewBox="0 0 1200 640">
	<rect width="1200" height="640" fill="#b3a4ff" />
	<text x="170" y="112" class="title">PmergeMe</text>
	{#each values as value, i (value)}
		<g class="bar" style:--move="{(sorted.indexOf(value) - i) * STEP}px" style:--i={i}>
			<rect x={173 + i * STEP} y={580 - value * 46} width={WIDTH} height={value * 46} class={{ moving: value === 4 }} />
			<text x={173 + i * STEP + WIDTH / 2} y={580 - value * 46 + 82}>{value}</text>
		</g>
	{/each}
	<path d="M110 584H1090" />
</svg>

<style>
	text {
		font: 700 72px var(--mono);
		text-anchor: middle;
		fill: #fff;
	}

	.title {
		font-size: 58px;
		text-anchor: start;
		fill: #10164a;
	}

	rect {
		stroke: #b3a4ff;
		stroke-width: 6;
	}

	.bar rect {
		fill: #10164a;
	}

	.bar .moving {
		fill: #ffc94d;
	}

	.moving + text {
		fill: #10164a;
	}

	path {
		stroke: #10164a;
		stroke-width: 8;
	}

	/* Sorted at rest. */
	.bar {
		transform: translateX(var(--move));
		animation: sort 6s cubic-bezier(0.6, 0, 0.2, 1) infinite;
		animation-delay: calc(var(--i) * 0.09s);
	}

	@keyframes sort {
		0%,
		18%,
		100% {
			transform: none;
		}
		36%,
		84% {
			transform: translateX(var(--move));
		}
	}
</style>
