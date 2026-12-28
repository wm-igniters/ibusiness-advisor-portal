/** Never log client names, account numbers or portfolio values. */
export const logger = {
  info: (message, context = {}) => console.info(message, context),
  warn: (message, context = {}) => console.warn(message, context),
  error: (message, context = {}) => console.error(message, context),
}
