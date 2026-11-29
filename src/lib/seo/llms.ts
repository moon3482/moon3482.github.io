import { Role, type Career, type Project } from '../../types';
import { projectsForRole } from '../util/projectFilter';
import { calculateDuration } from '../util/DateCalculater';
import { pageMeta, PERSON, platformsOf, projectTypeLabel, SITE_URL } from './site';

const ROLE_LABEL: Record<Role, string> = {
	[Role.Mobile]: 'Mobile',
	[Role.Backend]: 'Backend',
	[Role.Frontend]: 'Frontend',
	[Role.Any]: ''
};

function careerLine(c: Career): string {
	const duration = calculateDuration(c.joining, c.termination);
	return `- ${c.companyName} — ${c.role} (${c.joining} ~ ${c.termination}${duration ? `, ${duration}` : ''})`;
}

function projectBlock(p: Project): string {
	const roles = p.role.map((r) => ROLE_LABEL[r]).filter(Boolean);
	const platforms = platformsOf(p);
	const facts = [
		`- Type: ${projectTypeLabel(p.projectType)}`,
		roles.length ? `- My role: ${roles.join(', ')}` : '',
		p.skills?.length ? `- Tech stack: ${p.skills.join(', ')}` : '',
		platforms.length ? `- Platforms: ${platforms.join(', ')}` : ''
	].filter(Boolean);
	return [`### ${p.title}`, '', p.description, '', ...facts].join('\n');
}

/**
 * /llms.txt (https://llmstxt.org): AI 검색엔진·LLM이 읽기 쉬운 사이트 요약.
 * 프로젝트 상세는 화면에서 모달로만 보이므로 여기에 텍스트로 정리해 둔다.
 */
export function buildLlmsTxt(projects: Project[], careers: Career[]): string {
	const all = pageMeta('all', projects);
	const mobile = pageMeta('mobile', projectsForRole(projects, Role.Mobile));
	const backend = pageMeta('backend', projectsForRole(projects, Role.Backend));

	const sections = [
		`# ${PERSON.name} (${PERSON.alternateName})`,
		'',
		`> ${all.jobTitle} portfolio. ${all.description}`,
		'',
		'## Profile',
		'',
		`- Name: ${PERSON.name}`,
		`- Also known as: ${PERSON.alternateName}`,
		`- Role: ${all.jobTitle}`,
		`- Email: ${PERSON.email}`,
		...PERSON.sameAs.map((url) => `- ${new URL(url).hostname.replace('www.', '')}: ${url}`),
		'',
		'## Skills',
		'',
		`- Mobile: ${mobile.skills.filter((s) => !backend.skills.includes(s)).join(', ')}`,
		`- Backend & Frontend: ${backend.skills.filter((s) => !mobile.skills.includes(s)).join(', ')}`,
		`- Tools: ${all.skills.filter((s) => mobile.skills.includes(s) && backend.skills.includes(s)).join(', ')}`
	];

	if (careers.length) {
		sections.push('', '## Career', '', ...careers.map(careerLine));
	}

	if (projects.length) {
		sections.push('', '## Projects', '', projects.map(projectBlock).join('\n\n'));
	}

	sections.push(
		'',
		'## Pages',
		'',
		`- [Full portfolio](${all.url}): ${all.description}`,
		`- [Mobile portfolio](${mobile.url}): ${mobile.description}`,
		`- [Backend portfolio](${backend.url}): ${backend.description}`,
		'',
		`Source: ${SITE_URL}/`,
		''
	);

	return sections.join('\n');
}
