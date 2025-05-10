<script>
    import '../global.css'
    import Nav from '$lib/navbar.svelte'
    import { onMount } from 'svelte';

    export let data;
    let logged_in = '';

    $: 
    if (data['session'] == true) { logged_in = 'Profile'; }
    else { logged_in = 'Login'; }

    const date = new Date();
    const currentYear = date.getFullYear();
    
</script>

<div class="wrap">

    <main class>
        <div class="login-top">
            <div class="login-header">
                <div class="login body-text">
                    <span class="material-symbols-outlined login-icon">person</span>
                    <a href="/{logged_in.toLowerCase()}">{logged_in}</a>
                </div>
            </div>
        </div>
        
        <Nav />
        
        <!-- page content -->
        <slot></slot>
        
    </main>

    <footer>
        <p>©2023-{currentYear} WAVE at Cal State Fullerton, All Rights Reserved</p>
    </footer>

</div>


<style>
    .wrap {
        display: flex;
        flex-direction: column;
    }
    main {
        min-height: 100vh;
    }
    footer {
        text-align: center;
        padding: 35px;
        /* background: rgba(141, 205, 207, 0.6); */
        background: rgba(68, 167, 250, 0.3);
    }

    .login {
        display: flex;
        align-items: center;
        position: absolute;
        justify-content: right;
        width: 100%;
        margin-right: 40px;
    }
    .body-text {
        font-size: 0.8rem;
    }
    .login-icon {
        width: 20px;
    }
    .login-top {
        width: 100%;
        margin: 0;
        position: relative;
    }
    .login-header {
        display: flex;
        justify-content: center;
        padding: 15px;
        background: rgba(207, 233, 253, 1);
        /* background: rgba(246,215,176, 0.15); */
        position: absolute;
        right: 0.1%;
    }
    a:hover {
        /* color: rgba(100, 159, 162, 0.5); */
        color: rgba(101, 181, 235, 0.3);
    }
    a {
        text-shadow: 1px 1px 2px rgb(0,0,0, 0.2);
    }

    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .login {
            margin-right: 50px;
        }
    }
    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .login {
            margin-right: 100px;
        }
        .login-icon {
            width: 20px;   
            margin-right: 5px; 
        }
        .login a {
            font-size: 0.9rem;
        }
    }
    
</style>