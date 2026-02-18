import styles from './SkeletonGrid.module.css'

function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={`${styles.poster} skeleton`} />
      <div className={styles.info}>
        <div className={`${styles.skLine} ${styles.short} skeleton`} />
        <div className={`${styles.skLine} skeleton`} />
        <div className={`${styles.skLine} ${styles.medium} skeleton`} />
      </div>
    </div>
  )
}

export default function SkeletonGrid({ count = 10 }) {
  return (
    <div className={styles.grid} aria-label="Loading results" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
