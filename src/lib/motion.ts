// Animations shared by the pages. They only run in the browser: without JavaScript, or when the
// system asks for reduced motion, everything is simply visible.
import { prefersReducedMotion } from 'svelte/motion';
import type { Attachment } from 'svelte/attachments';

interface RevealOptions {
	/** Where the element comes from, in pixels. */
	x?: number;
	y?: number;
	scale?: number;
	/** In milliseconds. */
	delay?: number;
}

/**
 * Plays an entrance when the element is scrolled into view. An element that is already on screen
 * is left alone: the .enter class of app.css takes care of it, with no flash on the first load.
 */
export function reveal({ x = 0, y = 32, scale = 1, delay = 0 }: RevealOptions = {}): Attachment<HTMLElement> {
	return (node) => {
		if (prefersReducedMotion.current) return;
		if (node.getBoundingClientRect().top < innerHeight) return;

		const animation = node.animate(
			[{ opacity: 0, transform: `translate(${x}px, ${y}px) scale(${scale})` }, { opacity: 1, transform: 'none' }],
			{ duration: 700, delay, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' }
		);
		animation.pause();

		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				animation.play();
				observer.disconnect();
			},
			{ rootMargin: '0px 0px -8% 0px' }
		);
		observer.observe(node);

		return () => {
			observer.disconnect();
			animation.cancel();
		};
	};
}

/** Tilts the element in 3D towards the mouse. */
export function tilt(degrees = 7): Attachment<HTMLElement> {
	return (node) => {
		function move(event: PointerEvent) {
			if (event.pointerType !== 'mouse' || prefersReducedMotion.current) return;
			const box = node.getBoundingClientRect();
			const x = (event.clientX - box.left) / box.width - 0.5;
			const y = (event.clientY - box.top) / box.height - 0.5;
			node.style.transform = `perspective(900px) rotateX(${-y * degrees}deg) rotateY(${x * degrees}deg)`;
		}
		const leave = () => (node.style.transform = '');

		node.addEventListener('pointermove', move);
		node.addEventListener('pointerleave', leave);
		return () => {
			node.removeEventListener('pointermove', move);
			node.removeEventListener('pointerleave', leave);
		};
	};
}
