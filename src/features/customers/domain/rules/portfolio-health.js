import { taxYearLabel } from './tax-year'

export const DRIFT_TOLERANCE = 3
export const CONCENTRATION_LIMIT = 60

/**
 * @typedef {object} Portfolio
 * @property {number} drift percentage points from target
 * @property {number} largestHolding percent of portfolio
 * @property {{ rate: number, inLineWithPeers: boolean }} charges
 * @property {{ limit: number, used: number }} isaAllowance current tax year
 * @property {string | null} esgPreference
 */

/** Facts only; the wording belongs to the ui layer. */
export function assessPortfolioHealth({ portfolio, factFind }, today) {
  const { drift, largestHolding, charges, isaAllowance, esgPreference } = portfolio
  const isaRemaining = isaAllowance.limit - isaAllowance.used

  const checks = [
    { id: 'drift', ok: drift <= DRIFT_TOLERANCE, value: drift },
    { id: 'concentration', ok: largestHolding < CONCENTRATION_LIMIT, value: largestHolding },
    { id: 'charges', ok: charges.inLineWithPeers, value: charges.rate },
    { id: 'isa', ok: isaRemaining === 0, value: isaRemaining, taxYear: taxYearLabel(today) },
    { id: 'factFind', ok: factFind.isCurrent, value: factFind.completedOn },
    { id: 'esg', ok: true, value: esgPreference },
  ]

  return { checks, reviewCount: checks.filter((check) => !check.ok).length }
}
