import { useTranslation } from 'react-i18next'
import { SignInLink } from '@/features/authentication'
import { MessagePage } from '@/shared/components/feedback/MessagePage'

export function UnauthorizedPage() {
  const { t } = useTranslation('common')
  return (
    <MessagePage title={t('pages.unauthorized.title')} message={t('pages.unauthorized.message')}>
      <SignInLink />
    </MessagePage>
  )
}
