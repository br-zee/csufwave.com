<script>
    export let data;
</script>


<div class="users">
    {#each data.users as user}
        user: {user.uid} --
        service: {user.servicehours}
        <br />
    {/each}
</div>

<form method="POST" action="?/logout"><button type="submit">logout</button></form>
<a href="/profile/options"><button>Options</button></a>


<style>
    /* h1 {
        margin: 0;
        display: flex;
        justify-content: center;
        padding-block: 20px;
    } */
    .users {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 10px;
        padding-bottom: 30px;
    }
</style>