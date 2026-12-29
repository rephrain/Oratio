<script>
	import "../app.css";
	import "flag-icons/css/flag-icons.min.css";
	import { onMount } from "svelte";
	import { initTheme } from "$lib/stores/theme.js";

	onMount(() => {
		initTheme();
	});
</script>

<slot />
