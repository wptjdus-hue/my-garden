export interface Point { x: number; y: number }
export interface Camera extends Point { zoom: number }

export const ZOOM = { min: 1, max: 3.25, step: 0.65 } as const;

export const WIDE: Camera = { x: 0.5, y: 0.5, zoom: 1 };

export function cameraAt(x: number, y: number, zoom: number): Camera {
  const scale = Math.max(ZOOM.min, Math.min(ZOOM.max, zoom));
  const edge = 0.5 / scale;
  const clamp = (value: number) => Math.max(edge, Math.min(1 - edge, value));
  return { x: clamp(x), y: clamp(y), zoom: scale };
}

export function zoomCamera(camera: Camera, direction: 1 | -1): Camera {
  return cameraAt(camera.x, camera.y, camera.zoom + direction * ZOOM.step);
}
