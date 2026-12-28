import { useTranslation } from 'react-i18next'
import { NavLink, useResolvedPath } from 'react-router'
import { Icon } from '@/shared/components/common/Icon'
import { customerMenuItems } from '../customer-menu-items'
import styles from './CustomerMenu.module.css'

export function CustomerMenu() {
  const { t } = useTranslation('customers')
  const { pathname: base } = useResolvedPath('')

  return (
    <nav className={styles.menu} aria-label={t('menu.label')}>
      {customerMenuItems.map(({ path, labelKey, icon, isNew, external }) => (
        <NavLink key={labelKey} to={path ? `${base}/${path}` : base} end className={styles.item}>
          {icon && <Icon name={icon} size={16} />}
          {t(labelKey)}
          {isNew && <span className={styles.badge}>{t('new')}</span>}
          {external && <span className={styles.external}><Icon name="external" size={14} /></span>}
        </NavLink>
      ))}
    </nav>
  )
}
