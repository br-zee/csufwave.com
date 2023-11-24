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
    footer {
        display: flex;
        justify-content: center;
        padding: 35px;
        background: gray;
    }
</style>