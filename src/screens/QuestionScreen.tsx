import { useEffect, useRef, useState } from 'react';
import Button from '../components/Button';
import ChoiceButton from '../components/ChoiceButton';
import ProgressBar from '../components/ProgressBar';
import { COPY } from '../data/copy';
import { QUESTIONS } from '../data/questions';
import type { Answers, QuestionIndex } from '../lib/types';
import styles from './QuestionScreen.module.css';

const FEEDBACK_MS = 150;
const MARKERS = ['A', 'B', 'C', 'D', 'E'];

interface QuestionScreenProps {
  index: QuestionIndex;
  answers: Answers;
  onAnswer: (choice: number) => void;
  onBack: () => void;
}

// 부모에서 key={index}로 마운트하므로 문항이 바뀌면 pending/타이머가 초기화된다.
export default function QuestionScreen({ index, answers, onAnswer, onBack }: QuestionScreenProps) {
  const question = QUESTIONS[index];
  const [pending, setPending] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  const clearTimer = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  const select = (choice: number) => {
    if (pending !== null) return;
    setPending(choice);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      onAnswer(choice);
    }, FEEDBACK_MS);
  };

  const back = () => {
    clearTimer();
    onBack();
  };

  const selected = pending ?? answers[index];

  return (
    <main className={styles.screen}>
      <ProgressBar current={index + 1} total={QUESTIONS.length} />
      <h1 className={styles.question} tabIndex={-1}>
        {question.text}
      </h1>
      <p className={styles.guide}>{COPY.question.guide}</p>
      <ul className={styles.choices}>
        {question.choices.map((choice, i) => (
          <li key={i}>
            <ChoiceButton
              marker={MARKERS[i] ?? String(i + 1)}
              label={choice.label}
              selected={selected === i}
              onSelect={() => select(i)}
            />
          </li>
        ))}
      </ul>
      <div className={styles.footer}>
        <Button variant="ghost" onClick={back}>
          ← {COPY.question.back}
        </Button>
      </div>
    </main>
  );
}
