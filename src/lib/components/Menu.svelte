<script>
	import { createEventDispatcher } from 'svelte';
	import Ramp from '#lib/components/Ramp.svelte';
	import { allData } from '#lib/data.js';

	const dispatch = createEventDispatcher();
	const close = () => dispatch('close');
	let osc = $allData[0].osc;
	let oscTypes = ['sine', 'triangle', 'sawtooth', 'square'];

	let oscChange = (o) => {
		$allData.forEach((x, i) => {
			$allData[i].osc = o;
		});
	};

	$: if (osc) oscChange(osc);
</script>

<div class="background" on:click={close} />
<main>
	<button class="close" on:click={close}>x</button>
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
				<input type="radio" bind:group={osc} value={o} />
				{o}
			</label>
		{/each}
	</div>

	<p>Gliss Length:</p>
	<Ramp />
</main>

<style>
	main {
		background: blue;
		max-width: 450px;
		margin: 0;
		padding: 0.8rem 1.3rem 1rem 1.3rem;
		border: 1px solid white;
		max-height: 96vh;
		overflow: scroll;
	}
	.background {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
	}

	button {
		background-color: red;
		font-family: inherit;
		border: 1px solid white;
		color: inherit;
		margin: 0;
		cursor: pointer;
	}

	.close {
		font-size: 1.4rem;
		padding-bottom: 0.35rem;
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
		align-items: center;
	}

	hr {
		margin-top: 1rem;
		border: 0.5px solid white;
	}

	.tonetype label {
		margin-left: 4px;
		margin-right: 0.8rem;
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
