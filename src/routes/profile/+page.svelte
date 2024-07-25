<script>
    import Counter from 'svelte-counter';
    export let data;

    let rank = 'placeholder';
    const sHours = data.users[0]['servicehours'];
    const lHours = data.users[0]['leadershiphours'];
    const fHours = data.users[0]['fellowshiphours'];

    // UPDATE TO CURRENT MVP REQUIREMENTS
    const requirements = [
        [0, 0, 0, 'rookie'],     // Rookie
        [1, 1, 1, 'all_star'],   // All Star
        [2, 2, 2, 'champion'],   // Champion
        [3, 3, 3, 'master'],     // Master
        [4, 4, 4, 'legend']      // Legend
    ]

    for (let i=0; i<requirements.length; i++) {
        if (sHours >= requirements[i][0] && lHours >= requirements[i][1] && fHours >= requirements[i][2]) {
            rank = requirements[i][3];
        }
        else { break; }
    }

    export let hourCounter = {
        'servHours': sHours,
        'leadHours': lHours,
        'fellHours': fHours,
    }

</script>
<div class="semi-circle">
    <div class="user-welcome">
        <div class="user-welcome-box">
            <h1 class="heading-text" style="margin: 0;">Hello, {data.fName}!</h1>
            <p class="body-text" style="margin-block: 3px 0;"><b>Here are your hours for this term:</b></p>
            <p class="hover-info body-text" style="margin-top: 0;">(Hover for more info)</p>
        </div>
    </div>
    <div class="user-stats">
        <div class="circle service-circle">
            <Counter values={hourCounter} duration = "1000" random="false" minspeed = "0" let:counterResult>
                <h1 class="heading-text">{counterResult.servHours}</h1>
                <p class="body-text">Service</p>
            </Counter>
        </div>
        <div class="circle leadership-circle">
            <Counter values={hourCounter} duration = "1000" random="false" minspeed = "0" let:counterResult>
                <h1 class="heading-text">{counterResult.leadHours}</h1>
                <p class="body-text">Leadership</p>
            </Counter>
        </div>
        <div class="circle fellowship-circle">
            <Counter values={hourCounter} duration = "1000" random="false" minspeed = "0" let:counterResult>
                <h1 class="heading-text">{counterResult.fellHours}</h1>
                <p class="body-text">Fellowship</p>
            </Counter>
        </div>
    </div>
</div>

<div class="rank">
    <img src="/ranks/{rank}.png" alt="rank.png">
</div>

<div class="links">
    <a href="./profile/options"><button class="body-text">Options</button></a>
    {#if data.isAdmin}
    <a href="https://docs.google.com/spreadsheets/d/12wW-iePHHbSqmNNu1c0b2GjHSoaSPkR7eQuRTAuKVX8" target="_blank">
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
        width: 65%;
        margin: auto;
        position: relative;
        text-align: center;
        padding-bottom: 30px;
        top: 420px;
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
        width: 80%;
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
        }
        .links {
            flex-direction: row;
            justify-content: center;
        }
        .user-stats {
            gap: 100px;
            top: 400px;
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