import { expect, it } from 'vitest'
import { createSampleCustomerApi } from '@/features/customers/infrastructure/api/sample-customer-api'
import { toCustomer } from '@/features/customers/infrastructure/mappers/customer.mapper'

it('turns API dates into local dates', async () => {
  const response = await createSampleCustomerApi().getById('4984049')
  const customer = toCustomer(response)
  expect(customer.factFind.completedOn).toEqual(new Date(2026, 11, 10))
  expect(customer.nextMeetingAt.getHours()).toBe(10)
  expect(toCustomer({ ...response, nextMeetingAt: null }).nextMeetingAt).toBeNull()
})
