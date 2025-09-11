<script>
    import { onMount } from "svelte";

    let gallery, iframe;
    let scroll = 0;

    // Scroll to next image in carousel
    function nextImg() {
        console.log(gallery.offsetWidth);
        scroll += gallery.offsetWidth;
        if (scroll >= gallery.scrollWidth-(gallery.offsetWidth/2)) { 
            gallery.scrollLeft -= gallery.scrollWidth;
            scroll = 0;
        }
        else { gallery.scrollLeft += gallery.offsetWidth; }
    }

    // Scroll to previous image in carousel
    function prevImg() {
        if (!(scroll - gallery.offsetWidth < 0)) { scroll -= gallery.offsetWidth; }
        gallery.scrollLeft -= gallery.offsetWidth;
    }    

    // When page loads, set the Youtube video height and width depending on the gallery size
    onMount(() => {
        gallery = document.querySelector('.carousel-gallery');
        try {
            iframe.width = gallery.offsetWidth;
            iframe.height = gallery.scrollHeight;
        }
        catch(err) {
            console.error(err);
        }
        setInterval(nextImg, 8000);
    })

</script>

<div class="box">

    <!-- Carousel -->
    <div class="carousel heading-text">
        <div class="carousel-gallery" bind:this={gallery}>

            <!-- <div class="gallery-item">
                <img src="/home/carousel/carousel.png" alt="carousel_img">
                <h1 class="description heading-text">Tabletops</h1>
            </div> -->

            <img src="/home/carousel/carousel.png" alt="carousel_img">

            <img src="/home/carousel/carousel3.png" alt="carousel_img">

            <div class="iframe-box">
                <iframe id="iframe" bind:this={iframe} src="https://www.youtube.com/embed/hczvQbkcWGk" title="Winter Recap 2023 | CSUF WAVE" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>

        </div> 
        <button id="prev_button" on:click={prevImg}>
            <div class="previous"><img src="/home/carousel/arrow.png" alt="previous_arrow"></div>
            <div class="prev-arrow-box"></div>
        </button>
        <button id="next_button" on:click={nextImg}>
            <div class="next"><img src="/home/carousel/arrow.png" alt="next_arrow"></div>
            <div class="next-arrow-box"></div>
        </button>
    </div>

    
    <div class="bottom-shore"></div>
    <div class="wave1"><img src="/home/carousel/wave_1.png" alt="wave1"></div>
    <div class="wave2"><img src="/home/carousel/wave_2.png" alt="wave2"></div>
    <div class="wave3"><img src="/home/carousel/wave_3.png" alt="wave3"></div>
</div>

<style> 
    /* .gallery-item {
        position: relative;
        min-width: 100%;
    }
    .description {
        width: 40%;
        height: 80px;
        bottom: 0;
        padding: 30px 30px 0 0;
        position: absolute;
        background: rgba(196,227,254,0.8);
        text-align: center;
        font-size: 2rem;
    } */
    .box {
        width: 100%;
        background: rgba(196,227,254,1);
        position: relative;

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

    .previous, .next {
        max-width: 100px;
        position: absolute;
        top: 20%;
    }
    .previous {   
        left: 0;
        transform: rotate(180deg);
        margin-left: 0px;
    }
    .next {
        right: 0;
        margin-right: 0px;        
    }
    .prev-arrow-box, .next-arrow-box {
        position: absolute;
        height: 100%;
        width: 65px;
        background: rgba(196,227,254,0.3);
        top: 0;
    }
    .prev-arrow-box {
        left: 0;
    }
    .prev-arrow-box:hover, .next-arrow-box:hover {
        background: rgba(196,227,254,0.4);
    }
    .next-arrow-box {
        right: 0;
    }
    
    .carousel {
        overflow: hidden;    
        position: relative;
        background: rgba(196,227,254,1);
        border: 20px inset rgba(68, 167, 250, 0.2);
        border-radius: 15px;
        max-height: 200px;
        max-width: 1000px;
    }
    .carousel button {
        cursor: pointer;
    }
    .carousel-gallery {
        display: flex;
        overflow: hidden;
        scroll-behavior: smooth;
    }
    .carousel-gallery img{
        width: 100%;
    }

    .bottom-shore {
        position: absolute;
        bottom: 0;
        width: 100%;
        height: 50px;
        background: #DFDBCF;
        border-top: 20px solid #CBC7B7;
        z-index: 2;
    }
    .wave1, .wave2, .wave3 {
        position: absolute;
        bottom: 20px;
        z-index: 1;
    }
    .wave1 img, .wave2 img, .wave3 img {
        width: 100%;
    }
    .wave1 {
        width: 190%;
        right: 10px;
    }
    .wave1 img {
        height: 100px;
    }
    .wave2 {
        width: 170%;
    }
    .wave2 img {
        height: 80px;
    }
    .wave3 {
        width: 150%;
        left: 30px;
    }
    .wave3 img {
        height: 70px;
    }


    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {
        .carousel {
            max-height: 300px;
        }
        .next, .previous {
            top: 40%;
        }
    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        .carousel {
            max-height: 600px;
        }
        .previous {   
            margin-left: 40px;
        }
        .next {
            margin-right: 40px;        
        }
        .prev-arrow-box, .next-arrow-box {
            width: 120px;
        }
        .wave1 img, .wave2 img, .wave3 img {
            width: 100%;
        }
        .wave1 {
            width: 210%;
            left: 0px;
        }
        .wave1 img {
            height: 110px;
        }
        .wave2 {
            width: 170%;
        }
        .wave2 img {
            height: 80px;
        }
        .wave3 {
            width: 150%;
            left: 30px;
        }
        .wave3 img {
            height: 90px;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1300px) {
        .carousel {
            max-height: 1500px;
        }
        .wave1 img, .wave2 img, .wave3 img {
            width: 100%;
        }
        .wave1 {
            width: 210%;
            right: 20px;
        }
        .wave1 img {
            height: 130px;
        }
        .wave2 {
            width: 170%;
        }
        .wave2 img {
            height: 100px;
        }
        .wave3 {
            width: 150%;
            left: 30px;
        }
        .wave3 img {
            height: 90px;
        }
    } 
</style>