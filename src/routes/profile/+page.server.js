import { supabase } from '$lib/supabaseClient.js';
import { redirect } from '@sveltejs/kit';

export async function load({ cookies, url }) {

    // Get sessionID from browser cookie
    const sessionId = cookies.get('sessionId');

    // Authenticate user by fetching sessionID on Supabase that matches sessionID from cookie
    const { data: firstData, error: firstError } = await supabase.from('users').select(`
        userid, uuid, role, name
    `).eq('uuid', sessionId);
    if (firstError) {
        // console.error('Error fetching data', firstError);
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/login');
    }
    
    let user;

    // If user doesn't exist, then redirect to login page
    try {
        user = firstData[0]['userid'];   
    }   
    catch(err) {
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/login');
    }

    // Fetch current hours from Supabase to display
    const { data: secondData, error: secondError } = await supabase.from('hours').select(`
        uid, servicehours, leadershiphours, fellowshiphours
    `).eq('uid', user);
    if (secondError) { /*console.error('Error fetching data', secondError);*/ return secondError; }

    const isAdmin = firstData[0]['role'] == 'ADMINISTRATOR';
    const name = firstData[0]['name'];
    const first_name = name.substring(0, name.indexOf(' '));

    return { users: secondData ?? [], isAdmin: isAdmin, fName: first_name};
}   

// On logout, delete sessionID from browser cookie and redirect to homepage
export const actions = {
    logout: async ({ cookies }) => {
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/');
    }
}