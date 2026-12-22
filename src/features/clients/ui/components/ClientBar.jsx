import { Link } from 'react-router'
import { formatCurrency, formatDateTime } from '@/shared/lib/format'
import { Icon } from '@/shared/ui/Icon'
import { formalName, riskLabel } from '../../domain/Client'
import styles from './ClientBar.module.css'

export function ClientBar({ client }) {
  const details = [
    client.id,
    riskLabel(client),
    formatCurrency(client.holdings.investments),
    client.nextMeetingAt && `Next meeting ${formatDateTime(client.nextMeetingAt)}`,
  ].filter(Boolean)

  return (
    <section className={styles.bar} aria-label="Open client">
      <div className={styles.inner}>
        <span className={styles.icon}><Icon name="person" size={14} /></span>
        <Link to={`/clients/${client.id}`} className={styles.name}>{formalName(client)}</Link>
        <span className={styles.details}>{details.join(' · ')}</span>
        <Link to="/clients" className={styles.close}>
          Close client
          <span><Icon name="close" size={12} /></span>
        </Link>
      </div>
    </section>
  )
}
