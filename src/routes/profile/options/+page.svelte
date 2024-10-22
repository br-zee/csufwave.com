<script>    
import { enhance } from '$app/forms';
export let form, data;    
</script>

<div class='box body-text'>
    
    {#if data['emailChanged']}
    <div class="result notification-box">
        <p class="notification">Email has been changed</p>
    </div>
    {/if}  
    
    <a href="/profile"><button class="back-button">Back</button></a>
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
            {#if form?.empty_input} <div class="pw-result"><p>Password cannot be empty!</p></div> {/if}
            {#if form?.do_not_match} <div class="pw-result"><p>Password do not match!</p></div> {/if}
            {#if form?.success} <div class="pw-result"><p>Success! Password has been changed.</p></div> {/if}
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
            {#if form?.blank} <div class="email-result">Email cannot be blank</div> {/if}
            {#if form?.email_exists} <div class="email-result">User already exists with that email!</div> {/if}
            {#if form?.email_sent} <div class="email-result"><p>Email confirmation has been sent! Check your new email's inbox</p></div> {/if}
        </form>
    </div>
</div>

<style>
    .box {
        display: flex;
        flex-wrap: wrap;
    }
    .body-text {
        font-size: 1.05rem;
    }
    .change_forms {
        display: flex;
        justify-content: center;
        margin: 30px;
        width: 100%;
    }
    .change_forms form {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        width: 30%;
        position: relative;
    }
    form label {
        /* width: 80%; */
        margin: auto;
    }
    form input {
        width: 30vw;
        height: 18px;
        border: 1px solid gray;
        border-radius: 5px;
    }
    form button {
        width: 15vw;
        height: 30px;
        margin-top: 10px;
    }


    .pw-result, .email-result {
        position: absolute;
        text-align: center;
        color: red;
        font-size: 0.9rem;
    }
    .pw-result {
        bottom: -45px;
    }
    .email-result {
        bottom: -30px;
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
    .back-button {
        width: 20vw;
        height: 35px;
    }

    button {
        cursor: pointer;
        border: 1.3px solid #58b7ff;
        border-radius: 5px;
        background: #e2f3ff;
    }
    button:hover {
        background: #cbe9ff;
    }
</style>