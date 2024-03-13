<script>
    import { onMount } from "svelte";

    let y;
    var windowSize;
    onMount(() => {
        if (window.matchMedia("(max-width: 480px)").matches) { windowSize = 2900; } 
        else if (window.matchMedia("(max-width: 960px)").matches) { windowSize = 1900; }
        else if (window.matchMedia("(max-width: 1200px)").matches) { windowSize = 1400; }
        else if (window.matchMedia("(max-width: 1300px").matches) {windowSize = 1600;}
        else { windowSize = 1300; }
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

    <div class="body-text box" style="padding:0; padding-bottom: 50px;"> 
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
                <p class="body-text">farm, animals, restoration</p>
            </div>
            <img src="../tenants/service-showcase/oc_restoration.jpg" alt="oc_habitat_restoration">
        </div>

        <div class="service-picture">
            <img src="../tenants/service-showcase/tabletop.jpg" alt="tabletop_tuesday">
            <div class="service-text">
                <h1 class="heading-text">Community</h1>
                <p class="body-text">tabletop, dolls</p>
            </div>
        </div>
    </div>


    <div class="twenty-four-hour stretch-box">
        <h1 class="heading-text box" style="font-size: 3rem; padding-top: 100px; letter-spacing: 1px;">24 Hour Service</h1>
        {#if y <= windowSize}
            <div class="service-showcase box fadeOut">
                <div class="service-picture">
                    <div class="service-text">
                        <h1 class="heading-text">Environment</h1>
                        <p class="body-text">farm, animals, restoration</p>
                    </div>
                    <img src="../tenants/service-showcase/oc_restoration.jpg" alt="oc_habitat_restoration">
                </div>
            </div>
        {/if}

        {#if y > windowSize}
            <div class="service-showcase box fadeIn">
                <div class="service-picture">
                    <div class="service-text">
                        <h1 class="heading-text">Environment</h1>
                        <p class="body-text">farm, animals, restoration</p>
                    </div>
                    <img src="../tenants/service-showcase/oc_restoration.jpg" alt="oc_habitat_restoration">
                </div>
            </div>
        {/if}

        <!-- y: {y}
        windowSize: {windowSize} -->
    </div>


</div>

<svelte:window bind:scrollY={y} />

<style>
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
        gap: 100px;
    }
    .service-picture {
        display: flex;
        flex-wrap: wrap;
        border-block: 5px solid rgb(225,223,215);
        background: rgb(226,231,230);
        padding: 15px;
    }
    .service-picture img {
        max-width: 400px;
        border: 5px solid rgb(199, 197, 186);
    }
    .service-picture h1 {
        font-size: 2rem;
    }
    .service-picture h1, p {
        margin-inline: 30px;
    }
    .service-text {
        width: 500px;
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
        animation: fadeIn 0.7s ease 1;
        animation-fill-mode: forwards;
    }
    @keyframes fadeIn {
        0% {
            opacity: 0%;
        }
        100% {
            opacity: 100%;
        }
    }

    .fadeOut {
        animation: fadeOut 0.3s ease 1;
        animation-fill-mode: forwards;
    }
    @keyframes fadeOut {
        0% {
            opacity: 100%;
        }
        100% {
            opacity: 0%;
        }
    }
    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {

    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {

    }

    /*Desktop*/
    @media screen and (min-width: 1300px) {
        /* .box {
            height: 24rem;
        } */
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