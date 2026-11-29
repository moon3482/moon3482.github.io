<script lang="ts">
	import { projectStore } from '#lib/stores/Project.svelte.ts';
	import { projectsForRole, roleForEntryPoint } from '#lib/util/projectFilter.ts';
	import {
		buildJsonLd,
		OG_IMAGE,
		pageMeta,
		serializeJsonLd,
		SITE_NAME,
		type PageKind
	} from '#lib/seo/site.ts';

	let { kind }: { kind: PageKind } = $props();

	const projects = $derived(
		projectsForRole(projectStore.projects, roleForEntryPoint(kind === 'all' ? null : kind))
	);
	const meta = $derived(pageMeta(kind, projects));
	// 구조화 데이터: 내용은 우리가 만든 JSON이고 serializeJsonLd가 `<`를 이스케이프한다.
	// 닫는 script 태그를 나눠 쓰는 이유: 한 덩어리로 쓰면 Svelte가 이 스크립트 블록의 끝으로 읽는다.
	const SCRIPT_CLOSE = '</' + 'script>';
	const jsonLdTag = $derived(
		`<script type="application/ld+json">${serializeJsonLd(buildJsonLd(meta, projects))}${SCRIPT_CLOSE}`
	);
</script>

<svelte:head>
	<title>{meta.title}</title>
	<meta name="description" content={meta.description} />
	<meta name="author" content="Moon Chang Kyu (Charlie Moon)" />
	<link rel="canonical" href={meta.url} />

	<!-- Open Graph: 카카오톡, 슬랙, 링크드인 등 링크 미리보기 -->
	<meta property="og:type" content="profile" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="ko_KR" />
	<meta property="og:url" content={meta.url} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:image" content={OG_IMAGE.url} />
	<meta property="og:image:width" content={String(OG_IMAGE.width)} />
	<meta property="og:image:height" content={String(OG_IMAGE.height)} />
	<meta property="og:image:alt" content={OG_IMAGE.alt} />
	<meta property="profile:first_name" content="Chang Kyu" />
	<meta property="profile:last_name" content="Moon" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.description} />
	<meta name="twitter:image" content={OG_IMAGE.url} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLdTag}
</svelte:head>
