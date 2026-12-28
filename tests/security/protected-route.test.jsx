// @vitest-environment jsdom
import { act, cleanup, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { notifySessionExpired } from '@/infrastructure/http/session-expiry'
import { renderApp } from '../render-app'

afterEach(cleanup)

it('sends a visitor without a session to sign in', async () => {
  const router = await renderApp('/customers/4984049', {
    getSession: async () => null,
    signInUrl: '/bff/auth/login',
  })
  const link = await screen.findByRole('link', { name: 'Sign in' })
  expect(link.getAttribute('href')).toBe('/bff/auth/login')
  expect(router.state.location.pathname).toBe('/login')
})

it('refuses a page, and hides its menu entry, without the permission', async () => {
  await renderApp('/customers/4984049', {
    getSession: async () => ({ initials: 'TD', permissions: [] }),
  })
  expect(await screen.findByRole('heading', { name: 'Access denied' })).toBeTruthy()
  expect(screen.queryByRole('link', { name: 'Clients' })).toBeNull()
  expect(screen.queryByText('Mr James Anderson')).toBeNull()
})

it('leaves the portal once when the session ends', async () => {
  const router = await renderApp('/')
  await screen.findByRole('heading', { name: 'Mr James Anderson' })
  act(() => {
    notifySessionExpired()
    notifySessionExpired()
  })
  expect(await screen.findByRole('heading', { name: 'Your session has ended' })).toBeTruthy()
  expect(router.state.location.pathname).toBe('/unauthorized')
})

it('does not treat a first visit as an ended session', async () => {
  const router = await renderApp('/', { getSession: async () => null })
  await screen.findByRole('heading', { name: 'Sign in' })
  act(() => notifySessionExpired())
  expect(router.state.location.pathname).toBe('/login')
})
