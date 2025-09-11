import { supabase } from '$lib/supabaseClient.js';
import { redirect } from '@sveltejs/kit';
import { browser } from '$app/environment';

export const actions = {
    submit_sheet_data: async ({ request, cookies }) => {
        const uid = cookies.get('sessionId');
        if (isValidUser(uid) == false) { throw redirect(303, '/'); }

        const formData = await request.formData();
        const sheet_id = formData.get('sheet_id');
        
        const {data, error} = await supabase.from('uploads').select('sheet_id').eq('sheet_id', sheet_id) 
        if (error) { return error; }
        if (data.length > 0) { return { sheet_exists: true }; }
        
        if (browser) { 
            const sheet_id = document.getElementById('sheet_id');
            // console.log(sheet_id);
         }

        // if (updateSupabase(sheet_idev uid)) { return { sheet_uploaded: true } };    
    },

    start_new_term: async ({ request, cookies }) => {
        const uid = cookies.get('sessionId');
        if (isValidUser(uid) == false) { throw redirect(303, '/'); }

        const formData = await request.formData();
        const termName = formData.get('term-name');

        const { error } = await supabase
            .from('terms')
            .insert({
                name: termName
            });
        
        if (error) return { success: false, error };
        return { success: true };
    }
}

async function isValidUser(uid) {
    const {data, error} = await supabase.from('users').select('role').eq('uuid', uid);
    if (error) { return error; }
    if (data[0]['role'] != null) { return true; }
    return false;
}

async function updateSupabase(sid, uid) {
    const {data, error} = await supabase.from('users').select('userid').eq('uuid', uid);
    const userid = data[0]['userid'];

    const {error:writeError} = await supabase.from('uploads').insert({ uid: userid, sheet_id: sid });
    if (writeError) { return writeError; }
    return true;
}