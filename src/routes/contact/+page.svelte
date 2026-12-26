<script lang="ts">
	import AsciiField from '#lib/components/AsciiField.svelte';
	import Head from '#lib/components/Head.svelte';
	import { t } from '#lib/i18n.ts';
	import { tilt } from '#lib/motion.ts';
	import { profile } from '#lib/profile.ts';

	const links = [
		{ name: { fr: 'LinkedIn', en: 'LinkedIn' }, detail: { fr: 'willda-s', en: 'willda-s' }, href: profile.linkedin },
		{ name: { fr: 'GitHub', en: 'GitHub' }, detail: { fr: 'willda-s', en: 'willda-s' }, href: profile.github },
		{ name: { fr: 'CV', en: 'CV' }, detail: { fr: 'PDF', en: 'PDF, in French' }, href: profile.cv }
	];

	let message = $state('');
	let sender = $state('');
	let sent = $state(false);
	let copied = $state(false);

	/** The site has no server: the card opens the visitor's own mail app, already filled in. */
	function send(event: SubmitEvent) {
		event.preventDefault();
		const subject = t({ fr: `Message de ${sender}`, en: `Message from ${sender}` });
		sent = true;
		// Lets the postmark land first.
		setTimeout(() => {
			location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${sender}`)}`;
		}, 450);
	}

	async function copy() {
		try {
			await navigator.clipboard.writeText(profile.email);
		} catch {
			return; // Refused by the browser: the address stays selectable next to the button.
		}
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<Head
	title={t({ fr: `Contacter ${profile.name}`, en: `Contact ${profile.name}` })}
	description={t(profile.search)}
/>

<main id="contenu">
	<AsciiField />
	<div class="wrap">
		<div class="intro">
			<h1 class="mask"><span>{t({ fr: 'Contact', en: 'Contact' })}</span></h1>
			<p class="search enter" style:--i={2}>{t(profile.search)}</p>
			<p class="enter" style:--i={3}>
				{t({
					fr: 'Une offre, une question ou un mot sur un projet : écrivez-moi, sur la carte ou par e-mail.',
					en: 'An offer, a question or a word about a project: write to me, on the card or by email.'
				})}
			</p>
			<div class="email enter" style:--i={4}>
				<a href="mailto:{profile.email}">{profile.email}</a>
				<button type="button" onclick={copy}>
					{copied ? t({ fr: 'Copié', en: 'Copied' }) : t({ fr: 'Copier', en: 'Copy' })}
				</button>
				<span class="sr" role="status">{copied ? t({ fr: 'Adresse copiée', en: 'Address copied' }) : ''}</span>
			</div>
		</div>

		<div class="enter" style:--i={4}>
			<form class="card" onsubmit={send} {@attach tilt(5)}>
				<div class="message">
					<label for="message">{t({ fr: 'Votre message', en: 'Your message' })}</label>
					<textarea id="message" bind:value={message} oninput={() => (sent = false)} required rows="6"></textarea>
					<label for="sender">{t({ fr: 'Signé', en: 'Signed' })}</label>
					<input id="sender" bind:value={sender} autocomplete="name" required />
				</div>
				<div class="address">
					<svg class="stamp" viewBox="0 0 100 120" aria-hidden="true">
						<rect x="3" y="3" width="94" height="114" />
						<path d="M18 38l14 38 18-32 18 32 14-38" />
						<text x="50" y="105">LYON</text>
					</svg>
					<svg class={['postmark', { sent }]} viewBox="0 0 240 110" aria-hidden="true">
						<circle cx="55" cy="55" r="50" />
						<circle cx="55" cy="55" r="33" />
						<text x="55" y="62">LYON</text>
						<path d="M112 28q16-12 32 0t32 0 32 0 32 0M112 46q16-12 32 0t32 0 32 0 32 0M112 64q16-12 32 0t32 0 32 0 32 0M112 82q16-12 32 0t32 0 32 0 32 0" />
					</svg>
					<div class="lines">
						<p>{profile.name}</p>
						<p>{t({ fr: '42 Lyon', en: '42 Lyon' })}</p>
						<p>{t({ fr: 'Lyon, France', en: 'Lyon, France' })}</p>
					</div>
					<button class="post">{t({ fr: 'Envoyer la carte', en: 'Send the card' })}</button>
				</div>
			</form>
			<p class="note" role="status">
				{sent
					? t({
							fr: 'Votre messagerie s’ouvre avec le texte : il reste à l’envoyer. Si rien ne s’ouvre, copiez mon adresse.',
							en: 'Your mail app is opening with your text: you just have to send it. If nothing opens, copy my address.'
						})
					: t({
							fr: 'La carte ouvre votre messagerie, avec le texte déjà écrit.',
							en: 'The card opens your mail app, with your text already in it.'
						})}
			</p>
		</div>

		<ul>
			{#each links as { name, detail, href }, i (href)}
				<li class="enter" style:--i={i + 6}>
					<a {href}><strong>{t(name)}</strong> <span>{t(detail)}</span></a>
				</li>
			{/each}
		</ul>
	</div>
</main>

<style>
	main {
		position: relative;
		display: grid;
		align-items: center;
		overflow: clip;
		background: var(--hero);
		color: #fff;
	}

	.wrap {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
		gap: clamp(40px, 5vw, 72px) clamp(32px, 6vw, 96px);
		align-items: center;
		padding-block: clamp(32px, 5vw, 64px);
	}

	h1 {
		font-size: clamp(2.8rem, 9vw, 6.5rem);
		font-weight: 780;
		letter-spacing: -0.035em;
		line-height: 1;
	}

	.search {
		margin-block: 20px 12px;
		font-size: 1.3rem;
		font-weight: 650;
		line-height: 1.4;
	}

	.email {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px 18px;
		margin-top: 28px;
	}

	.email a {
		font-size: clamp(1.15rem, 2vw, 1.5rem);
		font-weight: 700;
	}

	.email button {
		min-width: 6.4em;
		min-height: 44px;
		border: 2px solid currentColor;
		background: var(--hero);
		color: inherit;
		font: inherit;
		font-weight: 650;
		cursor: pointer;
		transition:
			background-color 0.2s,
			color 0.2s;
	}

	.email button:hover {
		background: #fff;
		color: var(--blue);
	}

	/* The postcard keeps its paper colours in both themes. */
	.card {
		--ink: #10164a;
		--rule: #b9bbdc;
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		rotate: -2deg;
		/* Drawn flat, then rotated: the ruled lines stay smooth. */
		will-change: transform;
		background: #f7f6f1;
		color: var(--ink);
		color-scheme: light;
		box-shadow: 0 30px 60px -20px rgb(5 8 40 / 0.55);
		transition: transform 0.25s ease-out;
	}

	.message,
	.address {
		padding: clamp(18px, 2.2vw, 30px);
	}

	.message {
		display: flex;
		flex-direction: column;
	}

	.address {
		position: relative;
		display: flex;
		flex-direction: column;
		border-left: 2px solid var(--rule);
	}

	label {
		font-size: 0.9rem;
		font-weight: 650;
		color: #4a4e7a;
	}

	textarea,
	input {
		width: 100%;
		padding: 0;
		border: 0;
		border-radius: 0;
		background: none;
		color: inherit;
		font: 500 1.05rem/34px var(--sans);
	}

	/* Ruled paper: one line every 34px, like the text. */
	textarea {
		flex: 1;
		min-height: 204px;
		margin-bottom: 14px;
		resize: none;
		background: repeating-linear-gradient(transparent 0 32px, var(--rule) 32px 34px) local;
	}

	input {
		height: 34px;
		border-bottom: 2px solid var(--rule);
	}

	textarea:focus-visible,
	input:focus-visible {
		outline: 3px solid var(--blue);
		outline-offset: 4px;
	}

	.stamp {
		align-self: flex-end;
		width: clamp(64px, 6.4vw, 88px);
	}

	.stamp rect {
		fill: #1d3fd8;
		stroke: #fff;
		stroke-width: 6;
		stroke-dasharray: 5 4;
	}

	.stamp path {
		fill: none;
		stroke: #fff;
		stroke-width: 7;
		stroke-linejoin: round;
		stroke-linecap: round;
	}

	.stamp text,
	.postmark text {
		font: 700 15px var(--mono);
		text-anchor: middle;
	}

	.stamp text {
		fill: #fff;
	}

	.postmark {
		position: absolute;
		top: clamp(26px, 3.4vw, 44px);
		right: clamp(44px, 5vw, 76px);
		width: 150px;
		fill: none;
		stroke: var(--ink);
		stroke-width: 3;
		opacity: 0;
		transform: rotate(-9deg) scale(1.7);
	}

	.postmark text {
		font-size: 19px;
		fill: var(--ink);
		stroke: none;
	}

	/* Sending stamps the card. */
	.postmark.sent {
		opacity: 0.8;
		transform: rotate(-9deg);
		transition:
			opacity 0.12s,
			transform 0.22s cubic-bezier(0.5, 0, 1, 0.6);
	}

	.lines {
		margin-block: auto 20px;
		padding-top: 20px;
	}

	.lines p {
		padding-block: 7px;
		border-bottom: 2px solid var(--rule);
		font-weight: 600;
		line-height: 1.35;
	}

	.post {
		min-height: 48px;
		border: 0;
		background: var(--blue);
		color: #fff;
		font: inherit;
		font-weight: 650;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.post:hover {
		background: var(--navy);
	}

	.post:focus-visible {
		outline-color: var(--blue);
	}

	.note {
		min-height: 3.2em;
		margin-top: 26px;
		font-size: 0.95rem;
		color: var(--lavender);
	}

	ul {
		grid-column: 1 / -1;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border: 2px solid rgb(255 255 255 / 0.5);
	}

	li + li {
		border-left: 2px solid rgb(255 255 255 / 0.5);
	}

	/* On hover, white fills the cell from below. */
	li a {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0 16px;
		padding: 20px 24px;
		background: linear-gradient(#fff, #fff) no-repeat 0 100% / 100% 0 var(--hero);
		text-decoration: none;
		transition:
			background-size 0.35s cubic-bezier(0.2, 0.7, 0.2, 1),
			color 0.2s;
	}

	li a:hover {
		background-size: 100% 100%;
		color: var(--blue);
	}

	li strong {
		font-size: 1.35rem;
		font-weight: 700;
	}

	li span {
		font-family: var(--mono);
		font-size: 0.95rem;
	}

	@media (max-width: 960px) {
		.wrap {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 620px) {
		.card {
			grid-template-columns: minmax(0, 1fr);
			rotate: none;
		}

		.address {
			border-left: 0;
			border-top: 2px solid var(--rule);
		}

		ul {
			grid-template-columns: minmax(0, 1fr);
		}

		li + li {
			border-top: 2px solid rgb(255 255 255 / 0.5);
			border-left: 0;
		}
	}
</style>
