export const WALK_END = 12.5;

export function walkthroughStage(time: number) {
  if (time < 3) return 0;
  if (time < 6.5) return 1;
  if (time < 11.4) return 2;
  return 3;
}

export function walkthroughTime(top: number, height: number, viewport: number) {
  const distance = Math.max(1, height - viewport);
  return Math.min(1, Math.max(0, -top / distance)) * WALK_END;
}
