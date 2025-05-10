/*
* hooks.server.js
* Controls route redirects based on auth status
*/

import { redirect } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient.js';

const authRequiredRoutes = ['/profile', '/profile/admin'];       // Pages logged out user should not be able to access
const guestOnlyRoutes = ['/login'];                              // Pages logged in users should not be able to access
const adminOnlyRoutes = ['/profile/admin'];                      // Pages non-admins shouldn't be able to access


export const handle = async({event, request, resolve}) => {

    // Read sessionID stored in browser cookie
    const sessionId = event.cookies.get('sessionId');
    
    // if (sessionId != undefined) { 
    //     const data = await getSupabaseData(sessionId); 

    //     if (data.length < 1 && adminProtectedRoutes.includes(event.url.pathname)) {
    //         throw redirect(303, '/');       
    //     }
    // }

    // If user is logged in and tries to access protected pages, redirect to login
    if (!sessionId && authRequiredRoutes.includes(event.url.pathname)) {
        throw redirect(303, '/login')
    }
    // If user is logged out and tries to access protected pages, redirect to profile
    else if (sessionId && guestOnlyRoutes.includes(event.url.pathname)) {
        throw redirect(303, '/profile');
    }
    
    // const query = event.url.searchParams.get('logout');
    // if (Boolean(query) == true) {
    //     // console.log('cookies deleted');
    //     await event.cookies.delete('sessionId', {path: '/'});
    // }

    return resolve(event);
}

// Get sessionID from Supabase
export async function getSupabaseData(sessionId) {
    const {data, error} = await supabase.from('users').select('role').eq('uuid', sessionId);
    if (error) { return error; }
    return data;
}