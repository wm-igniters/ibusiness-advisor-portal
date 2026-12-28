import styles from './MessagePage.module.css'

/** A full page that holds only a message, with optional actions below it. */
export function MessagePage({ title, message, children }) {
  return (
    <main className={styles.page}>
      <h1>{title}</h1>
      {message && <p>{message}</p>}
      {children && <div className={styles.actions}>{children}</div>}
    </main>
  )
}
