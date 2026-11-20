<script lang="ts">
    import 'altcha';
    import "altcha/i18n/ru";
</script>

<div class="flex-1 flex flex-col gap-4 p-4">
    <div class="pt-4 flex flex-col gap-1 items-center justify-center mb-4">
        <h1 class="text-xl text-center">Задать свой вопрос</h1>
        <form action="/form/q-a" class="flex flex-col gap-2">
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <label for="">ФИО:</label>
                <input required type="text" name="" id="" placeholder="Иванов Иван Иванович">
            </div>
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <label for="email">Эл. Почта:</label>
                <input required type="email" name="email" id="email" placeholder="ivan@mail.ru">
            </div>
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <label  for="question">Вопрос:</label>
               <textarea required name="question" id="question" placeholder="Ваш вопрос..."></textarea>
            </div>
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <input type="checkbox" name="license" id="license" required class="size-4">
                <label for="license" class="max-w-64 block">Даю согласие на обработку персональных данных</label>
            </div>
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <altcha-widget language="ru" challenge="/api/altcha"/>
            </div>


            <input type="submit" value="Отправить" class="bg-black text-white  rounded-xl rounded-br-none">
        </form>
        <div class="h-4"></div>
    </div>


</div>