import { supabase } from "$lib/supabaseClient.js";
import { redirect, fail } from "@sveltejs/kit";
import { createSession } from '$lib/store/sessionStore.js';

import bcrypt from "bcrypt";

let resetId;

// Runs on page load
export async function load({ url }) {

    // Retrieve uuid from GET request in url for query
    resetId = url.searchParams.get('id');
    // if (resetId == null) { throw redirect(303, '/') }

    const { data, error } = await supabase.from('users').select('pass').eq('uuid', resetId);
    if (error) { return error; }
    // if (data.length < 1) { throw redirect(303, '/'); }
}

export const actions = {

    // When user submits password reset form
    password_reset: async ({ request, cookies }) => {
        const formData = await request.formData();
        const pw_first = formData.get('input-new-password');
        const pw_second = formData.get('confirm-new-password');

        let id = cookies.get('sessionId');
        if (resetId != '') { id = resetId; }

        const data = await getSessionID(id);
        if (data == false) { throw redirect(303, '/'); }

        const email = data['users'][0]['email'];

        if (pw_first == '' && pw_second == '') {
            return fail(400, {empty_input: true})
        }
        if (pw_first != pw_second) {
            return fail(400, {do_not_match: true})
        }

        // Salting and hashing password via bcrypt library
        const saltRounds = 10;
        const passHash = bcrypt.hashSync(pw_first, saltRounds);

        // Create new UUID
        const new_id = await createSession(email, pw_first);
        
        // Update Supabase to reflect password and UUID change
        const { error:passError } = await supabase.from('users').update({ pass: passHash }).eq('uuid', id);
        const { error:uuidError } = await supabase.from('users').update({ uuid: new_id['id']}).eq('email', email);

        // Handle Supabase update errors
        if (passError || uuidError) {
            console.log(passError, uuidError)
            return { passError, uuidError };
        }
        return {success: true}
    }
}

async function getSessionID(id) {
    const { data, error } = await supabase.from('users')
    .select(`
        uuid, email
    `)
    .eq('uuid', id);

    if (error) {
        // console.error('Error fetching data', error);
        return false;
    }
    return {
        users: data ?? [],
    };
}

