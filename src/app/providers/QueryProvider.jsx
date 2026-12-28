import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { shouldRetry } from '@/infrastructure/http/error/error-handler'

export function QueryProvider({ children }) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: shouldRetry } } }),
  )
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
