import { useTranslation } from 'react-i18next'
import { MessagePage } from '@/shared/components/feedback/MessagePage'

export function MaintenancePage() {
  const { t } = useTranslation('common')
  return <MessagePage title={t('pages.maintenance.title')} message={t('pages.maintenance.message')} />
}
