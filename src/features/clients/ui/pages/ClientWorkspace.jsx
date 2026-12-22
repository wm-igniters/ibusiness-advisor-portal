import { Outlet, useParams } from 'react-router'
import { PlaceholderPage } from '@/shared/ui/PlaceholderPage'
import { ClientBar } from '../components/ClientBar'
import { ClientMenu } from '../components/ClientMenu'
import { useClientSummary } from '../hooks/useClientSummary'
import styles from './ClientWorkspace.module.css'

/** Frame around every page of one open client: client bar, side menu, content. */
export function ClientWorkspace() {
  const { clientId } = useParams()
  const { data, error, isPending } = useClientSummary(clientId)

  if (isPending) return <p className={styles.loading} role="status">Loading client…</p>
  if (error) return <PlaceholderPage title="Client could not be opened" message={error.message} />

  return (
    <>
      <ClientBar client={data.client} />
      <div className={styles.columns}>
        <ClientMenu clientId={clientId} />
        <div className={styles.content}>
          <Outlet context={data} />
        </div>
      </div>
    </>
  )
}
