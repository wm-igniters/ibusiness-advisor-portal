import { useTranslation } from 'react-i18next'
import { Outlet, useParams } from 'react-router'
import { Button } from '@/shared/components/common/Button'
import { MessagePage } from '@/shared/components/feedback/MessagePage'
import { PageLoader } from '@/shared/components/loaders/PageLoader'
import { CustomerNotFoundError } from '../../domain/repositories/customer-repository'
import { CustomerBar } from '../components/CustomerBar'
import { CustomerMenu } from '../components/CustomerMenu'
import { useCustomerSummary } from '../hooks/useCustomerSummary'
import styles from './CustomerWorkspace.module.css'

/** Frame around every page of one open customer: customer bar, side menu, content. */
export function CustomerWorkspace() {
  const { t } = useTranslation(['customers', 'common'])
  const { customerId } = useParams()
  const { data, error, isPending, refetch } = useCustomerSummary(customerId)

  if (isPending) return <PageLoader />

  // A failed background refresh keeps showing the data already loaded.
  if (!data) {
    if (error instanceof CustomerNotFoundError) {
      return <MessagePage title={t('couldNotOpen')} message={t('notFound', { id: customerId })} />
    }
    return (
      <MessagePage title={t('couldNotOpen')} message={t(`common:errors.${error.kind ?? 'unknown'}`)}>
        <Button onClick={() => refetch()}>{t('common:tryAgain')}</Button>
      </MessagePage>
    )
  }

  return (
    <>
      <CustomerBar customer={data.customer} />
      <div className={styles.columns}>
        <CustomerMenu />
        <div className={styles.content}>
          <Outlet context={data} />
        </div>
      </div>
    </>
  )
}
