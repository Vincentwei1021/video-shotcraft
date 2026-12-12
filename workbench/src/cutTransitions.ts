import { CUT_TRANSITION_KINDS } from "./types";
import type { ClipData, CutTransition, CutTransitionKind, TrackData } from "./types";

export const MIN_CUT_TRANSITION_FRAMES = 4;
export const defaultCutTransitionDuration = (fps: number) => Math.max(MIN_CUT_TRANSITION_FRAMES, Math.round(fps * 0.4));
type IsVisual = (clip: ClipData) => boolean;

export interface ClipCut {
  from: ClipData;
  to: ClipData;
  frame: number;
  maxBefore: number;
  maxAfter: number;
}

/** 没有源素材余量也能用：接缝两侧各最多使用对应片段的一半。
 *  同一短片段的入、出转场不会打架；同轨别的视觉片段也不会被覆盖。 */
export function clipCuts(track: TrackData, isVisual: IsVisual): ClipCut[] {
  const visual = track.clips.filter((clip) => isVisual(clip) &&
    Number.isInteger(clip.start) && clip.start >= 0 &&
    Number.isInteger(clip.duration) && clip.duration > 0);
  const byEnd = new Map<number, ClipData[]>();
  for (const clip of visual) {
    const end = clip.start + clip.duration;
    const ending = byEnd.get(end) ?? [];
    ending.push(clip);
    byEnd.set(end, ending);
  }
  return visual.flatMap((to) => {
    const frame = to.start;
    const ending = byEnd.get(frame);
    if (to.duration < MIN_CUT_TRANSITION_FRAMES || ending?.length !== 1) return [];
    const [from] = ending;
    if (from.duration < MIN_CUT_TRANSITION_FRAMES) return [];
    let maxBefore = Math.floor(from.duration / 2);
    let maxAfter = Math.floor(to.duration / 2);
    for (const other of visual) {
      if (other === from || other === to) continue;
      const end = other.start + other.duration;
      if (other.start < frame && end > frame) return [];
      if (end <= frame) maxBefore = Math.min(maxBefore, frame - end);
      if (other.start >= frame) maxAfter = Math.min(maxAfter, other.start - frame);
    }
    return maxBefore >= 2 && maxAfter >= 2 ? [{ from, to, frame, maxBefore, maxAfter }] : [];
  });
}

export function activeCutTransition(cut: ClipCut): CutTransition | undefined {
  const value = cut.to.transitionIn;
  return value?.fromClipId === cut.from.id &&
    CUT_TRANSITION_KINDS.includes(value.kind) &&
    Number.isFinite(value.duration) &&
    value.duration >= MIN_CUT_TRANSITION_FRAMES
    ? value
    : undefined;
}

export function cutTransitionWindow(cut: ClipCut, duration: number) {
  const frames = Math.max(MIN_CUT_TRANSITION_FRAMES, Math.round(duration));
  const before = Math.min(cut.maxBefore, Math.floor(frames / 2));
  const after = Math.min(cut.maxAfter, Math.ceil(frames / 2));
  return { start: cut.frame - before, before, after, duration: before + after };
}

/** 首尾保持原画，切点两边完全覆盖，让底下两个实播片段无缝换画。 */
export function cutTransitionCoverage(frame: number, before: number, after: number) {
  if (frame < 0 || frame >= before + after) return 0;
  return frame < before ? frame / (before - 1) : (before + after - 1 - frame) / (after - 1);
}

export function cutTransitionPaint(kind: CutTransitionKind, frame: number, before: number, after: number) {
  const coverage = cutTransitionCoverage(frame, before, after);
  if (kind !== "wipe-black") return { background: kind === "fade-white" ? "#fff" : "#000", opacity: coverage };
  const uncovered = (1 - coverage) * 100;
  return {
    background: "#000",
    clipPath: frame < before ? `inset(0 ${uncovered}% 0 0)` : `inset(0 0 0 ${uncovered}%)`,
  };
}
