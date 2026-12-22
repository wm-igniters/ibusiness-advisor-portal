import { formatWeekdayDate } from '@/shared/lib/format'
import { Icon } from '@/shared/ui/Icon'
import styles from './TopBar.module.css'

// Placeholder until sign-in exists.
const currentUser = { initials: 'TD' }

export function TopBar() {
  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">iB</span>
          <span>
            <strong>iBusiness</strong>
            <small>Adviser workspace</small>
          </span>
        </div>
        <label className={styles.search}>
          <Icon name="search" size={14} />
          <input
            type="search"
            aria-label="Search clients, plans or references"
            placeholder="Search clients, plans or references"
          />
        </label>
        <span className={styles.date}>{formatWeekdayDate(new Date())}</span>
        <button type="button" className={styles.bell} aria-label="Notifications">
          <Icon name="bell" size={20} />
        </button>
        <span className={styles.user} role="img" aria-label={`Signed in as ${currentUser.initials}`}>
          {currentUser.initials}
        </span>
      </div>
    </header>
  )
}
