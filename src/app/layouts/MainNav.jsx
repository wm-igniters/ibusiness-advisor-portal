import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'
import { useAuth } from '@/features/authentication'
import { hasPermission } from '@/security/permissions'
import { Icon } from '@/shared/components/common/Icon'
import { APP_CONSTANTS } from '../constants/app.constants'
import { mainNavItems } from '../router/routes'
import styles from './MainNav.module.css'

export function MainNav() {
  const { t } = useTranslation('common')
  const { session } = useAuth()
  const items = mainNavItems.filter(({ permission }) => !permission || hasPermission(session, permission))

  return (
    <nav className={styles.nav} aria-label={t('nav.main')}>
      <span className={styles.title}>{APP_CONSTANTS.APP_NAME}</span>
      {items.map(({ to, labelKey, end, hasMenu }) => (
        <NavLink key={to} to={to} end={end} className={styles.link}>
          {t(labelKey)}
          {hasMenu && <Icon name="chevron" size={11} />}
        </NavLink>
      ))}
    </nav>
  )
}
