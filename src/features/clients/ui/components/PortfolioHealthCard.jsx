import { formatCurrency, formatDate, formatPercent, isSameMonth } from '@/shared/lib/format'
import { Card } from '@/shared/ui/Card'
import { Icon } from '@/shared/ui/Icon'
import { CONCENTRATION_LIMIT, DRIFT_TOLERANCE } from '../../domain/portfolioHealth'
import styles from './PortfolioHealthCard.module.css'

const describe = {
  drift: ({ ok, value }) => ({
    label: 'Drift from target',
    detail: `${ok ? 'Within' : 'Outside'} tolerance (${DRIFT_TOLERANCE}%)`,
    display: formatPercent(value),
  }),
  concentration: ({ ok, value }) => ({
    label: 'Concentration',
    detail: ok
      ? `Largest holding below ${CONCENTRATION_LIMIT}%`
      : `Largest holding at or above ${CONCENTRATION_LIMIT}%`,
    display: formatPercent(value),
  }),
  charges: ({ ok, value }) => ({
    label: 'Charges vs peers',
    detail: ok ? 'In line with similar portfolios' : 'Out of line with similar portfolios',
    display: formatPercent(value),
  }),
  isa: ({ ok, value, taxYear }) => ({
    label: `ISA allowance ${taxYear}`,
    detail: ok ? 'Allowance fully used' : 'Unused allowance resets 6 April',
    display: `${formatCurrency(value)} left`,
  }),
  factFind: ({ ok, value }) => ({
    label: 'Fact-find',
    detail: ok ? 'Up to date' : 'Update due',
    display: isSameMonth(value, new Date()) ? 'This month' : formatDate(value),
  }),
  esg: ({ value }) => ({
    label: 'ESG preference',
    detail: value ? 'Preference recorded' : 'No preference recorded',
    display: value ?? 'None',
  }),
}

export function PortfolioHealthCard({ health }) {
  return (
    <Card
      title="Portfolio health check"
      aside={<span className={styles.count}>{health.reviewCount} to review</span>}
    >
      <ul className={styles.checks}>
        {health.checks.map((check) => {
          const { label, detail, display } = describe[check.id](check)
          return (
            <li key={check.id}>
              <span
                className={`${styles.status} ${check.ok ? styles.ok : styles.review}`}
                role="img"
                aria-label={check.ok ? 'OK' : 'To review'}
              >
                <Icon name={check.ok ? 'check' : 'warning'} size={12} />
              </span>
              <div>
                <strong>{label}</strong>
                <span>{detail}</span>
              </div>
              <b>{display}</b>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
