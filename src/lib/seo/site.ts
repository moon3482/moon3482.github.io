import { Depoloy, ProjcetType, type Project } from '../../types';

export const SITE_URL = 'https://moon3482.github.io';
export const SITE_NAME = 'Charlie Moon';
export const OG_IMAGE = {
	url: `${SITE_URL}/og-image.png`,
	width: 1200,
	height: 630,
	alt: 'Moon Chang Kyu (Charlie Moon) — Mobile & Backend Developer Portfolio'
};

export const PERSON = {
	name: 'Moon Chang Kyu',
	alternateName: 'Charlie Moon',
	email: 'moon3482@naver.com',
	image: `${SITE_URL}/images/logo/main.png`,
	sameAs: [
		'https://www.github.com/choo-choo-moon',
		'https://www.linkedin.com/in/chang-kyu-moon-2449b0227/',
		'https://velog.io/@charlie_moon/posts'
	]
};

// About 섹션에 보여주는 기술과 같다.
const SKILLS = {
	mobile: ['Kotlin', 'Android', 'Jetpack', 'Jetpack Compose'],
	frontend: ['JavaScript', 'Vue.js'],
	backend: ['Java', 'Spring', 'MySQL'],
	tools: ['Git', 'GitHub', 'GitLab', 'Jira', 'Figma', 'Slack']
};

export type PageKind = 'all' | 'mobile' | 'backend';

export interface PageMeta {
	kind: PageKind;
	path: string;
	url: string;
	title: string;
	/** 화면에 보이지 않는 페이지 제목(h1)과 JSON-LD에 쓰는 직무명 */
	jobTitle: string;
	description: string;
	skills: string[];
}

function projectNames(projects: Project[]): string {
	return projects
		.slice(0, 3)
		.map((p) => p.title)
		.join(', ');
}

export function pageMeta(kind: PageKind, projects: Project[]): PageMeta {
	const names = projectNames(projects);
	const projectClause = names
		? ` ${names} 등 프로젝트와 경력을 소개합니다.`
		: ' 프로젝트와 경력을 소개합니다.';

	switch (kind) {
		case 'mobile':
			return {
				kind,
				path: '/mobile',
				url: `${SITE_URL}/mobile`,
				title: 'Moon Chang Kyu (Charlie Moon) | Mobile Developer Portfolio',
				jobTitle: 'Mobile (Android) Developer',
				description: `Kotlin·Jetpack Compose 기반 Android 개발자 Moon Chang Kyu(Charlie Moon)의 모바일 포트폴리오입니다.${projectClause}`,
				skills: [...SKILLS.mobile, ...SKILLS.tools]
			};
		case 'backend':
			return {
				kind,
				path: '/backend',
				url: `${SITE_URL}/backend`,
				title: 'Moon Chang Kyu (Charlie Moon) | Backend Developer Portfolio',
				jobTitle: 'Backend Developer',
				description: `Java·Spring 기반 백엔드 개발자 Moon Chang Kyu(Charlie Moon)의 백엔드 포트폴리오입니다.${projectClause}`,
				skills: [...SKILLS.backend, ...SKILLS.frontend, ...SKILLS.tools]
			};
		default:
			return {
				kind,
				path: '/',
				url: `${SITE_URL}/`,
				title: 'Moon Chang Kyu (Charlie Moon) | Mobile & Backend Developer Portfolio',
				jobTitle: 'Mobile & Backend Developer',
				description: `Android(Kotlin·Jetpack Compose)와 백엔드(Java·Spring) 개발자 Moon Chang Kyu(Charlie Moon)의 포트폴리오입니다.${projectClause}`,
				skills: [...SKILLS.mobile, ...SKILLS.backend, ...SKILLS.frontend, ...SKILLS.tools]
			};
	}
}

const PROJECT_TYPE_LABEL: Record<ProjcetType, string> = {
	[ProjcetType.Production]: 'Production',
	[ProjcetType.Side]: 'Side project',
	[ProjcetType.Toy]: 'Toy project'
};

export function projectTypeLabel(type: ProjcetType): string {
	return PROJECT_TYPE_LABEL[type] ?? String(type);
}

export function platformsOf(project: Project): string[] {
	return project.depoloy.map((d) => (d === Depoloy.OnPremise ? 'On-premise' : String(d)));
}

const absolute = (path?: string) =>
	!path ? undefined : path.startsWith('http') ? path : `${SITE_URL}${path}`;

/** schema.org 구조화 데이터 (Person + ProfilePage + 프로젝트 목록) */
export function buildJsonLd(meta: PageMeta, projects: Project[]) {
	const personId = `${SITE_URL}/#person`;
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'ProfilePage',
				'@id': `${meta.url}#page`,
				url: meta.url,
				name: meta.title,
				description: meta.description,
				inLanguage: 'ko-KR',
				mainEntity: { '@id': personId },
				primaryImageOfPage: OG_IMAGE.url
			},
			{
				'@type': 'Person',
				'@id': personId,
				name: PERSON.name,
				alternateName: PERSON.alternateName,
				url: `${SITE_URL}/`,
				image: PERSON.image,
				email: `mailto:${PERSON.email}`,
				jobTitle: meta.jobTitle,
				knowsAbout: meta.skills,
				sameAs: PERSON.sameAs
			},
			{
				'@type': 'ItemList',
				'@id': `${meta.url}#projects`,
				name: 'Projects',
				numberOfItems: projects.length,
				itemListElement: projects.map((project, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'CreativeWork',
						name: project.title,
						description: project.description,
						genre: projectTypeLabel(project.projectType),
						keywords: project.skills?.join(', '),
						image: absolute(project.thumbnail),
						creator: { '@id': personId }
					}
				}))
			}
		]
	};
}

/** <script type="application/ld+json"> 안에 넣어도 안전하도록 `<`를 이스케이프한다. */
export function serializeJsonLd(data: unknown): string {
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
