import { describe, expect, it } from "vitest";
import { clinicToday, openDays, slotsFor } from "@/lib/booking";
import { doctors } from "@/lib/clinic";

describe("Booking calendar", () => {
  it("uses the clinic's day in Los Angeles", () => {
    expect(clinicToday(new Date("2026-12-23T05:00:00Z"))).toBe("2026-12-22");
  });
  it("offers only days when the clinic is open", () => {
    const days = openDays("2026-12-22", 0);
    expect(days[0]).toBe("2026-12-23");
    expect(days).not.toContain("2026-12-25");
    expect(days).not.toContain("2026-12-27");
  });
  it("keeps every visit inside opening hours", () => {
    const saturday = slotsFor("elena-rivera", "2026-12-26", 45);
    expect(saturday[0]?.minutes).toBe(9 * 60);
    expect((saturday.at(-1)?.minutes ?? 0) + 45).toBeLessThanOrEqual(13 * 60);
  });
  it("always leaves something to choose", () => {
    for (let week = 0; week < 4; week++)
      for (const day of openDays("2026-12-22", week))
        for (const d of doctors)
          expect(
            slotsFor(d.id, day, 45).some((s) => s.free),
            `${d.id} ${day}`,
          ).toBe(true);
  });
});
