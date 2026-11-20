<script>
    import background from '#lib/assets/background.png'
    let {
        error
    } = $props()
</script>

<main
        class=" bg-cover text-white h-[calc(100dvh-var(--spacing)*12)] bg-bottom grid place-content-center"
        style="background-image: url({background})"
>
    <h1 class="text-center text-9xl font-bold drop-shadow-2xl">{error.status}</h1>
    <p class="text-center text-2xl drop-shadow-2xl">{error.message}</p>
</main>