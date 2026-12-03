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

<div class="min-h-dvh flex flex-col">
	<header class="fixed items-center w-full border-b border-black/10 flex flex-wrap gap-2 justify-between p-2 h-12 bg-white/80 backdrop-blur-2xl top-0 left-0 z-10">
		<a href="/" class="font-bold text-xl" data-sveltekit-reload>
            <span class="text-amber-400">
                М
            </span>
			<span class="text-amber-600">
                Ж
            </span>
			К
		</a>
		<a href="/info" data-sveltekit-reload>Информация</a>
		<a href="/order" data-sveltekit-reload>Заказать</a>
	</header>

	<div class="h-12 shrink-0"></div>

	<div class="flex-1 flex flex-col">
		{@render children()}
	</div>

	<footer class="border-t border-black/10 bg-white/80 backdrop-blur-2xl mt-8">
		<div class="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-between items-center p-6 text-sm text-center sm:text-left">
			<div>
				<a href="/" class="font-bold text-xl">
					<span class="text-amber-400">М</span><span class="text-amber-600">Ж</span>К
				</a>
				<p class="text-black/60 mt-1">Челябинский МаслоЖировой комбинат</p>
			</div>

			<nav class="flex flex-wrap justify-center gap-x-6 gap-y-2 text-cyan-600">
				<a href="/info" data-sveltekit-reload>Информация</a>
				<a href="/order" data-sveltekit-reload>Заказать</a>
				<a href="/history" data-sveltekit-reload>История</a>
				<a href="/license" data-sveltekit-reload>Политика конфиденциальности</a>
			</nav>

			<p class="text-black/50">© {new Date().getFullYear()} ЧМЖК</p>
		</div>
	</footer>
</div>