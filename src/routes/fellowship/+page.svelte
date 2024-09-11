<script>

</script>


<span class="heading-text box" style="padding-top: 10px;"><h1>Fellowship</h1></span>

<div class="box fellowship-box">
    <div class="fellowship-info">
        <img src="../BlankOutline.jpg" alt="vps">
        <p class="body-text"> <u><b>Membership Development and Recognition Chair</b></u> <br /> </p>
    </div>
    <div class="fellowship-desc">
        <p class="body-text"> 
            Fellowship is the social side of our club. Whether you want to attend an after-meeting social to get to know other members, or go to a member-exclusive retreat up in the mountains during the winter, this tenet is meant to help our members develop lasting and meaningful relationships, and help unite the club. Fellowship is implemented virtually everywhere here in our club, even in events that may at first seem strictly tied to service & leadership. 
        </p>
    </div>
</div>

<div class="family-info">
    <h1 class="heading-text">Family System</h1>
    <p class="body-text">Our family system is designed to create a sense of belonging and community among members. We group members into "families," each consisting of a mix of new and returning members. This structure encourages collaboration, as members support one another and share fun experiences. Through the family system, you get to know other members in a smaller group setting and compete against other Families throughout the year, ensuring that every member feels welcomed into the club!</p>
    <!-- <a href="/"> -->
        <button class="link body-text">Our Families</button>
    <!-- </a> -->
</div>

<div class="big-little-info">
    <h1 class="heading-text">Big/Littles</h1>
    <p class="body-text">The Big/Little (mentor/mentee) system pairs returning members, known as 'Bigs', with newer members, or 'Littles'. This mentorship helps Littles navigate the club, offering them guidance, support, and insight into the organization's culture and activities. Bigs, in turn, gain valuable leadership and coaching experience. Through regular meetings and shared activities, the Big/Little pairs build strong, supportive relationships that benefit both sides!</p>
    <!-- <a href="/"> -->
        <button class="link body-text">Big/Little Signup (Must be a member)</button>
    <!-- </a> -->
</div>

<!-- one of the biggest fellowship events potential members can attend are our seasonal retreats, with the most popular being our winter retreat called Snowcial! Whether you're starting out in college for the first time, or trying to find your second home, we understand it can be rather tough & daunting, but here, we hope that we can help you pick your perfect destination! -->


<style>
.box img {
    max-width: 300px;
}
.fellowship-box {
    width: 75%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
}
.fellowship-info {
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    text-align: center;
    align-items: center;
}
.fellowship-desc {
    text-align: left;
    letter-spacing: 0.5px;
    line-height: 30px;
    text-align: center;
}
.family-info, .big-little-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-block: 5px solid rgb(225,223,215);
    background: rgb(226,231,230);
    padding: 15px;
    width: 70%;
    max-width: 800px;
    margin: 0 auto;
    text-align: center;
}
.big-little-info {
    margin-block: 50px;
}
.family-info h1, .big-little-info h1 {
    font-size: 2rem;
}
.family-info p, .big-little-info p {
    margin: 0 40px;
    line-height: 25px;
}
.link {
    margin-top: 20px; 
    width: 35vw;
    height: 7vh;
    background: rgb(202, 225, 245);
    border: none;
    border-bottom: 5px solid rgb(165, 197, 225);
    cursor: pointer;
}
.link:hover {
    background: rgb(165, 197, 225);
}

@media screen and (min-width: 960px) {
    .fellowship-box {
        flex-direction: row;
    }
    .fellowship-desc {
        margin-left: 50px;
        text-align: left;
    }
    .link {
        width: 25vw;
    }
}

</style>