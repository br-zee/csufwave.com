<script>
    // import { navigating } from '$app/stores';
    import Counter from 'svelte-counter';

    // Get returned service hours from server.js
    export let data;

    var zoomIn1 = false, zoomIn2 = false, zoomIn3 = false, zoomIn4 = false;
    var zoomOut1 = false, zoomOut2 = false, zoomOut3 = false, zoomOut4 = false;
    var textGrow1 = false, textGrow2 = false, textGrow3 = false, textGrow4 = false;
    var textShrink1 = false, textShrink2 = false, textShrink3 = false, textShrink4 = false;

    export let hourCounter = {
        'servHours': data['hours']['0']['sHours'],
        'leadHours': data['hours']['1']['lHours'],
        'fellHours': data['hours']['2']['fHours'],
        'philAmnt': NaN
    }

    // var servHours, leadHours, fellHours, philHours;
    // var s = 1000, l = 300, f = 300, p = 500;

    // function countHours() {
    //     servHours = 0, leadHours = 0, fellHours = 0, philHours = 0;
    //     servHours = setInterval(servCounter);
    //     leadHours = setInterval(leadCounter); 
    //     fellHours = setInterval(fellCounter); 
    //     philHours = setInterval(philCounter); 
    // }
    
    // $: if($navigating) countHours();
    // function servCounter() { if (servHours < s) {servHours++;} else {clearInterval(servHours);} }
    // function leadCounter() { if (leadHours < l) {leadHours++;} else {clearInterval(leadHours);} }
    // function fellCounter() { if (fellHours < f) {fellHours++;} else {clearInterval(fellHours);} }
    // function philCounter() { if (philHours < p) {philHours++;} else {clearInterval(philHours);} }


</script>


<span class="heading-text box" style="padding:0; padding-top: 10px;"><h1>Tenants</h1></span>
<span class="body-text"><p style="margin-block: 0 35px; text-align:center;">Click the boxes for more info!</p></span>

<Counter values={hourCounter} duration = "2000" random="false" minspeed = "0" let:counterResult>

<div class="box">
    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <a href="/service" class:zoomIn1 class:zoomOut1 class="tenant" 
    on:mouseenter={() => {zoomIn1=true; zoomOut1=false; textGrow1 = true; textShrink1 = false;}} 
    on:mouseleave={() => {zoomIn1=false; zoomOut1=true; textGrow1 = false; textShrink1 = true;}}
    >
        <span class="line-deco"></span>
        <div class="tenant-details" style="height:95%;">
            <h1 class:textGrow1 class:textShrink1 class="heading-text" style="text-align:center;">Service</h1>
            <img src="../tenants/service.png" alt="service-icon">
            <span class="numDisplay body-text"> 
                {counterResult.servHours}
                <br/> 
                <span>Hours</span> 
            </span>
        </div>
        <span class="line-deco"></span>
    </a>

    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <a href="/leadership" class:zoomIn2 class:zoomOut2 class="tenant" 
    on:mouseenter={() => {zoomIn2=true; zoomOut2=false; textGrow2 = true; textShrink2 = false;}} 
    on:mouseleave={() => {zoomIn2=false; zoomOut2=true; textGrow2 = false; textShrink2 = true;}}
    >
        <span class="line-deco"></span>
        <div class="tenant-details" style="height:95%;">
            <h1 class:textGrow2 class:textShrink2 class="heading-text" style="text-align:center;">Leadership</h1>
            <img src="../tenants/leadership.png" alt="leadership-icon">
            <span class="numDisplay body-text">
                {counterResult.leadHours}
                <br/> 
                <span>Hours</span> 
            </span>
        </div>
        <span class="line-deco"></span>        
    </a>
    
    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <a href="/fellowship" class:zoomIn3 class:zoomOut3 class="tenant" 
    on:mouseenter={() => {zoomIn3=true; zoomOut3=false; textGrow3 = true; textShrink3 = false;}} 
    on:mouseleave={() => {zoomIn3=false; zoomOut3=true; textGrow3 = false; textShrink3 = true;}}
    >
        <span class="line-deco"></span>
        <div class="tenant-details" style="height:95%;">
            <h1 class:textGrow3 class:textShrink3 class="heading-text" style="text-align:center;">Fellowship</h1>
            <img src="../tenants/fellowship.png" alt="fellowship-icon">
            <span class="numDisplay body-text">
                {counterResult.fellHours}
                <br/> 
                <span>Hours</span> 
            </span>
        </div>
        <span class="line-deco"></span>
    </a>

    <!-- svelte-ignore a11y-no-static-element-interactions -->
    <a href="/philanthropy" class:zoomIn4 class:zoomOut4 class="tenant" 
    on:mouseenter={() => {zoomIn4=true; zoomOut4=false; textGrow4 = true; textShrink4 = false;}} 
    on:mouseleave={() => {zoomIn4=false; zoomOut4=true; textGrow4 = false; textShrink4 = true;}}
    >
        <span class="line-deco"></span>
        <div class="tenant-details" style="height:95%;">
            <h1 class:textGrow4 class:textShrink4 class="heading-text" style="text-align:center;">Philanthropy</h1>
            <img src="../tenants/philanthropy.png" alt="philanthropy-icon">
            <span class="numDisplay body-text">
                ${counterResult.philAmnt}
                <br/> 
                <span>Raised</span> 
            </span>
        </div>
        <span class="line-deco"></span>
    </a>
</div>

</Counter> 


<style>
    .box {
        gap: 5px;
        flex-direction: column;
        align-items: center
    }
    .tenant {
        display: flex;
        flex-direction: column;
        width: 270px;
        height: 400px;
        background: rgb(226, 231, 230);
        margin-bottom: 100px;
        cursor: pointer;
        border-radius: 5px;
    }
    .tenant-details {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .tenant-details img {
        margin-top: 30px;
        max-width: 50%;
    }
    .numDisplay {
        margin: auto;
        text-align: center;
        font-size: 1.4rem;
    }

    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .tenant h1 {
            font-size: 2.4rem;
        }
        .tenant {
            width: 400px;
            height: 500px;
        }
    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .box {
            flex-direction: row;
            flex-wrap: wrap;
            align-items: normal;
            gap: 40px;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1200px) {
        .tenant h1 {
            font-size: 1.6rem;
        }
        .tenant {
            width: 260px;
            height: 400px;
        }
        .box {
            gap: 35px;
        }

        .zoomIn1, .zoomIn2, .zoomIn3, .zoomIn4 {
            animation: contentZoomIn ease 0.3s 1;
            animation-fill-mode: forwards;
        }

        @keyframes contentZoomIn {
            0% {

            }
            100% {
                width: 280px;
                height: 420px;
                margin-bottom: 50px;
            }
        }

        .zoomOut1, .zoomOut2, .zoomOut3, .zoomOut4 {
            animation: contentZoomOut ease 0.3s 1;
            animation-fill-mode: forwards;
        }
        @keyframes contentZoomOut {
            0% {
                width: 280px;
                height: 420px;
                margin-bottom: 50px;
            }
            100% {
                width: 260px;
                height: 400px;
            }
        }

        .textGrow1, .textGrow2, .textGrow3, .textGrow4 {
            animation: contentGrow ease 0.3s 1;
            animation-fill-mode: forwards;
        }

        @keyframes contentGrow {
            0% {

            }
            100% {
                font-size: 1.9rem;
            }
        }

        .textShrink1, .textShrink2, .textShrink3, .textShrink4 {
            animation: contentShrink ease 0.3s 1;
            animation-fill-mode: forwards;
        }

        @keyframes contentShrink {
            0% {
                font-size: 1.9rem;
            }
            100% {
                font-size: 1.6rem;
            }
        }
    } 
</style>
