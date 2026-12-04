# MY GARDEN 기획

> 나라는 정원, 나라는 정원사. 감정은 꽃, 소중한 기억은 나무, 꿈은 씨앗, 경험은 토양.

## 화면

| 화면 | 주소 | 단계 |
| --- | --- | --- |
| 첫 화면(정원 문 — 누르면 열리며 입장) | `/` | 1 ✅ |
| 나만의 정원 | `/garden` | 1 ✅ (예시 정원) |
| 가입 · 로그인 | `/login` | 2 |
| 마음 심기(감정 기록) | `/record` | 3 |
| 기억의 나무 · 씨앗 심기 | `/garden` 안의 시트 | 4 |
| 정원 산책(공개 정원 탐험) | `/explore` | 6 |
| 친구 정원 방문 | `/g/[id]` | 7 |
| 방명록 · 응원 · 씨앗 선물 | `/g/[id]` 안 | 8 |
| 마음의 도서관 | `/library` | 9 |
| 설정(공개 범위) | `/settings` | 2~ |

## 데이터 (Supabase, 3단계부터)

| 표 | 주요 칸 | 비고 |
| --- | --- | --- |
| `profiles` | id(=auth.users), nickname | |
| `gardens` | owner_id, name, is_public | 한 사람에 하나 |
| `plants` | garden_id, emotion, note, planted_at, tend_count, is_public | 감정 기록 = 식물 |
| `memory_trees` | garden_id, title, story, planted_at, is_public | |
| `seeds` | garden_id, dream, planted_at, is_public | |
| `friendships` | from_id, to_id, status | |
| `guestbook` | garden_id, author_id, body | |
| `gifts` | from_id, to_garden_id, kind(응원·씨앗) | |

- 모든 표에 RLS: 내 것은 내가, 남의 것은 `is_public = true` 인 것만 읽기.
- 감정에 점수·좋고 나쁨 값을 두지 않는다. 식물은 시간과 돌봄으로만 자라고 줄어들지 않는다.

## 단계

1. 디자인 · 나만의 정원 화면 (예시 데이터) ✅
2. 가입 · 로그인 (Supabase Auth, 이메일) ✅
3. 감정 기록 → 식물 생성 · 성장 (DB 저장)
4. 기억의 나무 · 씨앗
5. 날씨 · 계절 (지금은 계절·빛만 반영)
6. 공개 정원 탐험
7. 친구 · 방문
8. 방명록 · 응원 · 씨앗 선물
9. 마음의 도서관

## 1단계 확인

- ✅ `npm test` (성장·계절·배치·공개 범위 19개), `npm run lint`, `npx tsc --noEmit`, `npm run build`
- ✅ `npm run dev` 로 PC(1280) · 모바일(375) 폭 화면 확인, 계절·빛 바꾸기, 꽃·나무 눌러 이야기 보기
- ✅ 첫 화면 정원 문: 누르거나 터치하면 철문이 열리고 → 문 안으로 다가가며 → 빛이 덮였다 걷히며 정원으로 (PC 1280 · 모바일 375)
- ✅ 문 너머 정원을 크게·무성하게(들꽃 자리 lushSpots), 문 여는 소리(걸쇠·경첩·바람·종, Web Audio): 눌렀을 때 AudioContext running · 오실레이터 13개 생성 확인. 소리 켜기·끄기 단추
- ✅ 그림체 바꾸기(사용자가 준 그림 3장의 느낌을 참고해 SVG로 새로 그림, 그림 자체는 쓰지 않음): 맑은 아침 하늘·뭉게구름, 흐릿한 먼 사이프러스, 대리석 분수, 장미 아치, 길가·분수 둘레 꽃더미, 위쪽 드리운 가지와 앞쪽 흐릿한 빛망울. `npm test` 34개 · lint · tsc · build 통과, 첫 화면 PC(1280) · 모바일(375) · 문 열림 화면 확인
- ⏳ 새 그림체의 /garden 화면은 로그인이 필요해 아직 눈으로 확인 못 함 (이메일 가입 확인 뒤에)
- ⏳ 소리를 귀로 듣는 확인과 아이폰 무음 모드 확인은 사용자 기기에서
- ⏳ 실제 휴대폰 기기 확인은 배포 뒤에

## 2단계 확인

- ✅ `npm test` (입력 검사·오류 문구·next 주소 거르기 포함 34개), `npm run lint`, `npx tsc --noEmit`, `npm run build`
- ✅ 로그인 안 한 채 /garden → /login?next=%2Fgarden 으로 보냄 (proxy)
- ✅ 틀린 비밀번호 → "이메일이나 비밀번호가 맞지 않아요." 표시
- ✅ 이메일 가입 → 메일의 확인 링크(/auth/callback) → 가입 확인: 사용자가 자기 Chrome 에서 확인
- ⏳ 확인 뒤 /garden 머무름 · 나가기 · 새 그림체 /garden 화면은 사용자 기기에서 아직 따로 보지 않음
