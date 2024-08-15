// import { redirect } from '@sveltejs/kit';
// import { supabase } from '$lib/supabaseClient.js';

// const logOutprotectedRoutes = ['/profile', '/profile/admin'];
// const logInProtectedRoutes = ['/login'];
// const adminProtectedRoutes = ['/profile/admin'];


// export const handle = async({event, request, resolve}) => {
//     const sessionId = event.cookies.get('sessionId');
    
//     // if (sessionId != undefined) { 
//     //     const data = await getSupabaseData(sessionId); 

//     //     if (data.length < 1 && adminProtectedRoutes.includes(event.url.pathname)) {
//     //         throw redirect(303, '/');       
//     //     }
//     // }


//     if (!sessionId && logOutprotectedRoutes.includes(event.url.pathname)) {
//         throw redirect(303, '/login')
//     }
//     else if (sessionId && logInProtectedRoutes.includes(event.url.pathname)) {
//         throw redirect(303, '/profile');
//     }
    
//     // const query = event.url.searchParams.get('logout');
//     // if (Boolean(query) == true) {
//     //     // console.log('cookies deleted');
//     //     await event.cookies.delete('sessionId', {path: '/'});
//     // }

//     return resolve(event);
// }

// export async function getSupabaseData(sessionId) {
//     const {data, error} = await supabase.from('users').select('role').eq('uuid', sessionId);
//     if (error) { return error; }
//     return data;
// }