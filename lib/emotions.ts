// 감정 → 식물 도감.
// 감정을 좋고 나쁨으로 나누지 않기 위해 '점수'나 '긍정/부정' 값을 일부러 두지 않는다.
export type EmotionKey =
  | "joy"
  | "calm"
  | "flutter"
  | "gratitude"
  | "longing"
  | "sadness"
  | "anxiety"
  | "anger";

export interface Emotion {
  key: EmotionKey;
  label: string; // 감정 이름
  plant: string; // 피어나는 식물
  meaning: string; // 식물이 그 감정을 품는 이유 (판단하지 않는 문장)
  petal: string; // 꽃잎 색
  petalDeep: string; // 꽃잎 그늘 색
  heart: string; // 꽃 가운데 색
}

export const EMOTIONS: Record<EmotionKey, Emotion> = {
  joy: {
    key: "joy",
    label: "기쁨",
    plant: "해바라기",
    meaning: "햇살을 따라 고개를 드는 마음",
    petal: "#E9B949",
    petalDeep: "#C98A2E",
    heart: "#6B4A2B",
  },
  calm: {
    key: "calm",
    label: "평온",
    plant: "라벤더",
    meaning: "바람에 천천히 흔들리는 고요",
    petal: "#A796C9",
    petalDeep: "#7C6AA6",
    heart: "#5E4F86",
  },
  flutter: {
    key: "flutter",
    label: "설렘",
    plant: "튤립",
    meaning: "아직 다 피지 않은 기대",
    petal: "#EDB3B5",
    petalDeep: "#D2878D",
    heart: "#F4D9A8",
  },
  gratitude: {
    key: "gratitude",
    label: "감사",
    plant: "데이지",
    meaning: "작지만 오래 피어 있는 마음",
    petal: "#FBF6EC",
    petalDeep: "#E6DCC6",
    heart: "#E2AE3F",
  },
  longing: {
    key: "longing",
    label: "그리움",
    plant: "수국",
    meaning: "멀리 있는 것을 향해 번지는 빛깔",
    petal: "#A9BFDD",
    petalDeep: "#8199C2",
    heart: "#C8B6DC",
  },
  sadness: {
    key: "sadness",
    label: "슬픔",
    plant: "블루벨",
    meaning: "고개 숙여도 맑게 울리는 종",
    petal: "#8EA6D3",
    petalDeep: "#5F77AC",
    heart: "#DCE5F3",
  },
  anxiety: {
    key: "anxiety",
    label: "불안",
    plant: "고사리",
    meaning: "그늘에서도 한 잎씩 펼쳐지는 힘",
    petal: "#8FAF7E",
    petalDeep: "#5F7F55",
    heart: "#B9CDA0",
  },
  anger: {
    key: "anger",
    label: "분노",
    plant: "양귀비",
    meaning: "뜨겁게 타오르다 가벼워지는 꽃잎",
    petal: "#E58A6E",
    petalDeep: "#C25E4A",
    heart: "#3B2E2A",
  },
};

export const EMOTION_KEYS = Object.keys(EMOTIONS) as EmotionKey[];
