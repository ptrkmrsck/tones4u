<script>
	import { onDestroy, onMount } from 'svelte';
	import { MAX_FREQ, MIN_FREQ, parseFrequency } from '#lib/data.svelte.js';

	let { tone, toneId, pan = 0, shared = false, onurlchange } = $props();

	let inputValue = $derived(String(tone.freq));
	let osc = $state.raw(null);
	let ToneModule = null;
	let panner = null;
	let isPlaying = false;
	let stopTimer = null;

	const startTone = async () => {
		if (!osc || !ToneModule) return;
		if (stopTimer) {
			clearTimeout(stopTimer);
			stopTimer = null;
		}
		await ToneModule.start();
		if (!tone.status || !osc) return;
		if (osc.state !== 'started') {
			osc.start();
		}
		osc.volume.rampTo(tone.volume, 1);
		isPlaying = true;
	};

	const stopTone = () => {
		if (!osc || !isPlaying) return;
		isPlaying = false;
		osc.volume.rampTo(-Infinity, 1);
		if (stopTimer) clearTimeout(stopTimer);
		stopTimer = setTimeout(() => {
			stopTimer = null;
			if (!tone.status && osc && osc.state === 'started') {
				osc.stop();
			}
		}, 1600);
	};

	onMount(() => {
		let cancelled = false;
		import('tone').then((mod) => {
			if (cancelled) return;
			ToneModule = mod;
			panner = new mod.Panner({ pan }).toDestination();
			osc = new mod.Oscillator({
				frequency: tone.freq,
				type: tone.osc,
				volume: -Infinity
			}).connect(panner);
		});
		return () => {
			cancelled = true;
		};
	});

	onDestroy(() => {
		if (stopTimer) clearTimeout(stopTimer);
		osc?.dispose();
		panner?.dispose();
	});

	$effect(() => {
		if (osc && tone.freq > 0) {
			osc.frequency.rampTo(tone.freq, tone.rampTime);
		}
	});

	$effect(() => {
		if (osc) {
			osc.type = tone.osc;
		}
	});

	$effect(() => {
		if (!osc) return;
		if (tone.status) {
			startTone();
		} else {
			stopTone();
		}
	});

	const handleToggle = () => {
		onurlchange?.();
	};

	const handleFreqChange = (e) => {
		const parsed = parseFrequency(e.currentTarget.value);
		if (parsed !== null) {
			tone.freq = parsed;
			inputValue = String(parsed);
			if (tone.status) {
				onurlchange?.();
			}
		} else {
			inputValue = String(tone.freq);
			e.currentTarget.value = inputValue;
		}
	};

	const lockToggle = (e) => {
		if (!e.target.closest('input, label')) {
			tone.locked = !tone.locked;
		}
	};

	const handleKeydown = (e) => {
		if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			tone.locked = !tone.locked;
		}
	};
</script>

<div
	class={['node', { locked: tone.locked, shared }]}
	role="button"
	tabindex="0"
	aria-pressed={tone.locked}
	title={tone.locked ? 'click to unlock frequency' : 'click to lock frequency'}
	onclick={lockToggle}
	onkeydown={handleKeydown}
>
	<input
		title="click for tone"
		aria-label={`Toggle tone ${toneId}`}
		type="checkbox"
		name={`tone-toggle-${toneId}`}
		id={`tone-toggle-${toneId}`}
		bind:checked={tone.status}
		onchange={handleToggle}
	/>

	<label class="freq" for={`tone-freq-${toneId}`}>
		frequency (hz):
		<input
			type="number"
			min={MIN_FREQ}
			max={MAX_FREQ}
			name={`tone-freq-${toneId}`}
			id={`tone-freq-${toneId}`}
			step="0.01"
			value={inputValue}
			onchange={handleFreqChange}
		/>
	</label>
</div>

<style>
	.node {
		background: red;
		display: inline-flex;
		flex-direction: row;
		flex-wrap: nowrap;
		align-items: center;
		justify-content: space-between;
		min-width: 100px;
		padding: 0.9rem;
		font-size: 1rem;
		cursor: pointer;
	}
	input[type='number'] {
		width: 6rem;
		padding: 0.1rem 0.25rem;
		background: inherit;
		color: inherit;
		font-family: inherit;
		border: 1px solid white;
		border-radius: 0;
		caret-color: white;
	}

	input[type='number'],
	.freq {
		font-size: 16px;
	}

	input[type='number']:focus {
		outline: none;
		box-shadow: 3px 3px blue;
	}

	.locked input[type='number']:focus {
		box-shadow: 3px 3px red;
	}

	.freq {
		color: white;
		cursor: pointer;
	}
	.locked {
		background: blue;
	}
	.shared {
		outline: 2px solid white;
	}
	::selection {
		background: white;
		color: blue;
	}
	input::-webkit-outer-spin-button,
	input::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}
	input[type='number'] {
		appearance: textfield;
		-moz-appearance: textfield;
	}
	input[type='checkbox'] {
		width: 2.5rem;
		height: 2.5rem;
		margin-right: 0.9rem;
		border-radius: 50%;
		transition: all 1s;
		border: 2px solid white;
		background: inherit;
		cursor: pointer;
		z-index: 2;
		appearance: none;
		-webkit-appearance: none;
		flex-shrink: 0;
	}
	input[type='checkbox']:checked {
		background: white;
	}
</style>
