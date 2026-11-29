<script lang="ts">
	import { themeStore } from '#lib/stores/Theme.svelte.ts';
	import { entryPointStore } from '#lib/stores/EntryPoint.svelte.ts';
	import Icon from '../common/Icon.svelte';
	import { careersFor } from '#lib/data/careers.ts';
	import { calculateDuration } from '#lib/util/DateCalculater.ts';

	// 현재 모드에 따라 섹션 표시 여부 결정
	let showMobile = $derived(!entryPointStore.entryPoint || entryPointStore.entryPoint === 'mobile');
	let showBackend = $derived(
		!entryPointStore.entryPoint || entryPointStore.entryPoint === 'backend'
	);

	// 입사일 기준 최신순 정렬
	let totalCareers = $derived(careersFor(showMobile, showBackend));
</script>

<section id="about" class="relative min-h-screen w-screen">
	<!-- h1 - 모바일에서만 표시 -->
	<h2 class="mb-8 p-8 text-6xl font-bold md:hidden">About</h2>

	<div class="flex w-full flex-col items-center md:flex-row-reverse md:items-start">
		<!-- 사진 (모바일: 두번째, PC: 오른쪽) -->
		<div class="relative h-[600px] w-full overflow-hidden md:h-[1200px] md:w-1/2">
			<img
				loading="lazy"
				decoding="async"
				class="h-full w-full scale-125 object-cover drop-shadow-[10px_8px_6px] drop-shadow-gray-800 md:scale-100"
				src="/images/logo/main.png"
				alt="Moon Chang Kyu (Charlie Moon) standing with arms crossed"
			/>
			<div
				class="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white via-white/50 to-transparent dark:from-black dark:via-black/50"
			></div>
		</div>

		<!-- 텍스트 (모바일: 세번째, PC: 왼쪽) -->
		<div class="w-full p-8 md:w-1/2 md:p-16">
			<!-- h1 - PC에서만 표시 -->
			<h2 class="mb-8 hidden text-6xl font-bold md:block md:text-8xl">About</h2>
			<div class="space-y-6">
				<div>
					<h3 class="mb-1 text-xl font-normal opacity-70">Name</h3>
					<p class="mb-3 text-3xl font-semibold">Moon Chang Kyu</p>
				</div>
				<div>
					<h3 class="mb-1 text-xl font-normal opacity-70">A.k.a</h3>
					<p class="mb-3 text-3xl font-semibold">Charlie Moon</p>
				</div>
				{#if totalCareers.length != 0}
					<div>
						<h3 class="mb-1 text-xl font-normal opacity-70">Career details</h3>
						<ul class="list-disc pl-7">
							{#each totalCareers as career (career.companyName)}
								<li>
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a href={career.companyHomePageUrl} target="_blank"
										><span class=" font-bold underline">{career.companyName}</span></a
									>
									- {career.role}
									<span class="whitespace-nowrap"
										>{career.joining} ~ {career.termination} ({calculateDuration(
											career.joining,
											career.termination
										)})</span
									>
								</li>
							{/each}
						</ul>
					</div>
				{/if}
				{#if showMobile}
					<div>
						<h3 class="mb-1 text-xl font-normal opacity-70">Mobile</h3>
						<div class="flex flex-wrap gap-10">
							<Icon
								src="/images/logo/Kotlin_Logo.svg"
								alt="Kotlin"
								url="https://kotlinlang.org/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/Android_Logo.svg"
								alt="Android"
								url="https://www.android.com/intl/ko_kr/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/Jetpack_Logo.png"
								alt="Android Jetpack"
								url="https://developer.android.com/jetpack?hl=ko"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/JetpackCompose_Logo.svg"
								alt="Jetpack Compose"
								url="https://developer.android.com/compose"
								enableDropShadow={true}
							/>
						</div>
					</div>
				{/if}
				{#if showBackend}
					<div>
						<h3 class="mb-1 text-xl font-normal opacity-70">Frontend</h3>
						<div class="flex flex-wrap gap-10">
							<Icon
								src="/images/logo/JavaScript_Logo.svg"
								alt="JavaScript"
								url="https://developer.mozilla.org/ko/docs/Web/JavaScript"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/Vue_Logo.svg"
								alt="Vue.js"
								url="https://ko.vuejs.org/"
								enableDropShadow={true}
							/>
						</div>
					</div>
				{/if}
				{#if showBackend}
					<div>
						<h3 class="mb-5 text-xl font-normal opacity-70">Backend</h3>
						<div class="flex flex-wrap gap-10">
							<Icon
								src="/images/logo/Java_Logo.svg"
								alt="Java"
								url="https://www.java.com/ko/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/Spring_Logo.svg"
								alt="Spring"
								url="https://spring.io/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/MySQL_Logo.svg"
								alt="MySQL"
								url="https://www.mysql.com/"
								enableDropShadow={true}
							/>
						</div>
					</div>
				{/if}
				<div>
					<h3 class="mb-5 text-xl font-normal opacity-70">Version Control Tool</h3>
					<div class="flex flex-wrap gap-10">
						<Icon
							src="/images/logo/Git_Logo.svg"
							alt="Git"
							url="https://git-scm.com/"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/Github_Logo.svg"
							darkSrc="/images/logo/Github_White_Logo.svg"
							alt="GitHub"
							url="https://github.com/"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/GitLab_Logo.svg"
							alt="GitLab"
							url="https://about.gitlab.com/"
							enableDropShadow={true}
						/>
					</div>
				</div>
				<div>
					<h3 class="mb-5 text-xl font-normal opacity-70">Collaboration Tool</h3>
					<div class="flex flex-wrap gap-10">
						<Icon
							src="/images/logo/Jira_Logo.svg"
							alt="Jira"
							url="https://www.atlassian.com/ko/software/jira"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/Figma_Logo.svg"
							alt="Figma"
							url="https://www.figma.com/ko-kr/"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/Slack_Logo.svg"
							alt="Slack"
							url="https://slack.com/intl/ko-kr"
							enableDropShadow={true}
						/>
					</div>
				</div>

				<div>
					<h3 class="mb-5 text-xl font-normal opacity-70">Interested</h3>
					<div class="flex flex-wrap gap-10">
						{#if showMobile}
							<Icon
								src="/images/logo/ComposeMultiPlatform_Logo.svg"
								alt="Compose Multiplatform"
								url="https://www.jetbrains.com/ko-kr/compose-multiplatform/"
								enableDropShadow={true}
							/>
						{/if}
						{#if showBackend}
							<Icon
								src="/images/logo/Quarkus_Logo.svg"
								darkSrc="/images/logo/Quarkus_Reverse_Logo.svg"
								alt="Quarkus"
								url="https://quarkus.io/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/GraalVM_Logo.svg"
								alt="GraalVM"
								url="https://www.graalvm.org/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/PostgresSQL_Logo.svg"
								alt="PostgreSQL"
								url="https://www.postgresql.org/"
								enableDropShadow={true}
							/>
							{#if themeStore.getTheme() == 'light'}
								<Icon
									src="/images/logo/Rust_Logo.svg"
									alt="Rust"
									url="https://rust-lang.org/"
									dropShadowColor={{ r: 150, g: 150, b: 150 }}
									enableDropShadow={true}
								/>
							{:else}
								<Icon
									src="/images/logo/Rust_Logo.svg"
									alt="Rust"
									url="https://rust-lang.org/"
									dropShadowColor={{ r: 255, g: 255, b: 255 }}
									enableDropShadow={true}
								/>
							{/if}
							<Icon
								src="/images/logo/Zig_Logo.svg"
								alt="Zig"
								url="https://ziglang.org/ko-KR/"
								enableDropShadow={true}
							/>
							<Icon
								src="/images/logo/Servo_Logo.svg"
								alt="Servo"
								url="https://servo.org/"
								enableDropShadow={true}
							/>
						{/if}
						<Icon
							src="/images/logo/Svelte_Logo.svg"
							alt="Svelte"
							url="https://svelte.dev/"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/Tauri_Logo.svg"
							alt="Tauri"
							url="https://v2.tauri.app/ko/"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/Bun_Logo.svg"
							alt="Bun"
							url="https://bun.com/"
							enableDropShadow={true}
						/>
						<Icon
							src="/images/logo/Docker_Logo.svg"
							alt="Docker"
							url="https://www.docker.com/"
							enableDropShadow={true}
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
