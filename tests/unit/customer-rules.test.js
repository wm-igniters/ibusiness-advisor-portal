import { describe, expect, it } from 'vitest'
import { assessPortfolioHealth } from '@/features/customers/domain/rules/portfolio-health'
import { taxYearLabel } from '@/features/customers/domain/rules/tax-year'
import { calculateWealth } from '@/features/customers/domain/rules/wealth'

const healthy = {
  portfolio: {
    drift: 3,
    largestHolding: 59,
    charges: { rate: 1.5, inLineWithPeers: true },
    isaAllowance: { limit: 20_000, used: 20_000 },
    esgPreference: null,
  },
  factFind: { completedOn: new Date(2026, 11, 10), isCurrent: true },
}
const today = new Date(2026, 11, 21)
const failing = (customer) =>
  assessPortfolioHealth(customer, today).checks.filter((c) => !c.ok).map((c) => c.id)

describe('assessPortfolioHealth', () => {
  it('passes a portfolio at the edge of tolerance', () => {
    expect(assessPortfolioHealth(healthy, today).reviewCount).toBe(0)
  })

  it('flags drift, concentration, charges, unused ISA and an old fact-find', () => {
    const customer = {
      portfolio: {
        ...healthy.portfolio,
        drift: 3.1,
        largestHolding: 60,
        charges: { rate: 2, inLineWithPeers: false },
        isaAllowance: { limit: 20_000, used: 5_000 },
      },
      factFind: { ...healthy.factFind, isCurrent: false },
    }
    expect(failing(customer)).toEqual(['drift', 'concentration', 'charges', 'isa', 'factFind'])
  })
})

describe('taxYearLabel', () => {
  it('changes on 6 April', () => {
    expect(taxYearLabel(new Date(2027, 3, 5))).toBe('2026/27')
    expect(taxYearLabel(new Date(2027, 3, 6))).toBe('2027/28')
    expect(taxYearLabel(new Date(2099, 5, 1))).toBe('2099/00')
  })
})

describe('calculateWealth', () => {
  it('subtracts liabilities and ignores protection cover', () => {
    expect(
      calculateWealth({ investments: 248_500, pensions: 0, cash: 32_000, liabilities: 185_000, protectionCover: 250_000 }),
    ).toEqual({ assets: 280_500, net: 95_500 })
  })
})
