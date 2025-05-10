<script>
    const d = new Date();
    const yr = d.getFullYear();
</script>

<span class="heading-text box" style="padding-top: 10px; text-align:center;"><h1>{yr}-{yr+1} WAVE Board</h1></span>

<div class="content">

    <div class="board-member"></div>
    <div class="board-member"></div>
    <div class="board-member"></div>
    <div class="board-member"></div>
    <div class="board-member"></div>
    <div class="board-member"></div>
    <div class="board-member"></div>
    <div class="board-member"></div>

</div>



<style>

.heading-text {
    font-size: 0.9rem;
}
.content {
    margin: auto;
    width: 80%;
    gap: 50px;
    /* justify-content: center; */
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    grid-row: auto;
}

.board-member {
    margin: 10px;
    background: black;
    width: 100%;
    height: 400px;
}



/*Small Tablet*/ 
@media screen and (min-width: 620px) {
    .heading-text {
        font-size: 22px;
    }
}

/*Large Tablet and Laptop*/
@media screen and (min-width: 960px) {
    
}

/*Desktop*/
@media screen and (min-width: 1200px) {
    
}
</style>
