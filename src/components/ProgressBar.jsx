import styles from './ProgressBar.module.css'

export default function ProgressBar({ actual, total }) {
  const pct = total > 0 ? Math.round((actual / total) * 100) : 0

  return (
    <div className={styles.wrapper} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
      <span className={styles.label}>{pct}%</span>
    </div>
  )
}
