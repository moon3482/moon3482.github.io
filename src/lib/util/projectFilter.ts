import { Role, type Project } from '../../types';

export type EntryPoint = 'mobile' | 'backend' | 'frontend' | null;

export function roleForEntryPoint(entryPoint: EntryPoint): Role {
	switch (entryPoint) {
		case 'backend':
			return Role.Backend;
		case 'mobile':
			return Role.Mobile;
		case 'frontend':
			return Role.Frontend;
		default:
			return Role.Any;
	}
}

// 루트(/)에서는 전부 보여주고, /mobile·/backend에서는 해당 역할(또는 Any) 프로젝트만 보여준다.
export function projectsForRole(projects: Project[], role: Role): Project[] {
	return role === Role.Any
		? projects
		: projects.filter((project) => project.role.includes(role) || project.role.includes(Role.Any));
}
