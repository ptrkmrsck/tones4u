<script>
	import { onDestroy, onMount } from 'svelte';
	import Menu from '#lib/components/Menu.svelte';
	import Node from '#lib/components/Node.svelte';
	import { hasActiveToneParams, parseToneQuery, rndmmtof, tones } from '#lib/data.svelte.js';
	import { syncToneQuery } from '#lib/url.js';

	let copied = $state('click to share');
	let menuToggle = $state(false);
	let sharedIds = $state([]);
	let copyTimeout = null;

	let allActive = $derived(tones.every((tone) => tone.status));

	onMount(() => {
		const url = new URL(window.location.href);
		const queryTones = parseToneQuery(url);

		if (queryTones.length > 0) {
			const loadedIds = [];
			const loadedByIndex = Object.fromEntries(queryTones);
			for (let i = 0; i < tones.length; i++) {
				if (i in loadedByIndex) {
					tones[i].freq = loadedByIndex[i];
					loadedIds.push(tones[i].id);
				} else {
					tones[i].freq = rndmmtof();
				}
			}
			sharedIds = loadedIds;
		} else {
			for (const tone of tones) {
				tone.freq = rndmmtof();
			}
		}
	});

	onDestroy(() => {
		if (copyTimeout) clearTimeout(copyTimeout);
	});

	const setCopyMessage = (message, duration) => {
		if (copyTimeout) clearTimeout(copyTimeout);
		copied = message;
		copyTimeout = setTimeout(() => {
			copied = 'click to share';
			copyTimeout = null;
		}, duration);
	};

	const rndmFreqs = () => {
		for (const tone of tones) {
			if (!tone.locked) {
				tone.freq = rndmmtof();
			}
		}
		if (tones.some((tone) => tone.status)) {
			syncToneQuery(tones);
		}
	};

	const copyClick = async () => {
		const url = new URL(window.location.href);
		if (tones.some((tone) => tone.status) || hasActiveToneParams(url)) {
			try {
				await navigator.clipboard.writeText(url.href);
				setCopyMessage('sharing link copied!', 1500);
			} catch {
				setCopyMessage('ERROR: Could not copy link to clipboard', 3200);
			}
		} else {
			setCopyMessage('ERROR: No tones active. Turn on at least one tone to share', 3200);
		}
	};

	const playSharedTones = () => {
		for (const tone of tones) {
			tone.status = sharedIds.includes(tone.id);
		}
		sharedIds = [];
		syncToneQuery(tones);
	};

	const handleToggle = (e) => {
		const checked = e.currentTarget.checked;
		sharedIds = [];
		for (const tone of tones) {
			tone.status = checked;
		}
		syncToneQuery(tones);
	};

	const handleUrlChange = () => {
		sharedIds = [];
		syncToneQuery(tones);
	};
</script>

<main>
	{#if menuToggle}
		<div class="menu">
			<Menu onclose={() => (menuToggle = false)} />
		</div>
	{:else}
		<button type="button" class="menu" aria-label="Open menu" onclick={() => (menuToggle = true)}>
			???
		</button>
	{/if}

	<button type="button" class="rndm" onclick={rndmFreqs}>rndm</button>

	{#each tones as tone, i (tone.id)}
		<Node
			{tone}
			toneId={tone.id}
			pan={i < tones.length / 2 ? -1 : 1}
			shared={sharedIds.includes(tone.id)}
			onurlchange={handleUrlChange}
		/>
	{/each}

	{#if sharedIds.length > 0}
		<button type="button" class="play-shared" onclick={playSharedTones}>
			play shared tones ({sharedIds.length})
		</button>
	{/if}

	<input
		title="turn all on/off"
		aria-label="Turn all tones on or off"
		type="checkbox"
		name="startstop-all"
		id="startstop-all"
		checked={allActive}
		onchange={handleToggle}
	/>

	<button
		type="button"
		title="click to copy tones4u sharing link to your clipboard"
		class="copy"
		onclick={copyClick}
	>
		{copied}
	</button>
</main>

<style>
	main {
		min-height: 100dvh;
		padding: 4rem 1rem;
		align-content: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2rem;
	}

	main:after {
		content: '';
		position: absolute;
		z-index: -1;
		top: 0;
		bottom: 0;
		left: 50%;
		border-left: 2px solid blue;
		transform: translateX(-1px);
	}

	button {
		background-color: blue;
		font-family: inherit;
		font-size: 1.2rem;
		color: inherit;
		margin: 0;
		border: none;
		cursor: pointer;
		position: absolute;
		padding: 0.8rem 1.2rem;
	}
	.rndm {
		bottom: 0;
		z-index: 1;
	}
	.copy {
		max-width: 50%;
		right: 0;
		top: 0;
	}
	.menu {
		position: absolute;
		left: 0;
		top: 0;
		z-index: 3;
		max-width: 50%;
	}
	.play-shared {
		position: static;
		border: 1px solid white;
		z-index: 1;
	}

	input[type='checkbox'] {
		width: 5rem;
		height: 5rem;
		border-radius: 50%;
		transition: all 1s;
		border: 2px solid red;
		background: var(--black);
		cursor: pointer;
		appearance: none;
		-webkit-appearance: none;
		transform: translateX(-1px);
	}
	input[type='checkbox']:checked {
		background: blue;
	}

	@media (max-width: 600px) {
		.menu {
			max-width: 100%;
		}
	}
	@media (max-height: 450px) {
		.copy {
			position: relative;
		}
	}
</style>
