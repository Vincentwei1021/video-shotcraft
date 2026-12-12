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

export interface ClipCutPhase {
  kind: CutTransitionKind;
  /** 相对片段起点的时间轴帧，与卡片的裁入和变速无关。 */
  start: number;
  duration: number;
  entering: boolean;
}

export function cutPhases(track: TrackData, isVisual: IsVisual) {
  const byClip = new Map<string, ClipCutPhase[]>();
  const add = (id: string, phase: ClipCutPhase) => {
    const list = byClip.get(id) ?? [];
    list.push(phase);
    byClip.set(id, list);
  };
  if (!track.clips.some((clip) => clip.transitionIn)) return byClip;
  for (const cut of clipCuts(track, isVisual)) {
    const transition = activeCutTransition(cut);
    if (!transition) continue;
    const { start, before, after } = cutTransitionWindow(cut, transition.duration);
    add(cut.from.id, { kind: transition.kind, start: start - cut.from.start, duration: before, entering: false });
    add(cut.to.id, { kind: transition.kind, start: 0, duration: after, entering: true });
  }
  return byClip;
}

/** Transform RGB only: painted pixels fade/wipe while fully transparent pixels stay transparent. */
export function cutPaintAtFrame(phases: readonly ClipCutPhase[], frame: number) {
  const phase = phases.find((p) => frame >= p.start && frame < p.start + p.duration);
  if (!phase) return null;
  const progress = (frame - phase.start) / (phase.duration - 1);
  const coverage = phase.entering ? 1 - progress : progress;
  if (coverage <= 0) return null;
  const brightness = `brightness(${1 - coverage})`;
  if (phase.kind === "fade-white") return { filter: `invert(1) ${brightness} invert(1)` };
  if (phase.kind === "fade-black" || coverage >= 1) return { filter: brightness };
  return { wipe: { edge: phase.entering ? 1 - coverage : coverage, entering: phase.entering } };
}
