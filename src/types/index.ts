export type Menu = {
	id: number;
	label: string;
	sectionId: string;
};

export type Career = {
	companyName: string;
	role: string;
	joining: string;
	termination: string;
	companyHomePageUrl: string;
};

export type Project = {
	projectType: ProjcetType;
	role: Array<Role>;
	title: string;
	description: string;
	skills: Array<string>;
	thumbnail?: string;
	images?: Array<string>;
	contribute?: Array<Contributor>;
	depoloy: Array<Depoloy>;
};

export enum ProjcetType {
	Side = 'Side',
	Toy = 'Toy',
	Production = 'Production'
}

// 값은 시크릿(JSON)에 들어있는 문자열과 같아야 합니다.
export enum Role {
	Mobile = 'Mobile',
	Backend = 'Backend',
	Frontend = 'Frontend',
	Any = 'Any'
}

export type Contributor = {
	name: string;
	aka?: string;
	thumbnail?: string;
	url?: string;
};

export enum Depoloy {
	Android = 'Android',
	iOS = 'iOS',
	AWS = 'AWS',
	Azure = 'Azure',
	GCP = 'GCP',
	vultr = 'vultr',
	OnPremise = 'OnPremise'
}
