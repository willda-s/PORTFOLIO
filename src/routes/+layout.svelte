<script lang="ts">
	import '@fontsource-variable/archivo/wght.css';
	import '@fontsource-variable/jetbrains-mono/wght.css';
	import '../app.css';
	import { prefersReducedMotion } from 'svelte/motion';
	import { onNavigate } from '$app/navigation';
	import CursorTrail from '#lib/components/CursorTrail.svelte';
	import Nav from '#lib/components/Nav.svelte';
	import { locale, t } from '#lib/i18n.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// The server writes it in the page; this follows the changes of language without a reload.
	$effect(() => {
		document.documentElement.lang = locale();
	});

	// Animates the change of page, where the browser can (see ::view-transition in app.css).
	onNavigate((navigation) => {
		if (!document.startViewTransition || prefersReducedMotion.current) return;
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
			// Rejected when a second click interrupts the animation: nothing to do.
			transition.ready.catch(() => {});
		});
	});
</script>

<a class="skip" href="#contenu">{t({ fr: 'Aller au contenu', en: 'Skip to content' })}</a>

<Nav />

{@render children()}

<CursorTrail />
