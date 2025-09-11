<script>

</script>

<div class="box heading-text">
    <div class="events-box">

        <span class="line-deco"></span>
        <h1>Upcoming Events</h1>

        <!-- <div class="event">
            <div class="image">
                <img src="../temp_banner.png" alt="temporary_banner">
            </div>
            <div class="text">
                <h2 style="margin:5px;">0th Fall General Meeting</h2>
                <div class="body-text">
                    <p>🗺️ Where: TSU Alvarado</p>
                    <p>🗓️ When: Wednesday, November 6th at 6:00 PM!</p>
                    <p>📜 Theme: Sports</p>
                    <p>🍽️ Aftersocial: Love Letter Pizza & Chicken </p>
                </div>
            </div>
        </div> -->

        <!-- <div class="event">
            <div class="image"></div>
            <div class="text">
                <h2 style="margin:5px;">Event</h2>
                <div class="body-text">
                    <p>🗺️ Where: </p>
                    <p>🗓️ When: </p>
                </div>
            </div>
        </div> -->
        
        <!-- <div class="event">
            <div class="image"></div>
            <div class="text">
                <h2 style="margin:5px;">Event</h2>
                <div class="body-text">
                    <p>🗺️ Where: </p>
                    <p>🗓️ When: </p>
                    <p>🍽️ Aftersocial: </p>
                </div>
            </div>
        </div> -->
        
        <a class="carrd" href="https://waveatcsuf.carrd.co/" target="_blank">
            <h2 style="margin-bottom:0" class="heading-text"><u>Click to see more events!</u></h2>
            <p class="body-text">Any important forms or links can also be found here</p>
        </a>

        <span class="line-deco"></span>
    </div>
</div>

<style>
    h1 {
        text-align: center;
    }
    .event h2 {
        font-size: 1rem;
    }
    .body-text {
        font-size: 0.8rem;
    }
    .box {
        padding-top: 5%;
    }
    .events-box {
        width: 90%;
        /* padding: 20px; */
        background: rgba(225 ,219, 205, 0.5);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border-top: 3px solid rgba(225 ,219, 205, 0.6);
        border-bottom: 3px solid rgba(225 ,219, 205, 0.6);
    }
    .event {
        width: 90%;
        height: 20rem;
        margin: 10px 50px;
        padding: 10px;
        background: rgba(225 ,219, 205, 0.6);
        display: flex;
        flex-direction: column;
        align-items: left;
    }
    .image {
        display: flex;
        align-items: center;
        width: 90%;
        height: 70%;
        background: rgba(230 ,215, 205, 1);
        margin: 10px;
        padding: 5px 5px;
    }
    img {
        width: 100%;
        max-width: 500px;
        object-fit: cover;
    }
    .text {
        width: 90%;
        padding-left: 20px;
    }
    p {
        margin:0; 
        padding-top: 5px;
    }
    .carrd {
        width: 80%;
        /* height: 15%; */
        background: rgba(225, 217, 188, 0.7);
        border-left: 3px solid rgba(215, 206, 175, 0.7);
        border-right: 3px solid rgba(215, 206, 175, 0.7);
        text-align: center;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin: 5px;
    }
    .carrd:hover {
        cursor: pointer;
        background: rgba(225, 217, 188, 1);
        border-left: 3px solid rgba(215, 206, 175, 0.9);
        border-right: 3px solid rgba(215, 206, 175, 0.9);
    }
    a {
        padding-bottom: 15px;
    }
    .carrd h2 {
        font-size: 1rem;
    }
    .carrd p {
        font-size: 0.6rem;
    }

    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .event {
            height: 30rem;
        }
        .event h2 {
            font-size: 1.4rem;
        }
        .image {
            width: 90%;
            height: 50%;
            justify-content: center;
        }
        .body-text {
            font-size: 1.2rem;
        }
        .carrd h2 {
            font-size: 1.7rem;
        }
        .carrd p {
            padding: 10px 0;
            font-size: 1.1rem;
        }
    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .event {
            flex-direction: row;
            align-items: center;
            height: 13rem;
        }
        .event h2 {
            font-size: 1.7rem;
        }
        .events-box {
            width: 70%;
        }
        .body-text {
            font-size: 1rem;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1200px) {
        .carrd h2 {
            font-size: 1.5rem;
            }
        .carrd p {
            font-size: 1.1rem;
        }
        .carrd {
            padding-block: 10px;
        }
    } 

    /*Larger Desktop*/
    @media screen and (min-width: 1300px) {
        .carrd h2 {
            font-size: 1.9rem;
        }
        .event {
            height: 20rem;
        }
        .image {
            height: 85%;
        }
    } 
</style>