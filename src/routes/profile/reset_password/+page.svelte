<script>
    import { enhance } from '$app/forms';
    import { onMount } from 'svelte';
    
    export let form;
    let new_pw, new_pw_confirm

    function reset() { 
        setTimeout(() => {
            new_pw.value = '';
            new_pw_confirm.value = '';
        }, 1000);
    }

    onMount(() => {
        const resetId = url.searchParams.get('id');
        console.log(resetId);
    })
</script>


<div class="box">
    <h1 class="heading-text" style="width: 100%; font-size: 2.5rem; margin-block: 10px 30px;">Reset password</h1>

    <form class="reset-password-form body-text" method="POST" action="?/password_reset" id="reset-password-form"
        use:enhance={({action}) => {
            return async ({ update }) => {
            update({ reset: false });
            };
        }}
    >
        <label for="input-new-password">Input new password:</label>
        <input class="body-text" type="password" name="input-new-password" id="input-new-password" bind:this={new_pw}>
        <label for="confirm-new-password">Confirm new password:</label>
        <input class="body-text" type="password" name="confirm-new-password" id="confirm-new-password" bind:this={new_pw_confirm}>
        <button class="body-text" type="submit" on:click={reset}>Reset password</button>

        {#if form?.do_not_match}
        <div class="flex">
            <div class="fail-to-match">
                <p class="body-text" style="margin: 0;">Passwords do not match!</p>
            </div>
        </div>
        {/if}

        {#if form?.empty_input}
        <div class="flex">
            <div class="fail-to-match">
                <p class="body-text" style="margin: 0;">Password cannot be empty!</p>
            </div>
        </div>
        {/if}

        {#if form?.success}
        <div class="flex">
            <div class="success">
                <p class="body-text" style="margin: 0;">Password has been changed!</p>
            </div>
        </div>
        {/if}

    </form>
</div>


<style>
.flex {
    display: flex;
    justify-content: center;
    margin: auto;
    width: 100%;
}
.box {
    text-align: center;
    flex-wrap: wrap;
}
.reset-password-form {
    width: 30%;
    max-width: 500px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-self: left;
}
.reset-password-form input {
    width: 100%;
    margin-bottom: 10px;

    border: 0px;
    /* border-bottom: 1.5px solid rgb(30, 30, 30); */
    /* background-color: inherit; */
    font-size: 1rem;
    outline: none;
    padding: 5px 0 5px 2px;
}
.reset-password-form button {
    width: 100%;
    padding-block: 5px;
    margin: auto;

    height: 30px;
    border-radius: 0.7em;
    border: 1px outset rgb(150, 150, 150);
    cursor: pointer;
    box-shadow: 1px 1px 1px 0.5px rgb(30, 30, 30);
    font-size: 0.8rem;
}
button:hover {
    background: rgb(230, 226, 226);
}
button:active {
    background: rgb(216, 212, 212);
}
.body-text {
    font-size: 1.05rem;
}
.success, .fail-to-match {
    width: 90%;
    margin-block: 10px;
    border-radius: 5px;
    padding-block: 5px;
}
.fail-to-match {
    background: rgba(255, 70, 70, 0.6); 
}
.success {
    background: rgb(117, 255, 117);
}
</style>