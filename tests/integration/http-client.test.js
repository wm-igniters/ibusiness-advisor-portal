// @vitest-environment jsdom
import { AxiosError } from 'axios'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { httpClient } from '@/infrastructure/http/axios-instance'
import { shouldRetry } from '@/infrastructure/http/error/error-handler'
import { onSessionExpired } from '@/infrastructure/http/session-expiry'

/** Answers every request with one status, the way a server would. */
function answerWith(status, data) {
  const adapter = vi.fn(async (config) => {
    const response = { status, data, headers: {}, config }
    if (status < 400) return response
    throw new AxiosError('failed', undefined, config, null, response)
  })
  httpClient.defaults.adapter = adapter
  return adapter
}

beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => {}))
afterEach(() => vi.restoreAllMocks())

describe('requests', () => {
  it('go to the BFF with a new correlation id each time', async () => {
    const adapter = answerWith(200)
    await httpClient.get('/customers')
    await httpClient.get('/customers')
    const [first, second] = adapter.mock.calls.map(([config]) => config)
    expect(first).toMatchObject({ baseURL: '/bff', timeout: 30_000, withCredentials: true })
    expect(first.headers.get('X-Request-ID')).toMatch(/^[\da-f-]{36}$/)
    expect(second.headers.get('X-Request-ID')).not.toBe(first.headers.get('X-Request-ID'))
  })
})

describe('failures', () => {
  it.each([
    [400, 'badRequest'],
    [401, 'unauthenticated'],
    [403, 'forbidden'],
    [404, 'notFound'],
    [409, 'conflict'],
    [422, 'validation'],
    [429, 'rateLimited'],
    [500, 'server'],
    [503, 'server'],
  ])('%i becomes %s', async (status, kind) => {
    answerWith(status, { field: 'email' })
    await expect(httpClient.get('/x')).rejects.toMatchObject({
      name: 'ApiError',
      kind,
      status,
      data: { field: 'email' },
      requestId: expect.any(String),
    })
  })

  it('without a response is a network error', async () => {
    httpClient.defaults.adapter = async (config) => {
      throw new AxiosError('offline', 'ERR_NETWORK', config)
    }
    await expect(httpClient.get('/x')).rejects.toMatchObject({ kind: 'network' })
  })

  it('announces an ended session on 401 only', async () => {
    const listener = vi.fn()
    const unsubscribe = onSessionExpired(listener)
    answerWith(403)
    await httpClient.get('/x').catch(() => {})
    expect(listener).not.toHaveBeenCalled()
    answerWith(401)
    await httpClient.get('/x').catch(() => {})
    expect(listener).toHaveBeenCalledOnce()
    unsubscribe()
  })

  it('are retried only when they may pass on their own, and at most twice', () => {
    expect(shouldRetry(0, { kind: 'network' })).toBe(true)
    expect(shouldRetry(1, { kind: 'server' })).toBe(true)
    expect(shouldRetry(2, { kind: 'server' })).toBe(false)
    expect(shouldRetry(0, { kind: 'forbidden' })).toBe(false)
  })
})
