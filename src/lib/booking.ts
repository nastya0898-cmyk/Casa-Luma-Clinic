import { visitPrices } from "./clinic-profiles";
import type { Lang } from "./clinic";

const DAY = 86_400_000;
const CLOSED = ["01-01", "12-25"];
export const WEEKS_AHEAD = 4;

const fromIso = (iso: string) => new Date(`${iso}T12:00:00Z`);
const toIso = (date: Date) => date.toISOString().slice(0, 10);

// The clinic's calendar day in Los Angeles, whatever the visitor's own time zone is.
export const clinicToday = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

// Opening days only: six per week (Sunday is closed), starting tomorrow.
export function openDays(today: string, week: number): string[] {
  const start = fromIso(today).getTime() + DAY * (1 + week * 7);
  return Array.from({ length: 7 }, (_, i) => new Date(start + i * DAY))
    .filter((d) => d.getUTCDay() !== 0 && !CLOSED.includes(toIso(d).slice(5)))
    .map(toIso);
}

export type Slot = { minutes: number; free: boolean };

// Example availability. It is stable for a doctor and day, so it never jumps while someone chooses.
export function slotsFor(doctor: string, day: string, duration: number): Slot[] {
  const saturday = fromIso(day).getUTCDay() === 6;
  const open = saturday ? 9 * 60 : 8 * 60;
  const close = saturday ? 13 * 60 : 18 * 60;
  const seed = [...`${doctor}${day}`].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  const slots: Slot[] = [];
  // Two of every five starts are taken, so a day is never completely full.
  for (let minutes = open, i = seed; minutes + duration <= close; minutes += 60, i += 1)
    slots.push({ minutes, free: ![0, 2].includes(i % 5) });
  return slots;
}

export const formatDay = (iso: string, lang: Lang, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", {
    ...options,
    timeZone: "UTC",
  }).format(fromIso(iso));

export const formatTime = (minutes: number, lang: Lang) =>
  new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  })
    .format(new Date(minutes * 60_000))
    .replace(/\s/g, "\u00a0");

export const visitsFor = (specialty: string) => visitPrices(specialty);
