<script>
	import Ramp from '#lib/components/Ramp.svelte';
	import { tones } from '#lib/data.svelte.js';

	let { onclose } = $props();

	let osc = $state(tones[0].osc);
	const oscTypes = ['sine', 'triangle', 'sawtooth', 'square'];

	const handleOscChange = () => {
		for (const tone of tones) {
			tone.osc = osc;
		}
	};

	const handleKeydown = (e) => {
		if (e.key === 'Escape') {
			onclose?.();
		}
	};
</script>

<svelte:window onkeydown={handleKeydown} />

<button type="button" class="background" aria-label="Close menu" onclick={onclose}></button>
<div class="menu-panel" role="dialog" aria-label="About and settings">
	<button type="button" class="close" aria-label="Close menu" onclick={onclose}>x</button>
	<p>Ty for visiting ⏦tones4u.org⏦</p>
	<p>To turn on a tone click/toggle the <span class="circle">◯</span></p>
	<p>Make sure your device is not in "silent mode"</p>
	<p>Headphones are recommended</p>
	<p>
		Click the "click to share" button to copy the ⏦tones4u⏦ sharing link for sharing. At least one
		tone must be active to share.
	</p>
	<hr />
	<p>Tone Type:</p>

	<div class="tonetype">
		{#each oscTypes as o (o)}
			<label class="tonetype">
				<input type="radio" bind:group={osc} value={o} onchange={handleOscChange} />
				{o}
			</label>
		{/each}
	</div>

	<p>Gliss Length:</p>
	<Ramp />
</div>

<style>
	.menu-panel {
		position: relative;
		background: blue;
		max-width: 450px;
		margin: 0;
		padding: 0.8rem 1.3rem 1rem 1.3rem;
		border: 1px solid white;
		max-height: 96vh;
		overflow-y: auto;
	}
	.background {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
		background: transparent;
		border: none;
		padding: 0;
		cursor: default;
	}

	.close {
		background-color: red;
		font-family: inherit;
		border: 1px solid white;
		color: inherit;
		margin: 0;
		cursor: pointer;
		font-size: 1.4rem;
		padding: 0 0.45rem 0.25rem;
		position: absolute;
		top: 0;
		right: 0;
	}

	::selection {
		background: white;
		color: red;
	}

	.circle {
		font-size: 1.4rem;
	}

	.tonetype {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem 0.6rem;
	}

	hr {
		margin-top: 1rem;
		border: 0.5px solid white;
	}

	.tonetype label {
		margin-left: 0;
		margin-right: 0.2rem;
	}

	input[type='radio'] {
		appearance: none;
		background-color: inherit;
		font: inherit;
		color: currentColor;
		width: 1.15em;
		height: 1.15em;
		border: 0.15em solid white;
		border-radius: 50%;
		display: grid;
		place-content: center;
		cursor: pointer;
		transform: translateY(-0.075em);
		transition: all 1s;
	}

	input[type='radio']:checked {
		background-color: white;
	}

	@media (max-width: 1075px) {
		input {
			font-size: 16px;
		}
	}
</style>
