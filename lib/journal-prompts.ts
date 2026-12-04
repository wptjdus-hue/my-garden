export const PROMPTS = [
  { kind: "emotion", question: "오늘 마음에 가장 오래 머문 감정은 무엇이었나요?" },
  { kind: "memory", question: "오늘 다시 꺼내 보고 싶은 장면이 있나요?" },
  { kind: "dream", question: "앞으로 해 보고 싶은 작은 일이 있나요?" },
  { kind: "emotion", question: "지금 잠깐 멈춰 보니 어떤 마음이 느껴지나요?" },
  { kind: "memory", question: "문득 떠오르는 사람이나 장소 이야기를 들려줄래요?" },
  { kind: "dream", question: "나에게 선물하고 싶은 하루는 어떤 모습인가요?" },
] as const;

export const RECORD_COPY = {
  title: "마음 심기",
  intro: "질문 하나에 답하고, 정원에 오늘의 마음을 심어 보세요.",
  answer: "나의 답",
  different: "다른 질문",
  submit: "정원에 심기",
  saving: "심는 중…",
  saved: "나의 정원에 심었어요.",
  garden: "나의 정원에서 보기",
  continue: "다음 질문",
  emotion: "어떤 감정으로 심을까요?",
  demo: "예시 정원의 기록은 이 브라우저에 저장돼요.",
  empty: "아직 심은 기록이 없어요.",
  loading: "정원 기록을 불러오는 중…",
  error: "정원 기록을 불러오지 못했어요.",
  retry: "다시 불러오기",
  saveError: "기록을 심지 못했어요. 답을 그대로 두었으니 다시 시도해 주세요.",
  invalid: "답을 적고, 감정 질문이라면 감정도 골라 주세요.",
  category: { emotion: "감정 · 꽃", memory: "기억 · 나무", dream: "꿈 · 씨앗" },
} as const;
