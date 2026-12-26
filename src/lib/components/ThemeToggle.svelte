<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { t } from '#lib/i18n.ts';

	// Without a choice, the site follows the system. The choice is saved, and app.html applies it
	// before the first paint of the next visit.
	const root = () => document.documentElement;
	let dark = $state(false);

	onMount(() => {
		const system = matchMedia('(prefers-color-scheme: dark)');
		const sync = () => (dark = root().dataset.theme ? root().dataset.theme === 'dark' : system.matches);
		sync();
		system.addEventListener('change', sync);
		return () => system.removeEventListener('change', sync);
	});

	function apply(next: boolean) {
		dark = next;
		root().dataset.theme = next ? 'dark' : 'light';
		try {
			localStorage.setItem('theme', root().dataset.theme!);
		} catch {
			// Storage can be blocked: the theme then lasts until the page is closed.
		}
	}

	/** The new theme spreads in a circle from the button. */
	function toggle(event: MouseEvent & { currentTarget: HTMLElement }) {
		const next = !dark;
		if (!document.startViewTransition || prefersReducedMotion.current) return apply(next);

		const box = event.currentTarget.getBoundingClientRect();
		const x = box.left + box.width / 2;
		const y = box.top + box.height / 2;
		const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

		root().classList.add('theme-change');
		const transition = document.startViewTransition(() => apply(next));
		transition.ready
			.then(() =>
				root().animate(
					{ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
					{ duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
				)
			)
			// Rejected when a second click interrupts the animation: nothing to do.
			.catch(() => {});
		transition.finished.finally(() => root().classList.remove('theme-change'));
	}
</script>

<button type="button" aria-pressed={dark} aria-label={t({ fr: 'Mode nuit', en: 'Dark mode' })} onclick={toggle}>
	<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
		<g class="sun">
			<circle cx="12" cy="12" r="4.5" />
			<path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" />
		</g>
		<path class="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
	</svg>
</button>

<style>
	button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		cursor: pointer;
	}

	/* light-dark() picks the icon, so it is right even before the script runs. */
	svg {
		fill: none;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
	}

	button:hover svg {
		transform: rotate(25deg);
	}

	.sun {
		stroke: light-dark(transparent, currentColor);
	}

	.moon {
		stroke: light-dark(currentColor, transparent);
	}
</style>
