<script lang="ts">
	import { t } from '#lib/i18n.ts';

	// The first client talks; the server passes the message on to the three others.
	const clients = [
		{ name: 'alice', x: 215, y: 210 },
		{ name: 'willda-s', x: 975, y: 150 },
		{ name: 'bob', x: 225, y: 510 },
		{ name: 'carol', x: 985, y: 480 }
	];
	const hub = { x: 600, y: 330 };
</script>

<svg viewBox="0 0 1200 640">
	<rect width="1200" height="640" fill="#d6d7f6" />
	{#each clients as { name, x, y } (name)}
		<path d="M{x} {y}L{hub.x} {hub.y}" class="wire" />
	{/each}
	{#each clients as { name, x, y }, i (name)}
		<circle
			class={i === 0 ? 'sent' : 'received'}
			cx={hub.x}
			cy={hub.y}
			r="20"
			style:--x="{x - hub.x}px"
			style:--y="{y - hub.y}px"
		/>
	{/each}
	<circle class="ring" cx={hub.x} cy={hub.y} r="138" />
	<circle cx={hub.x} cy={hub.y} r="138" fill="#1d3fd8" />
	<text x={hub.x} y={hub.y + 18} class="channel">#42lyon</text>

	{#each clients as { name, x, y } (name)}
		<rect x={x - 135} y={y - 50} width="270" height="100" fill="#10164a" />
		<text {x} y={y + 16} class="client">{name}</text>
	{/each}
	<g class="bubble">
		<path d="M80 40h270v84h-150l-24 30v-30h-96z" fill="#fff" />
		<text x="215" y="98" class="message">{t({ fr: 'Salut !', en: 'Hello!' })}</text>
	</g>
</svg>

<style>
	text {
		font-family: var(--mono);
		font-weight: 700;
		text-anchor: middle;
	}

	.wire {
		stroke: #8f97e6;
		stroke-width: 7;
	}

	.channel {
		font-size: 54px;
		fill: #fff;
	}

	.client {
		font-size: 46px;
		fill: #fff;
	}

	.message {
		font-size: 44px;
		fill: #1d3fd8;
	}

	.ring {
		fill: #1d3fd8;
		transform-origin: 600px 330px;
		animation: ring 4s ease-out infinite;
	}

	.sent,
	.received {
		fill: #ffb21a;
		stroke: #10164a;
		stroke-width: 5;
		transform: translate(calc(var(--x) * 0.52), calc(var(--y) * 0.52));
	}

	.sent {
		animation: sent 4s ease-in-out infinite;
	}

	.received {
		animation: received 4s ease-in-out infinite;
	}

	.bubble {
		transform-origin: 176px 154px;
		animation: bubble 4s ease-out infinite;
	}

	@keyframes sent {
		0%,
		10% {
			transform: translate(var(--x), var(--y));
		}
		32%,
		100% {
			transform: none;
		}
	}

	@keyframes ring {
		0%,
		32% {
			opacity: 0.5;
			transform: none;
		}
		60%,
		100% {
			opacity: 0;
			transform: scale(1.45);
		}
	}

	@keyframes received {
		0%,
		36% {
			transform: none;
		}
		62%,
		100% {
			transform: translate(var(--x), var(--y));
		}
	}

	@keyframes bubble {
		0% {
			opacity: 0;
			transform: scale(0.6);
		}
		8%,
		88% {
			opacity: 1;
			transform: none;
		}
		100% {
			opacity: 0;
		}
	}
</style>
