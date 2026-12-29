export function safeParse(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
export const getStoredUser = () => safeParse("users", null);
export const clearStoredUser = () => localStorage.removeItem("users");
