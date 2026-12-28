import { useTranslation } from 'react-i18next'
import { ButtonLink } from '@/shared/components/common/ButtonLink'
import { useAuth } from '../hooks/useAuth'

/** Leaves the app: the BFF runs the sign-in and comes back with a session cookie. */
export function SignInLink() {
  const { t } = useTranslation('common')
  const { signInUrl } = useAuth()
  if (!signInUrl) return <span>{t('login.notConnected')}</span>
  return <ButtonLink to={signInUrl} reloadDocument variant="primary">{t('login.signIn')}</ButtonLink>
}
