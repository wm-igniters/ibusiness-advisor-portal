import { useTranslation } from 'react-i18next'
import { NotBuiltPage } from '@/shared/components/feedback/NotBuiltPage'

export function ReportsPage() {
  const { t } = useTranslation('common')
  return <NotBuiltPage title={t('nav.reports')} />
}
