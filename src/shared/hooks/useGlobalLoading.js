import { useIsFetching, useIsMutating } from '@tanstack/react-query'

const isFirstLoad = (query) => query.state.status === 'pending'

/** True while data loads for the first time or is being saved. Background refreshes do not count. */
export function useGlobalLoading() {
  const fetching = useIsFetching({ predicate: isFirstLoad })
  const mutating = useIsMutating()
  return fetching + mutating > 0
}
