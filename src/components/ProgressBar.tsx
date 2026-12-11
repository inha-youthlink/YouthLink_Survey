import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  return (
    <div
      className={styles.wrap}
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-valuetext={`${total}문항 중 ${current}번째`}
    >
      <div className={styles.track} aria-hidden="true">
        <div className={styles.fill} style={{ width: `${(current / total) * 100}%` }} />
      </div>
      <span className={styles.text}>
        {current} / {total}
      </span>
    </div>
  );
}
