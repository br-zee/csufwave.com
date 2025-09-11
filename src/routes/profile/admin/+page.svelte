<script>
    // import { enhance } from '$app/forms';
    export let form;
</script>


<div class="box">
    <form method="POST" action="?/start_new_term">
        <fieldset>
            <legend>New Term</legend>
            <label for="term-name">Term Name</label>
            <input type="term-name" id='term-name' name="term-name" required>
            <button type='submit'>Submit</button>
        </fieldset>
    </form>


    <!-- <form method="POST" action="?/submit_sheet_data" 
    use:enhance={({action}) => {
        return async ({ update }) => {
        update({ reset: false });
        };
    }}>
        <label for="sheet_id">Sheet Id</label>
        <input name="sheet_id" id="sheet_id">
        <button type="submit">Submit</button>
    </form>
    {#if form?.error}<div class="fail-to-match">Error reading sheet</div>{/if}
    {#if form?.sheet_exists}<div class="fail-to-match">Sheet has already been uploaded</div>{/if}
    {#if form?.sheet_uploaded}<div class="success">Sheet data has been uploaded</div>{/if}

    {#if form?.confirmation}
    <form method='POST' action='?/confirm'>
        <button type='submit'>Confirm</button>
    </form>
    {/if} -->
</div>


<style>
    .box {
        flex-direction: column;
        max-width: 500px;
        align-items: center;
        margin: auto;
        gap: 10px;
    }
    /* .fail-to-match, .success {
        text-align: center;
        padding: 5px 10px;
    }
    .fail-to-match {
        background: rgba(255, 70, 70, 0.6); 
    }
    .success {
        background: rgb(117, 255, 117);
    } */
</style>