"use client";

import { useEffect, useState } from "react";
import { formatRange, todayName, type ScheduleEntry } from "@/lib/hours";
import { cn } from "@/lib/utils";

type Props = {
  schedule: ScheduleEntry[];
  className?: string;
};

/** Weekly hours with today highlighted (in the business's time zone). */
export function HoursTable({ schedule, className }: Props) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(todayName()), []);

  return (
    <dl className={cn("space-y-1 text-sm", className)}>
      {schedule.map((entry) => {
        const isToday = today !== null && entry.day === today;
        return (
          <div
            key={entry.day}
            className={cn(
              "flex items-center justify-between gap-4 rounded-md px-2 py-1.5",
              isToday && "bg-primary/10 font-semibold text-foreground",
            )}
          >
            <dt className={cn(!isToday && "text-muted-foreground")}>
              {entry.day}
              {isToday && <span className="sr-only"> (today)</span>}
            </dt>
            <dd className={cn("whitespace-nowrap tabular-nums", entry.closed && !isToday && "text-muted-foreground")}>
              {formatRange(entry)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
