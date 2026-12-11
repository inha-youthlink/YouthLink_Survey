import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions';
import { RESULTS } from '../data/results';
import { resolveCodes, score, scoreField, scoreTime } from './scoring';
import type { Answers, FieldCode, ResultCode } from './types';

const FIELDS: FieldCode[] = ['J', 'H', 'E', 'W', 'P'];

/** 문자열 'BABABB' (A=0, B=1, ...) 를 선택지 index 튜플로 변환 */
function letters(s: string): Answers {
  const idx = [...s].map((ch) => ch.charCodeAt(0) - 'A'.charCodeAt(0));
  return [idx[0] ?? null, idx[1] ?? null, idx[2] ?? null, idx[3] ?? null, idx[4] ?? null, idx[5] ?? null];
}

function allCombinations(): Answers[] {
  const out: Answers[] = [];
  for (let a = 0; a < 5; a++)
    for (let b = 0; b < 5; b++)
      for (let c = 0; c < 5; c++)
        for (let d = 0; d < 2; d++)
          for (let e = 0; e < 2; e++)
            for (let f = 0; f < 2; f++) out.push([a, b, c, d, e, f]);
  return out;
}

describe('1. 전수 조합', () => {
  const combos = allCombinations();
  const results = combos.map((answers) => score(answers, QUESTIONS));

  it('1,000개 조합이 모두 결과를 반환한다', () => {
    expect(combos).toHaveLength(1000);
    expect(results.every((r) => r !== null)).toBe(true);
  });

  it('모든 결과가 RESULTS에 존재하고 10가지 유형 모두에 도달한다', () => {
    const reached = new Set<ResultCode>();
    for (const r of results) {
      expect(r !== null && r in RESULTS, `RESULTS에 없는 코드: ${String(r)}`).toBe(true);
      if (r !== null) reached.add(r);
    }
    expect(reached.size, '도달 가능한 결과 유형이 10개가 아닙니다').toBe(10);
  });
});

describe('2. 동점 규칙', () => {
  it('Q1~Q3 분야가 모두 다르면 Q1의 분야를 따른다 (분야 60가지 x 시점 8가지)', () => {
    let count = 0;
    for (const answers of allCombinations()) {
      const codes = resolveCodes(answers);
      if (codes === null) throw new Error('resolveCodes가 null');
      const [a, b, c] = codes.field;
      if (new Set([a, b, c]).size !== 3) continue;
      count++;
      expect(score(answers)?.[0], `응답 ${answers.join(',')}`).toBe(a);
    }
    expect(count).toBe(60 * 8);
  });
});

describe('3. 손으로 도출한 기대값 (PRD §7 코드표)', () => {
  // Q1: A=J B=H C=E D=W E=P / Q2: A=H B=E C=W D=P E=J / Q3: A=E B=W C=P D=J E=H
  // Q4: A=N B=F / Q5: A=F B=N / Q6: A=N B=F
  const cases: [string, string, ResultCode][] = [
    ['Q1=B,Q2=A,Q3=B,Q4=A,Q5=B,Q6=B (H,H,W / N,N,F)', 'BABABB', 'HN'],
    ['Q1=A,Q2=B,Q3=C,Q4=B,Q5=A,Q6=A (J,E,P / F,F,N) 동점->Q1', 'ABCBAA', 'JF'],
    ['Q1=E,Q2=D,Q3=C,Q4=A,Q5=B,Q6=A (P,P,P / N,N,N)', 'EDCABA', 'PN'],
    ['Q1=C,Q2=B,Q3=A,Q4=B,Q5=A,Q6=B (E,E,E / F,F,F)', 'CBABAB', 'EF'],
    ['Q1=D,Q2=C,Q3=B,Q4=A,Q5=A,Q6=A (W,W,W / N,F,N)', 'DCBAAA', 'WN'],
    ['Q1=A,Q2=E,Q3=D,Q4=B,Q5=A,Q6=B (J,J,J / F,F,F)', 'AEDBAB', 'JF'],
    ['Q1=B,Q2=C,Q3=E,Q4=B,Q5=A,Q6=A (H,W,H / F,F,N)', 'BCEBAA', 'HF'],
    ['Q1=D,Q2=C,Q3=A,Q4=A,Q5=B,Q6=B (W,W,E / N,N,F)', 'DCAABB', 'WN'],
  ];
  it.each(cases)('%s -> %s', (_desc, input, expected) => {
    expect(score(letters(input))).toBe(expected);
  });

  it('J,H,E,W,P 동점/다수 규칙을 scoreField에서 직접 확인', () => {
    expect(scoreField(['J', 'H', 'H'])).toBe('H');
    expect(scoreField(['H', 'J', 'H'])).toBe('H');
    expect(scoreField(['E', 'W', 'P'])).toBe('E');
    expect(scoreTime(['N', 'F', 'N'])).toBe('N');
    expect(scoreTime(['F', 'N', 'F'])).toBe('F');
    expect(FIELDS).toHaveLength(5);
  });
});

describe('4. 결정성', () => {
  it('같은 입력은 항상 같은 결과', () => {
    const a = letters('BABABB');
    expect(score(a)).toBe(score(a));
    expect(score(letters('ABCBAA'))).toBe(score(letters('ABCBAA')));
  });
});

describe('5. 콘텐츠 무결성', () => {
  it('Q1~Q3은 5개 분야를 각각 정확히 1회씩 포함한다', () => {
    QUESTIONS.slice(0, 3).forEach((q, i) => {
      const codes = q.choices.map((c) => c.code).sort();
      expect(codes, `Q${i + 1}의 선택지 분야 코드가 J,H,E,W,P 각 1개씩이 아닙니다`).toEqual([...FIELDS].sort());
    });
  });

  it('Q4~Q6은 N과 F를 각각 정확히 1회씩 포함한다', () => {
    QUESTIONS.slice(3).forEach((q, i) => {
      const codes = q.choices.map((c) => c.code).sort();
      expect(codes, `Q${i + 4}의 선택지가 N, F 각 1개씩이 아닙니다`).toEqual(['F', 'N']);
    });
  });

  it('문항과 선택지 문구가 비어 있지 않다', () => {
    QUESTIONS.forEach((q, i) => {
      expect(q.text.trim(), `Q${i + 1} 질문 문구가 비어 있습니다`).not.toBe('');
      q.choices.forEach((c, j) => {
        expect(c.label.trim(), `Q${i + 1}의 ${j + 1}번째 선택지 문구가 비어 있습니다`).not.toBe('');
      });
    });
  });

  it('모든 결과 유형의 필드가 올바르다', () => {
    const entries = Object.entries(RESULTS);
    expect(entries).toHaveLength(10);
    for (const [key, r] of entries) {
      expect(r.code, `${key} 유형의 code가 키와 다릅니다`).toBe(key);
      expect(r.policies, `${key} 유형의 정책은 정확히 2개여야 합니다`).toHaveLength(2);
      expect(r.keywords.length, `${key} 유형의 키워드는 2~3개여야 합니다`).toBeGreaterThanOrEqual(2);
      expect(r.keywords.length, `${key} 유형의 키워드는 2~3개여야 합니다`).toBeLessThanOrEqual(3);
      const texts = [r.name, r.emoji, r.empathy, ...r.keywords, ...r.policies.flatMap((p) => [p.name, p.description])];
      for (const t of texts) {
        expect(t.trim(), `${key} 유형에 빈 문구가 있습니다`).not.toBe('');
      }
      for (const k of r.keywords) {
        expect(k.startsWith('#'), `${key} 유형 키워드 "${k}"에는 '#'을 붙이지 마세요 (화면에서 자동 부착)`).toBe(false);
      }
    }
  });
});

describe('6. resolveCodes', () => {
  it('미응답이면 null', () => {
    expect(resolveCodes([null, null, null, null, null, null])).toBeNull();
    expect(resolveCodes([0, 0, 0, 0, 0, null])).toBeNull();
    expect(score([0, 0, 0, 0, 0, null])).toBeNull();
  });

  it('범위 밖 index면 null', () => {
    expect(resolveCodes([5, 0, 0, 0, 0, 0])).toBeNull();
    expect(resolveCodes([0, 0, 0, 2, 0, 0])).toBeNull();
    expect(resolveCodes([-1, 0, 0, 0, 0, 0])).toBeNull();
    expect(resolveCodes([0.5, 0, 0, 0, 0, 0])).toBeNull();
  });

  it('유효하면 분야/시점 코드를 반환한다', () => {
    expect(resolveCodes(letters('BABABB'))).toEqual({ field: ['H', 'H', 'W'], time: ['N', 'N', 'F'] });
  });
});
