import Button from '../components/Button';
import { CHARACTERS } from '../data/characters';
import { COPY } from '../data/copy';
import { RESULTS } from '../data/results';
import type { ResultCode } from '../lib/types';
import styles from './ResultScreen.module.css';

interface ResultScreenProps {
  result: ResultCode;
  onRestart: () => void;
}

export default function ResultScreen({ result, onRestart }: ResultScreenProps) {
  const type = RESULTS[result];
  return (
    <main className={styles.screen}>
      <header className={styles.head}>
        <p className={styles.heading}>{COPY.result.heading}</p>
        <img
          className={styles.character}
          src={CHARACTERS[result]}
          alt={`${type.name} 캐릭터`}
          width={512}
          height={512}
          decoding="async"
        />
        <h1 className={styles.name} tabIndex={-1}>
          {type.name}
        </h1>
        <span className={styles.code}>{type.code}</span>
      </header>

      <p className={styles.empathy}>{type.empathy}</p>

      <ul className={styles.chips}>
        {type.keywords.map((kw) => (
          <li key={kw} className={styles.chip}>
            #{kw}
          </li>
        ))}
      </ul>

      <section className={styles.policies}>
        <h2 className={styles.policiesTitle}>{COPY.result.policiesTitle}</h2>
        <ul className={styles.policyList}>
          {type.policies.map((p) => (
            <li key={p.name} className={styles.policy}>
              <span className={styles.policyName}>{p.name}</span>
              <span> — </span>
              <span className={styles.policyDesc}>{p.description}</span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{COPY.result.policyNote}</p>
      </section>

      <a className={styles.youthlink} href={COPY.links.youthlink}>
        <span className={styles.ylBrand}>
          Youth<span className={styles.ylBrandAccent}>Link</span>
        </span>
        <span className={styles.ylText}>{COPY.result.youthlink}</span>
        <span className={styles.ylHint}>{COPY.result.youthlinkHint}</span>
        <span className={styles.ylCta}>
          {COPY.result.youthlinkCta}
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <footer className={styles.footer}>
        <p className={styles.disclaimer}>{COPY.result.disclaimer}</p>
        <Button block variant="secondary" onClick={onRestart}>
          {COPY.result.restart}
        </Button>
      </footer>
    </main>
  );
}
