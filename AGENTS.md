# MY GARDEN 작업 규칙

- 층을 지킵니다: `app/`(화면 조립) → `components/`(그림·화면 조각) → `hooks/`(상태·불러오기) → `lib/`(순수 계산, DB 함수).
- 계산은 `lib/*.ts` 순수 함수로 빼고 `*.test.ts` 로 테스트합니다.
- 색·모서리·글꼴은 `app/globals.css` 의 `@theme` 에서만 정의합니다. (`docs/design.md`)
- 서비스 이름과 문구는 `lib/brand.ts` 에 둡니다.
- 감정에 점수·좋고 나쁨 값을 두지 않습니다. 식물은 줄어들거나 시들지 않습니다. 순위를 만들지 않습니다.
- 감정·기억은 기본 비공개. 남에게는 `isPublic` 인 것만 보입니다.
- 비밀 키는 `.env.local` 에만. `NEXT_PUBLIC_` 변수에 서비스 키를 넣지 않습니다.
- 불러오는 중 · 결과 없음 · 오류 상태를 항상 만듭니다.
- 커밋 전: `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, 화면 확인. 확인 못 한 것은 `docs/PLAN.md` 에 ⏳ 로 적습니다.
- 화면 문구·주석·커밋 메시지는 한국어로 씁니다.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
