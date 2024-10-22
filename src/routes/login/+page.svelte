<script>
    import { enhance } from '$app/forms';
    import { fly } from 'svelte/transition';
    import { backOut } from 'svelte/easing';

    let invalid_user_pass, border_bottom, bg_color, min_height, login, loading, need_help;
    let move_left = {};

    function needs_help() {
        need_help = true;
        move_left = {};
    }

    export let form;
    // $: console.log(form?.emailInfo);

    $: if (form?.incorrect) {
        setTimeout(() => {
            is_invalid();
            stop_loading_bar();
        }, 1200);        
    }

    function do_auth() {
        is_valid();
        do_loading_bar();
    }

    function is_valid() {
        invalid_user_pass = 'none'; 
        border_bottom='1.5px solid black';
        bg_color='inherit';
        min_height='380px';
    }
    function is_invalid() {
        invalid_user_pass = 'flex';
        border_bottom='1.5px solid #DE9792';
        bg_color='#DEBBB8';
        min_height='395px';
    }

    function do_loading_bar() {
        login='none';
        loading='block';
    }
    function stop_loading_bar() {
        login='block';
        loading='none';
    }
</script>

<div class="separate-box">

    {#key move_left}
    <div class="box" id="box" style="min-height: {min_height};" in:fly={{x: 200, duration: 500, easing: backOut, opacity: 1}}>

        <form method="POST" action="?/login" id="login-form" class="text" on:submit={do_auth}
            use:enhance={({action}) => {
                return async ({ update }) => {
                update({ reset: false });
                };
            }}
        >
            <h1 class="heading-text">Login</h1>
            <label for="user" class="heading-text">Username</label>
            <input class="type body-text" id="user" name="user" type="text" placeholder="Type username here" 
                style="border-bottom: {border_bottom}; background-color: {bg_color}">

            <label for="pass" class="heading-text">Password</label>
            <input class="type body-text" id="pass" name="pass" type="password" placeholder="Type password here"
                style="border-bottom: {border_bottom}; background-color: {bg_color}">

            <div class="body-text" id="invalid" style="display: {invalid_user_pass}">invalid username or password</div>

            <div class="loading_animation" id="loading_animation" style="display: {loading}">
                <img id="load_gif" src="../loading_surf.gif" alt="loading...">
            </div>

            <div class="box-bottom">
                <button type="submit" class="submit heading-text" id="login" style="display: {login}">
                    Sign in
                </button>
            </div>
        </form>
        <div class="box-bottom">
            {#if !need_help}
            <button class="faq-link body-text" on:click={needs_help}><b><u>Need help?</u></b></button>
            {/if}
        </div>
    </div>
    {/key}


    {#if need_help}
    <div class="box help-box" id="help-box" style="min-width: 350px;" in:fly={{x: 100}}>

        <form class="pass-reset heading-text" method="POST" action="?/send_reset_link" use:enhance>
            <p style="margin: 0;">Forgot password</p>
            <input class="type body-text" name="reset-email" id="reset-email" type="email" placeholder="Type e-mail here">
            {#if form?.emailNotFound}
                <div class="notification">
                    <p><i>Please enter a valid email.</i></p>
                </div>
            {/if}
            {#if form?.emailSent}
                <div class="notification">
                    <p><i>Success! A verification email has been sent to the associated account if it exists.</i></p>
                </div>
            {/if}
            {#if form?.emailFailedtoSend}
                <div class="notification">
                    <p><i>Email could not send. Please try again later.</i></p>
                </div>
            {/if}
            <button class="faq-submit heading-text" type="submit" style="margin-top: 5px;">Reset password</button>
        </form>

        <div class="help-info heading-text">
            <h3 style="margin-block: 20px 0;">FAQ</h3>
            <h4>First time logging in?</h4>
            <h5>You can access your username and change your password in the reset password field above, using the email submitted when you applied for membership. <span><i>If you do not know what e-mail you used, message the current Technology chair!</i></span></h5>
            <h4>I have another problem!</h4>
            <h5>Contact the Technology chair!</h5>
            <a href="/contact/#tech"><button class="faq-submit heading-text">Contact info</button></a>
        </div>
    </div>
    {/if}

</div>




<style>
    .notification {
        font-size: 0.7rem;
    }
    .separate-box {
        display: flex; 
        padding: 30px 0; 
        flex-wrap: wrap; 
        max-width: 600px; 
        margin: auto;
    }
    .help-box {
        background: red;
    }
    .pass-reset {
        margin-inline: 25px;
    }
    .pass-reset button {
        width: 120px;
    }
    .help-info {
        /* text-align: center; */
        margin-inline: 25px;
    }
    .help-info span {
        font-size:0.7rem;
    }
    .help-info h4 {
        margin-block: 5px 2px;
        font-size: 0.9rem;
    }
    .help-info h5 {
        margin-block: 0px 5px;
        font-size: 0.8rem;
        font-weight: 100;
    }
    .faq-submit {
        width: 40%;
        height: 30px;
        border-radius: 0.7em;
        border: 2px outset rgb(150, 150, 150);
        cursor: pointer;
        box-shadow: 1px 1px 1px 0.5px rgb(30, 30, 30);
        font-size: 0.7rem;
        background-color: rgb(237, 235, 235);
    }

    .box {
        position: relative;
        display: flex;
        flex-wrap: wrap;
        background-color: rgb(247, 251, 255);
        max-width: 300px;
        max-height: 330px;
        min-width: 300px;
        min-height: 380px;
        margin: 10px auto;
        border-radius: 0.7em;
        border: 1.5px solid rgb(30, 30, 30);
        box-shadow: 1.5px 1.5px 1px 1px rgb(30, 30, 30);
    }

    .text {
        margin: 0 25px 0 20px;
        color: black;
        height: 15px;
    }
    .text h1 {
        display: flex;
        font-size: 2.2rem;
        justify-content: center;
    }
    .text label {
        display: inline-block;
        padding: 15px 0 10px 0;
        font-size: 1.1rem;
    }

    .type {
        border: 0px;
        border-bottom: 1.5px solid rgb(30, 30, 30);
        background-color: inherit;
        width: 100%;
        font-size: 1rem;
        outline: none;
        padding: 5px 0 5px 2px;
    }

    .submit {
        width: 50%;
        height: 35px;
        border-radius: 0.7em;
        border: 2px outset rgb(150, 150, 150);
        cursor: pointer;
        box-shadow: 1px 1px 1px 0.5px rgb(30, 30, 30);
        font-size: 1rem;
        background-color: rgb(237, 235, 235);
    }
    .submit:hover {
        background: #e0dcdc;
    }
    .submit:active {
        background: #cfc8c8;
    }
    .faq-link {
        background-color: inherit;
        border: none;
        cursor: pointer;
        /* color: 	#795CB2; */
        color: #9792DE;
        top: 380px;
        position: absolute;
    }
    .box-bottom {
        display: flex;
        justify-content: center;
        margin: 25px auto;
        gap: 40px;
    }
    #invalid {
        display: none;
        justify-content: center;
        padding-top: 8px;
        color: #DE9792;
        font-weight: bold;
    }
    .loading_animation {
        display: none;
        margin: auto;
        padding-block: 10px 5px;
        width: 50px;
        height: 20px;
    }
    img {
        max-width: 50px;
    }
    input:hover {
        background: rgba(0, 0, 0, 0.15);
    }


    /*Small tablet*/
    @media screen and (min-width: 620px) {

    }
    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .separate-box {
            max-width: 700px; 
        }
        .box {
            /* min-width: 300px;
            min-height: 380px; */
            min-width: 5vw;
            min-height: 380px;
            display: block;
            margin: auto;
        }
        .text h1 {
            /* font-size: 2.5rem; */
            font-size: 3vw;
            }
        label {
            font-size: 1.1rem;
        }
        .type {
            /* font-size: 0.8rem; */
            font-size: 1vw;
        }
        /* .end {
            margin: 30px auto;
        } */
        .submit {
            font-size: 0.8rem;
        }
        .loading_animation {
            width: 70px;
            height: 30px;
        }
        img {
            max-width: 70px;
        }
    }
    /*Large Desktop*/
    @media screen and (min-width: 1500px) {
        .box {
            max-width: 450px;
            max-height: 500px;
            min-height: 450px;
        }
        #login-form {
            margin-inline: 75px;
        }
        .separate-box {
            max-width: 950px;
        }
        .pass-reset {
            font-size: 1.5rem;
        }
        .pass-reset input {
            font-size: 1rem;  
        }
        .help-info span {
            font-size:0.9rem;
        }
        .help-info h4 {
            font-size: 1.3rem;
        }
        .help-info h5 {
            font-size: 1.1rem;
        }
        .faq-submit {
            height: 35px;
            font-size: 0.8rem;
        }
    }
</style>