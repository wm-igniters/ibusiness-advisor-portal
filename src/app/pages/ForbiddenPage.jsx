import { useTranslation } from 'react-i18next'
import { MessagePage } from '@/shared/components/feedback/MessagePage'

export function ForbiddenPage() {
  const { t } = useTranslation('common')
  return <MessagePage title={t('pages.forbidden.title')} message={t('pages.forbidden.message')} />
}
