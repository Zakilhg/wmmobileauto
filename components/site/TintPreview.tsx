"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/*
 * Illustrative shade preview. VLT = visible light transmission: the share of
 * light the film lets through. These are common film shades, not product
 * tiers, and the drawing is a guide, not a promise of how a car will look.
 */
const STOPS = [
  { vlt: 70, name: "Barely there" },
  { vlt: 50, name: "Light" },
  { vlt: 35, name: "Medium" },
  { vlt: 20, name: "Dark" },
  { vlt: 5, name: "Limo" },
];

export function TintPreview({ className, compact = false }: { className?: string; compact?: boolean }) {
  const [index, setIndex] = useState(2);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const stop = STOPS[index];
  const film = (1 - stop.vlt / 100) * 0.94;

  return (
    <div className={cn("rounded-xl border border-border bg-card text-card-foreground", className)}>
      <div className="relative overflow-hidden rounded-t-xl bg-[#1e293b]">
        <svg viewBox="0 0 600 300" className="block w-full" aria-hidden>
          <defs>
            <clipPath id={`${id}-glass`}>
              <path d="M70 250 L120 92 Q130 64 162 60 L430 52 Q470 50 492 82 L548 168 Q560 186 560 206 L560 250 Z" />
            </clipPath>
          </defs>
          {/* Scene seen through the glass */}
          <g clipPath={`url(#${id}-glass)`}>
            <rect width="600" height="300" fill="#bfdbfe" />
            <rect y="150" width="600" height="150" fill="#cbd5e1" />
            <circle cx="452" cy="104" r="26" fill="#fef3c7" />
            <path d="M40 170 L40 120 L110 120 L110 170 Z M130 170 L130 96 L180 96 L180 170 Z M200 170 L200 134 L292 134 L292 170 Z M310 170 L310 110 L350 110 L350 170 Z M368 170 L368 128 L420 128 L420 170 Z M520 170 L520 118 L580 118 L580 170 Z" fill="#64748b" />
            <rect y="170" width="600" height="6" fill="#475569" />
            <path d="M232 250 L246 176 L256 176 L250 250 Z" fill="#334155" />
            <rect x="238" y="168" width="34" height="8" rx="2" fill="#334155" />
            {/* Film */}
            <rect width="600" height="300" fill="#05070d" style={{ opacity: film, transition: "opacity 300ms ease" }} />
            {/* Reflection */}
            <path d="M140 60 L210 60 L120 250 L60 250 Z" fill="#fff" opacity={0.06 + film * 0.08} />
          </g>
          {/* Door, frame and B-pillar */}
          <path
            d="M0 250 H600 V300 H0 Z"
            fill="#0f172a"
          />
          <path d="M70 250 L120 92 Q130 64 162 60 L430 52 Q470 50 492 82 L548 168 Q560 186 560 206 L560 250" fill="none" stroke="#020617" strokeWidth="10" />
          <rect x="318" y="50" width="16" height="204" fill="#020617" />
          <rect x="0" y="250" width="600" height="4" fill="#334155" />
          <rect x="190" y="272" width="64" height="8" rx="4" fill="#334155" />
          <rect x="420" y="272" width="64" height="8" rx="4" fill="#334155" />
        </svg>
        <span className="label-mono absolute left-4 top-4 rounded bg-black/60 px-2 py-1 text-white">
          Illustration
        </span>
      </div>

      <div className={cn("space-y-5 p-5", !compact && "md:p-7")}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="label-mono text-muted-foreground">Visible light through</p>
            <p className="font-mono text-5xl font-bold tabular leading-none">
              {stop.vlt}
              <span className="text-2xl text-muted-foreground">%</span>
            </p>
          </div>
          <p className="font-display text-2xl font-bold uppercase text-primary">{stop.name}</p>
        </div>

        <div>
          <label htmlFor={`${id}-range`} className="sr-only">
            Tint shade
          </label>
          <input
            id={`${id}-range`}
            type="range"
            min={0}
            max={STOPS.length - 1}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-valuetext={`${stop.vlt}% visible light, ${stop.name}`}
            className="h-11 w-full cursor-pointer accent-[#DC2626]"
          />
          <div className="flex justify-between" aria-hidden>
            {STOPS.map((s, i) => (
              <button
                key={s.vlt}
                type="button"
                tabIndex={-1}
                onClick={() => setIndex(i)}
                className={cn(
                  "label-mono min-h-8 px-1 transition-colors duration-150",
                  i === index ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {s.vlt}%
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          A rough guide: real film looks different in different light. We&apos;ll confirm what&apos;s street-legal in
          Virginia for your vehicle before we start.
        </p>
      </div>
    </div>
  );
}
