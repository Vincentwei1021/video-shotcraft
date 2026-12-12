import React, { useRef } from "react";
import type { PropField } from "../cards/types";
import { cardFps, inOffsetFps, sourceLength } from "../cards/types";
import { CARDS, isVisualClip } from "../cards/registry";
import { activeCutTransition, clipCuts, cutTransitionWindow, defaultCutTransitionDuration, MIN_CUT_TRANSITION_FRAMES } from "../cutTransitions";
import { CUT_TRANSITION_KINDS } from "../types";
import type { CutTransitionKind } from "../types";
import { findClip, useStore } from "../store";
import { MANIFEST } from '../cards/projectCards';
import { themedProps } from '../theme';
import { cardName, tx, useT, useTx } from "../i18n";

/** 单个属性控件：按 schema 字段类型渲染 */
const PropControl: React.FC<{
  field: PropField;
  value: unknown;
  onChange: (v: unknown) => void;
  onBegin: () => void;
}> = ({ field, value, onChange, onBegin }) => {
  switch (field.type) {
    case "text":
      return (
        <input
          type="text"
          value={String(value ?? "")}
          onFocus={onBegin}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "textarea":
      return (
        <textarea
          rows={3}
          value={String(value ?? "")}
          onFocus={onBegin}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "number":
      return (
        <span className="ctl-row">
          <input
            type="number"
            value={Number(value ?? 0)}
            min={field.min}
            max={field.max}
            step={field.step ?? 1}
            onFocus={onBegin}
            onChange={(e) => onChange(Number(e.target.value))}
          />
          {field.unit && <span className="unit">{field.unit}</span>}
        </span>
      );
    case "slider":
      return (
        <span className="ctl-row">
          <input
            type="range"
            value={Number(value ?? field.default)}
            min={field.min}
            max={field.max}
            step={field.step}
            onPointerDown={onBegin}
            onChange={(e) => onChange(Number(e.target.value))}
          />
          <span className="slider-val">
            {Number(value ?? field.default)}
            {field.unit ?? ""}
          </span>
        </span>
      );
    case "color":
      return (
        <span className="ctl-row">
          <input
            type="color"
            value={String(value ?? field.default)}
            onFocus={onBegin}
            onChange={(e) => onChange(e.target.value)}
          />
          <input
            type="text"
            className="color-text"
            value={String(value ?? field.default)}
            onFocus={onBegin}
            onChange={(e) => onChange(e.target.value)}
          />
        </span>
      );
    case "select":
      return (
        <select
          value={String(value ?? field.default)}
          onFocus={onBegin}
          onChange={(e) => onChange(e.target.value)}
        >
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>
              {tx(o.label)}
            </option>
          ))}
        </select>
      );
    case "boolean":
      return (
        <input
          type="checkbox"
          checked={Boolean(value ?? field.default)}
          onChange={(e) => {
            onBegin();
            onChange(e.target.checked);
          }}
        />
      );
  }
};

const Row: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="prop-row">
    <span className="prop-label">{label}</span>
    <span className="prop-ctl">{children}</span>
  </label>
);

const CutDurationInput: React.FC<{
  duration: number;
  onEdit: (frames: number, recordUndo: boolean) => void;
}> = ({ duration, onEdit }) => {
  const firstEdit = useRef(true);
  return (
    <input
      type="number"
      min={MIN_CUT_TRANSITION_FRAMES}
      step={1}
      defaultValue={duration}
      onFocus={() => { firstEdit.current = true; }}
      onChange={(e) => {
        const frames = Math.round(e.currentTarget.valueAsNumber);
        if (!Number.isFinite(frames) || frames < MIN_CUT_TRANSITION_FRAMES || frames === duration) return;
        // Timeline selection on pointerdown can unmount this input before blur fires.
        onEdit(frames, firstEdit.current);
        firstEdit.current = false;
      }}
      onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
      onBlur={(e) => { e.currentTarget.value = String(duration); }}
    />
  );
};

export const Inspector: React.FC = () => {
  const t = useT();
  const tx = useTx();
  const project = useStore((s) => s.project);
  const selectedClipId = useStore((s) => s.selectedClipId);
  const updateClip = useStore((s) => s.updateClip);
  const updateClipProps = useStore((s) => s.updateClipProps);
  const removeClip = useStore((s) => s.removeClip);
  const setCutTransition = useStore((s) => s.setCutTransition);
  const commit = useStore((s) => s.commit);

  const hit = selectedClipId ? findClip(project, selectedClipId) : null;
  // 连续编辑合并为一步撤销：间隔 >800ms 才压新快照
  const lastBeginRef = useRef(0);

  if (!hit) {
    return (
      <div className="inspector">
        <div className="panel-title">{t("insp.title")}</div>
        <div className="inspector-empty dim">
          {t("insp.empty1")}
          <br />
          {t("insp.empty2")}
          <br />
          {t("insp.empty3")}
          <br />
          <br />
          {t("insp.shortcuts1")}
          <br />
          {t("insp.shortcuts2")}
        </div>
      </div>
    );
  }

  const { track, clip } = hit;
  const card = CARDS[clip.cardId];
  const fps = project.fps;
  const cut = clipCuts(track, isVisualClip).find((candidate) => candidate.to.id === clip.id);
  const transition = cut && activeCutTransition(cut);
  const effectiveDuration = cut && transition ? cutTransitionWindow(cut, transition.duration).duration : 0;
  // 卡片编排帧率 ≠ 工程帧率（只有逐帧编排的卡需要提示；媒体卡按墙钟走无此问题）
  const srcFps = card ? cardFps(card) : fps;
  const fpsMismatch = !!card && card.timing !== "realtime" && srcFps !== fps;
  // 裁入点按源帧计（见 inOffsetFps），秒数换算不能一律用工程 fps
  const inFps = inOffsetFps(card, fps);
  // 每次编辑手势开始压一次撤销快照；短时间内的连续输入合并为一步
  const begin = () => {
    const now = Date.now();
    if (now - lastBeginRef.current > 800) commit();
    lastBeginRef.current = now;
  };

  return (
    <div className="inspector">
      <div className="panel-title">
        {card ? cardName(card) : clip.cardId}
        <span className="dim" style={{ marginLeft: 8, fontWeight: 400 }}>
          {tx(track.name)}
        </span>
      </div>

      <div className="inspector-scroll">
        {cut && (
          <section>
            <div className="sec-title">{t("cut.title")}</div>
            <Row label={t("cut.effect")}>
              <select
                value={transition?.kind ?? ""}
                onChange={(e) => {
                  const kind = e.target.value as CutTransitionKind | "";
                  setCutTransition(clip.id, kind ? {
                    kind, duration: transition?.duration ?? defaultCutTransitionDuration(fps),
                  } : null);
                }}
              >
                <option value="">{t("cut.none")}</option>
                {CUT_TRANSITION_KINDS.map((kind) => <option key={kind} value={kind}>{t(`cut.${kind}`)}</option>)}
              </select>
            </Row>
            {transition && (
              <>
                <Row label={t("cut.duration")}>
                  <CutDurationInput
                    key={clip.id}
                    duration={transition.duration}
                    onEdit={(frames, recordUndo) => setCutTransition(clip.id,
                      { kind: transition.kind, duration: frames }, { recordUndo })}
                  />
                </Row>
                {effectiveDuration < transition.duration && (
                  <div className="dim">{t("cut.limited", { n: effectiveDuration })}</div>
                )}
              </>
            )}
          </section>
        )}
        {card && card.schema.length > 0 && (
          <section>
            <div className="sec-title">{t("insp.contentStyle")}</div>
            {card.schema.map((field) => (
              <Row key={field.key} label={tx(field.label)}>
                <PropControl
                  field={field}
                  value={themedProps(MANIFEST, card, project.themeId, clip.props, project.themeColors)[field.key] ?? field.default}
                  onChange={(v) => updateClipProps(clip.id, { [field.key]: v })}
                  onBegin={begin}
                />
              </Row>
            ))}
          </section>
        )}

        <section>
          <div className="sec-title">{t("insp.timing")}</div>
          <Row label={t("insp.start")}>
            <span className="ctl-row">
              <input
                type="number"
                value={Number((clip.start / fps).toFixed(2))}
                min={0}
                step={0.1}
                onFocus={begin}
                onChange={(e) =>
                  updateClip(clip.id, { start: Math.max(0, Math.round(Number(e.target.value) * fps)) })
                }
              />
              <span className="unit">s</span>
            </span>
          </Row>
          <Row label={t("insp.duration")}>
            <span className="ctl-row">
              <input
                type="number"
                value={Number((clip.duration / fps).toFixed(2))}
                min={2 / fps}
                step={0.1}
                onFocus={begin}
                onChange={(e) =>
                  updateClip(clip.id, {
                    duration: Math.max(2, Math.round(Number(e.target.value) * fps)),
                  })
                }
              />
              <span className="unit">s</span>
            </span>
          </Row>
          <Row label={t("insp.speed")}>
            <span className="ctl-row">
              <input
                type="range"
                min={0.25}
                max={4}
                step={0.05}
                value={clip.speed}
                onPointerDown={begin}
                onChange={(e) => updateClip(clip.id, { speed: Number(e.target.value) })}
              />
              <span className="slider-val">{clip.speed}×</span>
            </span>
          </Row>
          <Row label="">
            <span className="ctl-row preset-row">
              {[0.5, 1, 1.5, 2].map((v) => (
                <button
                  key={v}
                  className={`mini preset${clip.speed === v ? " on" : ""}`}
                  onClick={() => {
                    begin();
                    updateClip(clip.id, { speed: v });
                  }}
                >
                  {v}×
                </button>
              ))}
            </span>
          </Row>
          <Row label={t("insp.inPoint")}>
            <span className="ctl-row">
              <input
                type="number"
                value={Number((clip.inOffset / inFps).toFixed(2))}
                min={0}
                step={0.1}
                onFocus={begin}
                onChange={(e) =>
                  updateClip(clip.id, {
                    inOffset: Math.max(0, Math.round(Number(e.target.value) * inFps)),
                  })
                }
              />
              <span className="unit">s</span>
            </span>
          </Row>
          {card && (
            <Row label="">
              <button
                className="mini"
                title={t("insp.restore.title")}
                onClick={() => {
                  begin();
                  updateClip(clip.id, {
                    duration: Math.max(
                      2,
                      Math.round((sourceLength(card, fps) - clip.inOffset) / clip.speed),
                    ),
                  });
                }}
              >
                {t("insp.restore")}
              </button>
            </Row>
          )}
          {fpsMismatch && (
            <div className="dim" style={{ fontSize: 11, lineHeight: 1.5, padding: "4px 0 2px" }}>
              {t("insp.fpsMismatch", { src: srcFps, fps, ratio: (srcFps / fps).toFixed(2), inv: (fps / srcFps).toFixed(2) })}
            </div>
          )}
        </section>

        <section>
          <div className="sec-title">{t("insp.layer")}</div>
          <Row label={t("insp.opacity")}>
            <span className="ctl-row">
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={clip.opacity}
                onPointerDown={begin}
                onChange={(e) => updateClip(clip.id, { opacity: Number(e.target.value) })}
              />
              <span className="slider-val">{Math.round(clip.opacity * 100)}%</span>
            </span>
          </Row>
          <Row label={t("insp.scale")}>
            <span className="ctl-row">
              <input
                type="range"
                min={0.2}
                max={3}
                step={0.01}
                value={clip.scale}
                onPointerDown={begin}
                onChange={(e) => updateClip(clip.id, { scale: Number(e.target.value) })}
              />
              <span className="slider-val">{clip.scale.toFixed(2)}</span>
            </span>
          </Row>
          <Row label={t("insp.x")}>
            <span className="ctl-row">
              <input
                type="number"
                value={clip.x}
                step={2}
                onFocus={begin}
                onChange={(e) => updateClip(clip.id, { x: Number(e.target.value) })}
              />
              <span className="unit">px</span>
            </span>
          </Row>
          <Row label={t("insp.y")}>
            <span className="ctl-row">
              <input
                type="number"
                value={clip.y}
                step={2}
                onFocus={begin}
                onChange={(e) => updateClip(clip.id, { y: Number(e.target.value) })}
              />
              <span className="unit">px</span>
            </span>
          </Row>
        </section>

        <section>
          <button className="btn danger" onClick={() => removeClip(clip.id)}>
            {t("insp.deleteClip")}
          </button>
        </section>
      </div>
    </div>
  );
};
