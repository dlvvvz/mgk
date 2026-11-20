<script lang="ts">
    import background from '#lib/assets/background.png'
    import 'altcha';
    import "altcha/i18n/ru";
</script>

<div class="flex-1 bg-cover bg-bottom flex justify-center items-center" style="background-image: url({background})">
    <form action="/form/buyers" class="flex sm:border border-white/40   sm:rounded-xl p-4 flex-col gap-2 flex-1 sm:flex-0 sm:w-auto h-full sm:h-auto sm:w-90 bg-white/40 backdrop-blur-sm">
        <h1 class="text-xl text-center">Анкета покупателя</h1>
        <div class="flex gap-2 flex-col sm:flex-row">
            <div class="flex flex-col gap-1 w-auto">
                <label for="compony">Компания:</label>
                <input required placeholder='ООО "Жировка"' name="company" id="compony" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="contact_person">Контактное лицо:</label>
                <input required placeholder="Иванов Иван Иванович" id="contact_person" name="contact_person" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="post">Должность:</label>
                <input required placeholder="Специалист отдела снабжения" id="post" name="post" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="phone">Телефоны:</label>
                <input required placeholder="+7 (777) 777 77 77, ..." id="phone" name="phone" type="text" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
                <label for="email">Электронная почта:</label>
                <input placeholder="ivan@mail.ru" required id="email" name="email" type="email" class="bg-white/50  border border-white/40 rounded-sm backdrop-blur-md ">
            </div>
            <div class="bg-white/50 border border-white/40 rounded-sm backdrop-blur-md "></div>
            <div class="flex flex-col gap-1">
                <label for="period">Период работы на рынке:</label>
                <textarea id="period" name="period" class="bg-white/50 flex-1  border border-white/40 rounded-sm backdrop-blur-md " placeholder="(Необязательно)"></textarea>
                <label for="turnover">Планируемый оборот на начальном этапе:</label>
                <textarea id="turnover" name="turnover" class="bg-white/50 flex-1  border border-white/40 rounded-sm backdrop-blur-md " placeholder="(Необязательно)"></textarea>
                <label for="transport_units">Количество транспортных единиц и их вид:</label>
                <textarea id="transport_units" name="transport_units" class="bg-white/50 flex-1  border border-white/40 rounded-sm backdrop-blur-md " placeholder="(Необязательно)"></textarea>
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
