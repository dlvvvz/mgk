<script lang="ts">
    import background from '#lib/assets/background.png'
    import { onMount } from 'svelte'
    onMount(async () => {
        await import("altcha")
        await import("altcha/i18n/ru")
    })
</script>

<div class="flex-1 bg-cover bg-bottom flex justify-center items-center" style="background-image: url({background})">
    <form action="/form/buyers" class="flex sm:border border-white/40   sm:rounded-xl p-4 flex-col gap-2 flex-1 sm:flex-0 sm:w-auto h-full sm:h-auto sm:w-90 bg-white/40 backdrop-blur-sm">
        <h1 class="text-xl text-center">Анкета покупателя</h1>
        <div class="flex gap-2 flex-col sm:flex-row">
            <div class="flex flex-col gap-1 w-auto">
                <label for="compony">Компания:</label>
                <input required placeholder='ООО "Жировка"' name="company" id="compony" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="address">Фактический адрес:</label>
                <input required placeholder="" id="address" name="address" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="post">Электронная почта:</label>
                <input required placeholder="ivan@mail.ru" id="post" name="post" type="email" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="phone">Телефон для связи:</label>
                <input required placeholder="+7 (777) 777 77 77, ..." id="phone" name="phone" type="tel" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="contact_person">Контактное лицо:</label>
                <input required placeholder="Иванов Иван Иванович" id="contact_person" name="contact_person" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
            </div>
            <div class="bg-white/50 border border-white/40 rounded-sm backdrop-blur-md "></div>
            <div class="flex flex-col gap-1">
                <label for="assortment">Ассортиментная группа товаров:</label>
                <textarea required id="assortment" name="assortment" class="bg-white/50 flex-1  border border-white/40 rounded-sm backdrop-blur-md "></textarea>
                <label for="price_list">Прайс-лист или спецификация с ценами (не более 5 Мб):*</label>
                <input required type="file" accept=".txt .md .htm .html" name="price_list" id="price_list" class="bg-white/50 flex-1  border border-white/40 rounded-sm backdrop-blur-md text-center ">
                <label for="extra_info">Дополнительная информация о поставщике:</label>
                <textarea id="extra_info" placeholder="(Необязательно)" name="extra_info" class="bg-white/50 flex-1  border border-white/40 rounded-sm backdrop-blur-md "></textarea>
            </div>
        </div>
        <div class="flex gap-2 items-start">
            <input type="checkbox" name="license" id="license" required class="size-4">
            <label for="license" class="max-w-64 block">Даю согласие на обработку персональных данных</label>
        </div>
        <altcha-widget language="ru" challenge="/api/altcha"/>
        <input type="submit" value="Отправить" class="bg-white rounded-sm h-8 cursor-pointer">

    </form>
</div>
