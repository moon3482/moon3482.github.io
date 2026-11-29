import { ProjcetType, type Project } from '../../types';
import { safeJsonParse } from '../util/safeJsonParse';

// 시크릿 JSON에는 projectType이 없으므로, 어느 환경변수에서 왔는지로 채운다.
function loadProjects(jsonString: string | undefined, projectType: ProjcetType): Project[] {
	return safeJsonParse<Project[]>(jsonString, []).map((project) => ({
		...project,
		projectType: project.projectType ?? projectType,
		role: project.role ?? [],
		depoloy: project.depoloy ?? []
	}));
}

class ProjectStore {
	productionProjects = $state<Project[]>(
		loadProjects(import.meta.env.VITE_PRODUCTION_PROJECTS, ProjcetType.Production)
	);
	sideProjects = $state<Project[]>(
		loadProjects(import.meta.env.VITE_SIDE_PROJECTS, ProjcetType.Side)
	);
	toyProjects = $state<Project[]>(loadProjects(import.meta.env.VITE_TOY_PROJECTS, ProjcetType.Toy));

	projects = $derived([...this.productionProjects, ...this.sideProjects, ...this.toyProjects]);
}

export const projectStore = new ProjectStore();
