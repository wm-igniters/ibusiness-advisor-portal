/** Cookie and header names are the common defaults. Match them to the BFF once it exists. */
export const CSRF = Object.freeze({
  COOKIE: 'XSRF-TOKEN',
  HEADER: 'X-XSRF-TOKEN',
})

const SAFE_METHODS = ['get', 'head', 'options']

export const isStateChanging = (method = 'get') => !SAFE_METHODS.includes(method.toLowerCase())

/** @returns {string | null} null when the BFF has not issued a token */
export function readCsrfToken(cookies = document.cookie) {
  const prefix = `${CSRF.COOKIE}=`
  const cookie = cookies.split('; ').find((entry) => entry.startsWith(prefix))
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null
}
