import { formatCurrency } from '@/shared/lib/format'
import { Card } from '@/shared/ui/Card'
import styles from './WealthCard.module.css'

const assetRows = [
  { key: 'investments', label: 'Investments' },
  { key: 'pensions', label: 'Pensions' },
  { key: 'cash', label: 'Cash' },
]

export function WealthCard({ holdings, wealth }) {
  const rows = [
    ...assetRows.map(({ key, label }) => ({ key, label, amount: holdings[key] })),
    { key: 'liabilities', label: 'Liabilities', amount: -holdings.liabilities },
    { key: 'protection', label: 'Protection cover', amount: holdings.protectionCover },
  ]

  return (
    <Card title="Total wealth">
      <p className={styles.total}>{formatCurrency(wealth.net)}</p>
      <p className={styles.note}>net of {formatCurrency(holdings.liabilities)} liabilities</p>
      <div className={styles.bar} aria-hidden="true">
        {assetRows.map(({ key }) => (
          <span key={key} className={styles[key]} style={{ flexGrow: holdings[key] }} />
        ))}
      </div>
      <dl className={styles.rows}>
        {rows.map(({ key, label, amount }) => (
          <div key={key}>
            <dt><span className={`${styles.swatch} ${styles[key]}`} />{label}</dt>
            <dd>{formatCurrency(amount)}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
