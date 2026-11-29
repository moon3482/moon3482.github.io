<script lang="ts">
	import { projectStore } from '#lib/stores/Project.svelte.ts';
	import { type Project } from '../../../types';
	import ProjectList from '../ProjectList.svelte';
	const projects: Project[] = [
		...projectStore.productionProjects,
		...projectStore.sideProjects,
		...projectStore.toyProjects
	];
</script>

<section
	id="projects"
	class="flex min-h-screen items-center justify-center px-6 py-16 sm:px-10 md:p-16"
>
	<div class="w-full">
		<h2 class="mb-8 pt-16 text-6xl font-bold md:text-8xl">Projects</h2>
		<ProjectList {projects} />
	</div>
</section>
