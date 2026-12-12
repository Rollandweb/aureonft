export const API = "http://localhost:5000";

const TOKEN_KEY = "aureon_token";
const USER_KEY = "aureon_user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getUser = () => {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
        return null;
    }
};

export const saveSession = (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
};

// fetch() with the login token attached. Sends you back to Sign In if it expired.
export async function authFetch(path, options = {}) {
    const headers = { ...(options.headers || {}), Authorization: `Bearer ${getToken()}` };

    if (options.body && !(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const res = await fetch(`${API}${path}`, { ...options, headers });

    if (res.status === 401) {
        clearSession();
        window.location.href = "/admin/login";
    }

    return res;
}
