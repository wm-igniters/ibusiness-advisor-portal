/**
 * @typedef {object} Holdings
 * @property {number} investments
 * @property {number} pensions
 * @property {number} cash
 * @property {number} liabilities positive amount owed
 * @property {number} protectionCover sum assured
 */

/** Protection cover pays out on a claim, so it never counts towards wealth. */
export function calculateWealth({ investments, pensions, cash, liabilities }) {
  const assets = investments + pensions + cash
  return { assets, net: assets - liabilities }
}
