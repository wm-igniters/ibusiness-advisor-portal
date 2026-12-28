import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/common/Card'
import styles from './EngagementCard.module.css'

const RADIUS = 33

export function EngagementCard({ engagement }) {
  const { t } = useTranslation('customers')
  const { score, change, periodDays, attrition, signals } = engagement

  return (
    <Card
      title={t('engagement.title')}
      aside={<span className={`${styles.attrition} ${styles[attrition]}`}>{t(`engagement.attrition.${attrition}`)}</span>}
    >
      <div className={styles.score}>
        <svg width="74" height="74" viewBox="0 0 74 74" aria-hidden="true">
          <circle cx="37" cy="37" r={RADIUS} className={styles.track} />
          <circle
            cx="37"
            cy="37"
            r={RADIUS}
            className={styles.value}
            pathLength="100"
            strokeDasharray={`${score} 100`}
            transform="rotate(-90 37 37)"
          />
          <text x="37" y="37" dy="0.36em" textAnchor="middle">{score}</text>
        </svg>
        <div>
          <strong>{score}/100</strong>
          <span>{change < 0 ? '▼' : '▲'} {t('engagement.change', { points: Math.abs(change), days: periodDays })}</span>
        </div>
      </div>
      <h3 className={styles.why}>{t('engagement.why')}</h3>
      <ul className={styles.signals}>
        {signals.map(({ id, effect, text }) => (
          <li key={id}>
            <span className={`${styles.sign} ${styles[effect]}`} role="img" aria-label={t(`engagement.${effect}`)}>
              {effect === 'positive' ? '+' : '−'}
            </span>
            {text}
          </li>
        ))}
      </ul>
    </Card>
  )
}
