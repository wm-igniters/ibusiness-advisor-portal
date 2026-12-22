import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DependenciesContext } from '@/shared/di/dependencies'

export function AppProviders({ dependencies, children }) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <DependenciesContext value={dependencies}>{children}</DependenciesContext>
    </QueryClientProvider>
  )
}
