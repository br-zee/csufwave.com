<script>
    import {page} from '$app/stores'
    import '../global.css'
</script>

<div class="justify">
    <h1 class="heading-text">Oops!</h1>
    <p class="body-text">This page doesn't exist!</p>
    <a href='/'><button class="body-text">Return home</button></a>
</div>


<style>
.justify {
    display: flex;
    flex-direction: column;
    align-items: center;
}

h1, p {
    margin: 0;
}

h1 {
    padding-block: 50px 20px;
    font-size: 3rem;
}
p {
    padding-bottom: 30px;
}
button {
    border: 0;
    margin-bottom: 50px;
    font-size: 1.2rem;
    background-color: rgb(225,222,210);
    padding: 10px 20px;
    color: rgb(67,66,63);
}
button:hover {
    cursor: pointer;
    background-color: rgb(225,216,194);
}

</style>