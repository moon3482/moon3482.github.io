import { careersFor } from '#lib/data/careers.ts';
import { buildLlmsTxt } from '#lib/seo/llms.ts';
import { projectStore } from '#lib/stores/Project.svelte.ts';

export const prerender = true;

export function GET() {
	return new Response(buildLlmsTxt(projectStore.projects, careersFor(true, true)), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
}
