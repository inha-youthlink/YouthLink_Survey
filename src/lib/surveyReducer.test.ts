import { describe, expect, it } from 'vitest';
import { initialState, surveyReducer } from './surveyReducer';
import type { SurveyState } from './surveyReducer';
import type { Answers, QuestionIndex } from './types';

const EMPTY: Answers = [null, null, null, null, null, null];

function q(index: QuestionIndex, answers: Answers = EMPTY): SurveyState {
  return { step: 'question', index, answers };
}

describe('7. START', () => {
  it('start에서 Q1(index 0)과 빈 answers로 이동', () => {
    expect(surveyReducer(initialState, { type: 'START' })).toEqual(q(0));
  });
});

describe('8. ANSWER', () => {
  it('index 0..4는 다음 문항으로 이동하고 답을 기록', () => {
    let state: SurveyState = surveyReducer(initialState, { type: 'START' });
    for (let i = 0; i < 5; i++) {
      state = surveyReducer(state, { type: 'ANSWER', index: i as QuestionIndex, choice: 1 });
      expect(state.step).toBe('question');
      if (state.step === 'question') {
        expect(state.index).toBe(i + 1);
        expect(state.answers[i]).toBe(1);
      }
    }
  });

  it('index 5는 result로 이동하며 올바른 코드', () => {
    let state: SurveyState = initialState;
    state = surveyReducer(state, { type: 'START' });
    // Q1=B,Q2=A,Q3=B,Q4=A,Q5=B,Q6=B -> HN
    [1, 0, 1, 0, 1, 1].forEach((choice, i) => {
      state = surveyReducer(state, { type: 'ANSWER', index: i as QuestionIndex, choice });
    });
    expect(state).toEqual({ step: 'result', answers: [1, 0, 1, 0, 1, 1], result: 'HN' });
  });

  it('입력 state의 answers를 변경하지 않는다', () => {
    const state = q(0);
    surveyReducer(state, { type: 'ANSWER', index: 0, choice: 2 });
    expect(state).toEqual(q(0));
  });
});

describe('9. BACK', () => {
  it('index 0에서 start로', () => {
    expect(surveyReducer(q(0), { type: 'BACK' })).toEqual({ step: 'start' });
  });

  it('index>0에서 index-1, answers 유지', () => {
    const answers: Answers = [1, 2, null, null, null, null];
    expect(surveyReducer(q(2, answers), { type: 'BACK' })).toEqual(q(1, answers));
  });
});

describe('10. stale ANSWER', () => {
  it('index가 state.index와 다르면 무시 (참조 동일)', () => {
    const state = q(1, [0, null, null, null, null, null]);
    expect(surveyReducer(state, { type: 'ANSWER', index: 2, choice: 0 })).toBe(state);
    expect(surveyReducer(state, { type: 'ANSWER', index: 0, choice: 0 })).toBe(state);
  });
});

describe('11. 부적합 액션', () => {
  const result: SurveyState = { step: 'result', answers: [1, 0, 1, 0, 1, 1], result: 'HN' };

  it('start에서 ANSWER/BACK 무시', () => {
    expect(surveyReducer(initialState, { type: 'ANSWER', index: 0, choice: 0 })).toBe(initialState);
    expect(surveyReducer(initialState, { type: 'BACK' })).toBe(initialState);
  });

  it('result에서 ANSWER/BACK/START 무시', () => {
    expect(surveyReducer(result, { type: 'BACK' })).toBe(result);
    expect(surveyReducer(result, { type: 'ANSWER', index: 5, choice: 0 })).toBe(result);
    expect(surveyReducer(result, { type: 'START' })).toBe(result);
  });

  it('question에서 START 무시', () => {
    const state = q(2);
    expect(surveyReducer(state, { type: 'START' })).toBe(state);
  });

  it('범위 밖 choice 무시', () => {
    const q1 = q(0);
    expect(surveyReducer(q1, { type: 'ANSWER', index: 0, choice: 5 })).toBe(q1);
    expect(surveyReducer(q1, { type: 'ANSWER', index: 0, choice: -1 })).toBe(q1);
    expect(surveyReducer(q1, { type: 'ANSWER', index: 0, choice: 1.5 })).toBe(q1);
    const q4 = q(3);
    expect(surveyReducer(q4, { type: 'ANSWER', index: 3, choice: 2 })).toBe(q4);
  });
});

describe('12. RESTART', () => {
  it('어느 단계에서든 start로 돌아가고 answers를 버린다', () => {
    expect(surveyReducer(q(3, [1, 1, 1, null, null, null]), { type: 'RESTART' })).toEqual({ step: 'start' });
    expect(
      surveyReducer({ step: 'result', answers: [1, 0, 1, 0, 1, 1], result: 'HN' }, { type: 'RESTART' }),
    ).toEqual({ step: 'start' });
  });
});
