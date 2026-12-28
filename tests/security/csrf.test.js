// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { httpClient } from '@/infrastructure/http/axios-instance'
import { readCsrfToken } from '@/security/csrf'

const send = async (method) => {
  const adapter = vi.fn(async (config) => ({ status: 200, data: null, headers: {}, config }))
  await httpClient.request({ url: '/x', method, adapter })
  return adapter.mock.calls[0][0].headers
}

afterEach(() => {
  document.cookie = 'XSRF-TOKEN=; max-age=0'
})

it.each(['post', 'put', 'patch', 'delete'])('sends the token on %s', async (method) => {
  document.cookie = 'XSRF-TOKEN=abc%3D'
  expect((await send(method)).get('X-XSRF-TOKEN')).toBe('abc=')
})

it('does not send the token on get, or when there is none', async () => {
  expect((await send('post')).has('X-XSRF-TOKEN')).toBe(false)
  document.cookie = 'XSRF-TOKEN=abc'
  expect((await send('get')).has('X-XSRF-TOKEN')).toBe(false)
})

it('is not confused by a cookie with a similar name', () => {
  expect(readCsrfToken('MY-XSRF-TOKEN=no; XSRF-TOKEN=yes')).toBe('yes')
})
