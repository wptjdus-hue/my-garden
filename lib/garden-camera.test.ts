import { describe, expect, it } from "vitest";
import { cameraAt, WIDE, zoomCamera } from "./garden-camera";

describe("정원 산책", () => {
  it("최대 확대에서 한 단계씩 줄여 전체 보기로 돌아올 수 있다", () => {
    const close = cameraAt(0.4, 0.6, 3.25);
    const first = zoomCamera(close, -1);
    expect(first.zoom).toBeCloseTo(2.6);
    expect(first.x).toBeCloseTo(close.x);
    expect(first.y).toBeCloseTo(close.y);
    expect(zoomCamera(zoomCamera(zoomCamera(first, -1), -1), -1)).toEqual(WIDE);
  });

  it("가장자리로 이동해도 그림 밖을 보여 주지 않는다", () => {
    expect(cameraAt(-0.1, 1.4, 2)).toEqual({ x: 0.25, y: 0.75, zoom: 2 });
    expect(cameraAt(0.1, 0.9, 0.5)).toEqual(WIDE);
  });
});
