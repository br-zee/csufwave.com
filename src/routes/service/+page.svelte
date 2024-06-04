<script>
    import { onMount } from "svelte";

    let y;
    var windowSize;
    onMount(() => {
        if (window.matchMedia("(max-width: 480px)").matches) { windowSize = 2700; } 
        else if (window.matchMedia("(max-width: 960px)").matches) { windowSize = 2500; }
        else if (window.matchMedia("(max-width: 1200px)").matches) { windowSize = 1400; }
        else if (window.matchMedia("(max-width: 1300px").matches) {windowSize = 1700;}
        else { windowSize = 1400; }
    })    
</script>

<div class="relative" style="position:relative;">
    {#if y <= windowSize}
        <div class="LIGHTTIME unFadeBlack"></div>
    {/if}

    {#if y > windowSize}
        <div class="NIGHTTIME fadeBlack"></div>
    {/if}

    <span class="heading-text box" style="padding-top: 10px; padding-bottom:50px;"> 
        <h1 style="letter-spacing: 1px;">Service</h1> 
    </span>

    <div class="vps body-text box" style="padding:0; padding-bottom: 50px;"> 
        <div class="vps-desc">
            <img src="../BlankOutline.jpg" alt="vps">
            <p> <u><b>Vice President of Service</b></u> <br /> Kimi Matsumoto</p>
        </div>
        <div class="vps-text">
            <p> We at CSUF WAVE offer our members a wide variety of service projects that provide 
                everyone an opportunity 
                to give back to their campus & communities. Whether you're building a whole playground 
                for a low-income community, to helping distribute food to those in need, to maintaining 
                an endangered ecosystem, you'll be able to recognize the impact 
                and meaning behind your efforts. Regardless of your background, the satisfaction of helping 
                others is something we can all share here at CSUF WAVE.
            </p>
        </div>
    </div>

    <div class="service-showcase box">
        <div class="service-picture">
            <div class="service-text">
                <h1 class="heading-text">Environment</h1>
                <p class="body-text" style="letter-spacing: 0.2px; line-height: 25px;">
                    If you enjoy serving the environment, there are many service events dedicated
                    to taking care of the earth we all live on! You'll be planting or harvesting on farmland, 
                    tending to animals, picking trash off a beach, or digging/planting to restore a habitat. 
                    Just be sure to watch out for any endangered species!
                </p>
            </div>
            <img src="../tenants/service-showcase/oc_restoration.jpg" alt="oc_habitat_restoration">
        </div>

        <div class="service-picture">
            <img src="../tenants/service-showcase/tabletop.jpg" alt="tabletop_tuesday">
            <div class="service-text">
                <h1 class="heading-text">Community</h1>
                <p class="body-text" style="letter-spacing: 0.2px; line-height: 25px;">
                    Along with our environment, we also offer projects to help out the community. You'll be
                    handing out provisions at food drives, putting together cards or dolls for children 
                    in hospitals, or preparing meals for people in need.
                </p>
            </div>
        </div>
    </div>


    <div class="twenty-four-hour stretch-box">
        <h1 class="heading-text box twenty-four-title">Service 24/7</h1>
        
        {#if y <= windowSize}
            <div class="service-showcase box fadeOut">
                <div class="service-picture">
                    <div class="service-text">
                        <h1 class="heading-text">24 Hour Service</h1>
                        <p class="body-text">
                            Experience all forms of service in this one single event, 
                            spanning the course of twenty-four hours!
                        </p>
                    </div>
                    <img src="../tenants/service-showcase/light_the_night.jpg" alt="light_the_night">
                </div>
            </div>
        {/if}

        {#if y > windowSize}
            <div class="twenty-four-box"></div>
            <div class="service-showcase box fadeIn">
                <div class="service-picture">
                    <div class="service-text">
                        <h1 class="heading-text">24 Hour Service</h1>
                        <p class="body-text">
                            Experience all forms of service in this one single event, 
                            spanning the course of twenty-four hours!
                        </p>
                    </div>
                    <img src="../tenants/service-showcase/light_the_night.jpg" alt="light_the_night">
                </div>
            </div>
        {/if}

        <!-- y: {y}
        windowSize: {windowSize} -->
    </div>


</div>

<svelte:window bind:scrollY={y} />

<style>
    .vps {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }
    .vps-desc {
        display: flex;
        flex-direction: column;
        text-align: center;
        letter-spacing: 0.5px;
        line-height: 30px;
    }
    .vps-desc img {
        max-width: 300px;
    }
    .vps-text {
        max-width: 600px;
        /* text-align: center; */
        letter-spacing: 0.6px;
        line-height: 30px;
        margin-left: 10px;
    }
    
    
    .service-showcase {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: auto;
        gap: 100px;
        max-width: 50%;
    }
    .service-picture {
        display: flex;
        flex-wrap: wrap;
        border-block: 5px solid rgb(225,223,215);
        background: rgb(226,231,230);
        padding: 15px;
    }
    .service-picture img {
        max-width: 300px;
        border: 5px solid rgb(199, 197, 186);
    }
    .service-picture h1 {
        font-size: 2rem;
    }
    .service-picture h1, p {
        margin-inline: 30px;
    }
    .service-text {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: auto;
        max-width: 300px;
    }


    .LIGHTTIME {
        width: 100%;
        min-height: 100%;
        height: 100%;
        margin: -10px;
        position: absolute;
        border-inline: solid rgb(190,224,253) 10px;
    }
    .NIGHTTIME {
        width: 100%;
        min-height: 100%;
        height: 100%;
        margin: -10px;
        position: absolute;
    }

    .stretch-box {
        height: 50rem;
        width: 100%;
        position: relative;
        margin: -10px;
    }
    .twenty-four-hour {
        text-align: center;
        overflow-x: hidden;
        display: flex;
        flex-direction: column;
        margin: auto;
        padding-top: 100px;
    }    
    .twenty-four-title {
        max-width: 50%;
        margin: auto;
        font-size: 3rem; 
        letter-spacing: 1px;
        padding-bottom: 50px;        
    }
    .twenty-four-box {
        width: 100%;
        height: 10%;
        position: absolute;
        top: 100px;
        background: rgb(107,119,132, 0.2);
        border-block: solid 4px rgb(80,89,100);
        border-radius: 10px;
    }
    .twenty-four-hour .service-picture {
        background: rgb(107, 119, 132);
        border-block: 5px solid rgb(80, 89, 100);
    }
    .twenty-four-hour .service-picture img {
        border: 4px solid rgb(67, 75, 86);
    }

    .fadeBlack {
        animation: darkenScreen 0.7s ease 1;
        animation-fill-mode: forwards;
    }

    @keyframes darkenScreen {
        0% {
            border-inline: solid rgb(190,224,253) 10px;
        }
        100% {
            background: rgb(90, 100, 110);
            border-inline: solid rgb(35, 60, 90) 10px;
        }
    }

    .unFadeBlack {
        animation: lightenScreen 0.6s ease 1;
        animation-fill-mode: forwards;
    }

    @keyframes lightenScreen {
        0% {
            background: rgb(90, 100, 110);
            border-inline: solid rgb(35, 60, 90) 10px;
        }
        100% {
            
        }
    }

    .fadeIn {
        animation: fadeIn 0.6s ease-out 1;
        animation-fill-mode: forwards;
    }
    @keyframes fadeIn {
        0% {
            opacity: 0%;
            margin-top: 90px;
        }
        100% {
            opacity: 100%;
            margin-top: 0px;
            transform: scale(1.05, 1.05);
        }
    }

    .fadeOut {
        animation: fadeOut 0.3s ease 1;
        animation-fill-mode: forwards;
    }
    @keyframes fadeOut {
        0% {
            opacity: 100%;
            transform: scale(1.05, 1.05);
        }
        100% {
            opacity: 0%;
        }
    }
    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .service-showcase {
            max-width: 80%;
        }
        .service-picture {
            justify-content: center;
        }
        .service-picture img {
            max-width: 500px;
        }
        .service-picture h1 {
            font-size: 2.5rem;
        }
        .service-picture p {
            font-size: 1.3rem;
        }
        .service-text {
            max-width: 100%;
            width: 90%;
        }
    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .vps {
            flex-direction: row;
            text-align: left;
            align-items: normal;
        }
        .service-showcase {
            max-width: 100%;
            width: 100%;
        }
        .service-picture img {
            max-width: 400px;
        }
        .service-picture h1 {
            font-size: 2rem;
        }
        .service-picture p {
            font-size: 1.2rem;
        }
        .service-text {
            display: inline;
            margin: 0;
            max-width: 450px;
            padding-inline: 15px;
        }
        .twenty-four-hour {
            text-align: left;
            display: block;
            margin: 0;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1300px) {
        /* .box {
            height: 24rem;
        } */
    } 

    /*Large Desktop*/
    @media screen and (min-width: 1500px) {

    } 

</style>