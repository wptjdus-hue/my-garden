import { neighborOf, type Neighbor } from "./neighbors";
import { VISIT_STYLES, type VisitStyle } from "./visit-gardens";

const EXAMPLE = "sample-";

export function invitationPath(id: string) {
  return `/invite/${encodeURIComponent(id)}`;
}

export function isPublicInvitation(id: string) {
  return /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id);
}

export function sampleInvitationStyle(id: string): VisitStyle | null {
  if (!id.startsWith(EXAMPLE)) return null;
  const style = id.slice(EXAMPLE.length);
  return Object.hasOwn(VISIT_STYLES, style) ? style as VisitStyle : null;
}

// 이웃 정원의 초대장 주소(/invite/sample-seaside 등)
export function neighborInvitation(id: string): Neighbor | null {
  return id.startsWith(EXAMPLE) ? neighborOf(id.slice(EXAMPLE.length)) : null;
}
