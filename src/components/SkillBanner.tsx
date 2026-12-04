"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { TacticalFrame } from "@/components/TacticalFrame";

const route =
  "M338 158 C 430 150, 488 108, 548 116 S 660 176, 724 132";

/** Logo banner: a coverage study, a risk picture, and the software that keeps both. */
export function SkillBanner() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <TacticalFrame>
      <div className="skill-banner" aria-label="Hogback field board">
        <div className="relative aspect-[41/14] w-full sm:aspect-auto sm:min-h-[268px] sm:flex-1">
          <svg
            className="absolute inset-x-0 bottom-0 top-3 h-auto w-full"
            viewBox="0 0 820 280"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern id="board-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#c4a870" strokeWidth="0.6" opacity="0.16" />
              </pattern>
              <radialGradient id="board-wash" cx="42%" cy="55%" r="55%">
                <stop offset="0%" stopColor="#c4a870" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#121510" stopOpacity="0" />
              </radialGradient>
              <filter id="board-soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="0.4" />
              </filter>
            </defs>
            <rect width="820" height="280" fill="url(#board-grid)" />
            <rect width="820" height="280" fill="url(#board-wash)" />

            <path className="board-contour c1" d="M0 214 C 90 186, 150 132, 236 148 S 360 230, 448 186 S 560 96, 668 128 S 760 196, 820 156" />
            <path className="board-contour c2" d="M0 242 C 110 220, 176 168, 268 184 S 400 258, 500 214 S 620 150, 720 176 S 790 210, 820 196" />
            <path className="board-contour c3" d="M20 86 C 110 64, 180 112, 270 94 S 400 46, 492 78 S 620 146, 730 92 S 790 64, 820 74" />

            <g transform="translate(338 158)">
              <circle className="board-ring" r="26" style={{ ["--ring" as string]: "164" }} />
              <circle className="board-ring r2" r="54" style={{ ["--ring" as string]: "340" }} />
              <circle className="board-ring r3" r="86" style={{ ["--ring" as string]: "541" }} />
              <path d="M0 -8 L8 0 L0 8 L-8 0 Z" fill="#c4a870" />
              <circle r="2.2" fill="#121510" />
            </g>

            <path id="board-route" className="board-route" d={route} />
            {!reduce ? (
              <circle r="3.4" fill="#ece2cc" filter="url(#board-soft)">
                <animateMotion dur="9s" begin="2.4s" repeatCount="indefinite" path={route} />
              </circle>
            ) : null}

            <Mark x={168} y={78} delay="0.9s" label="Structure" />
            <Mark x={492} y={72} delay="1.15s" label="Wildland" />
            <Mark x={640} y={208} delay="1.4s" label="EMS" />
            <Mark x={236} y={214} delay="1.65s" label="Access" />

            <text x="24" y="28" className="board-readout">45.6848° N</text>
            <text x="24" y="42" className="board-readout dim">121.1779° W</text>
            <text x="748" y="28" className="board-readout" textAnchor="end">N</text>
            <path d="M748 34 L748 52 M742 40 L748 34 L754 40" fill="none" stroke="#c4a870" strokeWidth="1" />
          </svg>

          <Image
            src="/brand/logo-ridge.png"
            alt=""
            width={671}
            height={270}
            priority
            className="board-ridge pointer-events-none absolute left-4 top-1/2 h-12 w-auto -translate-y-1/2 sm:left-6 sm:h-[4.5rem]"
          />
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-khaki/20 p-3 sm:flex sm:w-56 sm:flex-col sm:justify-center sm:gap-2.5 sm:border-l sm:border-t-0 sm:px-4 sm:py-5">
          <p className="col-span-3 hidden font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-khaki sm:block">
            Field software
          </p>
          <Pane kicker="Map" delay="0.35s">
            <svg viewBox="0 0 120 36" className="mt-1 h-7 w-full" aria-hidden="true">
              <path className="board-mini" d="M2 28 C 24 16, 40 22, 58 14 S 92 8, 118 18" />
              <circle cx="58" cy="14" r="2.2" fill="#c4a870" />
            </svg>
          </Pane>
          <Pane kicker="Docs" delay="0.55s">
            <span className="board-bar" />
            <span className="board-bar w-4/5" />
            <span className="board-bar w-2/3" />
          </Pane>
          <Pane kicker="Field" delay="0.75s">
            <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-bone/80">
              <span className="h-1.5 w-1.5 rounded-full bg-khaki" />
              Unit in service
            </span>
          </Pane>
        </div>

        <div className="board-legend absolute bottom-0 left-0 right-0 hidden items-center justify-between px-5 py-2 sm:flex sm:right-56">
          <span>Community risk</span>
          <span>Standards of cover</span>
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

function Pane({
  kicker,
  delay,
  children,
}: {
  kicker: string;
  delay: string;
  children: ReactNode;
}) {
  return (
    <div className="board-pane" style={{ animationDelay: delay }}>
      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-khaki">
        {kicker}
      </p>
      {children}
    </div>
  );
}
