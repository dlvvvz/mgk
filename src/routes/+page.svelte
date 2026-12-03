<script lang="ts">
    import logo from '#lib/assets/logo.png';

    import sb from '#lib/assets/brands/bp.png'
    import k from '#lib/assets/brands/k.png'
    import kr from '#lib/assets/brands/kr.png'
    import r from '#lib/assets/brands/r.png'
    import s from '#lib/assets/brands/s.png'
    import sp from '#lib/assets/brands/sp.png'

    import Marquee from 'svelte-fast-marquee';
    import "@selemondev/svelte-marquee/dist/style.css";

    const years = Array.from({ length: 10 }, (_, i) => 2000 + i);

    let brands = [sb,k,kr,r,s,sp]

    let catalog = [
        {
            "img": "http://www.chelmgk.ru/pics/novelties/8thumb.jpg",
            "text": 'Овощи резанные в томатном соусе - Закуска " Воронежская" ТМ "Брава - Приправа"'
        }
    ]
</script>

<div class="h-[calc(100dvh-var(--spacing)*12)] items-center *:transform-[translateY(-60px)] relative flex justify-center bg-[url(./assets/background.png)] bg-cover bg-bottom">
    <div class="grid gap-4">
        <img src={logo} alt="Logo" class="drop-shadow-2xl drop-shadow-white/60 h-50">
        <div class="flex gap-2 h-10 *:px-6 text-white *:rounded-sm">
            <a href="#brands" class="bg-linear-to-b backdrop-blur-md from-black/80 to-black border border-white/10 grid place-content-center">Наши бренды</a>
            <a href="/order" class="bg-linear-to-b from-blue-700/60 to-blue-800/70 hover:*:transform-[translate(2px,-2px)] *:transition-transform flex gap-1 items-center backdrop-blur-md border border-white/10">
                Заказать
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right preview-icon"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
            </a>
        </div>
    </div>
    <div class="absolute flex flex-col items-center-safe w-40 bottom-0 left-[calc(50%-var(--spacing)*20)] text-white animate-bounce">
        <p>Листать дальше</p>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6"/></svg>
    </div>
</div>

<div class="block p-4" id="brands">
    <Marquee pauseOnHover gap="3rem" autoFill speed={20} gradientColor="white">
        {#each brands as b}
            <img src={b} alt="v" class="h-16">
        {/each}
    </Marquee>
</div>
<p class="text-2xl text-center">История</p>

<a href="/history" class="block overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <div class="relative flex items-center gap-2 w-max min-w-full justify-center px-4">
        <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-black rounded-full"></div>

        {#each years as year}
            <div class="relative z-2 shrink-0 text-lg sm:text-2xl font-bold text-white bg-black rounded-4xl px-3 sm:px-4 h-9 sm:h-10 grid place-content-center">
                {year}
            </div>
        {/each}
    </div>
</a>
<div class="px-6">
    <h1 class="text-lg">Информация:</h1>
</div>

<div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 text-lg sm:text-xl">
    <!-- Информация: самая большая плашка -->
    <a
            href="/info"
            class="group relative overflow-hidden rounded-xl outline outline-black/10 shadow-sm bg-white
           col-span-2 md:row-span-2 min-h-40 md:min-h-64
           transition hover:-translate-y-2.5 active:-translate-y-1"
    >
        <div class="absolute inset-0 bg-[url('assets/background.png')] bg-cover bg-center"></div>
        <div class="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-white via-white/70 to-transparent"></div>
        <p class="absolute inset-x-0 bottom-0 px-4 py-3 text-center md:text-left text-2xl font-semibold">
            Информация
        </p>
    </a>

    <!-- Анкета покупателя -->
    <a
            href="/info/buyers/form"
            class="group relative overflow-hidden rounded-xl outline outline-black/10 shadow-sm bg-white
           min-h-44 md:min-h-52
           transition hover:-translate-y-2.5 active:-translate-y-1"
    >
        <div class="absolute inset-0 bg-[url('assets/background.png')] bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"></div>
        <div class="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-white via-white/70 to-transparent"></div>
        <p class="absolute inset-x-0 bottom-0 px-2 py-2 text-center text-base sm:text-xl">
            Анкета покупателя
        </p>
    </a>

    <!-- Анкета поставщика -->
    <a
            href="/info/suppliers/form"
            class="group relative overflow-hidden rounded-xl outline outline-black/10 shadow-sm bg-white
           min-h-44 md:min-h-52
           transition hover:-translate-y-2.5 active:-translate-y-1"
    >
        <div class="absolute inset-0 bg-[url('assets/background.png')] bg-cover bg-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"></div>
        <div class="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-white via-white/70 to-transparent"></div>
        <p class="absolute inset-x-0 bottom-0 px-2 py-2 text-center text-base sm:text-xl">
            Анкета поставщика
        </p>
    </a>

    <!-- Политика конфиденциальности -->
    <a
            href="/license"
            class="col-span-2 rounded-xl outline outline-black/10 shadow-sm bg-white p-4
               flex items-center justify-center text-center
               transition hover:-translate-y-2.5 active:-translate-y-1"
    >
        Политика конфиденциальности
    </a>
</div>