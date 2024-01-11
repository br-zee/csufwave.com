<script>

</script>

<div class="box">
    <div class="title heading-text">
        <h1>WAVE</h1>
        <p>Work. Achieve. Volunteer. Excel.</p>
    </div>
</div>

<style>
    .box {
        animation: fadeInAnimation ease 2s;
        animation-iteration-count: 1;
        animation-fill-mode: forwards;
    }
    @keyframes fadeInAnimation {
        0% {
            opacity: 0%;
        }
        100% {
            opacity: 100%;
        }
    }

    .title {
        /* background: rgba(141, 205, 207, 0.4); */
        /* background: rgba(68, 167, 250, 0.2); */
        background: rgba(196,227,254,1);
        border: 6px groove rgba(68, 167, 250, 0.2);
        border-radius: 15px;
        border-bottom: 50px solid rgba(225 ,215, 190, 0.6);
        max-height: 15rem;
        margin: auto 5rem;
        padding: 10rem;
        width: 5%;
        text-align: center;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }
    h1 {
        font-size: 3.5rem;
        padding: 0;
        margin: 0;
    }
    p {
        font-size: 1.2rem;
    }


    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .title {
            width: 50%;
        }
    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .title {
            width: 85%;
        }
        h1 {
            font-size: 5rem;
        }
        p {
            font-size: 1.5rem;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1300px) {
        .title {
            width: 50%;
        }
    } 
</style>