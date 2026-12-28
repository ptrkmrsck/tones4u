<script>
	import { tones } from '#lib/data.svelte.js';

	let rampTime = $state(tones[0].rampTime);

	const rampChange = () => {
		for (const tone of tones) {
			tone.rampTime = rampTime;
		}
	};
</script>

<div class="ramp">
	<input
		type="range"
		name="ramptime"
		id="ramptime"
		min="0.1"
		max="5"
		bind:value={rampTime}
		oninput={rampChange}
		step="0.01"
	/>
	<label for="ramptime">{rampTime.toFixed(2)} sec{rampTime > 1 ? 's' : ''}</label>
</div>

<style>
	.ramp {
		width: 100%;
		display: grid;
		grid-template-columns: 3fr 1fr;
		margin-bottom: 1rem;
		align-items: center;
	}
	label {
		padding-left: 0.5rem;
	}
	input {
		width: 95%;
		appearance: none;
		-webkit-appearance: none;
		background: transparent;
		border: none;
	}

	input:focus {
		outline: none;
	}

	input::-webkit-slider-thumb {
		-webkit-appearance: none;
		height: 35px;
		width: 20px;
		background: white;
		cursor: pointer;
	}

	input::-webkit-slider-thumb:hover {
		box-shadow: 1px 1px red;
	}

	input::-webkit-slider-runnable-track {
		width: 100%;
		height: auto;
		cursor: pointer;
		border: 1px solid white;
	}

	input::-moz-range-track {
		width: 100%;
		height: auto;
		cursor: pointer;
		border: 1px solid white;
	}
</style>
