export type FieldCode = 'J' | 'H' | 'E' | 'W' | 'P';
export type TimeCode = 'N' | 'F';
export type ResultCode = `${FieldCode}${TimeCode}`;
export interface Choice<C> { readonly label: string; readonly code: C }
export interface FieldQuestion { readonly axis: 'field'; readonly text: string; readonly choices: readonly Choice<FieldCode>[] }
export interface TimeQuestion { readonly axis: 'time'; readonly text: string; readonly choices: readonly Choice<TimeCode>[] }
export type QuestionSet = readonly [FieldQuestion, FieldQuestion, FieldQuestion, TimeQuestion, TimeQuestion, TimeQuestion];
export type QuestionIndex = 0 | 1 | 2 | 3 | 4 | 5;
export type Answer = number | null; // 선택지 index
export type Answers = readonly [Answer, Answer, Answer, Answer, Answer, Answer];
export interface PolicyCategory { readonly name: string; readonly description: string }
export interface ResultType<K extends ResultCode = ResultCode> {
  readonly code: K;
  readonly name: string;
  readonly emoji: string;
  readonly empathy: string; // 1–2문장 (PRD §5.3)
  readonly keywords: readonly [string, string] | readonly [string, string, string]; // '#' 없이 저장, 렌더 시 부착
  readonly policies: readonly [PolicyCategory, PolicyCategory];
}
export type ResultTable = { readonly [K in ResultCode]: ResultType<K> };
