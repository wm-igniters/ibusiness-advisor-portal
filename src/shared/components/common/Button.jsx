import styles from './ButtonLink.module.css'

export function Button({ variant = 'secondary', ...props }) {
  return <button type="button" className={`${styles.button} ${styles[variant]}`} {...props} />
}
