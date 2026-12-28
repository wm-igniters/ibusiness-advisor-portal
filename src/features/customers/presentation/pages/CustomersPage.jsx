import { useTranslation } from 'react-i18next'
import { NotBuiltPage } from '@/shared/components/feedback/NotBuiltPage'

export function CustomersPage() {
  const { t } = useTranslation('customers')
  return <NotBuiltPage title={t('title')} />
}
