import { describe, expect, it } from "vitest";
import { walkthroughStage, walkthroughTime } from "@/lib/walkthrough";

describe("Casa Luma walkthrough", () => {
  it("shows the outside step from zero until three seconds", () => {
    expect(walkthroughStage(0)).toBe(0);
    expect(walkthroughStage(2.99)).toBe(0);
  });
  it("shows reception from three until 6.5 seconds", () => {
    expect(walkthroughStage(3)).toBe(1);
    expect(walkthroughStage(6.49)).toBe(1);
  });
  it("shows the hallway from 6.5 until 11.4 seconds", () => {
    expect(walkthroughStage(6.5)).toBe(2);
    expect(walkthroughStage(11.39)).toBe(2);
  });
  it("shows booking from 11.4 until the end", () => {
    expect(walkthroughStage(11.4)).toBe(3);
    expect(walkthroughStage(12.5)).toBe(3);
  });
  it("maps four viewport heights of scroll to the video and clamps at both ends", () => {
    expect(walkthroughTime(100, 5000, 1000)).toBe(0);
    expect(walkthroughTime(-2000, 5000, 1000)).toBe(6.25);
    expect(walkthroughTime(-4000, 5000, 1000)).toBe(12.5);
    expect(walkthroughTime(-5000, 5000, 1000)).toBe(12.5);
  });
});
