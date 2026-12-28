import { useTranslation } from 'react-i18next'
import { Link, useOutletContext } from 'react-router'
import { ButtonLink } from '@/shared/components/common/ButtonLink'
import { Tabs } from '@/shared/components/common/Tabs'
import { useFormatters } from '@/shared/hooks/useFormatters'
import { formalName, fullName, initials, riskLabel } from '../../domain/entities/customer'
import { EngagementCard } from '../components/EngagementCard'
import { KeyFacts } from '../components/KeyFacts'
import { PortfolioHealthCard } from '../components/PortfolioHealthCard'
import { WealthCard } from '../components/WealthCard'
import styles from './CustomerSummaryPage.module.css'

export function CustomerSummaryPage() {
  const { t } = useTranslation(['customers', 'common'])
  const { formatCurrency, formatDate, formatDateTime } = useFormatters()
  /** @type {import('../../application/dto/customer-summary').CustomerSummary} */
  const { customer, wealth, health } = useOutletContext()

  const facts = [
    { label: t('facts.assetsUnderAdvice'), value: formatCurrency(customer.holdings.investments) },
    { label: t('facts.attitudeToRisk'), value: riskLabel(customer) },
    { label: t('facts.factFind'), value: formatDate(customer.factFind.completedOn) },
    {
      label: t('facts.nextMeeting'),
      value: customer.nextMeetingAt ? formatDateTime(customer.nextMeetingAt) : t('facts.noMeeting'),
    },
  ]

  const notBuilt = <p className={styles.empty}>{t('common:notBuilt')}</p>
  const tabs = [
    {
      id: 'overview',
      label: t('tabs.overview'),
      content: (
        <div className={styles.cards}>
          <WealthCard holdings={customer.holdings} wealth={wealth} />
          <EngagementCard engagement={customer.engagement} />
          <PortfolioHealthCard health={health} />
        </div>
      ),
    },
    { id: 'illustrations', label: t('tabs.illustrations'), content: notBuilt },
    { id: 'documents', label: t('tabs.documents'), content: notBuilt },
  ]

  return (
    <main>
      <nav className={styles.breadcrumb} aria-label={t('breadcrumb')}>
        <Link to="/customers">{t('title')}</Link> / <span aria-current="page">{fullName(customer)}</span>
      </nav>
      <header className={styles.header}>
        <span className={styles.avatar} aria-hidden="true">{initials(customer)}</span>
        <div className={styles.identity}>
          <h1>{formalName(customer)}</h1>
          <p>
            {t('identity', { id: customer.id, location: customer.location, year: customer.customerSince })}
          </p>
        </div>
        <div className={styles.actions}>
          <ButtonLink to="salesforce">{t('menu.salesforce')}</ButtonLink>
          <ButtonLink to="new-illustration" variant="primary">{t('newIllustration')}</ButtonLink>
        </div>
      </header>
      <KeyFacts facts={facts} />
      <Tabs label={t('menu.summary')} tabs={tabs} />
    </main>
  )
}
