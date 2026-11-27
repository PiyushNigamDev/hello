// Shared login-session helpers used by Login, ProtectedRoute and every dashboard.
// Employee sessions are stored per tab so Admin, Manager, and Staff tabs stay independent.

export const API_BASE = import.meta.env.DEV
  ? "https://vnex-india.onrender.com/api"
  : "https://vnex-india.onrender.com/api";

export const LOGIN_PATH = "/admin/login";

// employee type -> dashboard route (type 2 = Associate has its own login and dashboard)
export const dashboardByType = {
  1: "/admin/dashboard",
  3: "/manager/dashboard",
  4: "/staff/dashboard",
};

export const roleLabelByType = { 1: "Admin", 3: "Manager", 4: "Staff" };

const TOKEN_KEY = "token";
const TYPE_KEY = "userType";
const USER_KEY = "user";

export const saveSession = ({ token, employee }) => {
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(TYPE_KEY, String(employee.type));
  sessionStorage.setItem(USER_KEY, JSON.stringify(employee));
  [TOKEN_KEY, TYPE_KEY, USER_KEY].forEach((key) => localStorage.removeItem(key));
};

export const clearSession = () => {
  // also clears the old admin-only keys so nothing stale is left behind
  [TOKEN_KEY, TYPE_KEY, USER_KEY].forEach((key) => sessionStorage.removeItem(key));
  [TOKEN_KEY, TYPE_KEY, USER_KEY, "adminToken", "adminUser"].forEach((key) => localStorage.removeItem(key));
};

export const getToken = () => sessionStorage.getItem(TOKEN_KEY) || "";

export const getUserType = () => Number(sessionStorage.getItem(TYPE_KEY)) || null;

export const getUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
};

export const authHeader = () => ({ headers: { Authorization: `Bearer ${getToken()}` } });

// Reads the "exp" claim from the JWT so an old token is dropped before any request is made.
// This is only a convenience: the server still verifies every request.
export const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return payload.exp ? payload.exp * 1000 < Date.now() : false;
  } catch {
    return true;
  }
};
