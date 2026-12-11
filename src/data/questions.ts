import type { QuestionSet } from '../lib/types';

// PRD §7 원문. 선택지 순서는 A–E / A–B 그대로 유지하세요 (코드는 화면에 노출되지 않음).
export const QUESTIONS = [
  {
    axis: 'field',
    text: '요즘 가장 신경 쓰이는 일은 무엇인가요?',
    choices: [
      { label: '앞으로 어떤 일을 하며 살아갈지 고민하는 것', code: 'J' },
      { label: '월세나 보증금, 독립할 공간을 마련하는 것', code: 'H' },
      { label: '공부하거나 새로운 역량을 쌓는 것', code: 'E' },
      { label: '생활비 부담을 줄이고 마음의 여유를 찾는 것', code: 'W' },
      { label: '청년들의 의견이 사회에 더 잘 반영되는 것', code: 'P' },
    ],
  },
  {
    axis: 'field',
    text: '내일 나에게 딱 맞는 지원이 생긴다면, 무엇이 가장 반가울까요?',
    choices: [
      { label: '주거비 부담을 덜어주는 지원', code: 'H' },
      { label: '관심 있는 분야를 배울 수 있는 교육 지원', code: 'E' },
      { label: '생활비나 문화생활, 마음 건강을 돕는 지원', code: 'W' },
      { label: '청년 활동에 참여하고 의견을 낼 수 있는 기회', code: 'P' },
      { label: '취업 준비나 일 경험을 돕는 지원', code: 'J' },
    ],
  },
  {
    axis: 'field',
    text: '올해가 끝날 때 가장 달라졌으면 하는 것은 무엇인가요?',
    choices: [
      { label: '새롭게 배운 지식이나 자신 있는 역량', code: 'E' },
      { label: '조금 더 여유롭고 건강해진 일상', code: 'W' },
      { label: '내가 관심 있는 사회 문제에 참여해 본 경험', code: 'P' },
      { label: '한 단계 더 구체화된 진로와 커리어', code: 'J' },
      { label: '더 안정적이고 편안해진 주거 환경', code: 'H' },
    ],
  },
  {
    axis: 'time',
    text: '지금 내게 더 필요한 도움은 어떤 쪽인가요?',
    choices: [
      { label: '이번 달이나 가까운 시기에 겪는 부담을 덜어주는 도움', code: 'N' },
      { label: '앞으로 몇 년간의 목표를 준비하도록 돕는 도움', code: 'F' },
    ],
  },
  {
    axis: 'time',
    text: '지원을 알아볼 때 더 마음이 가는 것은 무엇인가요?',
    choices: [
      { label: '당장 필요하지 않아도 미리 준비해 둘 수 있는 지원', code: 'F' },
      { label: '지금 겪고 있는 문제에 바로 활용할 수 있는 지원', code: 'N' },
    ],
  },
  {
    axis: 'time',
    text: '청년정책의 도움으로 가장 먼저 얻고 싶은 변화는 무엇인가요?',
    choices: [
      { label: '현재의 고민이나 부담이 조금 줄어드는 것', code: 'N' },
      { label: '앞으로 도전할 수 있는 선택지가 넓어지는 것', code: 'F' },
    ],
  },
] as const satisfies QuestionSet;
