import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useRouteError } from 'react-router'
import { trackError } from '@/infrastructure/monitoring/error-tracking'
import { ButtonLink } from '@/shared/components/common/ButtonLink'
import { MessagePage } from '@/shared/components/feedback/MessagePage'
import { ROUTES } from '../constants/route.constants'

/** Shown when a page throws while rendering. */
export function ErrorPage() {
  const { t } = useTranslation('common')
  const error = useRouteError()

  useEffect(() => trackError(error), [error])

  return (
    <MessagePage title={t('pages.error.title')} message={t('pages.error.message')}>
      <ButtonLink to={ROUTES.HOME} reloadDocument>{t('backToStart')}</ButtonLink>
    </MessagePage>
  )
}
