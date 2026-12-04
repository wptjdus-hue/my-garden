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
