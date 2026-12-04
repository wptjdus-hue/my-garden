import { useId } from "react";

const JETS = [
  "M426 167 C417 157 408 173 402 195",
  "M427 167 C435 155 448 173 453 195",
  "M410 209 C404 222 400 232 404 242",
  "M425 213 C421 224 421 235 421 246",
  "M444 209 C451 221 451 232 449 243",
  "M384 267 C380 282 380 292 381 307",
  "M415 272 C414 286 412 300 413 310",
  "M451 271 C451 287 455 301 454 310",
  "M475 265 C480 280 482 292 481 306",
  "M369 278 C363 302 367 320 368 345",
  "M490 277 C495 295 494 321 490 347",
];

const LAKE_GLINTS = Array.from({ length: 29 }, (_, i) => ({
  x: 116 + (i * 137) % 952,
  y: 548 + (i * 43) % 164,
  length: 9 + (i * 17) % 36,
}));

export function PaintedWater({ night }: { night: boolean }) {
  const clip = useId();
  return (
    <g aria-hidden="true" pointerEvents="none" fill="none">
      <defs>
        <clipPath id={clip}>
          <path d="M153 554Q240 550 342 534Q482 522 592 530Q757 549 935 558L1051 720H140Z" />
        </clipPath>
      </defs>
      <g stroke={night ? "#C8E7EE" : "#FFF9E7"} strokeLinecap="round" clipPath={`url(#${clip})`}>
        {LAKE_GLINTS.map(({ x, y, length }, i) => (
          <path key={i} className="lake-glint" style={{ animationDelay: `${-(i % 9) * 0.62}s` }}
            d={`M${x} ${y}q${length / 2} -1 ${length} 0`} strokeWidth={1 + (i % 3) * 0.4} />
        ))}
        <ellipse className="water-ring" cx="551" cy="583" rx="46" ry="10" strokeWidth="1.25" />
        <ellipse className="water-ring" cx="717" cy="637" rx="74" ry="12" strokeWidth="1.1" style={{ animationDelay: "-2s" }} />
      </g>
      <g stroke={night ? "#D6EFF4" : "#FFFAED"} strokeLinecap="round" opacity="0.63">
        {JETS.map((d, i) => (
          <path key={d} d={d} className="fountain-stream" style={{ animationDelay: `${-(i % 4) * 0.19}s` }} strokeWidth={i < 2 ? 1.8 : 1.25} />
        ))}
        <ellipse className="water-ring" cx="435" cy="349" rx="48" ry="6" strokeWidth="1.7" />
        <ellipse className="water-ring" cx="432" cy="352" rx="60" ry="7" strokeWidth="1.2" style={{ animationDelay: "-1.4s" }} />
      </g>
    </g>
  );
}
