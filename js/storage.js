// VibeStudio - Safe Local Storage Wrapper to prevent CORS or privacy mode failures

const memoryStore = {};

export const safeStorage = {
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("localStorage.getItem blocked/unavailable, using memory fallback:", e);
      return memoryStore[key] !== undefined ? memoryStore[key] : null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("localStorage.setItem blocked/unavailable, using memory fallback:", e);
      memoryStore[key] = String(value);
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn("localStorage.removeItem blocked/unavailable, using memory fallback:", e);
      delete memoryStore[key];
    }
  }
};
