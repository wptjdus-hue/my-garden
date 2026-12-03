# MY GARDEN · 마이 가든

> 나라는 정원, 나라는 정원사.

감정은 꽃으로, 소중한 기억은 나무로, 꿈은 씨앗으로 피어나는 나만의 정원.
기록할수록 천천히 자라고, 찾지 않아도 시들지 않으며, 누구와도 겨루지 않습니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # 단위 테스트 (vitest)
npm run lint
npx tsc --noEmit
npm run build
```

## 구조

- `app/` — 화면 조립 (`/` 첫 화면, `/garden` 나만의 정원)
- `components/garden/` — 정원 그림(SVG)과 정원 화면
- `hooks/` — 상태 · 시계
- `lib/` — 화면 없이 테스트하는 계산(성장 · 계절 · 배치 · 색), 문구(`brand.ts`)
- `docs/PLAN.md` — 기획과 단계, `docs/design.md` — 디자인 토큰

기술: Next.js · React · TypeScript · Tailwind CSS · (2단계부터) Supabase
