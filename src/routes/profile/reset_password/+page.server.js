import { supabase } from "$lib/supabaseClient.js";
import { redirect, fail } from "@sveltejs/kit";
import bcrypt from "bcrypt";

let resetId;

export async function load({ url }) {
    resetId = url.searchParams.get('id');
    if (resetId == null) { throw redirect(303, '/') }

    const { data, error } = await supabase.from('users').select('pass').eq('uuid', resetId);
    if (error) { return error; }
    if (data[0]['pass'] != '') { throw redirect(303, '/'); }

}

export const actions = {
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

        const saltRounds = 10;
        const passHash = bcrypt.hashSync(pw_first, saltRounds);
        
        const { error:passError } = await supabase.from('users').update({ pass: passHash }).eq('uuid', id);
        const { error:uuidError } = await supabase.from('users').update({ uuid: passHash }).eq('email', email);
        if (passError || uuidError) {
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

