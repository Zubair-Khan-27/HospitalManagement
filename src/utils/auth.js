export const saveAuth = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("username", data.username);
    localStorage.setItem("role", data.role);
};

export const getToken = () => {
    return localStorage.getItem("token");
};

export const getUsername = () => {
    return localStorage.getItem("username");
};

export const getRole = () => {
    return localStorage.getItem("role");
};

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    window.location.href = "/login";
};

export const isLoggedIn = () => {
    return !!localStorage.getItem("token");
};