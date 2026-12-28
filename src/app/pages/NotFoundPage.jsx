import { useTranslation } from 'react-i18next'
import { MessagePage } from '@/shared/components/feedback/MessagePage'

export function NotFoundPage() {
  const { t } = useTranslation('common')
  return <MessagePage title={t('pages.notFound.title')} message={t('pages.notFound.message')} />
}
