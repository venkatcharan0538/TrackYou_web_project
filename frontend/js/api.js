const API = {
  token: () => localStorage.getItem("trackyou_token"),
  async request(path, options = {}) {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (API.token()) headers.Authorization = `Bearer ${API.token()}`;
    const response = await fetch(`/api${path}`, { ...options, headers });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "Something went wrong.");
    return data;
  },
  saveSession(data) { localStorage.setItem("trackyou_token", data.token); localStorage.setItem("trackyou_user", JSON.stringify(data.user)); },
  user() { try { return JSON.parse(localStorage.getItem("trackyou_user")); } catch { return null; } },
  logout() { localStorage.removeItem("trackyou_token"); localStorage.removeItem("trackyou_user"); location.href="/"; },
  requireLogin() { if (!API.token()) location.href="/login.html"; }
};
