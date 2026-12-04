import type { ResidentActivity } from "./garden-host";
import { cameraAt, type Point } from "./garden-camera";
import { SCENE } from "./layout";

export const GARDEN_START: Point = { x: 861, y: 474 };
export const HOST_SPOT: Point = { x: 934, y: 448 };

export interface AvatarPosition extends Point {
  facing: "left" | "right";
}

// 땅 모양: bridge 는 두 화단 사이 다리 · open 은 끊김 없이 이어진 땅 · stones 는 낮게 떠 있는 가운데 섬
export type WalkLayout = "bridge" | "open" | "stones";

export function walkLayout(scenery?: string, painted = true, noPond = false): WalkLayout {
  if (scenery === "space") return "stones";
  if (scenery) return "open";
  return !painted && noPond ? "open" : "bridge";
}

function paths(painted: boolean, layout: WalkLayout = "bridge") {
  const [left, right, bankEdge, bridgeTop, bridgeBottom] = !painted ? (layout === "open" ? [322, 878, 603, 379, 603] : [322, 878, 603, 562, 612])
    : layout === "open" ? [320, 783, 534, 379, 534]
    : layout === "stones" ? [320, 783, 534, 470, 534]
    : [320, 783, 534, 410, 450];
  return [
    { left: 95, right: left, top: 379, bottom: bankEdge },
    { left, right, top: bridgeTop, bottom: bridgeBottom },
    { left: right, right: 1110, top: 379, bottom: bankEdge },
  ];
}

function regionOf(point: Point, regions: ReturnType<typeof paths>) {
  return regions.findIndex(({ left, right, top, bottom }) =>
    point.x >= left && point.x <= right && point.y >= top && point.y <= bottom,
  );
}

// 누른 위치에 가까운 땅으로 가된, 양쪽 화단 사이는 다리를 건넌다.
export function walkingRoute(from: Point, tap: Point, painted: boolean, layout: WalkLayout = "bridge"): Point[] {
  const regions = paths(painted, layout);
  const origin = regionOf(from, regions);
  const candidates = regions.map(({ left, right, top, bottom }, index) => {
    const point = { x: Math.max(left, Math.min(right, tap.x)), y: Math.max(top, Math.min(bottom, tap.y)) };
    return { point, index, distance: Math.hypot(point.x - tap.x, point.y - tap.y) };
  }).sort((a, b) => a.distance - b.distance);
  const target = candidates[0];
  if (origin < 0 || target.distance > 95) return [];
  if (origin === target.index) return [target.point];

  const bridge = regions[1];
  const y = Math.min((bridge.top + bridge.bottom) / 2, regions[0].bottom);
  const transition = [{ x: bridge.left, y }, { x: bridge.right, y }];
  const boundaries = transition.slice(Math.min(origin, target.index), Math.max(origin, target.index));
  if (origin > target.index) boundaries.reverse();
  return [...boundaries, target.point];
}

export function walkToward(current: AvatarPosition, target: Point, limit: number): AvatarPosition {
  const x = target.x - current.x;
  const y = target.y - current.y;
  const distance = Math.hypot(x, y);
  const facing = x < 0 ? "left" : x > 0 ? "right" : current.facing;
  if (distance <= limit) return { ...target, facing };
  return { x: current.x + x / distance * limit, y: current.y + y / distance * limit, facing };
}

export function avatarStart(painted: boolean): AvatarPosition {
  return { ...(painted ? GARDEN_START : { x: 907, y: 520 }), facing: "left" };
}

export function hostSpot(painted: boolean, activity?: ResidentActivity): Point {
  if (painted) return HOST_SPOT;
  return activity === "watching" ? { x: 861, y: 602 } : { x: 967, y: 505 };
}

export function stepAvatar(current: AvatarPosition, direction: Point, painted: boolean, layout: WalkLayout = "bridge"): AvatarPosition {
  const length = Math.hypot(direction.x, direction.y);
  if (!length) return current;
  const dx = direction.x / length * 18;
  const dy = direction.y / length * 18;
  const next = { x: current.x + dx, y: current.y + dy };
  if (regionOf(next, paths(painted, layout)) < 0) return current;
  return { ...next, facing: dx < 0 ? "left" : dx > 0 ? "right" : current.facing };
}

export function avatarCamera(position: Point, zoom = 2.1) {
  return cameraAt(position.x / SCENE.width, (position.y - 40) / SCENE.height, zoom);
}
