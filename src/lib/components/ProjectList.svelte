<script lang="ts">
	import { entryPointStore } from '#lib/stores/EntryPoint.svelte.ts';
	import { ProjcetType, Role, type Project } from '../../types';
	import ProjectCard from './ProjectCard.svelte';
	import ProjectDetail from './ProjectDetail.svelte';

	let entryPoint = $derived(
		entryPointStore.entryPoint === 'backend'
			? Role.Backend
			: entryPointStore.entryPoint === 'mobile'
				? Role.Mobile
				: entryPointStore.entryPoint === 'frontend'
					? Role.Frontend
					: Role.Any
	);

	let { projects = [] }: { projects?: Project[] } = $props();
	// 루트(/)에서는 전부 보여주고, /mobile·/backend에서는 해당 역할(또는 Any) 프로젝트만 보여준다.
	let visibleProjects = $derived(
		entryPoint === Role.Any
			? projects
			: projects.filter(
					(project) => project.role.includes(entryPoint) || project.role.includes(Role.Any)
				)
	);
	let productionProjects = $derived(
		visibleProjects.filter((project) => project.projectType === ProjcetType.Production)
	);
	let sideProjects = $derived(
		visibleProjects.filter((project) => project.projectType === ProjcetType.Side)
	);
	let toyProjects = $derived(
		visibleProjects.filter((project) => project.projectType === ProjcetType.Toy)
	);

	let selectedProject = $state<Project | null>(null);

	function openProjectDetail(project: Project) {
		selectedProject = project;
	}

	function closeProjectDetail() {
		selectedProject = null;
	}
</script>

<div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
	{#each productionProjects as project (project.title)}
		<ProjectCard {project} onReadMore={() => openProjectDetail(project)} />
	{/each}
	{#each sideProjects as project (project.title)}
		<ProjectCard {project} onReadMore={() => openProjectDetail(project)} />
	{/each}
	{#each toyProjects as project (project.title)}
		<ProjectCard {project} onReadMore={() => openProjectDetail(project)} />
	{/each}
</div>

{#if selectedProject}
	<ProjectDetail project={selectedProject} onClose={closeProjectDetail} />
{/if}
