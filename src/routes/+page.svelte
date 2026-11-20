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
<a class="flex gap-2 items-center justify-center relative px-4 mx-4" href="/history">
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2000
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2001
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2002
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2003
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2004
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2005
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2006
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2007
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2008
    </div>
    <div class="text-2xl z-2 font-bold text-white bg-black rounded-4xl px-4 h-10 grid place-content-center">
        2009
    </div>
    <div class="h-2 w-full bg-black rounded-full absolute">

    </div>
</a>
<div class="px-6">
    <h1 class="text-lg">Информация:</h1>
</div>
<div class="flex flex-row p-4 gap-4 text-xl *:outline *:outline-black/10 *:rounded-xl *:bg-center *:transition *:hover:-translate-y-2.5 *:shadow-sm">
    <a href="/info/buyers" class="overflow-hidden bg-[url('assets/background.png')] bg-cover flex-1">
        <p class="bg-white/60 backdrop-blur-xl text-center py-1">Для покупателей</p>
    </a>
    <a href="/info/suppliers" class="overflow-hidden bg-[url('assets/background.png')] bg-cover flex-1">
        <p class="bg-white/60 backdrop-blur-xl text-center py-1">Для поставщиков</p>
    </a>
    <a href="/license" class="bg-white md:aspect-square p-4">
        Политика конфиденциальности
    </a>
</div>