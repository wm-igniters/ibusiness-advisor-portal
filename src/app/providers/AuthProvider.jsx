import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { AUTH_QUERY_KEYS, AUTH_STATUS, AuthContext } from '@/features/authentication'
import { onSessionExpired } from '@/infrastructure/http/session-expiry'
import { useDependencies } from '@/shared/hooks/useDependencies'

const [SESSION] = AUTH_QUERY_KEYS.SESSION

function statusOf({ isPending, data, expired }) {
  if (isPending) return AUTH_STATUS.LOADING
  if (data) return AUTH_STATUS.AUTHENTICATED
  if (data === undefined) return AUTH_STATUS.ERROR
  return expired ? AUTH_STATUS.EXPIRED : AUTH_STATUS.ANONYMOUS
}

export function AuthProvider({ children }) {
  const { getSession, signInUrl } = useDependencies()
  const queryClient = useQueryClient()
  const [expired, setExpired] = useState(false)
  const { data, isPending, refetch } = useQuery({
    queryKey: AUTH_QUERY_KEYS.SESSION,
    queryFn: getSession,
    staleTime: Infinity,
  })

  useEffect(
    () =>
      onSessionExpired(() => {
        // Several requests can fail together, and a visitor who never signed in
        // also gets a 401. Only the first 401 of a live session ends it.
        if (!queryClient.getQueryData(AUTH_QUERY_KEYS.SESSION)) return
        setExpired(true)
        queryClient.setQueryData(AUTH_QUERY_KEYS.SESSION, null)
        queryClient.removeQueries({ predicate: ({ queryKey }) => queryKey[0] !== SESSION })
      }),
    [queryClient],
  )

  const auth = {
    status: statusOf({ isPending, data, expired }),
    session: data ?? null,
    signInUrl,
    retry: refetch,
  }

  return <AuthContext value={auth}>{children}</AuthContext>
}
