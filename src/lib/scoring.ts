import { QUESTIONS } from '../data/questions';
import type { Answers, FieldCode, QuestionSet, ResultCode, TimeCode } from './types';

/** 2회 이상 등장한 분야. 셋 다 다르면 Q1(첫 번째) 분야 (PRD §7). */
export function scoreField(codes: readonly [FieldCode, FieldCode, FieldCode]): FieldCode {
  const [a, b, c] = codes;
  if (b === c) return b;
  return a;
}

/** 다수결 (3개 중 동점 불가). */
export function scoreTime(codes: readonly [TimeCode, TimeCode, TimeCode]): TimeCode {
  const nCount = codes.filter((code) => code === 'N').length;
  return nCount >= 2 ? 'N' : 'F';
}

export function resolveCodes(
  answers: Answers,
  questions: QuestionSet = QUESTIONS,
): { field: readonly [FieldCode, FieldCode, FieldCode]; time: readonly [TimeCode, TimeCode, TimeCode] } | null {
  const f0 = questions[0].choices[answers[0] ?? -1]?.code;
  const f1 = questions[1].choices[answers[1] ?? -1]?.code;
  const f2 = questions[2].choices[answers[2] ?? -1]?.code;
  const t0 = questions[3].choices[answers[3] ?? -1]?.code;
  const t1 = questions[4].choices[answers[4] ?? -1]?.code;
  const t2 = questions[5].choices[answers[5] ?? -1]?.code;
  if (!f0 || !f1 || !f2 || !t0 || !t1 || !t2) return null;
  return { field: [f0, f1, f2], time: [t0, t1, t2] };
}

export function score(answers: Answers, questions: QuestionSet = QUESTIONS): ResultCode | null {
  const codes = resolveCodes(answers, questions);
  if (codes === null) return null;
  return `${scoreField(codes.field)}${scoreTime(codes.time)}`;
}
