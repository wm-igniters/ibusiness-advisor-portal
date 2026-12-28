/**
 * What the summary screen needs, in one object.
 * @typedef {object} CustomerSummary
 * @property {import('../../domain/entities/customer').Customer} customer
 * @property {{ assets: number, net: number }} wealth
 * @property {ReturnType<typeof import('../../domain/rules/portfolio-health').assessPortfolioHealth>} health
 */

export {}
