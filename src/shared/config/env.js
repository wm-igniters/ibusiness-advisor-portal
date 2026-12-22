/** The only file that reads import.meta.env. Values come from .env.<environment>. */
const name = import.meta.env.VITE_APP_ENV

export const env = Object.freeze({
  name,
  isProd: name === 'prod',
})
