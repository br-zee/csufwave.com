<script>

</script>

<!-- who we are -->
<span class="heading-text box" style="padding-top: 10px;"><h1>Who We Are</h1></span>

<div class="about box" style="padding-top:0;">
    <div class="desc">
        <div class="paragraph left-p">
            <h1 class="heading-text">About Us</h1>
            <h1 class="body-text">
                We are W.A.V.E., standing for Work, Achieve, Volunteer, Excel! We are a service club 
                that deals with various community service events from around the Orange County area.
                Being able to help out our community is something we are hugely passionate about!
                Aside from service, you will also be able to make long lasting friendships and
                memories!
            </h1>
        </div>
        <div class="photo">

        </div>
    </div>
    <!-- <div style="width: 100; display: flex; justify-content: center; margin:0; padding-top: 20px;"><span class="line-deco"></span></div> -->
</div>

<!-- tenants -->
<span class="box heading-text" style="padding-bottom: 20px; padding-top:0;"><h1>Our Tenants</h1></span>

<div class="about box" style="padding-top:0;">
    <div class="desc">
        <div class="photo">

        </div>
        <div class="paragraph right-p">
            <h1 class="heading-text">Service</h1>
            <h1 class="body-text">We are committed to engaging in meaningful service projects that address community needs and enhance the well-being of residents. Our members participate in a variety of activities, from environmental clean-ups and food drives to tutoring and assisting local non-profits. By dedicating our time and efforts, we aim to create a tangible difference in our community and inspire others to join the cause.
            </h1>
        </div>
    </div>

    <div class="desc">
        <div class="paragraph left-p">
            <h1 class="heading-text">Leadership</h1>
            <h1 class="body-text">We cultivate leadership skills by encouraging members to take initiative, lead projects, and develop strategies that drive our mission forward. Through workshops, mentorship programs, and hands-on experiences, we empower our members to become influential leaders in their future endeavors. Our goal is to foster a new generation of leaders who are not only effective but also compassionate and community-oriented.
            </h1>
        </div>
        <div class="photo">

        </div>
    </div>

    <div class="desc">
        <div class="photo">

        </div>
        <div class="paragraph right-p">
            <h1 class="heading-text">Fellowship</h1>
            <h1 class="body-text">Our club provides a supportive environment where members can build lasting friendships and work collaboratively towards common goals. Through social events, team-building activities, and shared experiences, we strengthen our bonds and create a network of like-minded individuals dedicated to making a positive impact. Fellowship within WAVE ensures that every member feels valued and connected.</h1>
        </div>
    </div>

    <div class="desc">
        <div class="paragraph left-p">
            <h1 class="heading-text">Philanthropy</h1>
            <h1 class="body-text">We actively raise funds and resources to support charitable causes, demonstrating our dedication to improving the lives of those in need. Our fundraising efforts include events, campaigns, and partnerships with local organizations, allowing us to contribute to a wide range of philanthropic initiatives. By focusing on philanthropy, we strive to address pressing social issues and provide essential support to those who are less fortunate.</h1>
        </div>
        <div class="photo">

        </div>
    </div>
</div>

<style>
    /* .line-deco {
        width: 70%;
        background: rgba(218, 208, 189, 0.8);
        padding: 0;
        margin: 0;
    } */
    .paragraph .heading-text {
        /* font-size: 1.4rem; */
        font-size: 4vw;
    }
    .paragraph .body-text {
        /* font-size: 1rem; */
        font-size: 3vw;
        letter-spacing: 0.5px;
        font-weight: normal;
    }
    .about {
        display: flex;
        flex-direction: column;
        gap: 5rem;
        padding-bottom: 5rem;
    }
    .desc {
        display: flex;
        flex-direction: column;
        margin: auto;
        justify-content: center;
        text-align: center;
        align-items: center;
        height: 20rem;
        width: 90%;
        gap: 2rem;
    }
    .paragraph {
        width: 80%;
        height: 12rem;
        background-color: rgba(225 ,219, 205, 0.6);
        padding: 4px 30px;
    }
    .left-p {
        box-shadow: 8px 8px 2px rgba(225 ,219, 205, 0.9), 10px 10px 5px rgba(225 ,219, 205, 1);
    }
    .right-p {
        box-shadow: -8px 8px 2px  rgba(225 ,219, 205, 0.9), -10px 10px 5px rgba(225 ,219, 205, 1);
    }
    .photo {
        width: 80%;
        height: 13rem;
        background-color: rgba(225 ,219, 205, 0.9);
    }

    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .paragraph .heading-text {
            font-size: 3.5vw;
        }
        .paragraph .body-text {
            font-size: 2vw;
        }
        .paragraph {
            height: 20rem;
        }
    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .paragraph .heading-text {
            font-size: 1.6rem;
        }
        .paragraph .body-text {
            font-size: 1.1rem;
        }
        .about {
            gap: 8rem;
        }
        .paragraph {
            width: 50%;
            max-width: 500px;
            height: 17rem;
            padding: 15px 50px;
        }
        .photo {
            width: 40%;
            max-width: 400px;
            height: 90%;
            padding: 15px 50px;
        }
        .desc {
            flex-direction: row;
            align-items: normal;
            height: 20rem;
            gap: 5rem;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1200px) {
        
    }

</style>