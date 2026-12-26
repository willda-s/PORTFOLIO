<script lang="ts">
	import { t } from '#lib/i18n.ts';

	// Five steps in a loop. At each step two philosophers who are not neighbours eat, and each
	// fork leans towards the one who holds it. Everyone plays the same loop, one step later than
	// the previous one: that is enough for a fork never to be used twice.
	const seats = [0, 1, 2, 3, 4];
	const states = [
		{ name: 'eat', label: { fr: 'mange', en: 'eating' } },
		{ name: 'sleep', label: { fr: 'dort', en: 'sleeping' } },
		{ name: 'think', label: { fr: 'pense', en: 'thinking' } }
	];
</script>

<svg viewBox="0 0 1200 640">
	<rect width="1200" height="640" fill="#ffc94d" />
	<circle cx="720" cy="320" r="198" fill="#10164a" />
	{#each seats as i (i)}
		<g transform="rotate({i * 72} 720 320)">
			<circle cx="720" cy="192" r="50" fill="#d6d7f6" />
			<circle cx="720" cy="192" r="32" fill="#fff" />
			<circle class="philosopher" style:--i={i} cx="720" cy="66" r="50" />
			<text x="720" y="85" transform="rotate({-i * 72} 720 66)">{i + 1}</text>
		</g>
		<g transform="rotate({i * 72 + 36} 720 320)">
			<path class="fork" style:--i={i} d="M720 232v-52M706 146v24q0 12 14 12t14-12v-24M720 146v34" />
		</g>
	{/each}
	{#each states as { name, label }, i (name)}
		<circle class={name} cx="112" cy={226 + i * 94} r="26" />
		<text class="label" x="162" y={241 + i * 94}>{t(label)}</text>
	{/each}
</svg>

<style>
	text {
		font: 700 52px var(--mono);
		text-anchor: middle;
		fill: #10164a;
	}

	.label {
		font-size: 46px;
		text-anchor: start;
	}

	circle.philosopher,
	.eat,
	.sleep,
	.think {
		stroke: #10164a;
		stroke-width: 7;
	}

	.eat {
		fill: #6f8cff;
	}

	.sleep {
		fill: #d99a1c;
	}

	.think {
		fill: #fff;
	}

	.philosopher {
		fill: #fff;
		animation: life 8s infinite;
		animation-delay: calc(var(--i) * 1.6s - 8s);
	}

	.fork {
		fill: none;
		stroke: #ffc94d;
		stroke-width: 7;
		stroke-linecap: round;
		transform-origin: 720px 320px;
		animation: fork 8s ease-in-out infinite;
		animation-delay: calc(var(--i) * 1.6s - 8s);
	}

	@keyframes life {
		0%,
		17%,
		60%,
		77% {
			fill: #6f8cff;
		}
		20%,
		37%,
		80%,
		97% {
			fill: #d99a1c;
		}
		40%,
		57% {
			fill: #fff;
		}
		100% {
			fill: #6f8cff;
		}
	}

	@keyframes fork {
		0%,
		17%,
		60%,
		77%,
		100% {
			transform: rotate(-9deg);
		}
		20%,
		37%,
		80%,
		97% {
			transform: rotate(9deg);
		}
		40%,
		57% {
			transform: none;
		}
	}
</style>
