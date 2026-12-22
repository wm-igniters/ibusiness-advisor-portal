import { useQuery } from '@tanstack/react-query'
import { useDependencies } from '@/shared/di/dependencies'
import { ClientNotFoundError } from '../../domain/ClientRepository'

const clientKeys = {
  summary: (clientId) => ['clients', 'summary', clientId],
}

export function useClientSummary(clientId) {
  const { getClientSummary } = useDependencies()
  return useQuery({
    queryKey: clientKeys.summary(clientId),
    queryFn: () => getClientSummary({ clientId }),
    retry: (failures, error) => !(error instanceof ClientNotFoundError) && failures < 2,
  })
}
