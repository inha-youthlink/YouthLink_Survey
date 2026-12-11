import styles from './ChoiceButton.module.css';

interface ChoiceButtonProps {
  marker: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export default function ChoiceButton({ marker, label, selected, onSelect }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      className={`${styles.choice} ${selected ? styles.selected : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className={styles.marker} aria-hidden="true">
        {marker}
      </span>
      <span className={styles.label}>{label}</span>
    </button>
  );
}
