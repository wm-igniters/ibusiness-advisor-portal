import { ApiError, ERROR_KINDS } from '@/infrastructure/http/error/api-error'

/** Sample data taken from the design. The meeting is always today at 10:00. */
function buildSampleCustomers(now = new Date()) {
  return [
    {
      id: '4984049',
      title: 'Mr',
      firstName: 'James',
      lastName: 'Anderson',
      location: 'Leeds',
      customerSince: 2019,
      riskProfile: { label: 'Balanced', level: 5, scale: 7 },
      nextMeetingAt: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10).toISOString(),
      factFind: { completedOn: '2026-12-10', isCurrent: true },
      holdings: {
        investments: 248_500,
        pensions: 0,
        cash: 32_000,
        liabilities: 185_000,
        protectionCover: 250_000,
      },
      portfolio: {
        drift: 1.8,
        largestHolding: 48,
        charges: { rate: 1.52, inLineWithPeers: true },
        isaAllowance: { limit: 20_000, used: 0 },
        esgPreference: null,
      },
      engagement: {
        score: 78,
        change: 6,
        periodDays: 90,
        attrition: 'low',
        signals: [
          { id: 'messages', effect: 'positive', text: 'Opened 3 portal messages this month' },
          { id: 'fact-find', effect: 'positive', text: 'Attended fact-find on 10 Dec' },
          { id: 'email', effect: 'negative', text: 'Email to address on record bounced' },
        ],
      },
    },
  ]
}

/** Answers like createCustomerApi, without a server. */
export function createSampleCustomerApi() {
  const customers = buildSampleCustomers()
  return {
    async getById(id) {
      const customer = customers.find((candidate) => candidate.id === id)
      if (!customer) throw new ApiError({ kind: ERROR_KINDS.NOT_FOUND, status: 404 })
      return customer
    },
  }
}
