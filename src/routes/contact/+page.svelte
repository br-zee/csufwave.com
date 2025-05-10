<script>
    // Replace emails every term
    const president = 'csuf.wave.president@gmail.com';
    const vps = 'csuf.wave.vps@gmail.com';
    const vpa = 'N/A'
    const treasurer = 'csuf.wave.treasurer@gmail.com';
    const secretary = 'csuf.wave.secret@gmail.com';
    const mdr = 'csuf.wave.mdr@gmail.com';
    const tech = 'csuf.wave.tech@gmail.com';
</script>

<span class="heading-text box" style="padding-block: 10px 0;"><h1>Contact Us</h1></span>
<p class="body-text" style="text-align: center; margin-bottom: 40px;">Got any questions, comments, concerns?</p>

<div class="contact-info body-text">
        <span>
            <div class="position">President</div>
            <div class="line-deco"></div>
            <div class="email"><a href="mailto:{president}">{president}</a></div>
        </span>
        <span>
            <div class="position">Vice President of Service</div>
            <div class="line-deco"></div>
            <div class="email"><a href="mailto:{vps}">{vps}</a></div>
        </span>
        <span>
            <div class="position">Vice President of Administration</div>
            <div class="line-deco"></div>
            <div class="email"><a href="">{vpa}</a></div>
        </span>
        <span>
            <div class="position">Treasurer</div>
            <div class="line-deco"></div>
            <div class="email"><a href="mailto:{treasurer}">{treasurer}</a></div>
        </span>
        <span>
            <div class="position">Secretary</div>
            <div class="line-deco"></div>
            <div class="email"><a href="mailto:{secretary}">{secretary}</a></div>
        </span>
        <span>
            <div class="position">Membership Development and Recognition</div>
            <div class="line-deco"></div>
            <div class="email"><a href="mailto:{mdr}">{mdr}</a></div>
        </span>
        <span id="tech">
            <div class="position">Technology</div>
            <div class="line-deco"></div>
            <div class="email"><a href="mailto:{tech}">{tech}</a></div>
        </span>
</div>



<style>
    .contact-info {
        margin-bottom: 100px;
    }
    .contact-info span {
        display: flex;
        flex-wrap: wrap;
        flex-direction: column;
        align-items: center;
        margin-bottom: 50px;
    }
    .position, .email {
        text-align: center;
    }

    .line-deco {
        width: 50%;
        height: 0.2vw;
        margin-top: 10px;
        margin-inline: 30px;
        background: gray;
    }

    @media screen and (min-width: 1000px) {
        .contact-info span {
            flex-direction: row;
            justify-content: center;
            margin-bottom: 30px;
        }
        .position {
            width: 30%;
            text-align: right;
        }
        .line-deco {
            width: 15vw;
        }
        .email {
            width: 30%;
            text-align: left;
        }
    }
</style>