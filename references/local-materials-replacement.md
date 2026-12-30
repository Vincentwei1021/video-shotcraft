# 素材替换操作卡（把 Ink Press 模板换成自有产品素材）

用途：把 Ink Press 成片模板 `template/` 里的上游演示素材，整套换成自己的产品截图 / 文案 / 音效，
然后用**零参数**命令渲染出自有宣传片。本文只覆盖"替换素材"这一段；镜头语言与工作流仍看 `SKILL.md`、
`template/TEMPLATE.md` 与 `references/shots/`。

## 〇、前置

- 工程位置：技能目录下 `template/`（含 `package.json`、`remotion.config.ts`、`src/`、`public/`）。
- 依赖：`npm install`（Remotion 4.0.484 + React 19）。
- 浏览器：`template/remotion.config.ts` 已内置 Chromium 内核浏览器自动选择
  （`REMOTION_BROWSER_EXECUTABLE` > Edge > Chrome）。若你的环境无法下载 Remotion 自带的
  Chrome Headless Shell，该配置会自动改用已安装的浏览器；也可手工传
  `--browser-executable="C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"`。
- 素材版权：模板自带截图是上游内部研究管理工具的**虚构演示数据**，音效见 `public/audio/ATTRIBUTION.md`；
  对外发布前必须整套替换为本产品素材（本卡默认按"替换后再发布"写）。

## 一、素材地图（`template/public/`）

| 类别 | 文件 | 尺寸（2x 素材） | 用途 |
|---|---|---|---|
| 整页截图 | `textures/live/projects-full.png` | 3840×3492 | 项目列表整页（第 1 幕主视觉） |
| 整页截图 | `textures/live/detail-full.png` | 3840×2344 | 详情页整页 |
| 整页截图 | `textures/live/papers-full.png` | 3840×2978 | 论文雷达整页 |
| 整页截图 | `textures/live/wbr-full.png` | 3840×2160 | 周报整页 |
| 整页截图 | `textures/live/detail-experiments.png` | 3.2MB | 详情页实验区整页 |
| 元素切片 | `textures/live/card1..card10.png`、`card4-hires.png` | 约 714×576 / 1432×1248 | 卡片元素（`card4-hires` 为 4x 高清） |
| 元素切片 | `textures/live/float-search.png`、`float-filter.png`、`float-section.png`、`float-stats.png` | 约 2k–2万字节 | 悬浮元素（搜索框 / 筛选器 / 段落 / 统计） |
| 元素切片 | `textures/live/nav.png` | 3840×122 | 顶部导航条 |
| 元素切片 | `textures/live/paper1..paper5.png` | 约 900×950 | 论文条目 |
| 元素切片 | `textures/live/projects-empty.png` | 104KB | 空态板 |
| 音效 | `audio/*.mp3`（11 个） | — | 钉帧音效；来源见 `public/audio/ATTRIBUTION.md` |

## 二、命名契约（改了会断链）

- `src/aifl/live-layout.json` 里的 `file` 字段与 `public/textures/live/` 下的**文件名一一对应**，
  坐标写在同一份 JSON 里（`pageW: 1920`，即 CSS 像素坐标系，素材本身是 2x 图）。
- 改文件名 = 断链；改 JSON 里的 `file` 同名同步即可。要换图不换名，直接覆盖同名 PNG。
- 元素切片必须**保持原始像素尺寸**：布局按固定坐标摆放，尺寸变了会出现错位或拉伸。

## 三、替换三步

### 1. 重新截整页图（2x）

- 用浏览器（或 `screenshot-framing.md` 的方法）对自己的产品截整页图，**页面宽度 1920 CSS px，导出 2x（3840 px 宽）**。
- 整页图只负责"被相机推近的底板"；卡片等可交互元素建议用**元素切片**单独提供，清晰度更好。

### 2. 按布局坐标裁元素切片

- 打开 `src/aifl/live-layout.json`，按其中每个元素的 `x / y / w / h`（CSS px），
  在 2x 整页图上裁出对应区域（乘 2 换算到像素），另存为同名 PNG 覆盖原文件。
- 例：`projects` 页 `card1.png` 在 `x=408, y=247, w=357.3, h=288` → 在 3840 宽的整页图上裁
  `(816, 494, 714×576)`，尺寸与原 `card1.png`（714×576）完全一致。
- 裁完先自查：尺寸与原文件一致、主体在中央安全区、背景色与页面底色一致（避免拼贴感）。

### 3. 换文案

- `src/aifl/Main.tsx`：
  - `TITLE_CARDS` — 4 张字卡文案（含 `*斜体*` 强调词、`sub` / `subDigits` 副标）。
  - `CAPTIONS` — 底部通栏字幕，按帧号（`from` / `duration`）钉位。
- 场景级文案在各 `src/aifl/live/Scene*.tsx` 的 `*_DEFAULTS` 里，改默认值即可（工作台属性面板读的就是它们）。
- 换完记得同步 `src/aifl/workbench.ts`（若改了组件导出名）。

## 四、零参数渲染与验收

```powershell
cd <template 目录>
npm install
npx remotion still src/index.ts AiflPromo out/qa/f150.png --frame=150   # 单帧快检
npx remotion render src/index.ts AiflPromo out/promo.mp4                     # 整片（1085 帧 / 36.2s）
```

验收三点：

1. `ffprobe` 看时长 / 分辨率 / 音轨：`1920x1080, 30fps, h264 + aac`，时长应约 36.2s。
2. 抽帧看三处：开场（0–3s）、中段（18s）、收尾（35s）——确认新素材出现、无旧演示数据残留。
3. 文字与字幕：检查换过的字卡/字幕是否溢出卡片或压住画面。

## 五、容易踩的坑

- **不要在整页图上写业务数据当装饰**：数据要用 HTML 文字层表达，图片只当背景与证据截图。
- **坐标错位**：元素切片尺寸与 `live-layout.json` 不一致时，飞入动画会错位——先对尺寸再对位置。
- **音频钉帧**：`CAPTIONS`/SFX 的 `from` 是绝对帧号，改了镜头长度要同步改，否则音画错位。
- **别用旧 demo 数据发布**：上游演示数据含虚构人名与内部工具信息，发布前必须清干净。
