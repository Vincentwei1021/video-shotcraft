# Aventura nocturna

Short, editable neo-noir social-adventure film. The composition is authored in
Remotion at **1920 × 1080, 30 fps, exactly 450 frames / 15 seconds**. All scenes
are original SVG/vector artwork; there are no external image, video, font, or
generation dependencies.

## Run and render

```sh
npm install
npm run dev
npm run typecheck
npm run render
```

The Studio opens the `Nocturna` composition. Rendering writes a raw intermediate
and then trims the almost-silent AAC tail so the final MP4 container is exactly
15 seconds: `out/aventura-nocturna.mp4`. To render a frame for review:

```sh
npm run still -- out/qa/frame.png --frame=270
```

Node.js/npm, FFmpeg on `PATH`, and Remotion's Chromium download are required.
FFmpeg trims the near-silent AAC tail so the final container stays exactly 15
seconds. The soundtrack is copied from
`../../assets/audio/bgm/tonight-hiphop.mp3`; its Mixkit attribution is included
in `public/audio/ATTRIBUTION.md`.

## Edit

- `src/timeline.ts` is the single source for the five shot ranges and their story
  beats. The ranges are contiguous and sum to 450 frames.
- `src/Nocturna.tsx` contains the scene artwork, camera-like movement, rain,
  lighting, transitions, title treatments, and soundtrack mix.
- `storyboard.md` records the visual arc and frame-level pacing.
- Replace `public/audio/tonight-hiphop.mp3` and update its attribution to change
  the music; the composition fades it in and out automatically.

The shot boundaries are hard edits softened by short fades to black. No
non-deterministic animation or remote assets are used, so each frame can be
rendered and revised independently.
