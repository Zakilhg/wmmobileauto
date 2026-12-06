import type { Hours } from "@/lib/sanity/types";

export const BUSINESS_TIME_ZONE = "America/New_York";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type ScheduleEntry = NonNullable<Hours["schedule"]>[number];

/** Parses "8:00 AM", "8am", "17:30" into minutes after midnight. */
export function parseTime(value?: string): number | null {
  if (!value) return null;
  const match = value.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*([ap]\.?m\.?)?$/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2] || 0);
  const meridiem = match[3]?.toLowerCase().replace(/\./g, "");
  if (meridiem === "pm" && hours < 12) hours += 12;
  if (meridiem === "am" && hours === 12) hours = 0;
  if (hours > 23 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function zonedNow(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value || "";
  return {
    day: get("weekday"),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function findEntry(schedule: ScheduleEntry[], day: string) {
  return schedule.find((entry) => entry.day?.toLowerCase() === day.toLowerCase());
}

export function formatRange(entry?: ScheduleEntry) {
  if (!entry || entry.closed || !entry.open || !entry.close) return "Closed";
  return `${entry.open} – ${entry.close}`;
}

export type OpenStatus =
  | { state: "open"; closesAt: string }
  | { state: "closed"; nextLabel: string | null };

/** Works out whether the business is open right now, in its own time zone. */
export function getOpenStatus(schedule: ScheduleEntry[], now = new Date()): OpenStatus {
  const { day, minutes } = zonedNow(now);
  const today = findEntry(schedule, day);
  const open = parseTime(today?.open);
  const close = parseTime(today?.close);

  if (today && !today.closed && open !== null && close !== null && minutes >= open && minutes < close) {
    return { state: "open", closesAt: today.close! };
  }

  // Later today?
  if (today && !today.closed && open !== null && minutes < open) {
    return { state: "closed", nextLabel: `Opens today at ${today.open}` };
  }

  const todayIndex = DAYS.indexOf(day);
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = DAYS[(todayIndex + offset) % 7];
    const entry = findEntry(schedule, nextDay);
    if (entry && !entry.closed && parseTime(entry.open) !== null) {
      const label = offset === 1 ? "tomorrow" : nextDay;
      return { state: "closed", nextLabel: `Opens ${label} at ${entry.open}` };
    }
  }

  return { state: "closed", nextLabel: null };
}

export function todayName(now = new Date()) {
  return zonedNow(now).day;
}

/** schema.org OpeningHoursSpecification entries for structured data. */
export function openingHoursSpecification(schedule: ScheduleEntry[]) {
  return schedule
    .filter((entry) => entry.day && !entry.closed && parseTime(entry.open) !== null && parseTime(entry.close) !== null)
    .map((entry) => {
      const toHHMM = (value?: string) => {
        const total = parseTime(value)!;
        return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
      };
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: entry.day,
        opens: toHHMM(entry.open),
        closes: toHHMM(entry.close),
      };
    });
}
