<script lang="ts">
	import { page } from '$app/state';
	import { link, locale, t } from '#lib/i18n.ts';
	import { paths, translatePath, type Route } from '#lib/paths.ts';
	import ThemeToggle from './ThemeToggle.svelte';

	const routes: Route[] = ['projects', 'journey', 'about', 'contact'];
	const isCurrent = (href: string) =>
		page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);

	// The home and contact pages are entirely blue: the bar takes the colour of the page.
	const onBlue = $derived([link('home'), link('contact')].includes(page.url.pathname));

	const other = $derived(locale() === 'fr' ? 'en' : 'fr');
	const otherHref = $derived(translatePath(page.url.pathname, other) ?? paths.home[other]);
</script>

<div class={['bar', { blue: onBlue }]}>
	<nav class="wrap" aria-label={t({ fr: 'Navigation principale', en: 'Main navigation' })}>
		<a class="home" href={link('home')}>willda-s</a>
		<ul>
			{#each routes as route (route)}
				<li>
					<a href={link(route)} aria-current={isCurrent(link(route)) ? 'page' : undefined}>
						{link(route).replace(/^\/en/, '')}
					</a>
				</li>
			{/each}
		</ul>
		<div class="tools">
			<a
				class="language"
				href={otherHref}
				hreflang={other}
				lang={other}
				data-sveltekit-noscroll
				aria-label={t({ fr: 'Switch to English', en: 'Passer en français' })}>{other.toUpperCase()}</a
			>
			<ThemeToggle />
		</div>
	</nav>
</div>

<style>
	.bar {
		position: sticky;
		top: 0;
		z-index: 2;
		background: var(--bg);
		view-transition-name: nav;
	}

	.blue {
		background: var(--hero);
		color: #fff;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0 clamp(16px, 3vw, 32px);
		padding-block: 12px;
		font-family: var(--mono);
		font-size: 1rem;
	}

	ul {
		display: flex;
		gap: clamp(12px, 3vw, 32px);
	}

	a {
		position: relative;
		display: inline-block;
		padding-block: 10px;
		text-decoration: none;
	}

	/* The line grows from the middle on hover, and slides to the new link when the page changes. */
	a::after {
		content: '';
		position: absolute;
		inset: auto 0 6px;
		height: 2px;
		background: currentColor;
		transform: scaleX(0);
		transition: transform 0.3s ease-out;
	}

	a:hover::after,
	a[aria-current]::after {
		transform: none;
	}

	a[aria-current]::after {
		view-transition-name: nav-line;
	}

	.home {
		margin-right: auto;
		font-weight: 700;
	}

	.tools {
		display: flex;
		align-items: center;
		gap: 6px;
		margin-right: -11px;
	}

	.language {
		padding-inline: 8px;
		font-weight: 700;
	}

	.language::after {
		inset-inline: 8px;
	}

	@media (max-width: 720px) {
		.bar {
			position: static;
		}

		nav {
			font-size: 0.9rem;
		}

		ul {
			order: 1;
			width: 100%;
		}
	}
</style>
