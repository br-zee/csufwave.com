<script>

</script>


<span class="heading-text box" style="padding-top: 10px;"><h1>Leadership</h1></span>

<div class="box leadership-box">
    <div class="leadership-info">
        <img src="../BlankOutline.jpg" alt="vps">
        <p class="body-text"> <u><b>Vice President of Administration</b></u> <br /> </p>
    </div>
    <div class="leadership-desc">
        <p class="body-text"> 
           Leadership isn't simply limited to those who are on our board; this quality is shared amongst all our members. Though it might seem impossible to have a club full of leaders, this amazing home of ours gives you all an opportunity to showcase your skills & talents throughout the years. Whether it is through acting as chair for a club event, or participating in one of our club committees, there are always ways to improve yourself as a leader and as an individual!
        </p>
    </div>
</div>

<div class="board-info">
    <h1 class="heading-text">Club Board</h1>
    <p class="body-text">Our WAVE Board is composed of passionate and proactive student leaders, the board is responsible for organizing impactful service projects by coordinating with local organizations, and ensuring that our initiatives align with the needs of the community. Each board member brings unique skills and perspectives, working collaboratively to inspire fellow students to engage in meaningful volunteer work and cultivate a spirit of service and social responsibility. Board helps to create a supportive and dynamic environment where every member can contribute to making a difference!</p>
    <a href="/about/board"><button class="link body-text">Current Board</button></a>
</div>

<div class="committee-info">
    <h1 class="heading-text">Club Committees</h1>
    <p class="body-text">Our committees work collaboratively to manage different areas such as outreach, fundraising, and service projects. By dividing responsibilities among specialized groups, this allows us to leverage the diverse skills and talents of our members, fostering a dynamic environment where everyone can contribute to our goal of making a positive impact in the club and community!</p>
    <!-- <a href="/committees"> -->
        <button class="link body-text">List of Committees</button>
    <!-- </a> -->
</div>



<style>

.box img {
    max-width: 300px;
}
.leadership-box {
    width: 75%;
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
}
.leadership-info {
    display: flex;
    flex-direction: column;
    margin: 0 auto;
    text-align: center;
}
.leadership-desc {
    text-align: left;
    letter-spacing: 0.5px;
    line-height: 30px;
    text-align: center;
}

.board-info, .committee-info {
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
.committee-info {
    margin-block: 50px;
}
.board-info h1, .committee-info h1 {
    font-size: 2rem;
}
.board-info p, .committee-info p {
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
    .leadership-box {
        flex-direction: row;
    }
    .leadership-desc {
        margin-left: 50px;
        text-align: left;
    }
    .link {
        width: 25vw;
    }
}

</style>