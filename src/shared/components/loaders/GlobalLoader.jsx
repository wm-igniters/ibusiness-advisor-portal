import { useGlobalLoading } from '../../hooks/useGlobalLoading'
import styles from './GlobalLoader.module.css'

/** Thin bar at the top of the window. Pages announce their own loading to screen readers. */
export function GlobalLoader() {
  const loading = useGlobalLoading()
  return loading ? <div className={styles.bar} aria-hidden="true" /> : null
}
