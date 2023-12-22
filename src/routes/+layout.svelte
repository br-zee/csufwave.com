<script>
    import Nav from '$lib/navbar.svelte'
</script>

<main>
    <Nav />
    <!-- page content -->
    <slot></slot>
</main>
<footer>
    <p>©2023 WAVE at Cal State Fullerton, All Rights Reserved</p>
</footer>
<style>
    main {
        /* background: rgba(202, 214, 240, 0.4); */
        background: rgba(141, 205, 207, 0.2);
    }
    footer {
        text-align: center;
        display: flex;
        justify-content: center;
        padding: 35px;
        background: rgba(141, 205, 207, 0.6);
        /* border-top: 5px solid rgba(175, 220, 221, 1); */
    }
</style>