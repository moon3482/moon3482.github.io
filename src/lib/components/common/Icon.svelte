<script lang="ts">
	import { themeStore } from '#lib/stores/Theme.svelte.ts';

	const {
		src,
		darkSrc = null,
		size = 'size-[clamp(2rem,1vw,1vw)]',
		alt,
		enableDropShadow = false,
		dropShadowColor = null,
		url = null,
		// 화면 아래쪽 아이콘이 대부분이라 기본은 lazy. 처음부터 보이는 고정 UI만 'eager'로 넘긴다.
		loading = 'lazy' as 'lazy' | 'eager'
	} = $props();
	let imageSrc = $derived(themeStore.theme === 'dark' && darkSrc ? darkSrc : src);
	const onLoadIcon = (imageElement: HTMLImageElement) => {
		if (!enableDropShadow) {
			return;
		}
		let shadowColor;
		if (dropShadowColor) {
			shadowColor = `rgb(${dropShadowColor.r},${dropShadowColor.g},${dropShadowColor.b})`;
		} else {
			const avgColor = getAverageColor(imageElement);
			shadowColor = `rgb(${avgColor.r},${avgColor.g},${avgColor.b})`;
		}
		imageElement.style.filter = `drop-shadow(0mm 0mm 2mm ${shadowColor})`;
	};

	const getAverageColor = (imageElement: HTMLImageElement) => {
		const canvas = document.createElement('canvas');
		const context = canvas.getContext('2d');

		if (!context) {
			return { r: 0, g: 0, b: 0 };
		}

		canvas.width = imageElement.naturalWidth || imageElement.offsetWidth || imageElement.width;
		canvas.height = imageElement.naturalHeight || imageElement.offsetHeight || imageElement.height;

		context.drawImage(imageElement, 0, 0, canvas.width, canvas.height);

		try {
			const data = context.getImageData(0, 0, canvas.width, canvas.height);
			const pixels = data.data;

			let r = 0,
				g = 0,
				b = 0;
			let opaquePixelCount = 0;

			for (let i = 0; i < pixels.length; i += 4) {
				const alpha = pixels[i + 3];

				if (alpha > 0) {
					r += pixels[i];
					g += pixels[i + 1];
					b += pixels[i + 2];
					opaquePixelCount++;
				}
			}

			if (opaquePixelCount === 0) {
				return { r: 0, g: 0, b: 0 };
			}

			r = Math.floor(r / opaquePixelCount);
			g = Math.floor(g / opaquePixelCount);
			b = Math.floor(b / opaquePixelCount);

			return { r, g, b };
		} catch {
			return { r: 0, g: 0, b: 0 };
		}
	};
</script>

{#if url}
	<!-- url은 외부 링크 전용이라 resolve()가 필요 없다 -->
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a href={url}>
		<img
			class={size}
			src={imageSrc}
			{loading}
			decoding="async"
			{alt}
			onload={(e) => onLoadIcon(e.currentTarget as HTMLImageElement)}
		/>
	</a>
{:else}
	<img
		class={size}
		src={imageSrc}
		{loading}
		decoding="async"
		{alt}
		onload={(e) => onLoadIcon(e.currentTarget as HTMLImageElement)}
	/>
{/if}
