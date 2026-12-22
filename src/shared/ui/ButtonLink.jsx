import { Link } from 'react-router'
import styles from './ButtonLink.module.css'

export function ButtonLink({ variant = 'secondary', ...props }) {
  return <Link className={`${styles.button} ${styles[variant]}`} {...props} />
}
