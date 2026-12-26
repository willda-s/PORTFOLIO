<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';

	// Ribbons that chase the mouse. Each one is a chain: the first point is pulled to the pointer
	// by a spring, every other point follows the one before. Each ribbon has its own stiffness,
	// so they spread out on fast moves. When the mouse stops, they fold onto it and vanish, and the
	// loop stops until the next move.
	const RIBBONS = 16;
	const POINTS = 26;

	function trail(canvas: HTMLCanvasElement) {
		if (!matchMedia('(pointer: fine)').matches) return;
		const context = canvas.getContext('2d');
		if (!context) return;

		const target = { x: 0, y: 0 };
		const ribbons = Array.from({ length: RIBBONS }, (_, i) => ({
			pull: 0.05 + i * 0.012,
			friction: 0.78 - (i % 4) * 0.05,
			follow: 0.4 + (i % 5) * 0.07,
			vx: 0,
			vy: 0,
			points: Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }))
		}));
		let started = false;
		let frame = 0;

		function resize() {
			const ratio = Math.min(devicePixelRatio, 2);
			canvas.width = innerWidth * ratio;
			canvas.height = innerHeight * ratio;
			context!.scale(ratio, ratio);
		}

		function draw(time: number) {
			context!.clearRect(0, 0, innerWidth, innerHeight);
			context!.lineWidth = 1.2;
			let length = 0;

			for (const [i, ribbon] of ribbons.entries()) {
				const { points } = ribbon;
				ribbon.vx = (ribbon.vx + (target.x - points[0].x) * ribbon.pull) * ribbon.friction;
				ribbon.vy = (ribbon.vy + (target.y - points[0].y) * ribbon.pull) * ribbon.friction;
				points[0].x += ribbon.vx;
				points[0].y += ribbon.vy;
				for (const [p, point] of points.entries()) {
					if (p > 0) {
						point.x += (points[p - 1].x - point.x) * ribbon.follow;
						point.y += (points[p - 1].y - point.y) * ribbon.follow;
					}
					length = Math.max(length, Math.hypot(point.x - target.x, point.y - target.y));
				}

				context!.beginPath();
				context!.moveTo(points[0].x, points[0].y);
				for (let p = 1; p < POINTS - 1; p++) {
					const next = points[p + 1];
					context!.quadraticCurveTo(points[p].x, points[p].y, (points[p].x + next.x) / 2, (points[p].y + next.y) / 2);
				}
				// From sky blue to violet, slowly.
				context!.strokeStyle = `hsl(${232 + 28 * Math.sin(time / 1400 + i * 0.35)} 95% 72% / 0.4)`;
				context!.stroke();
			}

			if (length > 0.6) {
				frame = requestAnimationFrame(draw);
			} else {
				context!.clearRect(0, 0, innerWidth, innerHeight);
				frame = 0;
			}
		}

		function move(event: PointerEvent) {
			if (event.pointerType !== 'mouse' || prefersReducedMotion.current) return;
			target.x = event.clientX;
			target.y = event.clientY;
			if (!started) {
				started = true;
				for (const { points } of ribbons) for (const point of points) Object.assign(point, target);
			}
			frame ||= requestAnimationFrame(draw);
		}

		resize();
		addEventListener('resize', resize);
		addEventListener('pointermove', move);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener('resize', resize);
			removeEventListener('pointermove', move);
		};
	}
</script>

<canvas aria-hidden="true" {@attach trail}></canvas>

<style>
	canvas {
		position: fixed;
		inset: 0;
		z-index: 3;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
</style>
