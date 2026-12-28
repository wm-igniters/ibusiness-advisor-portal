// @vitest-environment jsdom
import { cleanup, fireEvent, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import i18n from '@/infrastructure/i18n/i18n.config'
import { renderApp } from '../render-app'

afterEach(async () => {
  cleanup()
  await i18n.changeLanguage('en')
})

it('opens on the customer summary', async () => {
  const router = await renderApp('/')
  expect(await screen.findByRole('heading', { name: 'Mr James Anderson' })).toBeTruthy()
  expect(router.state.location.pathname).toBe('/customers/4984049')
  expect(screen.getByText('£95,500')).toBeTruthy()
  expect(screen.getByText('1 to review')).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Client summary' }).getAttribute('aria-current')).toBe('page')
})

it('switches language and remembers it', async () => {
  await renderApp('/')
  fireEvent.change(await screen.findByRole('combobox', { name: 'Language' }), { target: { value: 'fr' } })
  expect(await screen.findByText('Patrimoine total')).toBeTruthy()
  expect(document.documentElement.lang).toBe('fr')
  expect(localStorage.getItem('language')).toBe('fr')
})

it('explains an unknown customer and an unknown address', async () => {
  await renderApp('/customers/999')
  expect(await screen.findByText('No client with reference 999.')).toBeTruthy()
  cleanup()
  await renderApp('/nowhere')
  expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeTruthy()
})

it('closes the client and goes to the client list', async () => {
  const router = await renderApp('/customers/4984049/tracking')
  fireEvent.click(await screen.findByRole('link', { name: 'Close client' }))
  expect(await screen.findByRole('heading', { name: 'Clients' })).toBeTruthy()
  expect(router.state.location.pathname).toBe('/customers')
})
