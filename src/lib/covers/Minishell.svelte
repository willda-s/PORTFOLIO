<!-- Lines of text go through two pipes; grep stops half of them. -->
<svg viewBox="0 0 1200 640">
	<rect width="1200" height="640" fill="#10164a" />
	<text x="90" y="150" class="line"><tspan class="gold">$</tspan> cat notes | grep 42 | wc -l</text>
	<rect class="caret" x="1042" y="104" width="28" height="58" />

	{#each [300, 700] as x, tube (x)}
		<rect {x} y="350" width="200" height="90" fill="#0a0e33" />
		<path d="M{x} 350h200M{x} 440h200" class="wall" />
		{#each tube === 0 ? [0, 1, 2, 3] : [0, 2] as packet (packet)}
			<rect class="packet" style:--i={packet} x={x - 40} y="378" width="40" height="34" />
		{/each}
	{/each}

	{#each [{ x: 90, name: 'cat' }, { x: 490, name: 'grep' }, { x: 890, name: 'wc' }] as { x, name } (name)}
		<rect {x} y="295" width="220" height="200" class="process" />
		<text x={x + 110} y="415" class="name">{name}</text>
	{/each}
	<text x="400" y="565" class="fd">stdout → stdin</text>
	<text x="800" y="565" class="fd">stdout → stdin</text>
</svg>

<style>
	text {
		font-family: var(--mono);
		font-variant-ligatures: none;
	}

	.line {
		font-size: 54px;
		font-weight: 600;
		fill: #fff;
	}

	.gold {
		fill: #ffc94d;
	}

	.wall {
		stroke: #d6d7f6;
		stroke-width: 8;
	}

	.process {
		fill: #2f52f0;
		stroke: #d6d7f6;
		stroke-width: 8;
	}

	.name {
		font-size: 66px;
		font-weight: 700;
		text-anchor: middle;
		fill: #fff;
	}

	.fd {
		font-size: 30px;
		text-anchor: middle;
		fill: #a9b2ff;
	}

	.caret {
		fill: #ffc94d;
		animation: blink 1.1s steps(1) infinite;
	}

	/* The rest position, seen without animation, spreads the packets along the tube. */
	.packet {
		fill: #ffc94d;
		transform: translateX(calc(48px + var(--i) * 52px));
		animation: flow 2.8s linear infinite;
		animation-delay: calc(var(--i) * -0.7s);
	}

	@keyframes flow {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(240px);
		}
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
</style>
