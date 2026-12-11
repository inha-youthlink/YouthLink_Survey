import { QUESTIONS } from '../data/questions';
import { score } from './scoring';
import type { Answer, Answers, QuestionIndex, ResultCode } from './types';

export type SurveyState =
  | { step: 'start' }
  | { step: 'question'; index: QuestionIndex; answers: Answers }
  | { step: 'result'; answers: Answers; result: ResultCode };

export type SurveyAction =
  | { type: 'START' }
  | { type: 'ANSWER'; index: QuestionIndex; choice: number }
  | { type: 'BACK' }
  | { type: 'RESTART' };

export const initialState: SurveyState = { step: 'start' };

const EMPTY_ANSWERS: Answers = [null, null, null, null, null, null];

export function surveyReducer(state: SurveyState, action: SurveyAction): SurveyState {
  switch (action.type) {
    case 'START':
      return state.step === 'start' ? { step: 'question', index: 0, answers: EMPTY_ANSWERS } : state;
    case 'ANSWER': {
      if (state.step !== 'question' || action.index !== state.index) return state;
      const choices = QUESTIONS[state.index].choices;
      if (!Number.isInteger(action.choice) || action.choice < 0 || action.choice >= choices.length) {
        return state;
      }
      const answers: [Answer, Answer, Answer, Answer, Answer, Answer] = [...state.answers];
      answers[state.index] = action.choice;
      if (state.index === 5) {
        const result = score(answers);
        return result === null ? state : { step: 'result', answers, result };
      }
      return { step: 'question', index: (state.index + 1) as QuestionIndex, answers };
    }
    case 'BACK':
      if (state.step !== 'question') return state;
      if (state.index === 0) return initialState;
      return { step: 'question', index: (state.index - 1) as QuestionIndex, answers: state.answers };
    case 'RESTART':
      return initialState;
  }
}
