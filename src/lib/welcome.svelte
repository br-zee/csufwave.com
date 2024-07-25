<script>

</script>

<div class="box">
    <div class="welcome">
        <span class="line-deco"></span>

        <div class="heading-text">
            <h2><b>Welcome to WAVE at CSU Fullerton!</b></h2>
        </div>  
        <div class="desc">
            <div class="paragraph body-text">
                <p>
                    We are a service organization that is looking to <b>W</b>ork, <b>A</b>chieve, <b>V</b>olunteer, and <b>E</b>xcel <b>(W.A.V.E.)</b>! 
                    We are dedicated as an organization to deliver the best service along with training students into leaders while dedicating themselves to philanthropic causes and forming fellowship with others. 
                    Our goal is create a wave of change in our community!
                </p>
            </div>
            <div class="img">
                <img src="../home/welcome.jpg" alt="snowcial_group_welcome">
            </div> 
        </div>
        <span class="line-deco"></span>
    </div>
</div>

<style>
    .heading-text {
        text-align: center;
        font-size: 1.1rem;
        padding: 0 20px;
    }
    .body-text {
        font-size: 1rem;
    }
    .welcome {
        background: rgba(225 ,219, 205, 0.5);
        width: 90%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        margin: 0 0 10px 0;
        border-top: 3px solid rgba(225 ,219, 205, 0.6);
        border-bottom: 3px solid rgba(225 ,219, 205, 0.6);
    }
    .desc {
        gap: 1rem;
        display: flex;
        flex-direction: column-reverse;
    }
    .paragraph {
        display: flex;
        align-items: center;
        text-align: center;
        margin: auto;
        width: 15rem;
        height: 20rem;
        background: rgba(225 ,219, 205, 0.8);
        padding: 0 25px;
        letter-spacing: 0.2px;
    }
    .img {
        display: flex;
        margin: auto;
        width: 18rem;
        height: 12rem;
        background: rgba(225 ,219, 205, 0.8);
        padding: 0 10px;
    }
    .img img {
        width: 100%;
        margin: auto;
        box-shadow: 3px 3px 2px rgb(179, 169, 142);
    }
    
    /* Small Tablet */
    @media screen and (min-width: 620px) {
        .body-text {
            font-size: 1.4rem;
        }
        .desc {
            gap: 1.2rem;
        }
        .paragraph {
            width: 30rem;
        }
        .img {
            width: 30rem;
            height: 20rem;
        }
    }
    /* Large Tablet and Laptop */
    @media screen and (min-width: 960px) {
        .body-text {
            font-size: 1.2rem;
        }
        .welcome {
            width: 95%;
        }
        .heading-text {
            font-size: 1.3rem;
        }
        .desc {
            gap: 2.5rem;
            flex-direction: row;
        }
        .paragraph {
            width: 20rem;
        }
        .img {
            width: 29rem;
        }
    }
    /* Large Tablet and Laptop */
    @media screen and (min-width: 1100px) {
        .welcome {
            width: 80%;
        }
        .paragraph p {
            padding: 0 5px;
        }
    }
    /* Desktop */
    @media screen and (min-width: 1300px) {
        .body-text {
            font-size: 1.4rem;
        }
        .welcome {
            width: 75%;
        }
        .paragraph {
            width: 23rem;
        }
        .img {
            width: 33rem;
        }
    }

    @media screen and (min-width: 1500px) {
        .welcome {
            width: 65%;
        }
    }

</style>