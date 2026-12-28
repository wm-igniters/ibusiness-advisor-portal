import { Outlet } from 'react-router'
import { APP_CONSTANTS } from '../constants/app.constants'
import styles from './AuthLayout.module.css'

/** For pages outside the portal: sign-in, session ended, maintenance. */
export function AuthLayout() {
  return (
    <div className={styles.layout}>
      <p className={styles.name}>{APP_CONSTANTS.APP_NAME}</p>
      <div className={styles.panel}><Outlet /></div>
    </div>
  )
}
