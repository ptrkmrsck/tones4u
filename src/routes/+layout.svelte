<script>
	let { children } = $props();
</script>

<svelte:head>
	<title>⌇tones4u.org⌇</title>
</svelte:head>

{@render children()}

<style>
	:global(*),
	:global(*::before),
	:global(*::after) {
		box-sizing: border-box;
	}

	:root {
		--black: #151515ff;
		background: var(--black);
		color: white;
		font-family: monospace;
	}
</style>
