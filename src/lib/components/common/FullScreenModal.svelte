<script lang="ts">
	import { type Snippet } from 'svelte';

	let {
		onClose,
		label,
		children
	}: {
		onClose: () => void;
		/** 스크린 리더가 읽는 모달 이름 (예: 프로젝트 제목) */
		label: string;
		children: Snippet;
	} = $props();

	// 네이티브 <dialog>를 showModal()로 열면 브라우저가
	// 포커스 이동, 포커스 가두기, 배경 비활성화(inert)를 처리한다.
	function openAsModal(dialog: HTMLDialogElement) {
		const previouslyFocused =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const originalOverflow = document.body.style.overflow;

		dialog.showModal();
		// 배경 스크롤 막기
		document.body.style.overflow = 'hidden';

		return () => {
			document.body.style.overflow = originalOverflow;
			// 모달을 연 요소(Read more 버튼)로 포커스를 되돌린다.
			previouslyFocused?.focus();
		};
	}

	// Esc: 브라우저가 직접 닫지 않게 막고, 부모가 상태로 닫도록 한다.
	function handleCancel(event: Event) {
		event.preventDefault();
		onClose();
	}
</script>

<dialog
	{@attach openAsModal}
	aria-label={label}
	oncancel={handleCancel}
	onclose={onClose}
	class="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-white p-0 text-black backdrop:bg-black/80 dark:bg-black dark:text-white"
>
	<!-- Close Button -->
	<button
		type="button"
		onclick={onClose}
		class="fixed top-4 right-16 z-10 rounded-full bg-slate-200/80 p-2 transition-colors hover:bg-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-slate-700/80 dark:hover:bg-slate-600 dark:focus-visible:outline-blue-400"
		aria-label="Close {label}"
	>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			class="size-6"
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
			aria-hidden="true"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M6 18L18 6M6 6l12 12"
			/>
		</svg>
	</button>

	<!-- Content -->
	{@render children()}
</dialog>
