<script>

    function load() {
        invalid.innerHTML = "";
        box.style.minHeight = "380px";
        user.style.borderBottom = "1.5px solid black";
        user.style.backgroundColor = "inherit";
        pass.style.borderBottom = "1.5px solid black";
        pass.style.backgroundColor = "inherit";
        login.style.display = "none";

        loading.style.display = "block";

        setTimeout(function() {
            invalid.innerHTML = "invalid username or password";
            box.style.minHeight = "395px";
            user.style.borderBottom = "1.5px solid #DE9792";
            user.style.backgroundColor = "#DEBBB8";
            pass.style.borderBottom = "1.5px solid #DE9792";
            pass.style.backgroundColor = "#DEBBB8";
            login.style.display = "block";

            loading.style.display = "none";
            
            window.location.href = "/profile";
        }, 4000);
    }
</script>

<div class="heading-text" style="display: flex; justify-content:center; margin-top: 40px; color:black; text-align:center; background: yellow;">
    <h1>feature coming soon!</h1>
</div>



<div style="padding: 30px 0;">
    <div class="box" id="box">
        <form action="" id="login-form" class="text" onsubmit="return false">
            <h1 class="heading-text">Login</h1>
            <label for="user" class="heading-text">Username</label>
            <input class="type body-text" id="user" type="text" placeholder="Type username here">

            <label for="pass" class="heading-text">Password</label>
            <input class="type body-text" id="pass" type="password" placeholder="Type password here">

            <div class="invalid body-text" id="invalid"></div>

            <div class="loading" id="loading">
                <img id="load_gif" src="../loading_surf.gif" alt="loading...">
            </div>

            <div class="box-bottom">
                <input class="submit heading-text" id="login" type="submit" value="Sign in" on:click={load}>
            </div>
            <div class="box-bottom">
                <button class="faq-link body-text" onclick="location.href = '/' " ><b><u>Need help?</u></b></button>
            </div>
        </form>
    </div>
</div>


<style>
    .box {
        background-color: rgba(256, 256, 256, 0.7);
        width: 30vw;
        height: 35vw;
        max-width: 300px;
        max-height: 330px;
        min-width: 300px;
        min-height: 380px;
        margin: auto;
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

    .text .type {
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
    }
    .faq-link {
        background-color: inherit;
        border: none;
        cursor: pointer;
        /* color: 	#795CB2; */
        color: #9792DE;

    }
    .box-bottom {
        display: flex;
        justify-content: center;
        margin: 25px auto;
        gap: 40px;
    }
    .invalid {
        display: flex;
        justify-content: center;
        padding-top: 8px;
        color: #DE9792;
        font-weight: bold;
    }
    .loading {
        display: none;
        margin: auto;
        padding-top: 10px;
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
        .box {
            min-width: 300px;
            min-height: 380px;
            display: block;
            margin: auto;
        }
        .text h1 {
            font-size: 2.5rem;
            }
        .text label {
            font-size: 1.1rem;
        }
        .text .type {
            font-size: 0.8rem;
        }
        /* .end {
            margin: 30px auto;
        } */
        .submit {
            font-size: 0.8rem;
        }
        .loading {
            width: 70px;
            height: 30px;
        }
        img {
            max-width: 70px;
        }
    }
    /*Desktop*/
    @media screen and (min-width: 1200px) {
        
    }
</style>