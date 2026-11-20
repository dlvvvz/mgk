<script lang="ts">


    let {
        children
    } = $props()
</script>

<main class="flex-1 flex p-8 gap-4 flex-col lg:flex-row">
    <div class="flex flex-col text-cyan-600 p-4 gap-2 bg-black/5 border border-black/10 rounded-lg">
        <a href="/info/buyers" class="font-semibold">Покупателям</a>
        <div class="ml-4 grid gap-0.5">
            <a href="/info/buyers/form">Анкета</a>
            <hr>
            <a href="/info/buyers/advantages">Преимущества <br> сотрудничества</a>
            <hr>
            <a href="/info/buyers/usluga1">Переработка <br> давальческого сырья</a>

            <hr>
            <a href="/info/buyers/private-label">Private Label</a>
            <hr>
            <a href="/info/buyers/faqs_logist">Консультация логиста</a>
            <hr>
            <a href="/info/buyers/usluga2">Совместные проекты в <br/> области грузоперевозок</a>
        </div>
        <hr>
        <a href="/info/suppliers" class="font-semibold">Поставщикам</a>
        <div class="ml-4 grid gap-0.5">
            <a href="/info/suppliers/form">Анкета</a>
            <hr>
            <a href="/info/suppliers/choice">Критерии выбора</a>
            <hr>
            <a href="/info/suppliers/demand">Спрос, предложение</a>
            <hr>
            <a href="/info/suppliers/q-a">Вопрос-ответ</a>
        </div>
    </div>
    <div class="flex-1 rounded-lg border drop-shadow-2xl drop-shadow-white border-black/10 flex overflow-scroll scrollbar-thin lg:h-[calc(100dvh-var(--spacing)*28)]">
        {@render children?.()}
    </div>
</main>