import { NavLink } from 'react-router'
import { Icon } from '@/shared/ui/Icon'
import { clientMenuItems } from '../clientMenuItems'
import styles from './ClientMenu.module.css'

export function ClientMenu({ clientId }) {
  return (
    <nav className={styles.menu} aria-label="Client">
      {clientMenuItems.map(({ path, label, icon, isNew, external }) => (
        <NavLink key={label} to={path ? `/clients/${clientId}/${path}` : `/clients/${clientId}`} end className={styles.item}>
          {icon && <Icon name={icon} size={16} />}
          {label}
          {isNew && <span className={styles.badge}>New</span>}
          {external && <span className={styles.external}><Icon name="external" size={14} /></span>}
        </NavLink>
      ))}
    </nav>
  )
}
