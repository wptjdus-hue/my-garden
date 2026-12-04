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
  | "anger"
  | "lonely"
  | "tired"
  | "proud"
  | "relief"
  | "lost"
  | "curious";

// 새 식물을 그릴 때 쓰는 꽃 모양. 처음 여덟 감정은 저마다 전용 그림이 있다.
export type BloomForm = "star" | "bell" | "pom" | "spike" | "cup";
export interface Bloom {
  form: BloomForm;
  petals: number;
}

export interface Emotion {
  key: EmotionKey;
  label: string; // 감정 이름
  plant: string; // 피어나는 식물
  meaning: string; // 식물이 그 감정을 품는 이유 (판단하지 않는 문장)
  petal: string; // 꽃잎 색
  petalDeep: string; // 꽃잎 그늘 색
  heart: string; // 꽃 가운데 색
  bloom?: Bloom; // 있으면 전용 그림 대신 이 모양으로 그린다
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
  lonely: {
    key: "lonely",
    label: "외로움",
    plant: "은방울꽃",
    meaning: "혼자 서도 조용히 빛나는 작은 종",
    petal: "#B7C4D6",
    petalDeep: "#8C9DB8",
    heart: "#E8EDF5",
    bloom: { form: "bell", petals: 5 },
  },
  tired: {
    key: "tired",
    label: "지침",
    plant: "솜털꽃",
    meaning: "잠시 내려놓아도 가볍게 떠 있는 솜털",
    petal: "#D9C7A8",
    petalDeep: "#B49E7C",
    heart: "#F3E8D2",
    bloom: { form: "pom", petals: 7 },
  },
  proud: {
    key: "proud",
    label: "뿌듯함",
    plant: "작약",
    meaning: "정성이 겹겹이 모여 피어난 마음",
    petal: "#E7A07A",
    petalDeep: "#C97A55",
    heart: "#F6D8A0",
    bloom: { form: "cup", petals: 8 },
  },
  relief: {
    key: "relief",
    label: "안도",
    plant: "물빛 별꽃",
    meaning: "굳은 어깨가 풀리듯 펼쳐지는 꽃잎",
    petal: "#A9D4C4",
    petalDeep: "#7DB3A0",
    heart: "#F4F1D8",
    bloom: { form: "star", petals: 8 },
  },
  lost: {
    key: "lost",
    label: "막막함",
    plant: "델피니움",
    meaning: "길이 보이지 않아도 위로 자라는 이삭",
    petal: "#B3A7C8",
    petalDeep: "#8B7FA6",
    heart: "#DAD3E6",
    bloom: { form: "spike", petals: 6 },
  },
  curious: {
    key: "curious",
    label: "호기심",
    plant: "수레국화",
    meaning: "작은 것에도 고개를 기울이는 꽃",
    petal: "#8FC7D9",
    petalDeep: "#5FA3BB",
    heart: "#FBE9A8",
    bloom: { form: "star", petals: 12 },
  },
};

export const EMOTION_KEYS = Object.keys(EMOTIONS) as EmotionKey[];

// ── 이름 붙인 새 감정 ──
// 목록에 없는 감정은 사용자가 이름을 붙이고, 심을 때 무작위로 정한 숫자(seed)로 새 식물이 된다.
// 'custom:숫자:이름' 한 줄로 저장해 따로 칸을 늘리지 않는다.
export type CustomEmotionId = `custom:${number}:${string}`;
export type EmotionId = EmotionKey | CustomEmotionId;

export const CUSTOM_NAME_LIMIT = 12;
const CUSTOM_PATTERN = /^custom:(\d{1,9}):(.{1,12})$/u;
const FORMS: { form: BloomForm; plant: string }[] = [
  { form: "star", plant: "별꽃" },
  { form: "bell", plant: "방울꽃" },
  { form: "pom", plant: "솜사탕꽃" },
  { form: "spike", plant: "이삭꽃" },
  { form: "cup", plant: "겹꽃" },
];

export function cleanEmotionName(raw: string): string {
  return Array.from(raw.replace(/[\s:]+/g, " ").trim()).slice(0, CUSTOM_NAME_LIMIT).join("");
}

export function makeCustomEmotion(name: string, seed: number): CustomEmotionId | null {
  const clean = cleanEmotionName(name);
  const builtIn = Object.values(EMOTIONS).find(({ label }) => label === clean);
  if (!clean || builtIn || !Number.isInteger(seed) || seed < 0 || seed > 999_999_999) return null;
  return `custom:${seed}:${clean}`;
}

export function isEmotionId(value: unknown): value is EmotionId {
  if (typeof value !== "string") return false;
  if (Object.hasOwn(EMOTIONS, value)) return true;
  const match = CUSTOM_PATTERN.exec(value);
  return Boolean(match && cleanEmotionName(match[2]) === match[2]);
}

function hsl(h: number, s: number, l: number) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const v = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(v * 255).toString(16).padStart(2, "0");
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

// 같은 id 는 언제나 같은 식물이 되도록 seed 에서 모양과 색을 정한다.
export function emotionOf(id: EmotionId | string): Emotion {
  if (Object.hasOwn(EMOTIONS, id)) return EMOTIONS[id as EmotionKey];
  const match = CUSTOM_PATTERN.exec(id);
  const seed = match ? Number(match[1]) : 0;
  const name = match ? match[2] : id;
  const species = FORMS[seed % FORMS.length];
  const hue = (seed * 137.508) % 360;
  return {
    key: "calm",
    label: name,
    plant: species.plant,
    meaning: "아직 이름이 없던 마음에서 새로 피어난 꽃",
    petal: hsl(hue, 52, 76),
    petalDeep: hsl(hue, 42, 60),
    heart: hsl((hue + 45) % 360, 62, 82),
    bloom: { form: species.form, petals: 5 + (Math.floor(seed / 5) % 6) },
  };
}
