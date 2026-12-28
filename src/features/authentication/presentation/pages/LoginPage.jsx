import { useTranslation } from 'react-i18next'
import { MessagePage } from '@/shared/components/feedback/MessagePage'
import { SignInLink } from '../components/SignInLink'

export function LoginPage() {
  const { t } = useTranslation('common')
  return (
    <MessagePage title={t('login.title')} message={t('login.message')}>
      <SignInLink />
    </MessagePage>
  )
}
