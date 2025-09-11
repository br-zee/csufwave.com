<script>
    
</script>

<div class="box">
    <div class="call-to-action">
        <div class="button-box">
            <div class="line"></div>
            <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSdD0W_rbatHsVf6bmW-1wthX30SHLHVY9mygn5E28yyCWi2wA/viewform" 
                target="_blank"
            >
                <button class="member heading-text">Become a Member</button>
            </a>
        </div>
        <div class="button-box">
            <a href="/calendar"><button class="heading-text">Event Calendar</button></a>
            <div class="line"></div>
        </div>
    </div>  
</div>

<style>
    .call-to-action {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 40px;
    }
    button {
        width: 20rem;
        height: 5rem;
        padding: 15px;
        border: none;
        background-color: rgba(225 ,219, 205, 0.9);
        border-bottom: 8px solid rgba(225 ,215, 190, 0.8);
    }
    button:hover, button:active {
        cursor: pointer;
        background-color: rgb(225,216,194);
        border-bottom: 8px solid rgb(225,216,194);

        /* background-color: rgba(225 ,215, 190, 0.9); */
        /* border-bottom: 8px solid rgb(219, 207, 175); */
    }
    .line {
        width: 100%;
        height: 4px;
        /* background: rgba(141, 205, 207, 0.7); */
        background: rgba(68, 167, 250, 0.4);
        margin: 0 45px;
    }
    .button-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 40px;
        max-width: 70%;
    }

    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {

    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .call-to-action {
            flex-direction: row;
            justify-content: center;
            width: 100%;
        }
        .button-box {
            flex-direction: row;
            gap: 10px;
            width: 100%;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1300px) {
        button {
            width: 23rem;
            height: 6rem;
            font-size: 1.7rem;
        }
        .call-to-action {
            gap: 5rem;
        }
    } 
</style>