import type { VisitStyle } from "./visit-gardens";

export type Animal = "rabbit" | "bear" | "squirrel" | "cat" | "fox" | "panda";
export type ResidentActivity = "tea" | "watering" | "watching";

export interface GardenHost {
  name: string;
  animal: Animal;
  activity: ResidentActivity;
  coat: string;
  fur: string;
  hello: string;
  doing: string;
  choices: readonly { label: string; response: string }[];
  thanks: string;
  fallback: string;
  keywords?: readonly RegExp[]; // 있으면 choices 와 같은 순서로 말 속 낱말을 보고 답한다
}

export const GARDEN_HOSTS: Record<VisitStyle, GardenHost> = {
  watercolor: {
    name: "연우", animal: "bear", activity: "tea", coat: "#789690", fur: "#B98669",
    hello: "어서 와! 차 한 잔 마실래? 옆자리가 비었어.",
    doing: "의자에 앉아 차를 마시는 중",
    choices: [
      { label: "차 한 잔 마실래", response: "좋지! 오늘은 사과 껍질을 조금 넣었어. 차가 식을 때까지 재밌는 이야기 하나 해줄까?" },
      { label: "이야기 들려줘!", response: "어제 참새 한 마리가 연못에서 달을 발견했어. 물고기가 달을 물고 갔다고 생각했는지 해 질 때까지 한참 기다리더라. 밤이 되자 달이 두 개가 됐어. 하나는 하늘에, 하나는 연못에. 참새는 고개를 갸웃하더니, 결국 내가 식혀 둔 차를 한 모금 마시고 갔지. 뭐가 더 신기했을까?" },
      { label: "연못은 어디 있어?", response: "의자에서 왼쪽으로 고개를 돌려 봐. 낮은 돌다리 너머로 연못이 보여. 참새도 가끔 거기로 와." },
    ],
    thanks: "나도 덕분에 차 한 잔 잘 마셨어. 다음에 또 한 잔 하자!",
    fallback: "천천히 얘기해도 돼. 차가 딱 마시기 좋은 온도가 될 때까지는 시간이 좀 있거든.",
  },
  dusk: {
    name: "노을", animal: "squirrel", activity: "watering", coat: "#B77459", fur: "#BC8664",
    hello: "앗, 손님이다! 이 화분까지만 물 주고 같이 갈게. 우리 정원 처음이지?",
    doing: "물뿌리개로 꽃에 물 주는 중",
    choices: [
      { label: "정원을 소개해 줘!", response: "좋아, 첫 코스는 장미 아치야! 아래쪽 길을 따라 분수로 가면 내가 제일 좋아하는 장미가 있어. 해 질 때 꽃잎이 살구빛이 되거든." },
      { label: "어떤 꽃에 물 주고 있어?", response: "수국이야! 잎 아래 흙을 봐. 표면이 마른 날만 물을 줘. 넌 요즘 어떤 꽃이 자꾸 눈에 들어와?" },
      { label: "네가 좋아하는 자리는 어디야?", response: "장미 아치 지나 분수 옆! 일 다 끝내고 거기 서 있으면 해가 지는 게 보여. 다 둘러보고 나서 한 번 가 봐." },
    ],
    thanks: "헤헤, 놀러 와 줘서 내가 더 고맙지! 다음엔 꽃 하나 더 보여줄게.",
    fallback: "잠깐만, 물뿌리개 내려놓고 들을게! 꽃 이야기랑 정원 길 안내는 자신 있어.",
  },
  moon: {
    name: "보름", animal: "cat", activity: "watching", coat: "#777FA5", fur: "#B7B5CA",
    hello: "오셨군요. 저기 물빛이 보이세요? 오늘은 조용한 곳을 찾으러 오셨나요, 그냥 걷고 싶어서 오셨나요?",
    doing: "연못가에서 물빛을 바라보는 중",
    choices: [
      { label: "가볼 만한 곳", response: "오른쪽 위를 보면 온실이 환해요. 왼쪽으로 돌아가면 다리 너머 별빛도 볼 수 있어요." },
      { label: "잠깐 쉬고 싶어요", response: "온실 곁이 바람을 피하기 좋아요. 여기서 조금 더 머무르다 가요." },
      { label: "같이 연못을 보고 싶어요", response: "그럼 옆에 앉아 봐요. 물에 비친 불빛이 길게 흔들리네요. 지금 눈에 먼저 들어오는 색은 무슨 색인가요?" },
    ],
    thanks: "덕분에 연못이 조금 덜 쓸쓸했어요. 좋은 밤 보내세요.",
    fallback: "천천히 말해도 괜찮아요. 저는 이야기를 들으면서도 연못을 보고 있을게요.",
  },
};

export function hostReply(host: GardenHost, message: string): string {
  const text = message.trim();
  const selected = host.choices.find(({ label }) => label === text);
  if (selected) return selected.response;
  if (/^(안녕|반가)/.test(text)) return host.hello;
  if (/고마|감사/.test(text)) return host.thanks;

  if (host.keywords) {
    const index = host.keywords.findIndex((pattern) => pattern.test(text));
    return index >= 0 ? host.choices[index].response : host.fallback;
  }

  switch (host.activity) {
    case "tea":
      if (/얘기|이야기|재밌|참새/.test(text)) return host.choices[1].response;
      if (/홍차|마실|차를|차 한|차가|차 줘|마셔/.test(text)) return host.choices[0].response;
      if (/어디|가볼|연못|다리/.test(text)) return host.choices[2].response;
      break;
    case "watering":
      if (/물|꽃|수국/.test(text)) return host.choices[1].response;
      if (/좋아|자리|쉬/.test(text)) return host.choices[2].response;
      if (/정원|가볼|소개|어디/.test(text)) return host.choices[0].response;
      break;
    case "watching":
      if (/쉬|휴식|앉|조용/.test(text)) return host.choices[1].response;
      if (/연못|물빛|같이|색/.test(text)) return host.choices[2].response;
      if (/어디|가볼|위치|분수|다리|온실|구경|길/.test(text)) return host.choices[0].response;
  }
  return host.fallback;
}
