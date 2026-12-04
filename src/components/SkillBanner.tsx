"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { TacticalFrame } from "@/components/TacticalFrame";

/** Response route across the board. */
const route =
  "M286 168 C 360 152, 418 118, 486 124 S 580 168, 652 142 S 720 108, 762 96";

/** Logo banner: a living coverage study over the ridge — no product tiles. */
export function SkillBanner() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <TacticalFrame>
      <div className="skill-banner" aria-label="Hogback coverage board">
        <div className="relative aspect-[41/14] w-full overflow-hidden sm:aspect-auto sm:min-h-[340px]">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 820 280"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="board-grid"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="#c4a870"
                  strokeWidth="0.55"
                  opacity="0.14"
                />
              </pattern>
              <radialGradient id="board-wash" cx="36%" cy="58%" r="58%">
                <stop offset="0%" stopColor="#c4a870" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#121510" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ridge-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c4a870" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#121510" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="sweep-fade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#c4a870" stopOpacity="0" />
                <stop offset="45%" stopColor="#c4a870" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#ece2cc" stopOpacity="0.14" />
              </linearGradient>
              <filter id="board-soft" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="0.55" />
              </filter>
            </defs>

            <rect width="820" height="280" fill="url(#board-grid)" />
            <rect width="820" height="280" fill="url(#board-wash)" />

            {/* Distant ridge silhouette — echoes the mark without competing */}
            <path
              className="board-skyline"
              d="M0 188 L48 176 L92 190 L138 152 L176 168 L228 126 L274 148 L318 112 L366 138 L412 98 L458 132 L512 86 L558 124 L608 102 L652 138 L704 118 L752 148 L796 136 L820 142 L820 280 L0 280 Z"
              fill="url(#ridge-fill)"
            />

            <path
              className="board-contour c1"
              d="M0 214 C 90 186, 150 132, 236 148 S 360 230, 448 186 S 560 96, 668 128 S 760 196, 820 156"
            />
            <path
              className="board-contour c2"
              d="M0 242 C 110 220, 176 168, 268 184 S 400 258, 500 214 S 620 150, 720 176 S 790 210, 820 196"
            />
            <path
              className="board-contour c3"
              d="M20 86 C 110 64, 180 112, 270 94 S 400 46, 492 78 S 620 146, 730 92 S 790 64, 820 74"
            />

            {/* Station + travel rings + rotating coverage sweep */}
            <g transform="translate(286 168)">
              {!reduce ? (
                <g>
                  <path d="M0 0 L86 -14 A88 88 0 0 1 62 62 Z" fill="url(#sweep-fade)">
                    <animateTransform
                      attributeName="transform"
                      type="rotate"
                      from="-18"
                      to="342"
                      dur="7.5s"
                      begin="1.1s"
                      repeatCount="indefinite"
                    />
                  </path>
                </g>
              ) : null}
              <circle className="board-ring" r="28" style={{ ["--ring" as string]: "176" }} />
              <circle
                className="board-ring r2"
                r="56"
                style={{ ["--ring" as string]: "352" }}
              />
              <circle
                className="board-ring r3"
                r="88"
                style={{ ["--ring" as string]: "553" }}
              />
              <path d="M0 -7 L7 0 L0 7 L-7 0 Z" fill="#c4a870" />
              <circle r="2" fill="#121510" />
            </g>

            <path id="board-route" className="board-route" d={route} />
            {!reduce ? (
              <circle r="3.6" fill="#ece2cc" filter="url(#board-soft)">
                <animateMotion
                  dur="8.5s"
                  begin="2.2s"
                  repeatCount="indefinite"
                  path={route}
                />
              </circle>
            ) : null}

            <Mark x={168} y={78} delay="0.85s" label="Structure" />
            <Mark x={492} y={72} delay="1.1s" label="Wildland" />
            <Mark x={640} y={208} delay="1.35s" label="EMS" />
            <Mark x={236} y={214} delay="1.6s" label="Access" />

            {/* Soft pulse rings on hazards after they land */}
            {!reduce ? (
              <>
                <Pulse x={168} y={78} delay="1.4s" />
                <Pulse x={492} y={72} delay="1.65s" />
                <Pulse x={640} y={208} delay="1.9s" />
                <Pulse x={236} y={214} delay="2.15s" />
              </>
            ) : null}

            <text x="24" y="48" className="board-readout">
              45.6848° N
            </text>
            <text x="24" y="62" className="board-readout dim">
              121.1779° W
            </text>
            <text x="796" y="48" className="board-readout" textAnchor="end">
              N
            </text>
            <path
              d="M796 54 L796 72 M790 60 L796 54 L802 60"
              fill="none"
              stroke="#c4a870"
              strokeWidth="1"
            />
          </svg>

          <Image
            src="/brand/logo-ridge.png"
            alt=""
            width={671}
            height={270}
            priority
            className="board-ridge pointer-events-none absolute left-4 top-1/2 h-12 w-auto -translate-y-1/2 sm:left-7 sm:h-[4.75rem]"
          />

          <div className="board-legend absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-2.5 sm:px-7">
            <span>Community risk</span>
            <span>Standards of cover</span>
          </div>
        </div>
      </div>
    </TacticalFrame>
  );
}

function Mark({
  x,
  y,
  delay,
  label,
}: {
  x: number;
  y: number;
  delay: string;
  label: string;
}) {
  return (
    <g className="board-mark" style={{ animationDelay: delay }}>
      <circle cx={x} cy={y} r="3" fill="none" stroke="#c47a48" strokeWidth="1.2" />
      <circle cx={x} cy={y} r="1.3" fill="#c47a48" />
      <text x={x + 8} y={y + 3} className="board-label">
        {label}
      </text>
    </g>
  );
}

function Pulse({ x, y, delay }: { x: number; y: number; delay: string }) {
  return (
    <circle
      className="board-pulse"
      cx={x}
      cy={y}
      r="3"
      fill="none"
      stroke="#c47a48"
      strokeWidth="1"
      style={{ animationDelay: delay }}
    />
  );
}
