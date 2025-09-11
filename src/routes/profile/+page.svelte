<script>
    import Counter from 'svelte-counter';
    import { requirements } from '$lib/store/rankRequirements.js';
    export let data;
    let service_popup = false, leader_popup = false, fellow_popup = false;
    let x, y, top, side;

    function coordinate(event) {
        setTimeout(() => {
            x = event.pageX - 80; 
            y = event.pageY - 200;
            top = y + 'px'; 
            side = x + 'px';  
        }, 20) 
    }

    let rank = 'placeholder';
    const user = data.user
    const hours = user?.hours[0];
    const sHours = hours && hours['servicehours']    || 0;
    const lHours = hours && hours['leadershiphours'] || 0;
    const fHours = hours && hours['fellowshiphours'] || 0;
    
    let servIndex = requirements.findIndex((rank) => rank[0] > sHours);
    if (servIndex === -1) {
        servIndex = requirements.length-1;
    }

    let leadIndex = requirements.findIndex((rank) => rank[1] > lHours);
    if (leadIndex === -1) {
        leadIndex = requirements.length-1;
    }

    let fellIndex = requirements.findIndex((rank) => rank[2] > fHours);
    if (fellIndex === -1) {
        fellIndex = requirements.length-1;
        // console.log(fellIndex);
    }

    const sHoursRemaining = (requirements[servIndex][0] - sHours).toFixed(2);
    const lHoursRemaining = (requirements[leadIndex][1] - lHours).toFixed(2);
    const fHoursRemaining = (requirements[fellIndex][2] - fHours).toFixed(2);

    let nextServRank, nextLeadRank, nextFellRank;
    const rankIndexArr = [[servIndex, nextServRank], [leadIndex, nextLeadRank], [fellIndex, nextFellRank]];

    nextServRank = getRankName(rankIndexArr[0]);
    nextLeadRank = getRankName(rankIndexArr[1]);
    nextFellRank = getRankName(rankIndexArr[2]);

    function getRankName(rank) {
        const rankName = requirements[rank[0]][3];
        let nextRank = rank[1];

        rankName == 'all_star' 
        ? nextRank = rankName.charAt(0).toUpperCase() + rankName.substring(1,3) + ' ' + rankName.charAt(4).toUpperCase() + rankName.substring(5)
        : nextRank = rankName.charAt(0).toUpperCase() + rankName.substring(1);

        return nextRank;
    }


    for (let i=0; i<requirements.length; i++) {
        if (sHours >= requirements[i][0] && lHours >= requirements[i][1] && fHours >= requirements[i][2]) {
            rank = requirements[i][3];
        }
    }

    export let hourCounter = {
        'servHours': sHours,
        'leadHours': lHours,
        'fellHours': fHours,
    }

    let servicePopupMsg = determinePopupMsg(sHoursRemaining);
    let leaderPopupMsg = determinePopupMsg(lHoursRemaining);
    let fellPopupMsg = determinePopupMsg(fHoursRemaining);

    function determinePopupMsg(hoursRemaining) {
        if (hoursRemaining <= 0) {
            return 'You have hit the highest level!';
        } else {
            return `${hoursRemaining} hours left until:`
        }
    }
    

</script>

{#if service_popup}
    <div class="tenant-popup-info">
        <h1 class="body-text" style="position: relative; top: {top}; left: {side}">
            {servicePopupMsg} <br />
            <p class="heading-text" style="text-align: center; margin:0;"><b>{nextServRank}</b></p>
        </h1>
    </div>
{/if}
{#if leader_popup}
    <div class="tenant-popup-info">
        <h1 class="body-text" style="position: relative; top: {top}; left: {side}">
            {leaderPopupMsg} <br />
            <p class="heading-text" style="text-align: center; margin:0;"><b>{nextLeadRank}</b></p>
        </h1>
    </div>
{/if}
{#if fellow_popup}
    <div class="tenant-popup-info">
        <h1 class="body-text" style="position: relative; top: {top}; left: {side}">
            {fellPopupMsg} <br />
            <p class="heading-text" style="text-align: center; margin:0;"><b>{nextFellRank}</b></p>
        </h1>
    </div>
{/if}
<!-- <pre>
    x: {x}
    y: {y}
    top: {top}
    side: {side}
</pre> -->

<div class="semi-circle" >
    <div class="user-welcome">
        <div class="user-welcome-box">
            <h1 class="heading-text" style="margin: 0;">Hello, {user.fName.substring(0, 1).toUpperCase() + user.fName.substring(1)}!</h1>
            <p class="body-text" style="margin-block: 3px 0;"><b>Here are your hours for this term:</b></p>
            <p class="hover-info body-text" style="margin: 0;">(Hover over each circle for more info)</p>
            <p class="hover-info body-text" style="margin-top: 2px; text-align: center; font-size: 0.7rem;">!= Decimals are currently not displaying correctly =!</p>
        </div>
    </div>
</div>
<div class="semi-circle-items">

    <div class="user-stats">
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div class="circle service-circle" on:mouseenter={()=>{service_popup = !service_popup}}
                                            on:mouseleave={()=>{service_popup = !service_popup}}
                                            on:mousemove={ coordinate }>
            <Counter values={hourCounter} duration = "1000" random="false" minspeed = "0" let:counterResult>
                <h1 class="heading-text">{counterResult.servHours || 0}</h1>
                <p class="body-text">Service</p>
            </Counter>     
        </div>
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div class="circle leadership-circle" on:mouseenter={()=>{leader_popup = !leader_popup}}
                                                on:mouseleave={()=>{leader_popup = !leader_popup}}
                                                on:mousemove={ coordinate }>
            <Counter values={hourCounter} duration = "1000" random="false" minspeed = "0" let:counterResult>
                <h1 class="heading-text">{counterResult.leadHours || 0}</h1>
                <p class="body-text">Leadership</p>
            </Counter>
        </div>
        <!-- svelte-ignore a11y-no-static-element-interactions -->
        <div class="circle fellowship-circle" on:mouseenter={()=>{fellow_popup = !fellow_popup}}
                                                on:mouseleave={()=>{fellow_popup = !fellow_popup}}
                                                on:mousemove={ coordinate }>
            <Counter values={hourCounter} duration = "1000" random="false" minspeed = "0" let:counterResult>
                <h1 class="heading-text">{counterResult.fellHours || 0}</h1>
                <p class="body-text">Fellowship</p>
            </Counter>
        </div>
    </div>
</div>

<div class="rank">
    <img src="/ranks/{rank}.png" alt="rank.png">
</div>

<div class="links">
    <a href="profile/options"><button class="body-text">Options</button></a>
    {#if user.isAdmin}
    <a href="profile/admin">
    <!-- or -->
    <!-- target="_blank" href="https://docs.google.com/spreadsheets/d/12wW-iePHHbSqmNNu1c0b2GjHSoaSPkR7eQuRTAuKVX8" -->
        <button class="body-text">Admin</button>
    </a>
    {/if}
    <form method="POST" action="?/logout"><button class="body-text" type="submit">Logout</button></form>
</div>


<style>
    .semi-circle {
        width: 150%;
        height: 500px;
        background: #B3DBFC;
        position: relative;
        top: -270px;
        border-radius: 100%;
        z-index: -1;
        right: 25%;
        border-bottom: 10px solid #A4C9E9;
        overflow-x: hidden;
    }
    .semi-circle-items {
        width: 100%;
        position: relative;
        bottom: 380px;
        margin-bottom: -370px;
        /* background: red; */
        overflow-x: hidden;
    }
    .body-text {
        font-size: 1rem;
    }

    .hover-info {
        font-size: 0.9rem;
    }
    .user-welcome {
        position: absolute;
        width: 100%;
    }
    .user-welcome {
        top: 300px;
    }
    .user-welcome-box {
        padding-top: 10px;
        width: 320px;
        margin: auto;
        background: white;
        border: 2px solid #E8EEEE;
        border-radius: 100px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }
    .user-stats {
        display: flex;
        justify-content: center;
        gap: 20px;
        width: 95%;
        margin: 30px auto auto auto;
        position: relative;
        text-align: center;
        padding-bottom: 30px;
    }

    .circle {
        width: 100px;
        height: 100px;
        border: 5px solid #E8EEEE;
        border-radius: 100%;
        background: white;
    }
    .circle h1 {
        margin-block: 15px 0;
        font-size: 3rem;
    }
    .circle .body-text {
        font-size: 0.8rem;
        margin-block: -8px 0;
    }

    .service-circle {  
        margin-top: 0;
    }
    .tenant-popup-info {
        position: absolute;
        z-index: 1;
    }
    .tenant-popup-info h1 {
        background: rgba(255,255,255,0.6);
        padding: 5px 10px;
        border-radius: 15px;
        border-block: 1.5px solid rgba(164,201,233,0.8);
    }

    .leadership-circle {
        margin-top: 30px;
    }
    .fellowship-circle {
        margin-top: 0;
    }
    .links {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 40px;
        margin-bottom: 50px;
    }
    .links button {
        width: 200px;
        height: 40px;
        background: white;
        border: 3px solid #E8EEEE;
        border-radius: 30px;
        cursor: pointer;
    }
    .rank {
        display: flex;
        justify-content: center;
        width: 95%;
        margin: auto;
        margin-block: -200px 75px;
    }
    .rank img {
        width: 100%;
        max-width: 1000px;
    }

    @media screen and (min-width: 680px) {
        .circle {
            width: 150px;
            height: 150px;
        }
        .circle h1 {
            margin-block: 30px 0;
            font-size: 4rem;
        }
        .circle .body-text {
            font-size: 1.1rem;
        }
        .rank {
            margin-block: -120px 75px;
        }
    }
    @media screen and (min-width: 800px) {
        .rank {
            margin-block: -100px 75px;
            width: 80%;
        }
        .links {
            flex-direction: row;
            justify-content: center;
        }
        .user-stats {
            margin: 20px auto auto auto;
            gap: 100px;
        }
        .circle {
            width: 200px;
            height: 200px;
        }
        .circle h1 {
            margin-block: 50px 0;
            font-size: 4rem;
        }
        .circle .body-text {
            font-size: 1.2rem;
        }
    }
    @media screen and (min-width: 1200px) {
        .rank img {
            width: 75%;
        }
    }
</style>