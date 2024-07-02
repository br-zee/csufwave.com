import { supabase } from '$lib/supabaseClient.js';
import { redirect } from '@sveltejs/kit';

export async function load({ cookies, url }) {
    const sessionId = cookies.get('sessionId');

    const { data: firstData, error: firstError } = await supabase.from('users').select(`
        userid, uuid
    `).eq('uuid', sessionId);

    if (firstError) {
        // console.error('Error fetching data', firstError);
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/login');
    }

    const user = firstData[0]['userid'];   
    const { data: secondData, error: secondError } = await supabase.from('hours').select(`
        uid, servicehours, leadershiphours, fellowshiphours
    `).eq('uid', user);

    if (secondError) {
        // console.error('Error fetching data', secondError);
        return;
    }

    return {
        users: secondData ?? [],
    };
}   

export const actions = {
    logout: async ({ cookies }) => {
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/');
    }
}