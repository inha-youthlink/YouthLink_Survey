import type { CSSProperties } from 'react';
import Button from '../components/Button';
import { BANNER_CHARACTERS } from '../data/characters';
import { COPY } from '../data/copy';
import styles from './StartScreen.module.css';

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <main className={styles.screen}>
      <div className={styles.hero} aria-hidden="true">
        {BANNER_CHARACTERS.map((c, i) => (
          <span
            key={c.code}
            className={styles.slot}
            style={{ '--i': i } as CSSProperties}
          >
            <img className={styles.char} src={c.src} alt="" width={192} height={192} />
          </span>
        ))}
      </div>
      <h1 className={styles.title} tabIndex={-1}>
        {COPY.start.title}
      </h1>
      <p className={styles.intro}>{COPY.start.intro}</p>
      <p className={styles.meta}>{COPY.start.meta}</p>
      <Button block className={styles.cta} onClick={onStart}>
        {COPY.start.cta}
      </Button>
    </main>
  );
}
