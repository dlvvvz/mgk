<script lang="ts">
    import { onMount } from "svelte";

    onMount(async () => {
        await import("altcha");
        await import("altcha/i18n/ru");

        const widget = document.querySelector('altcha-widget') as any;
        widget?.configure?.({ workers: 2, language: 'ru' });
    });
</script>

<!-- Фон на весь экран -->
<div class="fixed inset-0 -z-10 bg-[url(./assets/background.png)] bg-cover bg-bottom"></div>

<main class="flex-1 flex items-center justify-center flex-col">
    <form
            action="/form/order"
            method="POST"
            class="flex sm:border border-white/40 sm:rounded-xl p-4 flex-col gap-2 w-full flex-1 sm:flex-none h-full sm:h-auto sm:w-90 bg-white/40 backdrop-blur-sm"
    >
        <h1 class="text-center text-xl">Заказать</h1>

        <label for="fullname">ФИО:</label>
        <input
                minlength="10" required type="text" name="fullname" id="fullname"
                autocomplete="name" placeholder="Иванов Иван Иванович"
                class="bg-white/50 border border-white/40 rounded-sm backdrop-blur-md"
        />

        <label for="number">Телефон:</label>
        <input
                required type="tel" name="number" id="number"
                autocomplete="tel" placeholder="+7 (999) 999 99 99"
                class="bg-white/50 border border-white/40 rounded-sm backdrop-blur-md"
        />

        <label for="email">Почта:</label>
        <input
                required type="email" name="email" id="email"
                autocomplete="email" placeholder="ivan@mail.ru"
                class="bg-white/50 border border-white/40 rounded-sm backdrop-blur-md"
        />

        <label for="message">Сообщение:</label>
        <textarea
                minlength="30" required name="message" id="message"
                class="h-20 bg-white/50 border border-white/40 rounded-sm backdrop-blur-md"
        ></textarea>

        <div class="flex gap-2 items-start">
            <input type="checkbox" name="license" id="license" required class="size-4 mt-1">
            <label for="license" class="max-w-64 block">Даю согласие на обработку персональных данных</label>
        </div>

        <altcha-widget language="ru" challenge="/api/altcha"></altcha-widget>

        <button type="submit" class="bg-white rounded-sm h-8 cursor-pointer">
            Заказать
        </button>
    </form>
</main>