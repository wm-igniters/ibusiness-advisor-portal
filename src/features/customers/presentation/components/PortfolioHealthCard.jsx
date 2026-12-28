import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/common/Card'
import { Icon } from '@/shared/components/common/Icon'
import { useFormatters } from '@/shared/hooks/useFormatters'
import { isSameMonth } from '@/shared/utils/format'
import { CONCENTRATION_LIMIT, DRIFT_TOLERANCE } from '../../domain/rules/portfolio-health'
import styles from './PortfolioHealthCard.module.css'

/** Wording for each check that the domain returns. */
function useDescribeCheck() {
  const { t } = useTranslation('customers')
  const { formatCurrency, formatDate, formatPercent } = useFormatters()

  const values = {
    drift: ({ value }) => formatPercent(value),
    concentration: ({ value }) => formatPercent(value),
    charges: ({ value }) => formatPercent(value),
    isa: ({ value }) => t('health.isa.left', { amount: formatCurrency(value) }),
    factFind: ({ value }) =>
      isSameMonth(value, new Date()) ? t('health.factFind.thisMonth') : formatDate(value),
    esg: ({ value }) => value ?? t('health.esg.none'),
  }
  const limits = {
    drift: formatPercent(DRIFT_TOLERANCE),
    concentration: formatPercent(CONCENTRATION_LIMIT),
  }
  const outcome = ({ id, ok, value }) => {
    if (id === 'esg') return value ? 'recorded' : 'notRecorded'
    return ok ? 'ok' : 'review'
  }

  return (check) => ({
    label: t(`health.${check.id}.label`, { taxYear: check.taxYear }),
    detail: t(`health.${check.id}.${outcome(check)}`, { limit: limits[check.id] }),
    display: values[check.id](check),
  })
}

export function PortfolioHealthCard({ health }) {
  const { t } = useTranslation('customers')
  const describe = useDescribeCheck()

  return (
    <Card
      title={t('health.title')}
      aside={<span className={styles.count}>{t('health.toReview', { number: health.reviewCount })}</span>}
    >
      <ul className={styles.checks}>
        {health.checks.map((check) => {
          const { label, detail, display } = describe(check)
          return (
            <li key={check.id}>
              <span
                className={`${styles.status} ${check.ok ? styles.ok : styles.review}`}
                role="img"
                aria-label={t(check.ok ? 'health.ok' : 'health.review')}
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
