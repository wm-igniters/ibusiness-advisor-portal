import styles from './Card.module.css'

export function Card({ title, aside, children }) {
  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h2>{title}</h2>
        {aside}
      </header>
      {children}
    </section>
  )
}
