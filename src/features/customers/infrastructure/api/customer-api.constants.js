/** Paths relative to /bff. */
export const CUSTOMER_API = Object.freeze({
  BASE: '/customers',
  DETAIL: (id) => `/customers/${encodeURIComponent(id)}`,
})
