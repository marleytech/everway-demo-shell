const KEY = "px_demo_user_v1";

export function getDemoUser() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setDemoUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function clearDemoUser() {
  localStorage.removeItem(KEY);
}
