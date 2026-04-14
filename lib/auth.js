import Cookies from 'js-cookie';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

export const saveAuth = (token, user) => {
    Cookies.set(TOKEN_KEY, token, { expires: 7 });
    Cookies.set(USER_KEY, JSON.stringify(user), { expires: 7 });
};

export const getToken = () => Cookies.get(TOKEN_KEY);
export const getUser = () => {
    const user = Cookies.get(USER_KEY);
    return user ? JSON.parse(user) : null;
};
export const clearAuth = () => {
    Cookies.remove(TOKEN_KEY);
    Cookies.remove(USER_KEY);
};
export const isAuthenticated = () => !!Cookies.get(TOKEN_KEY);