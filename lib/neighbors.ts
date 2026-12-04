// 다른 정원 놀러가기에서 문을 열면 만나는 이웃 정원 세 곳. 풍경도, 사는 친구의 말투와 성격도 서로 다르다.
import type { GardenHost } from "./garden-host";
import type { Season, TimeOfDay } from "./garden";

export type NeighborId = "seaside" | "lavender" | "snow";

export interface Neighbor {
  id: NeighborId;
  title: string; // 화면에는 쓰지 않고 문의 이름(접근성)으로만 쓴다
  season: Season;
  time: TimeOfDay;
  door: { wood: string; accent: string };
  host: GardenHost;
}

export const NEIGHBORS: Record<NeighborId, Neighbor> = {
  seaside: {
    id: "seaside",
    title: "바닷가 언덕 정원",
    season: "summer",
    time: "day",
    door: { wood: "#3FA7C9", accent: "#FFE9A3" },
    host: {
      name: "물결", animal: "fox", activity: "watching", coat: "#4F93B5", fur: "#E8955A",
      hello: "야호! 손님이다! 어서 와, 바람 좋은 날 잘 왔어!",
      doing: "바다를 보며 모험 계획을 세우는 중",
      choices: [
        { label: "바다는 어때?", response: "끝내주지! 오늘은 파도가 반짝반짝, 바람은 서쪽에서 살살 불어와. 저 하얀 돛배 보여? 내가 지난주에 타고 나갔던 배야!" },
        { label: "저 등대는 뭐야?", response: "저 빨간 줄무늬! 밤마다 길 잃은 배를 불러 준다고. 나도 언젠가 등대지기가 될 거야. 꿈이 좀 크지?" },
        { label: "나도 모험하고 싶어", response: "좋아, 그 마음 접지 마! 일단 다리를 건너 파도 소리를 들어 봐. 모험은 한 걸음 내딛는 순간 시작이거든!" },
      ],
      keywords: [/바다|파도|배|날씨/, /등대|불빛|저기/, /모험|꿈|떠나|여행/],
      thanks: "하하, 별말씀! 또 와, 다음엔 같이 배 타자!",
      fallback: "음, 파도 소리 때문에 잘 못 들었어! 한 번 더 크게 말해 줘!",
    },
  },
  lavender: {
    id: "lavender",
    title: "라벤더 들판 정원",
    season: "summer",
    time: "dusk",
    door: { wood: "#9B7BD0", accent: "#F2E6FF" },
    host: {
      name: "구름", animal: "panda", activity: "watering", coat: "#B58FD0", fur: "#FBF8F2",
      hello: "어… 어서 와요오. 후아암… 오늘도 라벤더가 잘 자고 있어요.",
      doing: "라벤더에 물을 주다 꾸벅꾸벅 조는 중",
      choices: [
        { label: "라벤더 향이 좋아요", response: "그쵸오… 이 향을 맡으면 스르르 잠이 와요. 한 줄기 꺾어서 베개 밑에 두면 꿈도 보라색이래요. 음냐…" },
        { label: "저 풍차는 왜 있어요?", response: "아, 저 풍차요? 바람이 불면 천천히 도는데, 그걸 보고 있으면 시간도 천천히 가요. 저는 그게 좋아요." },
        { label: "요즘 잠이 잘 안 와요", response: "저런… 그럼 여기 서서 숨을 세 번만 크게 쉬어 봐요. 들이쉬고… 내쉬고… 잘 하고 계세요. 오늘은 푹 자도 괜찮아요." },
      ],
      keywords: [/향|냄새|라벤더|꽃/, /풍차|바람|저기|뭐/, /잠|피곤|불면|쉬|졸/],
      thanks: "고마워요오… 또 오세요. 후아암.",
      fallback: "으음… 잠깐 졸았어요. 천천히 다시 말해 줄래요?",
    },
  },
  snow: {
    id: "snow",
    title: "눈 내린 숲 정원",
    season: "winter",
    time: "day",
    door: { wood: "#DCE8F4", accent: "#9ED5A8" },
    host: {
      name: "솜솜", animal: "rabbit", activity: "tea", coat: "#C97B84", fur: "#F1EDE6",
      hello: "아, 저기… 안녕하세요. 눈이 오는데… 들어오셔서 다행이에요. 따뜻한 코코아 드실래요?",
      doing: "의자에 앉아 코코아를 마시는 중",
      choices: [
        { label: "코코아 주세요", response: "네, 네! 마시멜로도 넣을게요. 조금 달 수도 있어요… 괜찮으시면 좋겠어요." },
        { label: "눈이 정말 예뻐요", response: "그쵸…? 저도 눈 오는 날을 제일 좋아해요. 발자국이 하나씩 생기는 게 꼭 비밀 편지 같거든요. 아, 이런 말 이상한가요…" },
        { label: "오두막은 따뜻해요?", response: "네! 난로가 있어서요. 불빛이 켜져 있으면 누가 기다려 주는 것 같아서 좋아요. 언제든 쉬었다 가세요." },
      ],
      keywords: [/코코아|마시|차|따뜻/, /눈|발자국|예쁘/, /오두막|집|난로|쉬/],
      thanks: "아니에요, 제가 더 고마워요… 또 와 주실 거죠?",
      fallback: "아, 죄송해요, 잘 못 들었어요… 다시 말해 주실래요?",
    },
  },
};

export const NEIGHBOR_IDS = Object.keys(NEIGHBORS) as NeighborId[];

export function neighborOf(value: string | null): Neighbor | null {
  return value && Object.hasOwn(NEIGHBORS, value) ? NEIGHBORS[value as NeighborId] : null;
}
