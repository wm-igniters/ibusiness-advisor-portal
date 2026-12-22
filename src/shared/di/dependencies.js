import { createContext, use } from 'react'

export const DependenciesContext = createContext(null)

/** Use cases wired in app/container.js. */
export function useDependencies() {
  const dependencies = use(DependenciesContext)
  if (!dependencies) throw new Error('useDependencies must be used inside <AppProviders>')
  return dependencies
}
