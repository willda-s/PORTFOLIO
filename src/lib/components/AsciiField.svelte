<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';

	// A drifting map of characters behind the home page. A sum of waves gives each cell a height;
	// the cells close to zero draw the contour lines. Around the mouse, the lines get thicker.
	const CELL_WIDTH = 14;
	const CELL_HEIGHT = 18;
	const FRAME = 1000 / 24;
	const LAMP = 190;

	function field(canvas: HTMLCanvasElement) {
		const context = canvas.getContext('2d');
		if (!context) return;

		const mouse = { x: -1e4, y: -1e4 };
		let width = 0;
		let height = 0;
		let frame = 0;
		let last = -FRAME;

		function draw(time: number) {
			const t = time / 4200;
			context!.clearRect(0, 0, width, height);
			for (let y = CELL_HEIGHT / 2; y < height; y += CELL_HEIGHT) {
				for (let x = CELL_WIDTH / 2; x < width; x += CELL_WIDTH) {
					const level = Math.abs(
						Math.sin(x * 0.0071 + t) +
							Math.sin(y * 0.0098 - t * 0.8) +
							Math.sin((x + y) * 0.0052 + t * 0.6) +
							Math.sin((x - y * 1.4) * 0.0083 - t * 0.5)
					);
					const light = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / LAMP);
					const band = 0.34 + light * 0.9;
					if (level > band) continue;
					const depth = 1 - level / band;
					context!.globalAlpha = 0.2 + depth * 0.22 + light * 0.45;
					context!.fillText('.:-+*'[Math.min(4, Math.floor(depth * 4 + light * 1.4))], x, y);
				}
			}
		}

		function loop(time: number) {
			frame = requestAnimationFrame(loop);
			if (time - last < FRAME) return;
			last = time;
			draw(time);
		}

		function start() {
			cancelAnimationFrame(frame);
			if (prefersReducedMotion.current) draw(0);
			else frame = requestAnimationFrame(loop);
		}

		function resize() {
			const ratio = Math.min(devicePixelRatio, 2);
			width = canvas.clientWidth;
			height = canvas.clientHeight;
			canvas.width = width * ratio;
			canvas.height = height * ratio;
			context!.scale(ratio, ratio);
			context!.font = '600 14px "JetBrains Mono Variable", ui-monospace, monospace';
			context!.textAlign = 'center';
			context!.textBaseline = 'middle';
			context!.fillStyle = '#d6d7f6';
			start();
		}

		function move(event: PointerEvent) {
			const box = canvas.getBoundingClientRect();
			mouse.x = event.clientX - box.left;
			mouse.y = event.clientY - box.top;
		}

		const observer = new ResizeObserver(resize);
		observer.observe(canvas);
		addEventListener('pointermove', move);
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			removeEventListener('pointermove', move);
		};
	}
</script>

<canvas aria-hidden="true" {@attach field}></canvas>

<style>
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
</style>
