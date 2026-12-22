import styles from './PlaceholderPage.module.css'

export function PlaceholderPage({ title, message = 'This page has not been built yet.' }) {
  return (
    <main className={styles.page}>
      <h1>{title}</h1>
      <p>{message}</p>
    </main>
  )
}
