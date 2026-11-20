<script lang="ts">
	import '#lib/layout.css'
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Челябинский МаслоЖировой комбинат</title>
</svelte:head>

<header class="fixed items-center w-full border-b border-black/10 flex flex-wrap gap-2 justify-between p-2 h-12 bg-white/80 backdrop-blur-2xl top-0 left-0 z-10">
	<a href="/" class="font-bold text-xl">
		<span class="text-amber-400">
			М
		</span>
		<span class="text-amber-600">
			Ж
		</span>
		К
	</a>
	<a href="/info">Информация</a>
	<a href="/order">Заказать</a>
</header>

<div class="h-12"></div>

{@render children()}
