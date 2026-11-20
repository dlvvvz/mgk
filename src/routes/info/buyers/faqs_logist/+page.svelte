<script lang="ts">
    import 'altcha';
    import "altcha/i18n/ru";
</script>

<div class="flex-1 flex flex-col gap-4 p-4">
    <h1 class="text-2xl">Консультация логиста</h1>
    <div class="flex flex-col gap-2">
        <p class="text-lg ml-6 pl-4 border-l-2">
            <b class="text-sm">Леонид Викторович Лысенко</b> <br/>
            По каким основным направлениям вы перевозите свой груз?<br/>
        </p>
        <h1 class="text-lg">Ответ:</h1>
        <div class="p-3 bg-black/5 rounded-bl-none rounded-xl max-w-[70%] border border-black/10">
            <p>
                Основными направлениями являются: - западное (Уфа, Казань, Йошкар-Ола, Иваново, Сызрань, Ульяновск, Самара, Москва и др.) - восточное (Курган, Омск, Ишим, Кемерово, Красноярск, Новосибирск, Владивосток, Хабаровск и др.) - северное (Екатеринбург, Пермь, Тюмень, Сургут и др.) - южное (Орск, Оренбург, Троицк, Магнитогорск, Казахстан и др.)
            </p>
        </div>
    </div>
    <div class="flex flex-col gap-2">
        <p class="text-lg ml-6 pl-4 border-l-2">
            <b class="text-sm">Алексей</b> <br/>
            Какой транспорт вы используете для перевозки своей продукции? <br/>
        </p>
        <h1 class="text-lg">Ответ:</h1>
        <div class="p-3 bg-black/5 rounded-bl-none rounded-xl max-w-[70%] border border-black/10">
            <p>
                В зависимости от вида продукции, времени года, тоннажа, расстояния и сроков доставки мы используем различный транспорт: - железнодорожный (вагоны, контейнеры) - автомобильный (рефрежираторы, термоса, тенты, цистерны). Основным видом транспорта, конечно, является автомобильный.
            </p>
        </div>
    </div>
    <div class="flex flex-col gap-2">
        <p class="text-lg ml-6 pl-4 border-l-2">
            <b class="text-sm">Xeniya</b> <br/>
            Есть ли у вас свой грузовой транспорт?<br/>
        </p>
        <h1 class="text-lg">Ответ:</h1>
        <div class="p-3 bg-black/5 rounded-bl-none rounded-xl max-w-[70%] border border-black/10">
            <p>
                Наша компания имеет свой парк грузового автотранспорта. Это автомобили марки ГАЗ, КАМАЗ и МАЗ, грузоподъёмностью от 1,5 до 15 тонн. Одним из направлений развития компании является расширение собственного парка транспортных средств.
            </p>
        </div>
    </div>
    <div class="flex flex-col gap-2">
        <p class="text-lg ml-6 pl-4 border-l-2">
            <b class="text-sm">Лилия Семеновна</b> <br/>
            Пользуетесь ли вы услугами сторонних перевозчиков? <br/>
        </p>
        <h1 class="text-lg">Ответ:</h1>
        <div class="p-3 bg-black/5 rounded-bl-none rounded-xl max-w-[70%] border border-black/10">
            <p>
                Да, наша компания пользуется услугами транспортных, транспортно-экспедиционных и экспедиционных компаний, а также привлекает к сотрудничеству собственников автотранспорта, заключая с ними прямые договора на перевозку грузов.
            </p>
        </div>
    </div>

    <div class="pt-4 flex flex-col gap-1 items-center justify-center mb-4">
        <h1 class="text-xl text-center">Задать свой вопрос</h1>
        <form action="/form/logist" class="flex flex-col gap-2">
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <label for="">ФИО:</label>
                <input required type="text" name="" id="" placeholder="Иванов Иван Иванович">
            </div>
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <label for="email">Эл. Почта:</label>
                <input required type="email" name="email" id="email" placeholder="ivan@mail.ru">
            </div>
            <div class="grid bg-black/5 border border-black/10 rounded-xl rounded-br-none p-1">
                <label for="question">Вопрос:</label>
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