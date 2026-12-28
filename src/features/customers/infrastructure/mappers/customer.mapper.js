import { createCustomer } from '../../domain/entities/customer'

// A date without a time is a calendar day, so read it in local time.
const toDay = (isoDate) => new Date(`${isoDate}T00:00`)

/** API response to entity. The response shape is assumed; adjust it here for the real BFF. */
export function toCustomer(response) {
  return createCustomer({
    ...response,
    nextMeetingAt: response.nextMeetingAt ? new Date(response.nextMeetingAt) : null,
    factFind: { ...response.factFind, completedOn: toDay(response.factFind.completedOn) },
  })
}
