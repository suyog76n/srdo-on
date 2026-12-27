const KEY = "srdo_user";
export const setMember = (n) => localStorage.setItem(KEY, String(n || ""));
export const clearMember = () => localStorage.removeItem(KEY);
export const getMember = () => localStorage.getItem(KEY) || "";