import { useTranslation } from 'react-i18next'
import { Navigate, Outlet } from 'react-router'
import { AUTH_STATUS, useAuth } from '@/features/authentication'
import { hasPermission } from '@/security/permissions'
import { Button } from '@/shared/components/common/Button'
import { MessagePage } from '@/shared/components/feedback/MessagePage'
import { PageLoader } from '@/shared/components/loaders/PageLoader'
import { ROUTES } from '../constants/route.constants'
import { ForbiddenPage } from '../pages/ForbiddenPage'

/** Child routes render only for a signed-in user who holds the permission, if one is given. */
export function ProtectedRoute({ permission }) {
  const { t } = useTranslation('common')
  const { status, session, retry } = useAuth()

  switch (status) {
    case AUTH_STATUS.LOADING:
      return <PageLoader />
    case AUTH_STATUS.ERROR:
      return (
        <MessagePage title={t('pages.error.title')} message={t('errors.network')}>
          <Button onClick={() => retry()}>{t('tryAgain')}</Button>
        </MessagePage>
      )
    case AUTH_STATUS.EXPIRED:
      return <Navigate to={ROUTES.UNAUTHORIZED} replace />
    case AUTH_STATUS.ANONYMOUS:
      return <Navigate to={ROUTES.LOGIN} replace />
    default:
      return permission && !hasPermission(session, permission) ? <ForbiddenPage /> : <Outlet />
  }
}
