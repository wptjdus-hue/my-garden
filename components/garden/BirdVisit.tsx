"use client";

import { useEffect, useState } from "react";

export function BirdVisit() {
  const [visiting, setVisiting] = useState(false);

  useEffect(() => {
    let timer: number;
    function arrive() {
      setVisiting(true);
      timer = window.setTimeout(() => {
        setVisiting(false);
        timer = window.setTimeout(arrive, 45_000 + Math.random() * 40_000);
      }, 13_000);
    }
    timer = window.setTimeout(arrive, 7_000 + Math.random() * 8_000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visiting) return null;
  return (
    <g aria-hidden="true" pointerEvents="none" transform="translate(704 395)">
      <g className="garden-bird">
        <path d="M-8 2l-12 4 8-9" fill="#627b78" />
        <ellipse cx="0" cy="0" rx="11" ry="6" fill="#788e86" />
        <circle cx="8" cy="-5" r="5" fill="#91a39a" />
        <path d="M12-5l6 2-6 2" fill="#a68a65" />
        <path d="M-8 0q9-10 15-2-4 6-15 2" fill="#5a7372" />
        <circle cx="9.5" cy="-6" r="0.9" fill="#373a35" />
      </g>
    </g>
  );
}
