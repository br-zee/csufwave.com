<script>    
import { enhance } from '$app/forms';
export let form, data;    
</script>

<div class='box'>
    
    {#if data['emailChanged']}
    <div class="result notification-box">
        <p class="notification">Email has been changed</p>
    </div>
    {/if}  
    
    <a href="/profile"><button>Back</button></a>
    <div class="change_forms">
        <form method="POST" action="?/change_password" 
        use:enhance={({action}) => {
            return async ({ update }) => {
            update({ reset: false });
            };
        }}> 
            <label for="new_password">Change password</label>
            <input type="password" name="new_password" id="new_password" style="margin-bottom: 10px;">
            <label for="new_password_confirm">Confirm password</label>
            <input type="password" name="new_password_confirm" id="new_password_confirm">
            <button type="submit">Submit</button>
            {#if form?.empty_input} <div class="result"><p>Password cannot be empty!</p></div> {/if}
            {#if form?.do_not_match} <div class="result"><p>Password do not match!</p></div> {/if}
            {#if form?.success} <div class="result"><p>Success! Password has been changed.</p></div> {/if}
        </form>
    </div>
    <div class="change_forms">
        <form method="POST" action="?/change_email" 
        use:enhance={({action}) => {
            return async ({ update }) => {
            update({ reset: false });
            };
        }}>
            <label for="new_email">Change Email</label>
            <input type="email" name="new_email" id="new_email">
            <button type="submit">Submit</button>
            {#if form?.blank} <div class="result">Email cannot be blank</div> {/if}
            {#if form?.email_exists} <div class="result">User already exists with that email!</div> {/if}
            {#if form?.email_sent} <div class="result"><p>Email confirmation has been sent! Check your new email's inbox</p></div> {/if}
        </form>
    </div>
</div>

<style>
    .box {
        flex-wrap: wrap;
    }
    .change_forms {
        display: flex;
        justify-content: center;
        margin-block: 40px;
        width: 100%;
    }
    .change_forms form {
        display: flex;
        flex-direction: column;
        gap: 5px;
        width: 30%;
    }
    form label {
        /* width: 80%; */
        margin: auto;
    }
    form input {
        width: 50%;
        margin: auto;
    }
    form button {
        width: 30%;
        margin: auto;
    }
    .result {
        text-align: center;
    }
    .notification-box {
        position: absolute;
        top: 200px;
        background: rgb(117, 255, 117);
        width: 50vw;
        height: 2rem;
    }
    .notification {
        text-align: center;
        margin-block: 10px;
        
    }
</style>