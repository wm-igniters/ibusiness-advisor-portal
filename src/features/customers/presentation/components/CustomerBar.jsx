import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '@/shared/components/common/Icon'
import { useFormatters } from '@/shared/hooks/useFormatters'
import { formalName, riskLabel } from '../../domain/entities/customer'
import styles from './CustomerBar.module.css'

export function CustomerBar({ customer }) {
  const { t } = useTranslation('customers')
  const { formatCurrency, formatDateTime } = useFormatters()
  const details = [
    customer.id,
    riskLabel(customer),
    formatCurrency(customer.holdings.investments),
    customer.nextMeetingAt && t('nextMeetingAt', { when: formatDateTime(customer.nextMeetingAt) }),
  ].filter(Boolean)

  return (
    <section className={styles.bar} aria-label={t('openClient')}>
      <div className={styles.inner}>
        <span className={styles.icon}><Icon name="person" size={14} /></span>
        <Link to={`/customers/${customer.id}`} className={styles.name}>{formalName(customer)}</Link>
        <span className={styles.details}>{details.join(' · ')}</span>
        <Link to="/customers" className={styles.close}>
          {t('closeClient')}
          <span><Icon name="close" size={12} /></span>
        </Link>
      </div>
    </section>
  )
}
