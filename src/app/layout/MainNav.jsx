import { NavLink } from 'react-router'
import { Icon } from '@/shared/ui/Icon'
import { mainNavItems } from './mainNavItems'
import styles from './MainNav.module.css'

export function MainNav() {
  return (
    <nav className={styles.nav} aria-label="Main">
      <span className={styles.title}>Adviser Portal</span>
      {mainNavItems.map(({ to, label, end, hasMenu }) => (
        <NavLink key={to} to={to} end={end} className={styles.link}>
          {label}
          {hasMenu && <Icon name="chevron" size={11} />}
        </NavLink>
      ))}
    </nav>
  )
}
