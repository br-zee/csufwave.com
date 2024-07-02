import { redirect } from '@sveltejs/kit';

const logOutprotectedRoutes = ['/profile', '/profile/options', '/profile/admin'];
const logInProtectedRoutes = ['/login'];

export const handle = async({event, request, resolve}) => {
    const sessionId = event.cookies.get('sessionId');
    if (!sessionId && logOutprotectedRoutes.includes(event.url.pathname)) {
        throw redirect(303, '/login')
    }
    else if (sessionId && logInProtectedRoutes.includes(event.url.pathname)) {
        throw redirect(303, '/profile');
    }

    // const query = event.url.searchParams.get('logout');
    // if (Boolean(query) == true) {
    //     // console.log('cookies deleted');
    //     await event.cookies.delete('sessionId', {path: '/'});
    // }

    return resolve(event);
}