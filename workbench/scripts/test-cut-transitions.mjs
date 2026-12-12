import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const transpile = (code) => ts.transpileModule(code, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
require.extensions[".ts"] = (mod, filename) => mod._compile(transpile(fs.readFileSync(filename, "utf8")), filename);
const { activeCutTransition, clipCuts, cutTransitionPaint, cutTransitionWindow } = require("../src/cutTransitions.ts");
const { projectEndFrame } = require("../src/types.ts");

const clip = (id, start, duration, extra = {}) => ({
  id, start, duration, cardId: "visual", inOffset: 0, speed: 1, x: 0, y: 0, opacity: 1, scale: 1, props: {}, ...extra,
});
const track = (clips, id = "shots") => ({ id, name: id, clips });
const isVisualClip = (clip) => clip.cardId === "visual";
const cuts = (clips) => clipCuts(track(clips), isVisualClip);
const fade = { kind: "fade-black", duration: 12 };

test("only an unambiguous same-track visual butt cut can receive a transition", () => {
  const a = clip("a", 0, 10);
  const b = clip("b", 10, 10);
  assert.deepEqual(cuts([b, a, clip("sound", 0, 21, { cardId: "audio" })]).map(c => c.frame), [10]);
  for (const clips of [
    [a, { ...b, start: 11 }], [a, { ...b, start: 9 }], [a, { ...b, duration: 3 }],
    [a, b, clip("crosses-cut", 9, 9)], [a, b, clip("same-start", 10, 9)],
    [a, b, clip("same-end", 2, 8)], [a, { ...b, cardId: "missing" }],
  ]) assert.deepEqual(cuts(clips), []);
});

test("windows use only available frames and cannot collide on the same short clip", () => {
  const [first, second] = cuts([clip("a", 0, 30), clip("b", 30, 8), clip("c", 38, 30)]);
  const left = cutTransitionWindow(first, 21);
  const right = cutTransitionWindow(second, 21);
  assert.deepEqual(left, { start: 20, before: 10, after: 4, duration: 14 });
  assert.equal(left.start + left.duration, right.start);
  const [bounded] = cuts([clip("a", 0, 30), clip("b", 30, 20), clip("overlap-a", 1, 26), clip("overlap-b", 33, 5)]);
  assert.deepEqual(cutTransitionWindow(bounded, 18), { start: 27, before: 3, after: 3, duration: 6 });
});

test("the dip and wipe fully cover the cut and leave the first and last frames alone", () => {
  const paint = (kind, frame) => cutTransitionPaint(kind, frame, 3, 3);
  assert.deepEqual(Array.from({ length: 6 }, (_, f) => paint("fade-black", f).opacity), [0, 0.5, 1, 1, 0.5, 0]);
  assert.deepEqual(paint("fade-white", 3), { background: "#fff", opacity: 1 });
  assert.deepEqual(Array.from({ length: 6 }, (_, f) => paint("wipe-black", f).clipPath), [
    "inset(0 100% 0 0)", "inset(0 50% 0 0)", "inset(0 0% 0 0)",
    "inset(0 0 0 0%)", "inset(0 0 0 50%)", "inset(0 0 0 100%)",
  ]);
});

test("old or invalid saved records are ignored and a valid record round-trips by clip IDs", () => {
  const a = clip("a", 0, 10);
  const b = clip("b", 10, 20);
  for (const transitionIn of [undefined, null, [], { ...fade, fromClipId: "someone-else" },
    { ...fade, fromClipId: "a", kind: "unsupported" }, { ...fade, fromClipId: "a", duration: "12" }]) {
    assert.equal(activeCutTransition(cuts([a, { ...b, transitionIn }])[0]), undefined);
  }
  const transitionIn = { ...fade, fromClipId: "a" };
  assert.deepEqual(activeCutTransition(cuts(JSON.parse(JSON.stringify([a, { ...b, transitionIn }])))[0]), transitionIn);
});

const storeSource = transpile(fs.readFileSync(new URL("../src/store.ts", import.meta.url), "utf8"));
const storeFor = (clips) => {
  const project = { name: "Test", fps: 30, width: 1920, height: 1080, tracks: [track(clips), track([], "other")] };
  const mod = { exports: {} };
  const mocks = {
    "./cards/registry": { CARDS: {}, isVisualClip },
    "./demoProject": { demoProject: () => project },
    "./cards/projectCards": { MANIFEST: null },
    "./projectImport": { buildProjectFromManifest: () => project },
    "./i18n": { t: (key) => key },
  };
  runInNewContext(storeSource, {
    module: mod, exports: mod.exports, URLSearchParams,
    require: (id) => mocks[id] ?? (id.startsWith("./") ? require(`../src/${id.slice(2)}.ts`) : require(id)),
    localStorage: { getItem: () => null, setItem: () => {} },
    window: { location: { search: "", pathname: "/" }, addEventListener: () => {} },
    document: { addEventListener: () => {} }, setTimeout: () => 0, clearTimeout: () => {},
  });
  return {
    state: mod.exports.useStore.getState,
    lookup: (id) => mod.exports.findClip(mod.exports.useStore.getState().project, id)?.clip,
  };
};

test("setting and removing a seam is undoable without changing timing, playback, or props", () => {
  const a = clip("a", 0, 15);
  const b = clip("b", 15, 20, { inOffset: 5, speed: 2, props: { muted: false } });
  const { state, lookup } = storeFor([a, b]);
  state().setCutTransition("b", fade);
  state().setCutTransition("b", fade); // no-op must not add history
  assert.equal(state().past.length, 1);
  assert.equal(projectEndFrame(state().project), 35);
  const { transitionIn, ...unchanged } = JSON.parse(JSON.stringify(lookup("b")));
  assert.deepEqual(unchanged, b);
  assert.deepEqual(transitionIn, { ...fade, fromClipId: "a" });
  state().setCutTransition("b", null);
  assert.equal(lookup("b").transitionIn, undefined);
  state().undo();
  assert.equal(lookup("b").transitionIn.kind, fade.kind);
  state().undo();
  assert.equal(lookup("b").transitionIn, undefined);
  state().redo();
  assert.equal(lookup("b").transitionIn.kind, fade.kind);
});

test("moving, splitting, duplicating and deleting leave transitions on the intended cut", () => {
  const { state, lookup } = storeFor([clip("a", 0, 30), clip("b", 30, 30), clip("c", 60, 30)]);
  state().setCutTransition("b", fade);
  state().setCutTransition("c", fade);
  state().moveClipToTrack("b", "other");
  assert.equal(lookup("b").transitionIn.fromClipId, "a");
  assert.equal(clipCuts(state().project.tracks[0], isVisualClip).length, 0);
  state().moveClipToTrack("b", "shots");
  assert.ok(activeCutTransition(clipCuts(state().project.tracks[0], isVisualClip).find(c => c.to.id === "b")));
  state().splitClip("b", 45);
  const tail = state().selectedClipId;
  assert.equal(lookup(tail).transitionIn, undefined);
  assert.equal(lookup("b").transitionIn.fromClipId, "a");
  assert.equal(lookup("c").transitionIn.fromClipId, tail);
  state().duplicateClip("c");
  assert.equal(lookup(state().selectedClipId).transitionIn, undefined);
  state().removeClip(tail);
  assert.equal(lookup("c").transitionIn, undefined);
  state().undo();
  assert.equal(lookup("c").transitionIn.fromClipId, tail);
  state().moveClipToTrack(tail, "other");
  state().removeTrack("other");
  assert.equal(lookup("c").transitionIn, undefined);
});
