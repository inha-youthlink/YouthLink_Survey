# YouthLink 청년정책 유형 테스트

"나의 청년정책 유형은?" — 6문항으로 10가지 유형 중 하나를 확인하는 모바일 웹 설문입니다.
백엔드 없는 정적 SPA(React + TypeScript + Vite)이며, 제품 기획은 [`docs/YouthLink_Survey_PRD.md`](docs/YouthLink_Survey_PRD.md)를 따릅니다.

## 실행

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버
npm test         # 단위 테스트 (콘텐츠 무결성 + 1,000개 응답 조합 전수 검사)
npm run typecheck
npm run build    # 테스트 + 타입체크 + 빌드 (dist/)
npm run preview  # 빌드 결과 미리보기
```

## 폴더 구조

```
src/
  data/       문구 전부 (questions.ts, results.ts, copy.ts)
  lib/        판정·상태 로직 (scoring.ts, surveyReducer.ts, types.ts) + 테스트
  screens/    시작 / 질문 / 결과 화면
  components/ 공통 UI 컴포넌트
```

## 문구 수정 방법

1. `src/data/` 안의 파일만 수정합니다.
   - 문항·선택지: `questions.ts` (선택지 순서와 `code`를 바꾸지 마세요)
   - 결과 유형 이름·공감 문구·키워드·정책: `results.ts` (키워드에는 `#`을 붙이지 않습니다)
   - 버튼·안내 등 고정 문구: `copy.ts`
2. `npm test`를 실행합니다.
3. 실패하면 한국어 메시지가 어느 문항/유형이 잘못됐는지 알려줍니다. 고친 뒤 다시 실행하세요.

`npm run build`는 테스트와 타입체크를 먼저 실행하므로, 오류가 있으면 Vercel 배포도 실패합니다.

`results.ts`의 일부 내용(HN 외 9개 유형의 이모지·키워드·정책 설명)은 초안이며 PRD §11 팀 검토 대상입니다.

## 결과 판정 규칙 (PRD §7)

- 관심 분야(첫 글자): Q1~Q3에서 가장 많이 선택한 분야. 세 답변이 모두 다르면 Q1의 분야.
- 지원 필요 시점(두 번째 글자): Q4~Q6에서 더 많이 선택한 쪽(N 또는 F).
- 두 결과를 합쳐 하나의 유형(예: `HN`)을 보여줍니다. 같은 응답은 항상 같은 결과입니다.
- 관심 분야 탐색용이며 실제 정책 지원 자격 판정이 아닙니다.

## Vercel 배포

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Analytics / Speed Insights는 사용하지 않습니다 (PRD §3.2: 통계 수집 제외).
