/**
 * @typedef {object} Customer
 * @property {string} id
 * @property {string} title
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} location
 * @property {number} customerSince
 * @property {{ label: string, level: number, scale: number }} riskProfile
 * @property {Date | null} nextMeetingAt
 * @property {{ completedOn: Date, isCurrent: boolean }} factFind
 * @property {import('../rules/wealth').Holdings} holdings
 * @property {import('../rules/portfolio-health').Portfolio} portfolio
 * @property {{ score: number, change: number, periodDays: number, attrition: 'low' | 'medium' | 'high', signals: { id: string, effect: 'positive' | 'negative', text: string }[] }} engagement
 */

/** @returns {Readonly<Customer>} */
export function createCustomer(props) {
  if (!props.id) throw new Error('Customer needs an id')
  if (!props.lastName) throw new Error('Customer needs a last name')
  const { level, scale } = props.riskProfile
  if (level < 1 || level > scale) throw new Error(`Risk level must be between 1 and ${scale}`)
  return Object.freeze({ ...props })
}

export const fullName = (customer) => `${customer.firstName} ${customer.lastName}`
export const formalName = (customer) => `${customer.title} ${fullName(customer)}`
export const initials = (customer) => `${customer.firstName[0]}${customer.lastName[0]}`
export const riskLabel = ({ riskProfile: { label, level, scale } }) => `${label} (${level}/${scale})`
