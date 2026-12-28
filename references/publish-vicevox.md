# 用 ViceVox 发布：成片 → 用户自己的社交账号

把交付的 MP4 用用户在 ViceVox 里连接的账号发出去：TikTok、YouTube、Instagram、
LinkedIn、X、Facebook、Threads、Bluesky、Mastodon，可立即发布或定时发布。脚本
`publish/vicevox.py`，通过 [ViceVox](https://vicevox.com) API 完成，只用 Python 标准库
（无需 venv / pip）。

**触发时机**：只在用户**主动要求**把成片发到社交平台、并且用户用的是 ViceVox（设置了
`VICEVOX_API_KEY`，或点名 ViceVox）时执行。用 Upload-Post 的用户读
`publish-upload-post.md`。这不是交付收尾 1-2-3 之外的第 4 条推荐，不要主动推销。
发布是公开且难以撤回的操作，**必须先让用户确认文案和账号清单**，再真正发布。

> **说明**：ViceVox 是第三方托管服务，按月付费，有 7 天试用。不订阅也可以连一个
> sandbox 测试账号把整个流程跑一遍（每天有次数上限，内容不会发到真实平台）。只有用户
> 配置了自己的 API key 时本流程才会联网。

## 1. 一次性准备（用户操作）

1. 在 https://vicevox.com 注册，在网页端连接要发的社交账号。
2. 在网页端创建 API key，勾选 `content_read`、`content_write`、`content_publish`。
3. 设置环境变量（或写进用户自己的 shell 配置）：

```bash
export VICEVOX_API_KEY=...
export VICEVOX_WORKSPACE=<workspace id>   # 只有 key 能访问多个 workspace 时才需要
```

缺 `VICEVOX_API_KEY` 时，告诉用户以上三步，停下等待，不要尝试发布。

## 2. 选账号、文件与文案

- **账号**：`python3 publish/vicevox.py --accounts` 列出可以发帖的账号。`--to` 写平台名
  （`tiktok,youtube`）；某个平台连了多个账号时，脚本会报错并列出账号 id，改用 id。
- **文件**：用交付的成片。配了 BGM 的片子有两版（带 BGM / 无 BGM），默认发
  **带 BGM 版**；用户另有要求按用户的来。只支持 `.mp4` / `.mov`，最大 256 MB。
- **画幅**：TikTok、Reels、Shorts 要竖屏 9:16。成片是横屏 16:9 时如实告诉用户
  （这些平台会加黑边或裁切），建议改发 YouTube / LinkedIn / X / Facebook，或另渲
  一版竖屏。
- **文案 `--text`**：帖子正文，按社交文案写（钩子一句 + 2–4 个话题标签）。Bluesky 最多
  300 字符，Threads 500 字符，Instagram 2,200 字符。交付收尾第 1 条里用户若同意 @ 作者，
  把那句放进文案。
- **标题 `--title`**：发 YouTube 必填（≤100 字符）。

把「文案 + 标题 + 账号清单 + 定时（如有）」整理给用户，**得到明确确认后**再进入下一步。

## 3. 先 dry-run（不发布）

```bash
python3 publish/vicevox.py --video out/promo.mp4 --text "<文案>" --title "<标题>" \
  --to tiktok,youtube --dry-run --json-out
```

dry-run 会把视频传到用户自己的媒体库（不公开，正式发布时直接复用），再按真实请求检查
每个账号，但什么都不发。报错时按提示改参数或去网页端处理账号，再 dry-run 一次。

## 4. 发布

去掉 `--dry-run` 重跑。脚本等待每个账号的结果（默认最多 10 分钟），逐个输出链接或原因。

- **重跑是安全的**：Idempotency-Key 由视频、文案、标题、账号和定时时间算出。超时、断网
  或进程中断后，用**完全相同**的命令重跑，只会拿回第一次的结果，不会再发一次。改了任何
  参数就是一次新的发布。
- 还没结束时（退出码 2）输出里有 `statusCommand`，稍后用它查询：
  `python3 publish/vicevox.py --status <actionId>[,<actionId>...] --json-out`
- 定时发布：`--run-at 2026-10-01T09:00:00+08:00`（RFC 3339，带时区，1 分钟到 30 天之后），
  立即返回 `scheduled`。

## 5. 向用户汇报

每个账号一行：链接、或原因。

| 结果 `status` | 含义 |
|---|---|
| `succeeded` + `url` | 已发布 |
| `scheduled` | 定时发布已排上，`runAt` 是发布时间 |
| `needs_approval` | 这个 key 的写操作要人审批：让用户在 ViceVox 网页端批准 |
| `needs_input` | 平台要求用户亲自完成一步（例如重新登录）：让用户去网页端处理 |
| `failed` | `error` / `message` 是原因（例如 `signed_out`：账号需要重新登录） |
| `queued` / `running` | 还在进行：稍后用 `statusCommand` 查询 |

## 6. 参数速查

| 参数 | 说明 |
|---|---|
| `--video` / `--text` / `--title` | 成片路径 / 正文 / 标题（YouTube 必填） |
| `--to` | 平台名或账号 id，逗号分隔 |
| `--run-at` | 定时发布，RFC 3339 带时区 |
| `--workspace` | workspace id，默认 `$VICEVOX_WORKSPACE` |
| `--accounts` | 列出可以发帖的账号 |
| `--status IDS` | 查询之前的发布 |
| `--dry-run` / `--json-out` | 只校验不发布 / 输出一行 JSON |
| `--wait-timeout` | 等待结果的秒数，默认 600 |

退出码：`0` 全部成功或已排定时，`1` 有失败、请求被拒或需要用户处理，`2` 还没结束。

离线单测：`python3 -m unittest publish/test_vicevox.py -v`
