<script>
    let isActive = false;

    function menuPress() {
        if (isActive) { isActive = false; }
        else { isActive = true; }
    }
    
</script>

<div class="top">
    <div class="header">
        <p>logo goes here</p>
    </div>
    
    <!-- desktop navbar -->
    <div class="desktop-nav heading-text">
        <nav class="nav">
            <ul>               
                <li><a href="/">Home</a></li>
                <li class="dropdown">
                    <a href="/about">About<span class="material-symbols-outlined">arrow_drop_down</span></a>
                    <ul class="about-dropdown dropdown-content">
                        <li><a href="/">Who We Are</a></li>
                        <li><a href="/">Board Officers</a></li>
                        <li><a href="/">Club History</a></li>
                    </ul>
                </li>
                <li class="dropdown">
                    <a href="/">Tenants<span class="material-symbols-outlined">arrow_drop_down</span></a>
                    <ul class="tenants-dropdown dropdown-content">
                        <li><a href="/">Service</a></li>
                        <li><a href="/">Fellowship</a></li>
                        <li><a href="/">Leadership</a></li>
                        <li><a href="/">Philanthropy</a></li>
                    </ul>
                </li>
                <li><a href="/calendar">Calendar</a></li> 
                <li><a href="/contact">Contact</a></li> 
            </ul>
        </nav>
    </div>

    <!--mobile navbar-->
    <div class="mobile-nav heading-text">
        <button on:click={menuPress} class="nav dropdown mobile-dropdown" style="padding-top:5px;">
            <span style="font-size:3rem;" class="material-symbols-outlined">menu</span>

            {#if isActive}
            <ul class="dropdown-content heading-text">
                <li><a href="/">Home</a></li>
                <li><a href="/about">About<span class="material-symbols-outlined">arrow_drop_down</span></a></li>
                <div class="body-text">
                    <li><a href="/">Who We Are</a></li>
                    <li><a href="/">Board Officers</a></li>
                    <li><a href="/">Club History</a></li>
                </div>
                <li><a href="/">Tenants<span class="material-symbols-outlined">arrow_drop_down</span></a></li>
                <div class="body-text">
                    <li><a href="/">Service</a></li>
                    <li><a href="/">Fellowship</a></li>
                    <li><a href="/">Leadership</a></li>
                    <li><a href="/">Philanthropy</a></li>
                </div>
                <li><a href="/calendar">Calendar</a></li> 
                <li><a href="/contact">Contact</a></li> 
            </ul>
            {/if}
            
        </button>
    </div>
</div>


<style>
    button {
        background: inherit;
        border: none;
        cursor: pointer;
        width: 100%;
    }
    button:hover {
        background: rgba(141, 205, 207, 0.8);
    }
    button:active {
        background: rgba(141, 205, 207, 1)
    }
    .top {
        width: 100%;
    }
    .header {
        display: flex;
        justify-content: center;
        padding: 30px;
        background: rgba(141, 205, 207, 0.3);
    }
    .nav {
        display: flex;
        justify-content: center;
        width: 100%;
        height: 4rem;
        background: rgba(141, 205, 207, 0.6);
        border-top: 3px solid rgba(141, 205, 207, 0.7);
        border-bottom: 3px solid rgba(141, 205, 207, 0.7);
        /* border-bottom: 10px solid rgba(225 ,219, 205, 0.8); */
    }
    .desktop-nav {
        display: none;
    }
    .mobile-dropdown a {
        display: flex;
        justify-content: center;
    }
    .mobile-dropdown ul {
        margin-top: 38px;
        width: 80%;
    }
    .dropdown {
        padding-left: 10px;
        /* float: left; */
        overflow: hidden;
    }
    .dropdown-content {
        position: absolute;
        z-index: 1;
        margin: 3px 0;
    }
    .body-text {
        /* margin-left: 100px; */
        font-size: 0.9rem;
    }
    .dropdown-content a {
        float: none;
        text-decoration: none;
        text-align: left;
        background-color: rgba(178, 221, 222, 1);
        border-left: 2px solid rgba(80, 208, 212, 0.9);
        color: rgba(0, 0, 0, 0.5);
        max-width: 100%;
        padding-top: 10px;
        padding-bottom: 10px;
    }
    .dropdown-content a:hover {
        background: rgba(111, 207, 210, 0.9);
        color: inherit;
    }

    ul {
        list-style-type: none;
        margin: 0;
        padding: 0;
        padding-top: 18px;
        display: inline-block;
    }
    
    li {
        display: inline;
    }
    a:hover {
        color: rgba(100, 159, 162, 0.5);
    }
    a {
        text-shadow: 1px 1px 2px rgb(0,0,0, 0.2);
    }

    .material-symbols-outlined {
        font-size: 21px;
    }

    /*Small Tablet*/ 
    @media screen and (min-width: 620px) {

    }

    /*Large Tablet and Laptop*/
    @media screen and (min-width: 960px) {
        a {
            padding: 6px 20px;
        }
        .mobile-nav {
            display: none;
        }
        .desktop-nav {
            display: block;
        }
        .dropdown-content {
            display: none;
        }
        .dropdown-content a {
            display: block;
            background-color: rgba(136, 214, 216, 0.8);
            border-left: 2px solid rgba(80, 208, 212, 0.9);
            color: rgba(0, 0, 0, 0.5);
            font-size: 1.1rem;
        }
        .dropdown:hover .dropdown-content {
            display: block;
        }
        .tenants-dropdown {
            margin: 0 265px;
        }
        .about-dropdown a {
            margin: 0 120px;
        }
    }

    /*Desktop*/
    @media screen and (min-width: 1200px) {

    } 

</style>