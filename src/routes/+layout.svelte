<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
    <title>BlogStars</title>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}
