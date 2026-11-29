<script lang="ts">
	import { themeStore } from '#lib/stores/Theme.svelte.ts';
	import { entryPointStore } from '#lib/stores/EntryPoint.svelte.ts';
	import { pageMeta } from '#lib/seo/site.ts';

	let isDarkMode = $derived(themeStore.theme === 'dark');
	// 페이지의 유일한 h1: 검색엔진·스크린 리더용 제목. 화면에는 "Hello! World!" 인사말이 대신 보인다.
	let jobTitle = $derived(
		pageMeta(
			entryPointStore.entryPoint === 'mobile' || entryPointStore.entryPoint === 'backend'
				? entryPointStore.entryPoint
				: 'all',
			[]
		).jobTitle
	);
</script>

<section id="hello" class="min-h-screen overflow-x-hidden pt-17">
	<h1 class="sr-only">Moon Chang Kyu (Charlie Moon) — {jobTitle} Portfolio</h1>
	<div
		class=" flex min-h-[600px] w-full flex-col items-center justify-center gap-10 md:h-screen md:flex-row md:justify-evenly"
	>
		<!-- Hello World Text (장식용 인사말이라 보조기기에서는 숨긴다) -->
		<!-- md 이상: 글자 크기를 화면 폭의 9%로(최대 10rem) 줄여야 회전된 글자가 왼쪽에서 잘리거나 로고와 겹치지 않는다. -->
		<p
			aria-hidden="true"
			class="z-10 inline-block rotate-315 transform text-[clamp(2rem,18vw,6rem)] sm:text-[clamp(3rem,15vw,8rem)] md:text-[clamp(4rem,9vw,10rem)]"
		>
			Hello! <br /> &nbsp;&nbsp;&nbsp;&nbsp; World!
		</p>

		<!-- Logo Image -->
		{#if isDarkMode}
			<img
				class="z-0 size-[clamp(150px,50vw,250px)] animate-spin [animation-duration:10s] sm:size-[clamp(180px,40vw,300px)] md:size-[clamp(250px,35vw,400px)] lg:size-[clamp(300px,30vw,500px)]"
				src="/images/logo/Main_Logo_Light.svg"
				alt="Charlie Moon logo"
			/>
		{:else}
			<img
				class="z-0 size-[clamp(150px,50vw,250px)] animate-spin [animation-duration:10s] sm:size-[clamp(180px,40vw,300px)] md:size-[clamp(250px,35vw,400px)] lg:size-[clamp(300px,30vw,500px)]"
				src="/images/logo/Main_Logo_Dark.svg"
				alt="Charlie Moon logo"
			/>
		{/if}
	</div>
</section>
