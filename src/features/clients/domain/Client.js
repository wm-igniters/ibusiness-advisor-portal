/**
 * @typedef {object} Client
 * @property {string} id
 * @property {string} title
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} location
 * @property {number} clientSince
 * @property {{ label: string, level: number, scale: number }} riskProfile
 * @property {Date | null} nextMeetingAt
 * @property {{ completedOn: Date, isCurrent: boolean }} factFind
 * @property {import('./wealth').Holdings} holdings
 * @property {import('./portfolioHealth').Portfolio} portfolio
 * @property {{ score: number, change: number, periodDays: number, attrition: 'low' | 'medium' | 'high', signals: { id: string, effect: 'positive' | 'negative', text: string }[] }} engagement
 */

/** @returns {Readonly<Client>} */
export function createClient(props) {
  if (!props.id) throw new Error('Client needs an id')
  if (!props.lastName) throw new Error('Client needs a last name')
  const { level, scale } = props.riskProfile
  if (level < 1 || level > scale) throw new Error(`Risk level must be between 1 and ${scale}`)
  return Object.freeze({ ...props })
}

export const fullName = (client) => `${client.firstName} ${client.lastName}`
export const formalName = (client) => `${client.title} ${fullName(client)}`
export const initials = (client) => `${client.firstName[0]}${client.lastName[0]}`
export const riskLabel = ({ riskProfile: { label, level, scale } }) => `${label} (${level}/${scale})`
