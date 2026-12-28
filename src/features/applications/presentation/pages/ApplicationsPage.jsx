import { useTranslation } from 'react-i18next'
import { NotBuiltPage } from '@/shared/components/feedback/NotBuiltPage'

export function ApplicationsPage() {
  const { t } = useTranslation('applications')
  return <NotBuiltPage title={t('title')} />
}
