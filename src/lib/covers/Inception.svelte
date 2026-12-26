<script lang="ts">
	// Three shipping containers, drawn in perspective from their lower front corner.
	const RIGHT = { x: 446, y: -132 };
	const LEFT = { x: -150, y: -78 };
	const HEIGHT = 112;
	const ribs = Array.from({ length: 15 }, (_, i) => (i + 1) / 16);

	const services = [
		{ name: 'nginx', port: ':443', x: 330, y: 350, side: '#ffffff', end: '#c9d2ff', top: '#eef0ff', ink: '#1d3fd8' },
		{ name: 'wordpress', port: ':9000', x: 330, y: 474, side: '#ffc94d', end: '#d99a1c', top: '#ffe19a', ink: '#10164a' },
		{ name: 'mariadb', port: ':3306', x: 330, y: 598, side: '#10164a', end: '#090d30', top: '#2a3280', ink: '#ffffff' }
	];
</script>

<svg viewBox="0 0 1200 640">
	<rect width="1200" height="640" fill="#1d3fd8" />
	<!-- From the bottom up, so that each container covers the one below. -->
	{#each services.toReversed() as { name, port, x, y, side, end, top, ink }, i (name)}
		<g class="service" style:--i={2 - i}>
			<g transform="translate({x} {y})">
				<path d="M0 0l{LEFT.x} {LEFT.y}v{-HEIGHT}l{-LEFT.x} {-LEFT.y}z" fill={end} />
				<path d="M0 0l{RIGHT.x} {RIGHT.y}v{-HEIGHT}l{-RIGHT.x} {-RIGHT.y}z" fill={side} />
				<path d="M0 {-HEIGHT}l{RIGHT.x} {RIGHT.y}l{LEFT.x} {LEFT.y}l{-RIGHT.x} {-RIGHT.y}z" fill={top} />
				{#each ribs as rib (rib)}
					<path d="M{RIGHT.x * rib} {RIGHT.y * rib - 9}v{18 - HEIGHT}" stroke={ink} stroke-width="3" opacity="0.13" />
				{/each}
				<text transform="matrix(1 {RIGHT.y / RIGHT.x} 0 1 {RIGHT.x / 2} {RIGHT.y / 2 - 36})" class="name" fill={ink}>{name}</text>
			</g>
			<path d="M{x + RIGHT.x + 14} {y + RIGHT.y - 56}h70" class="wire" />
			<rect class="light" x={x + RIGHT.x + 84} y={y + RIGHT.y - 68} width="24" height="24" />
			<text x={x + RIGHT.x + 128} y={y + RIGHT.y - 40} class="port">{port}</text>
		</g>
	{/each}
</svg>

<style>
	text {
		font-family: var(--mono);
		font-weight: 700;
	}

	.name {
		font-size: 58px;
		text-anchor: middle;
	}

	.port {
		font-size: 50px;
		fill: #fff;
	}

	.wire {
		stroke: #fff;
		stroke-width: 6;
	}

	/* The request goes from nginx to wordpress, then to mariadb. */
	.light {
		fill: #fff;
		animation: request 3.6s infinite;
		animation-delay: calc(var(--i) * 0.55s);
	}

	.service {
		animation: lift 3.6s ease-in-out infinite;
		animation-delay: calc(var(--i) * 0.55s);
	}

	@keyframes request {
		0%,
		22%,
		100% {
			fill: #7f95f5;
		}
		8% {
			fill: #ffc94d;
		}
	}

	@keyframes lift {
		0%,
		22%,
		100% {
			transform: none;
		}
		8% {
			transform: translateX(14px);
		}
	}
</style>
