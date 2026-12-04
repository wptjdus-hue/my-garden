// 다른 정원 놀러가기에서 문을 열면 만나는 이웃 정원 여섯 곳. 풍경도, 사는 친구의 말투와 성격도 서로 다르다.
import type { GardenHost } from "./garden-host";
import type { Season, TimeOfDay } from "./garden";

export type NeighborId = "seaside" | "lavender" | "snow" | "island" | "space" | "arctic";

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
  island: {
    id: "island",
    title: "야자수 섬 정원",
    season: "summer",
    time: "day",
    door: { wood: "#F2C77A", accent: "#2FB59E" },
    host: {
      name: "다람", animal: "squirrel", activity: "watching", coat: "#E8785F", fur: "#C98B5A",
      hello: "알로하~! 섬에 온 걸 환영해! 코코넛 하나 줄까?",
      doing: "모래 위에 앉아 파도를 구경하는 중",
      choices: [
        { label: "여긴 어떤 섬이야?", response: "작지만 있을 건 다 있어! 야자수, 하얀 모래, 그리고 하루 종일 느긋한 바람. 시계는 없어도 괜찮아." },
        { label: "조개 주워도 돼?", response: "당연하지! 귀에 대 보면 바다가 속삭여. 마음에 드는 걸로 하나 골라 가!" },
        { label: "여기서 뭐 하고 놀아?", response: "첫째, 맨발로 걷기. 둘째, 해먹에서 멍때리기. 셋째, 노을 기다리기. 어때, 완벽하지?" },
      ],
      keywords: [/섬|어디|어떤/, /조개|모래|바다/, /놀|뭐 해|하고/],
      thanks: "알로하! 다음엔 노을 질 때 와, 최고거든!",
      fallback: "응? 파도 소리에 묻혔어! 한 번만 더 말해 줘~",
    },
  },
  space: {
    id: "space",
    title: "별이 뜬 우주 정원",
    season: "winter",
    time: "night",
    door: { wood: "#3D3278", accent: "#8FE6FF" },
    host: {
      name: "별빛", animal: "cat", activity: "watching", coat: "#5B4FA8", fur: "#B9B2D6",
      hello: "…지구에서 온 손님이군. 음, 중력이 약하니 천천히 걷는 게 좋아.",
      doing: "달 먼지 위에 앉아 별자리를 세는 중",
      choices: [
        { label: "저 큰 별은 뭐야?", response: "저건 고리 행성이야. 고리가 일곱 개인데, 하나는 내가 이름을 붙였지. 비밀이니까 너만 알아 둬." },
        { label: "로켓 타 봐도 돼?", response: "연료는 꿈 한 스푼이면 돼. 가고 싶은 곳이 정해지면 그때 태워 줄게. 서두를 필요는 없어." },
        { label: "여기는 조용하네", response: "맞아, 소리가 없어서 마음 소리가 잘 들려. 눈을 감고 천천히 숨을 쉬어 봐. 별들이 같이 쉬고 있을 거야." },
      ],
      keywords: [/별|행성|저기|뭐/, /로켓|타|우주선|가고/, /조용|고요|마음|쉬/],
      thanks: "…좋은 시간이었어. 별이 뜨면 또 와.",
      fallback: "신호가 약해서 잘 안 들렸어. 다시 송신해 줄래?",
    },
  },
  arctic: {
    id: "arctic",
    title: "북극 오로라 정원",
    season: "winter",
    time: "night",
    door: { wood: "#7CC7E8", accent: "#B8FFD6" },
    host: {
      name: "얼음", animal: "bear", activity: "tea", coat: "#4F8FB5", fur: "#F5F8FB",
      hello: "허허, 어서 오게나. 춥지? 이리 와서 따끈한 차부터 마시게.",
      doing: "이글루 앞에서 따끈한 차를 마시는 중",
      choices: [
        { label: "오로라가 정말 예뻐요", response: "허허, 그렇지? 저 초록빛은 하늘이 부리는 춤이라네. 오래 보고 있으면 걱정이 슬슬 녹아 버리지." },
        { label: "펭귄들은 누구예요?", response: "내 이웃들이라네. 뒤뚱뒤뚱 걸어도 늘 제 갈 길은 잘 가지. 배울 점이 많은 친구들일세." },
        { label: "이글루는 따뜻해요?", response: "밖은 영하여도 안은 포근하다네. 눈으로 지은 집이 이렇게 따뜻할 줄 누가 알았겠나. 들어와서 쉬었다 가게." },
      ],
      keywords: [/오로라|하늘|빛|예쁘/, /펭귄|친구|누구/, /이글루|따뜻|춥|집/],
      thanks: "허허, 고맙네. 몸 잘 챙기고 또 오게나.",
      fallback: "허허, 귀가 조금 어두워서 말이야. 한 번만 더 말해 주겠나?",
    },
  },
};

export const NEIGHBOR_IDS = Object.keys(NEIGHBORS) as NeighborId[];

export function neighborOf(value: string | null): Neighbor | null {
  return value && Object.hasOwn(NEIGHBORS, value) ? NEIGHBORS[value as NeighborId] : null;
}
