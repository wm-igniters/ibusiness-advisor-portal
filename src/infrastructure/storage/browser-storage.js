/** localStorage that stays quiet when the browser blocks it. Not for tokens or client data. */
export const browserStorage = {
  get(key) {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value)
    } catch {
      // The value is a convenience; the app works without it.
    }
  },
}
