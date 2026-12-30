#!/usr/bin/env python3
"""生成与模板同名同尺寸的中性占位素材，逐项替换掉演示数据。

用途
----
Ink Press 模板自带的截图、卡片切片与音效用一套内部研究工具的虚构数据。
正式发布前必须整套替换。本脚本做两件事：

1. 列出模板里所有需要替换的素材（文件名 + 像素尺寸 + 用途），只读、不改文件；
2. 用 ``--apply`` 生成同尺寸的中性占位图覆盖同名 PNG，
   让"哪些位置用了素材、换上去会不会错位"在渲染里一眼可见。

用法
----
    python scripts/make-placeholder-assets.py --template-dir template
    python scripts/make-placeholder-assets.py --template-dir template --apply
    python scripts/make-placeholder-assets.py --template-dir template --apply --only projects

说明
----
- 只处理 PNG（截图与切片）；音效（public/audio/*.mp3）保持原样，仅在清单中列出，
  因为替换音效需要真实的授权素材，不能用生成文件顶替。
- 生成的占位图带文件名水印，便于在静帧里确认"这一格已经换掉了"。
- 依赖：Pillow（``pip install pillow``）。
"""

from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:  # pragma: no cover
    print("需要 Pillow：pip install pillow", file=sys.stderr)
    raise SystemExit(2)

# Windows 控制台默认 GBK，直接打印中文/符号会抛 UnicodeEncodeError；统一改为 UTF-8 输出。
for _stream in (sys.stdout, sys.stderr):
    try:
        _stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

PALETTE = [
    ((236, 242, 238), (58, 92, 70), (28, 52, 38)),
    ((238, 240, 245), (63, 79, 116), (32, 40, 66)),
    ((245, 240, 236), (124, 82, 54), (64, 42, 26)),
    ((240, 238, 246), (86, 70, 118), (44, 34, 62)),
]


def load_font(size: int):
    for name in ("C:/Windows/Fonts/msyh.ttc", "C:/Windows/Fonts/arial.ttf"):
        if os.path.exists(name):
            try:
                return ImageFont.truetype(name, size)
            except OSError:
                continue
    return ImageFont.load_default()


def make_placeholder(path: Path, index: int) -> None:
    with Image.open(path) as src:
        width, height = src.size
    bg, accent, ink = PALETTE[index % len(PALETTE)]
    img = Image.new("RGB", (width, height), bg)
    draw = ImageDraw.Draw(img)

    margin = max(4, min(width, height) // 24)
    draw.rectangle([0, 0, width, max(margin, height // 40)], fill=accent)
    draw.rectangle(
        [margin, margin * 2, width - margin, height - margin],
        outline=accent,
        width=max(2, margin // 4),
    )

    label = path.stem
    font = load_font(max(14, min(width, height) // 12))
    try:
        box = draw.textbbox((0, 0), label, font=font)
        draw.text(
            ((width - (box[2] - box[0])) / 2, (height - (box[3] - box[1])) / 2 - margin),
            label,
            fill=ink,
            font=font,
        )
    except OSError:
        pass

    img.save(path)


def main() -> int:
    parser = argparse.ArgumentParser(description="生成 / 列出 InK Press 模板的占位素材")
    parser.add_argument("--template-dir", required=True, help="template 目录（含 public/）")
    parser.add_argument("--apply", action="store_true", help="真正写入占位图（默认只列清单）")
    parser.add_argument("--only", default="", help="只处理文件名包含该子串的素材")
    args = parser.parse_args()

    template = Path(args.template_dir).resolve()
    live = template / "public" / "textures" / "live"
    audio = template / "public" / "audio"
    if not live.is_dir():
        print(f"找不到素材目录：{live}", file=sys.stderr)
        return 2

    pngs = sorted(p for p in live.glob("*.png") if not args.only or args.only in p.name)
    if not pngs:
        print("没有匹配到 PNG 素材", file=sys.stderr)
        return 2

    print(f"▸ 模板：{template}")
    print(f"▸ 素材：{len(pngs)} 个 PNG\n")
    print(f"{'文件':<26}{'尺寸':<14}动作")
    for path in pngs:
        with Image.open(path) as src:
            size = f"{src.size[0]}x{src.size[1]}"
        print(f"{path.name:<26}{size:<14}{'覆盖为占位图' if args.apply else '仅登记'}")

    if audio.is_dir():
        sounds = sorted(audio.glob("*.mp3"))
        if sounds:
            print(f"\n▸ 音效 {len(sounds)} 个（需人工替换为自有授权素材，脚本不生成）：")
            for item in sounds:
                print(f"  - {item.name}（{item.stat().st_size // 1024} KB）")

    if not args.apply:
        print("\n（未写入任何文件；加 --apply 生成同尺寸占位图）")
        return 0

    for index, path in enumerate(pngs):
        make_placeholder(path, index)
        print(f"  ✓ 已替换 {path.name}")
    print(f"\n✓ 已生成 {len(pngs)} 张占位图；下一步：改文案 → 零参数渲染 → 抽帧核对")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
