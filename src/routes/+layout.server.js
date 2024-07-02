
export async function load({ cookies }) {
    const sessionId = cookies.get('sessionId');
    if (sessionId) {
        const session = true;
        return {
            session: await session
        };
    }
    else {
        const session = false;
        return {
            session: await session
        };
    }
}