export function approachState(progress) {
  const value = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = Math.min(3, Math.floor(value * 4));
  const phase = Math.max(0, Math.min(1, value * 4 - stage));
  const cuts = [0, 2.6, 7.6, 13.9, 16];
  const time = Math.min(479 / 30, cuts[stage] + phase * (cuts[stage + 1] - cuts[stage]));
  return { stage, phase, time, label: Math.max(0, Math.min(1, (value - 0.25) * 4)), launch: Math.max(0, Math.min(1, (value - 0.5) * 4)) };
}
