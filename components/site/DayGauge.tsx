"use client";

import { useEffect, useState } from "react";
import { BUSINESS_TIME_ZONE, getOpenStatus, parseTime, type ScheduleEntry } from "@/lib/hours";
import { cn } from "@/lib/utils";

/*
 * A 24-hour dial in the shape of the logo's gauge. The red arc is today's
 * opening window (from the CMS schedule); the needle is the current time in
 * Northern Virginia. Everything time-based is computed after mount, because the
 * page itself is statically rendered.
 */

const CX = 160;
const CY = 160;
const R = 128; // arc radius
const SWEEP = 270; // degrees used for 24 h
const START = -135; // 0° = 12 o'clock, clockwise

const angleFor = (minutes: number) => START + (SWEEP * minutes) / 1440;

function point(angle: number, radius: number) {
  const rad = (angle * Math.PI) / 180;
  return [CX + radius * Math.sin(rad), CY - radius * Math.cos(rad)] as const;
}

function arcPath(fromMin: number, toMin: number, radius = R) {
  const a0 = angleFor(fromMin);
  const a1 = angleFor(toMin);
  const [x0, y0] = point(a0, radius);
  const [x1, y1] = point(a1, radius);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${radius} ${radius} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function zoned(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const clock = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
  return { day: get("weekday"), minutes, clock };
}

const HOUR_LABELS: Record<number, string> = { 0: "12A", 6: "6A", 12: "12P", 18: "6P", 24: "12A" };

type Props = { schedule: ScheduleEntry[]; className?: string };

export function DayGauge({ schedule, className }: Props) {
  const [now, setNow] = useState<ReturnType<typeof zoned> | null>(null);

  useEffect(() => {
    const tick = () => setNow(zoned(new Date()));
    // One frame at rest first, so the needle sweeps up to the current time.
    const first = window.setTimeout(tick, 60);
    const timer = window.setInterval(tick, 30_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);

  const entry = now ? schedule.find((s) => s.day?.toLowerCase() === now.day.toLowerCase()) : undefined;
  const open = entry && !entry.closed ? parseTime(entry.open) : null;
  const close = entry && !entry.closed ? parseTime(entry.close) : null;
  const status = now ? getOpenStatus(schedule) : null;
  const isOpen = status?.state === "open";
  const needle = now ? angleFor(now.minutes) : START;

  const ticks = Array.from({ length: 49 }, (_, i) => i * 30); // every 30 min

  return (
    <figure
      className={cn("relative select-none", className)}
      aria-label={
        status
          ? isOpen
            ? `Open now until ${status.state === "open" ? status.closesAt : ""}`
            : `Closed. ${status.state === "closed" && status.nextLabel ? status.nextLabel : ""}`
          : "Today's hours"
      }
    >
      <svg viewBox="0 0 320 268" className="w-full" aria-hidden>
        {/* Scale */}
        <path d={arcPath(0, 1440)} fill="none" stroke="var(--ink-line)" strokeWidth="2" />
        {ticks.map((m) => {
          const hour = m / 60;
          const major = Number.isInteger(hour) && hour % 6 === 0;
          const isHour = Number.isInteger(hour);
          const a = angleFor(m);
          const [x0, y0] = point(a, R - (major ? 18 : isHour ? 11 : 6));
          const [x1, y1] = point(a, R - 2);
          return (
            <line
              key={m}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke={major ? "var(--ink-foreground)" : "var(--ink-muted)"}
              strokeOpacity={major ? 0.9 : isHour ? 0.45 : 0.25}
              strokeWidth={major ? 2 : 1.25}
            />
          );
        })}
        {Object.entries(HOUR_LABELS).map(([h, label]) => {
          const [x, y] = point(angleFor(Number(h) * 60), R - 34);
          return (
            <text
              key={h}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="var(--ink-muted)"
              style={{ font: "500 10px var(--font-mono)", letterSpacing: "0.08em" }}
            >
              {label}
            </text>
          );
        })}

        {/* Today's opening window */}
        {open !== null && close !== null && close > open && (
          <>
            <path d={arcPath(open, close, R + 10)} fill="none" stroke="#DC2626" strokeOpacity="0.35" strokeWidth="8" />
            {now && now.minutes < close && (
              <path
                d={arcPath(Math.max(open, now.minutes), close, R + 10)}
                fill="none"
                stroke="#DC2626"
                strokeWidth="8"
              />
            )}
          </>
        )}

        {/* Needle + hub (same construction as the logo) */}
        <g
          style={{
            transform: `rotate(${needle}deg)`,
            transformOrigin: `${CX}px ${CY}px`,
            transition: "transform 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <path d={`M${CX - 5} ${CY} L${CX - 1.6} ${CY - R + 22} L${CX + 1.6} ${CY - R + 22} L${CX + 5} ${CY} Z`} fill="#DC2626" />
        </g>
        <circle cx={CX} cy={CY} r="13" fill="#DC2626" />
        <circle cx={CX} cy={CY} r="4" fill="var(--ink-raised)" />
      </svg>

      {/* Readout, sitting in the open bottom of the dial */}
      <figcaption className="-mt-3 flex flex-col items-center gap-1 text-center">
        <span className="font-mono text-3xl font-bold tabular text-ink-foreground md:text-4xl">
          {now ? now.clock : "--:--"}
        </span>
        <span className="label-mono text-ink-muted">{now ? `${now.day} · Virginia time` : "Loading hours"}</span>
        <span
          className={cn(
            "mt-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 label-mono",
            isOpen ? "bg-success/15 text-green-300" : "bg-ink-line/60 text-ink-foreground",
          )}
        >
          <span className={cn("size-1.5 rounded-full", isOpen ? "bg-green-400" : "bg-ink-muted")} aria-hidden />
          {!status
            ? "—"
            : status.state === "open"
              ? `Open · until ${status.closesAt}`
              : status.nextLabel
                ? `Closed · ${status.nextLabel.replace(/^Opens /, "opens ").replace(" at ", " ")}`
                : "Closed"}
        </span>
      </figcaption>
    </figure>
  );
}

/** Seven small bars: each day's opening window on a 24 h track. */
export function WeekStrip({ schedule, className }: Props) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(zoned(new Date()).day), []);

  return (
    <ol className={cn("grid grid-cols-7 gap-1.5", className)} aria-label="Opening hours this week">
      {DAYS.slice(1)
        .concat(DAYS[0])
        .map((day) => {
          const e = schedule.find((s) => s.day?.toLowerCase() === day.toLowerCase());
          const o = e && !e.closed ? parseTime(e.open) : null;
          const c = e && !e.closed ? parseTime(e.close) : null;
          const isToday = today === day;
          return (
            <li key={day} className="flex flex-col items-center gap-1.5">
              <span className="sr-only">
                {day}: {o !== null && c !== null ? `${e!.open} to ${e!.close}` : "closed"}
              </span>
              <span className="relative h-12 w-full overflow-hidden rounded-sm bg-ink-line/50" aria-hidden>
                {o !== null && c !== null && (
                  <span
                    className={cn("absolute inset-x-0 rounded-sm", isToday ? "bg-primary" : "bg-ink-muted/50")}
                    style={{ top: `${(o / 1440) * 100}%`, height: `${((c - o) / 1440) * 100}%` }}
                  />
                )}
              </span>
              <span className={cn("label-mono", isToday ? "text-ink-foreground" : "text-ink-muted")} aria-hidden>
                {day.slice(0, 2)}
              </span>
            </li>
          );
        })}
    </ol>
  );
}
