import { Link, useOutletContext } from 'react-router'
import { formatCurrency, formatDate, formatDateTime } from '@/shared/lib/format'
import { ButtonLink } from '@/shared/ui/ButtonLink'
import { Tabs } from '@/shared/ui/Tabs'
import { formalName, fullName, initials, riskLabel } from '../../domain/Client'
import { EngagementCard } from '../components/EngagementCard'
import { KeyFacts } from '../components/KeyFacts'
import { PortfolioHealthCard } from '../components/PortfolioHealthCard'
import { WealthCard } from '../components/WealthCard'
import styles from './ClientSummaryPage.module.css'

export function ClientSummaryPage() {
  const { client, wealth, health } = useOutletContext()

  const facts = [
    { label: 'Assets under advice', value: formatCurrency(client.holdings.investments) },
    { label: 'Attitude to risk', value: riskLabel(client) },
    { label: 'Fact-find', value: formatDate(client.factFind.completedOn) },
    {
      label: 'Next meeting',
      value: client.nextMeetingAt ? formatDateTime(client.nextMeetingAt) : 'None booked',
    },
  ]

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <div className={styles.cards}>
          <WealthCard holdings={client.holdings} wealth={wealth} />
          <EngagementCard engagement={client.engagement} />
          <PortfolioHealthCard health={health} />
        </div>
      ),
    },
    {
      id: 'illustrations',
      label: 'Illustrations & applications',
      content: <p className={styles.empty}>Illustrations and applications have not been built yet.</p>,
    },
    {
      id: 'documents',
      label: 'Documents',
      content: <p className={styles.empty}>Documents have not been built yet.</p>,
    },
  ]

  return (
    <main>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/clients">Clients</Link> / <span aria-current="page">{fullName(client)}</span>
      </nav>
      <header className={styles.header}>
        <span className={styles.avatar} aria-hidden="true">{initials(client)}</span>
        <div className={styles.identity}>
          <h1>{formalName(client)}</h1>
          <p>Client {client.id} · {client.location} · client since {client.clientSince}</p>
        </div>
        <div className={styles.actions}>
          <ButtonLink to="salesforce">Salesforce</ButtonLink>
          <ButtonLink to="new-illustration" variant="primary">New illustration</ButtonLink>
        </div>
      </header>
      <KeyFacts facts={facts} />
      <Tabs label="Client summary" tabs={tabs} />
    </main>
  )
}
