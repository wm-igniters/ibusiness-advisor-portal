import { useTranslation } from 'react-i18next'
import { useAuth } from '@/features/authentication'
import { LANGUAGES } from '@/infrastructure/i18n/i18n.config'
import { Icon } from '@/shared/components/common/Icon'
import { LanguageSelector } from '@/shared/components/common/LanguageSelector'
import { useFormatters } from '@/shared/hooks/useFormatters'
import styles from './TopBar.module.css'

export function TopBar() {
  const { t } = useTranslation('common')
  const { formatWeekdayDate } = useFormatters()
  const { session } = useAuth()

  return (
    <header className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo} aria-hidden="true">iB</span>
          <span>
            <strong>iBusiness</strong>
            <small>{t('workspace')}</small>
          </span>
        </div>
        <label className={styles.search}>
          <Icon name="search" size={14} />
          <input
            type="search"
            aria-label={t('search')}
            placeholder={t('search')}
          />
        </label>
        <span className={styles.date}>{formatWeekdayDate(new Date())}</span>
        <LanguageSelector languages={LANGUAGES} />
        <button type="button" className={styles.bell} aria-label={t('notifications')}>
          <Icon name="bell" size={20} />
        </button>
        <span className={styles.user} role="img" aria-label={t('signedInAs', { user: session.initials })}>
          {session.initials}
        </span>
      </div>
    </header>
  )
}
