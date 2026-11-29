<script lang="ts">
	import { entryPointStore } from '#lib/stores/EntryPoint.svelte.ts';
	import Portfolio from '#lib/components/Portfolio.svelte';

	entryPointStore.entryPoint = 'backend';
</script>

<Portfolio />
