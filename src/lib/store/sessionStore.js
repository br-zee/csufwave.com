import { v4 as uuidv4 } from 'uuid';

export const createSession = (username, password) => {
    const session = {
        id: uuidv4(),
        username,
        password
    };
    return session;
};
