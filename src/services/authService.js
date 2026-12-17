import api, {
  setAuthToken,
  setStoredUser,
  clearAuthSession,
  getStoredUser,
  getAuthToken,
} from "./api";

export const authService = {
  async login(credentials) {
    const res = await api.post("/auth/login", credentials, { skipAuth: true });
    const token = res?.token || res?.data?.token || "";
    const user = res?.user || res?.data?.user || null;
    if (token) setAuthToken(token);
    if (user) setStoredUser(user);
    return { token, user, raw: res };
  },

  async register(payload) {
    const res = await api.post("/auth/register", payload, { skipAuth: true });
    const token = res?.token || res?.data?.token || "";
    const user = res?.user || res?.data?.user || null;
    if (token) setAuthToken(token);
    if (user) setStoredUser(user);
    return { token, user, raw: res };
  },

  async forgotPassword(email) {
    return api.post("/auth/forgot-password", { email }, { skipAuth: true });
  },

  async resetPassword(payload) {
    return api.post("/auth/reset-password", payload, { skipAuth: true });
  },

  async getMe() {
    const res = await api.get("/auth/me");
    const user = res?.user || res?.data?.user || res?.data || res;
    if (user) setStoredUser(user);
    return user;
  },

  async updateProfile(profileData) {
    const res = await api.put("/auth/profile", profileData);
    const user = res?.user || res?.data?.user || res?.data || res;
    if (user) setStoredUser(user);
    return user;
  },

  async changePassword(passwordData) {
    return api.put("/auth/change-password", passwordData);
  },

  logout() {
    clearAuthSession();
  },

  getCurrentUser() {
    return getStoredUser();
  },

  isAuthenticated() {
    return Boolean(getAuthToken());
  },
};

export default authService;