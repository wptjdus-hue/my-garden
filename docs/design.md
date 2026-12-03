# 디자인

실사와 판타지 사이의 2D 동화책 일러스트. 유치한 게임이 아니라 차분하고 고급스럽게.

## 토큰 (값은 `app/globals.css` 의 `@theme` 한 곳에서만)

| 이름 | 쓰임 |
| --- | --- |
| `paper` · `cream` · `linen` · `beige` | 바탕, 카드, 경계선 (크림 베이지) |
| `sage` · `sage-deep` | 보조 강조 (세이지 그린) |
| `olive` · `olive-deep` | 주 버튼, 선택 상태 (올리브) |
| `blush` · `blush-deep` | 인용선, '곧' 표시 (연한 핑크) |
| `gold` | 씨앗·등불의 빛 |
| `ink` · `ink-soft` · `ink-faint` | 글자 3단계 |
| `font-serif` (고운바탕) | 제목, 기록 본문 |
| `font-sans` (고운돋움) | 나머지 글 |
| `.paper-card` | 반투명 종이 카드 (모서리 1.5rem) |

정원 그림 전용 색(하늘·땅·계절)은 `lib/palette.ts`, 감정별 꽃 색은 `lib/emotions.ts`.

## 정원 그림

- `components/garden/GardenScene.tsx` — 가로 1200 × 세로 720 SVG 한 장. 멀수록 작게(`lib/layout.ts`).
- 계절 4 × 빛 4(아침·한낮·해질녘·밤) 조합. 밤에는 온실과 등불이 켜진다.
- 움직임은 아주 작게(흔들림·꽃잎·빛). `prefers-reduced-motion` 이면 멈춘다.
- 모바일에서는 그림을 가로로 밀어 둘러본다.
