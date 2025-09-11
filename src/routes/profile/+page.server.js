import { supabase } from '$lib/supabaseClient.js';
import { redirect } from '@sveltejs/kit';

export async function load({ cookies, url }) {

    // Get sessionID from browser cookie
    const sessionId = cookies.get('sessionId');

    // Authenticate user by fetching sessionID on Supabase that matches sessionID from cookie
    const { data: firstData, error: firstError } = await supabase
        .from('users')
        .select(`userid, uuid, role, name`)
        .eq('uuid', sessionId);

    if (firstError) {
        // console.error('Error fetching data', firstError);
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/login');
    }
    
    let userId;

    // If user doesn't exist, then redirect to login page
    try {
        userId = firstData[0]['userid'];   
    }   
    catch(err) {
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/login');
    }

    // Get current term
    const { data: latestTerm, error: latestTermError } = await supabase.rpc('latest_term');
    if (latestTermError) console.error('Error fetching latest term', latestTermError);

    // Fetch current hours based on current term
    const { data: userHours, error: userHoursError } = await supabase
        .from('user_hours')
        .select(`servicehours, leadershiphours, fellowshiphours`)
        .eq('userid', userId)
        .eq('termid', latestTerm.termid);
    if (userHoursError) { /*console.error('Error fetching data', secondError);*/ return userHoursError; }

    const isAdmin = firstData[0]['role'] == 'ADMINISTRATOR';
    const name = firstData[0]['name'];
    const first_name = name.substring(0, name.indexOf(' '));

    const userData = {
        hours: userHours,
        termName: latestTerm.name,
        isAdmin,
        fName: first_name
    };

    return { user: userData ?? [] };
}

// On logout, delete sessionID from browser cookie and redirect to homepage
export const actions = {
    logout: async ({ cookies }) => {
        cookies.delete('sessionId', { path: '/'} );
        throw redirect(303, '/');
    }
}