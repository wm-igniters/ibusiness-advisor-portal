import { useQuery } from '@tanstack/react-query'
import { useDependencies } from '@/shared/hooks/useDependencies'
import { CUSTOMER_QUERY_KEYS } from '../../constants/customer.constants'

export function useCustomerSummary(customerId) {
  const { getCustomerSummary } = useDependencies()
  return useQuery({
    queryKey: CUSTOMER_QUERY_KEYS.DETAIL(customerId),
    queryFn: () => getCustomerSummary({ customerId }),
  })
}
