// UI 고정 문구 (PRD §5, §8, §10)
export const COPY = {
  start: {
    title: '나의 청년정책 유형은?',
    intro: '요즘 나의 고민으로 알아보는 청년정책 유형 테스트.\n나에게 필요한 지원을 찾아보세요!',
    meta: '6문항 · 약 30~45초 · 개인 정보 입력 없음',
    cta: '테스트 시작하기',
  },
  question: {
    guide: '현재 나와 가장 가까운 것 하나를 골라주세요',
    back: '이전',
  },
  result: {
    heading: '나의 청년정책 유형은?',
    policiesTitle: '이런 청년정책을 알아보세요',
    policyNote: '※ 탐색 분야 예시입니다. 실제 지원 여부는 정책별 신청 자격 및 모집 조건에 따라 달라요.',
    youthlink: 'YouthLink에서는 이런 청년정책을 내 상황에 맞게 찾아볼 수 있어요.',
    youthlinkHint: '프로필을 알려 주면 받을 수 있는 정책과 신청 방법을 대화로 안내해 드려요.',
    youthlinkCta: 'YouthLink 바로가기',
    disclaimer: '이 결과는 관심 분야를 알아보는 테스트이며 실제 지원 자격과는 다를 수 있어요.',
    restart: '다시 하기',
  },
  links: {
    // YouthLink 실제 서비스 주소 — 결과 화면 "YouthLink 바로가기"가 이 주소로 이동
    youthlink: 'http://3.38.99.249/',
  },
} as const;
