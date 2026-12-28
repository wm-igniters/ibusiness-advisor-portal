import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/common/Card'
import { useFormatters } from '@/shared/hooks/useFormatters'
import styles from './WealthCard.module.css'

const assetKeys = ['investments', 'pensions', 'cash']

export function WealthCard({ holdings, wealth }) {
  const { t } = useTranslation('customers')
  const { formatCurrency } = useFormatters()
  const rows = [
    ...assetKeys.map((key) => ({ key, amount: holdings[key] })),
    { key: 'liabilities', amount: -holdings.liabilities },
    { key: 'protection', amount: holdings.protectionCover },
  ]

  return (
    <Card title={t('wealth.title')}>
      <p className={styles.total}>{formatCurrency(wealth.net)}</p>
      <p className={styles.note}>{t('wealth.netOf', { amount: formatCurrency(holdings.liabilities) })}</p>
      <div className={styles.bar} aria-hidden="true">
        {assetKeys.map((key) => (
          <span key={key} className={styles[key]} style={{ flexGrow: holdings[key] }} />
        ))}
      </div>
      <dl className={styles.rows}>
        {rows.map(({ key, amount }) => (
          <div key={key}>
            <dt><span className={`${styles.swatch} ${styles[key]}`} />{t(`wealth.${key}`)}</dt>
            <dd>{formatCurrency(amount)}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
