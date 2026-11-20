<script lang="ts">
    import 'altcha';
    import { onMount } from "svelte";
    import "altcha/i18n/ru";

    onMount(() => {
        const widget = document.querySelector('altcha-widget');
        if (!widget) return
        widget.configure({
            workers: 2,
            language: 'ru'
        });
    })
</script>


<main class="flex-1 flex items-center justify-center flex-col bg-[url(./assets/background.png)] bg-cover bg-bottom">
    <form action="/form/order" method="POST" class="flex sm:border border-white/40   sm:rounded-xl p-4 flex-col gap-2 w-full flex-1 sm:flex-0 h-full sm:h-auto sm:w-90 bg-white/40 backdrop-blur-sm">
        <h1 class="text-center text-xl">Заказать</h1>
        <label for="">ФИО:</label>
        <input minlength="10" required placeholder="Иванов Иван Иванович"  type="text" name="" id="" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
        <label for="number">Телефон:</label>
        <input required type="tel" placeholder="+7 (999) 999 99 99" name="number" id="number" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md"/>
        <label for="email">Почта:</label>
        <input required type="email" placeholder="ivan@mail.ru" name="email" id="email" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md">

        <label for="">Сообщение:</label>
        <textarea minlength="30" class="h-20 bg-white/50 border border-white/40 rounded-sm backdrop-blur-md"></textarea>

        <div class="flex gap-2 items-start">
            <input type="checkbox" name="license" id="license" required class="size-4">
            <label for="license" class="max-w-64 block">Даю согласие на обработку персональных данных</label>
        </div>
        <altcha-widget language="ru" challenge="/api/altcha"></altcha-widget>
        <button type="submit" class="bg-white rounded-sm h-8 cursor-pointer">
            Заказать
        </button>
    </form>
</main>