// 서비스 이름과 화면 문구를 한 곳에 모은다. 이름이 바뀌어도 여기만 고치면 되도록.
export const BRAND = {
  name: "MY GARDEN",
  nameKo: "마이 가든",
  tagline: "나라는 정원, 나라는 정원사.",
  description:
    "감정은 꽃으로, 소중한 기억은 나무로, 꿈은 씨앗으로. 기록할수록 천천히 자라는 나만의 정원.",
} as const;

// 정원의 철학. 첫 화면과 도움말에서 같은 문장을 쓰기 위해 둔다.
export const PRINCIPLES = [
  { title: "좋고 나쁜 감정은 없어요", body: "슬픔도 설렘도 모두 저마다의 꽃이 됩니다." },
  { title: "시들지 않아요", body: "오래 찾지 않아도 정원은 그 자리에서 기다려요." },
  { title: "순위가 없어요", body: "누구와도 겨루지 않고, 내 속도로 자랍니다." },
  { title: "기본은 비공개", body: "허락한 꽃과 나무만 다른 사람에게 보여요." },
] as const;

export const WALK_COPY = {
  stage: "정원 풍경",
  controls: "정원 산책 조작",
  water: "분수 구경하기",
  walkEnd: "산책 마치기",
  walker: "내 아바타",
  you: "나",
  walkHint: "길을 클릭하거나 터치하면 아바타가 걸어가요. 방향키나 화면 화살표로도 움직일 수 있어요.",
  walk: "산책 시작",
  soundOn: "정원 소리 켜기",
  soundOff: "정원 소리 끄기",
  closer: "확대",
  farther: "축소",
  zoom: "정원 확대 배율",
  whole: "정원 전체",
  left: "왼쪽으로 이동",
  right: "오른쪽으로 이동",
  up: "위로 이동",
  down: "아래로 이동",
  hint: "길을 눌러 산책을 시작해 보세요. 꽃과 나무를 누르면 가까이 볼 수 있어요.",
} as const;

export const REFLECTION_COPY = {
  title: "내 기록과 대화하기",
  intro: "내가 적은 글을 다시 읽고 질문을 건네는 자리예요. 질문은 저장하거나 외부로 보내지 않아요.",
  empty: "비밀 상자에 담긴 기록이 아직 없어요.",
  record: "첫 마음 심기",
  period: "돌아볼 시기",
  periods: { week: "최근 7일", month: "최근 30일", all: "전체 기록" },
  questions: ["어떤 감정을 적었지?", "어떤 기억을 남겼지?", "어떤 꿈을 적었지?"],
  question: "나에게 묻기",
  send: "보내기",
  found: "이 질문과 이어지는 내 기록이",
  suffix: "개 있어요. 최근 기록부터 보여드려요.",
  noMatch: "이 시기에는 질문과 이어지는 글을 찾지 못했어요. 기억나는 단어나 다른 시기로 살펴보세요.",
  followup: "지금 이 글을 다시 읽으니 무엇이 먼저 떠오르나요?",
} as const;

export const VISIT_COPY = {
  title: "다른 정원 놀러가기",
  home: "내 정원으로 돌아가기",
  back: "다른 문 고르기",
  door: "문을 열고 들어가기",
  invitation: "초대장",
  invitationInput: "받은 초대장 링크",
  invitationEnter: "초대장으로 들어가기",
  invitationInvalid: "초대장 링크를 확인해 주세요.",
  public: "열려 있는 정원",
  loading: "열린 정원을 찾는 중…",
  empty: "아직 열어 둔 정원이 없어요.",
  share: "손님에게 정원 풍경 열기",
  privacy: "고른 풍경과 지금 배치한 집, 의자, 등불이 초대장에 담겨요. 내가 적은 글과 계정 정보는 공개되지 않아요.",
  style: "공개할 정원 풍경",
  publish: "이 풍경 열기",
  remove: "풍경 닫기",
  published: "이제 손님이 풍경을 둘러볼 수 있어요.",
  removed: "공개 목록에서 풍경을 닫았어요.",
  error: "공개 정원을 연결하지 못했어요.",
  retry: "다시 시도",
} as const;

export const DECOR_COPY = {
  title: "내 정원 꾸미기",
  hint: "집, 의자, 등불을 고른 뒤 표시된 화단의 원하는 곳을 누르세요. 같은 물건을 다시 고르면 옮길 수 있어요.",
  storage: "배치는 이 브라우저에 저장돼요.",
  items: { house: "작은 집", bench: "정원 의자", lantern: "등불" },
  remove: "치우기",
  plot: ["왼쪽 화단에 놓기", "오른쪽 화단에 놓기"],
  choose: "정원 그림에서 놓을 자리를 골라 주세요.",
  ground: "표시된 화단 안에 놓아 주세요.",
  saved: "정원 배치를 저장했어요.",
  failed: "정원 배치를 저장하지 못했어요.",
} as const;

export const CLOSEUP_COPY = {
  title: "식물 가까이 보기",
  close: "정원으로 돌아가기",
  record: "그날의 기록",
  planted: "심은 날",
  tree: "기억의 나무",
  reference: "식물의 모습을 담은 참고 이미지",
  growing: "지금 정원에서는",
} as const;

export const HOST_COPY = {
  guide: "정원 안내 캐릭터",
  talk: "말 걸기",
  close: "대화 접기",
  message: "안내 캐릭터에게 말하기",
  you: "나",
  send: "보내기",
} as const;

export function gardenerWelcome(name: string) {
  return `어서 와요, ${name.endsWith("님") ? name : `${name}님`}.`;
}

export const INVITE_COPY = {
  title: "정원 초대장",
  sampleTitle: "정원 초대장",
  text: "정원에 놀러 오세요. 주민에게 인사하고 천천히 둘러봐요.",
  enter: "들어가기",
  back: "정원 산책으로",
  loading: "초대장을 확인하는 중…",
  error: "초대장을 불러오지 못했어요.",
  closed: "이 초대장은 정원이 닫혔거나 더 이상 사용할 수 없어요.",
  retry: "다시 확인",
  link: "초대장 링크",
  share: "초대장 공유",
  copy: "링크 복사",
  copied: "초대장 링크를 복사했어요.",
  manualCopy: "선택된 링크를 복사해 보내 주세요.",
} as const;

export const AVATAR_COPY = {
  choose: "내 아바타 고르기",
  error: "이 브라우저에 아바타 선택을 저장하지 못했어요.",
} as const;

export const SECRET_COPY = {
  title: "비밀 상자",
  close: "상자 닫기",
  hint: "왼쪽 화단에 작은 비밀 상자가 숨어 있어요.",
  source: "내가 심은 감정·기억·꿈을 한곳에서 돌아봐요.",
  picked: "내가 고른 감정",
  recent: "시기별로 다시 읽어 볼 기록",
  together: "이 시기의 기억과 꿈을 나란히 놓고 보니, 다시 돌아보고 싶은 마음이 있나요?",
  noPeriod: "이 시기에 심은 기록이 없어요.",
  none: "이 시기에 고른 감정이 없어요.",
  types: { emotion: "감정", memory: "기억", dream: "꿈" },
  opening: "열쇠로 상자를 열어요…",
  openNow: "바로 열기",
  written: "내가 적은 글",
  writtenEmpty: "아직 적은 글이 없어요.",
  more: "더 보기",
  read: "편지처럼 읽기",
  back: "목록으로",
  letter: "그날의 나에게서 온 편지",
} as const;

export const WELCOME_COPY = {
  title: "내 정원을 꾸며 볼까요?",
  avatarTitle: "함께 걸을 친구",
  avatarHint: "산책할 때 나를 대신해요.",
  styleTitle: "정원 스타일",
  styleHint: "나중에 바꿀 수 있어요.",
  enter: "정원으로 들어가기",
  error: "이 브라우저에 선택을 저장하지 못했어요.",
} as const;

export const GARDEN_STYLE_COPY = {
  label: "내 정원 스타일",
  error: "이 브라우저에 정원 스타일을 저장하지 못했어요.",
} as const;

export const FOUNTAIN_VIEW_COPY = {
  title: "분수에 비친 정원",
  back: "정원으로 돌아가기",
} as const;

export const WATER_COPY = {
  give: "물 주기",
  done: "오늘은 물을 줬어요. 내일 또 만나요.",
  thanks: "물을 먹고 조금 더 자랐어요.",
  error: "물 준 기록을 저장하지 못했어요.",
  times: (count: number) => `지금까지 ${count}번 물을 줬어요.`,
} as const;
