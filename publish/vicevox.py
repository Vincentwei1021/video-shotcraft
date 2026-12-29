#!/usr/bin/env python3
"""成片发布到用户自己的社交账号（ViceVox API）。

把交付的 MP4 用用户在 ViceVox 里连接的账号发出去：TikTok、YouTube、Instagram、
LinkedIn、X、Facebook、Threads、Bluesky、Mastodon。只在用户明确要求发布、并确认过
文案与账号后执行，流程见 references/publish-vicevox.md。

仅用 Python 标准库，无需 venv / pip。环境变量：
  VICEVOX_API_KEY     ViceVox 网页端创建的 API key（content_read、content_write、content_publish）
  VICEVOX_WORKSPACE   可选：key 能访问多个 workspace 时指定一个（也可用 --workspace）

用法：
  # 列出可以发帖的账号
  python3 publish/vicevox.py --accounts

  # 只校验，不发布：上传视频到用户自己的媒体库，按真实请求检查每个账号
  python3 publish/vicevox.py --video out/promo.mp4 --text "..." --to tiktok,youtube \\
      --title "..." --dry-run

  # 发布并等待每个账号的结果
  python3 publish/vicevox.py --video out/promo.mp4 --text "..." --to tiktok,youtube --title "..."

  # 定时发布（RFC 3339，1 分钟到 30 天之后）
  python3 publish/vicevox.py --video out/promo.mp4 --text "..." --to linkedin,x \\
      --run-at 2026-10-01T09:00:00+08:00

  # 查询之前的发布
  python3 publish/vicevox.py --status <action_id>[,<action_id>...]

行为要点：
  * 视频按 SHA-256 只上传一次；同一文件再次上传时直接复用媒体库里的那份。
  * 防重复发布：Idempotency-Key 由视频、文案、标题、账号和定时时间算出。同样的
    输入重跑只会拿回第一次的结果，不会再发一次，所以断网、超时后重跑是安全的。
  * --to 接受平台名或账号 id。某平台连了多个账号时必须用账号 id。
  * 一次请求对所有账号要么全部受理、要么全部拒绝（参数错误时什么都不会发出）。
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

API_BASE = "https://api.vicevox.com"
VIDEO_TYPES = {".mp4": "video/mp4", ".mov": "video/quicktime"}
MAX_VIDEO_BYTES = 256 * 1024 * 1024  # 一个动作最多发送 256 MB 的单个文件
DONE = {"succeeded", "failed", "canceled", "scheduled", "needs_approval", "needs_input"}
DEFAULT_WAIT_SECS = 600
USER_AGENT = "video-shotcraft-vicevox/1.0"  # 默认的 Python-urllib 会被 API 前面的防火墙拦下（403）


class ApiError(Exception):
    def __init__(self, status: int, code: str, detail: str, retry_after: int | None = None):
        super().__init__(f"HTTP {status} {code}: {detail}")
        self.status, self.code, self.detail, self.retry_after = status, code, detail, retry_after


def log(msg: str) -> None:
    print(msg, file=sys.stderr, flush=True)


def _request(method: str, url: str, api_key: str | None, *, body: dict | None = None,
             data: bytes | None = None, headers: dict | None = None, timeout: int = 130) -> dict:
    """一次 HTTP 请求。2xx 返回 JSON（空响应为 {}），其余抛 ApiError；网络错误原样抛出。"""
    hdrs = {"User-Agent": USER_AGENT, **(headers or {})}
    if api_key:
        hdrs["Authorization"] = f"Bearer {api_key}"
    if body is not None:
        data = json.dumps(body).encode()
        hdrs["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, method=method, headers=hdrs)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            err = json.loads(raw or b"{}")
        except ValueError:
            err = {}
        retry = e.headers.get("Retry-After") if e.headers else None
        raise ApiError(e.code, err.get("code") or "http_error",
                       err.get("detail") or err.get("message") or err.get("title") or raw[:200].decode(errors="replace"),
                       int(retry) if retry and retry.isdigit() else None) from None
    return json.loads(raw) if raw.strip() else {}


def api(method: str, path: str, api_key: str, **kw) -> dict:
    url = path if path.startswith("http") else API_BASE + path
    return _request(method, url, api_key, **kw)


def pick_workspace(api_key: str, wanted: str | None) -> str:
    if wanted:
        return wanted
    spaces = api("GET", "/v1/agency/workspaces", api_key)
    spaces = spaces.get("workspaces", spaces) if isinstance(spaces, dict) else spaces
    if len(spaces) == 1:
        return spaces[0]["id"]
    names = ", ".join(f"{s['id']} ({s.get('name', '')})" for s in spaces)
    raise SystemExit(f"这个 key 能访问 {len(spaces)} 个 workspace，用 --workspace 或 VICEVOX_WORKSPACE 指定一个：{names}")


def list_accounts(api_key: str, ws: str) -> list[dict]:
    """workspace 里状态为 active 且能发帖的账号。"""
    accounts, cursor = [], None
    while True:
        q = {"status": "active", "limit": 100, **({"cursor": cursor} if cursor else {})}
        page = api("GET", f"/v1/workspaces/{ws}/accounts?{urllib.parse.urlencode(q)}", api_key)
        accounts += [a for a in page.get("accounts", []) if "post" in a.get("actions", ["post"])]
        cursor = page.get("next_cursor")
        if not cursor:
            return accounts


def resolve_targets(accounts: list[dict], to: list[str]) -> list[dict]:
    """--to 的每一项是平台名或账号 id。"""
    by_id = {a["id"]: a for a in accounts}
    picked: dict[str, dict] = {}
    for item in to:
        if item in by_id:
            picked[item] = by_id[item]
            continue
        on_platform = [a for a in accounts if a["platform"] == item.lower()]
        if not on_platform:
            raise SystemExit(f"没有可以发帖的 {item} 账号。先在 ViceVox 网页端连接，或用 --accounts 查看。")
        if len(on_platform) > 1:
            ids = ", ".join(f"{a['id']} (@{a.get('handle') or a.get('label')})" for a in on_platform)
            raise SystemExit(f"{item} 连了 {len(on_platform)} 个账号，用账号 id 指定：{ids}")
        picked[on_platform[0]["id"]] = on_platform[0]
    return list(picked.values())


def file_digest(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def upload_video(api_key: str, ws: str, path: Path, digest: str, wait_secs: int = 300) -> str:
    """把视频放进 workspace 媒体库，等到 ready，返回媒体 id。"""
    intent = api("POST", f"/v1/workspaces/{ws}/media", api_key, body={
        "filename": path.name, "mime_type": VIDEO_TYPES[path.suffix.lower()],
        "bytes": path.stat().st_size, "checksum_sha256": digest,
    })
    asset_id = intent["asset"]["id"]
    if intent.get("outcome") == "already_present":
        restore = (intent.get("duplicate") or {}).get("restore_url")
        if restore:  # 同一文件在回收站里：先恢复
            api("POST", restore, api_key)
    else:
        log(f"上传 {path.name}（{path.stat().st_size // 1024} KB）…")
        _request("PUT", intent["upload_url"], None, data=path.read_bytes(),
                 headers=intent.get("required_headers") or {}, timeout=600)
        api("POST", intent["finalize_url"], api_key)
    deadline = time.monotonic() + wait_secs
    while True:
        asset = api("GET", f"/v1/workspaces/{ws}/media/{asset_id}", api_key)
        if asset.get("status") == "ready":
            return asset_id
        if asset.get("status") not in ("uploading", "processing"):
            raise SystemExit(f"视频没有通过检查：status={asset.get('status')} {asset.get('failure_code') or ''}")
        if time.monotonic() > deadline:
            raise SystemExit(f"视频 {asset_id} 在 {wait_secs} 秒内没有 ready，稍后重跑即可（不会重复上传）。")
        time.sleep(3)


def build_post(args, media_id: str, account_ids: list[str]) -> dict:
    body = {"account_ids": account_ids, "type": "post", "text": args.text, "media": [media_id]}
    if args.title:
        body["title"] = args.title
    if args.run_at:
        body["run_at"] = args.run_at
    return body


def idempotency_key(body: dict, digest: str) -> str:
    """同样的视频、文案、标题、账号和定时时间得到同一个 key。"""
    seed = json.dumps({**body, "media": [digest], "account_ids": sorted(body["account_ids"])}, sort_keys=True)
    return "video-shotcraft-" + hashlib.sha256(seed.encode()).hexdigest()[:48]


def submit(api_key: str, ws: str, body: dict, key: str, attempts: int = 4) -> list[dict]:
    """发布请求。网络错误、5xx、短 429 用同一个 key 重试：服务端只会执行一次。"""
    for attempt in range(1, attempts + 1):
        try:
            res = api("POST", f"/v1/workspaces/{ws}/actions", api_key,
                      body={**body, **({} if body.get("run_at") else {"wait": 60})},
                      headers={"Idempotency-Key": key})
            return res["actions"]
        except ApiError as e:
            retry = e.status >= 500 or (e.status == 429 and (e.retry_after or 0) <= 120)
            if not retry or attempt == attempts:
                raise
            time.sleep(e.retry_after or 2 ** attempt)
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError):
            if attempt == attempts:
                raise
            time.sleep(2 ** attempt)
    raise AssertionError("unreachable")


def wait_actions(api_key: str, actions: list[dict], wait_secs: int) -> list[dict]:
    deadline = time.monotonic() + wait_secs
    actions = list(actions)
    for i, action in enumerate(actions):
        while action.get("status") not in DONE and time.monotonic() < deadline:
            try:
                action = api("GET", f"/v1/actions/{action['id']}?wait=30", api_key)
            except ApiError as e:
                if e.status != 429 and e.status < 500:
                    raise
                time.sleep(e.retry_after or 10)
        actions[i] = action
    return actions


def summarize(actions: list[dict], accounts: dict[str, dict]) -> list[dict]:
    rows = []
    for a in actions:
        acct = accounts.get(a.get("account_id"), {})
        err = a.get("error") or {}
        rows.append({
            "actionId": a["id"], "accountId": a.get("account_id"),
            "platform": acct.get("platform"), "handle": acct.get("handle"),
            "status": a.get("status"), "url": (a.get("result") or {}).get("url"),
            "runAt": a.get("run_at"), "error": err.get("code"), "message": err.get("message"),
        })
    return rows


def report(rows: list[dict], json_out: bool, **extra) -> int:
    still_running = any(r["status"] not in DONE for r in rows)
    failed = any(r["status"] not in ("succeeded", "scheduled") for r in rows)
    code = 2 if still_running else 1 if failed else 0
    ids = ",".join(r["actionId"] for r in rows)
    payload = {"ok": code == 0, "results": rows, **extra}
    if still_running:
        payload["statusCommand"] = f"python3 publish/vicevox.py --status {ids}"
    if json_out:
        print(json.dumps(payload, ensure_ascii=False))
        return code
    for r in rows:
        who = f"{r['platform'] or '?'} @{r['handle'] or r['accountId']}"
        detail = r["url"] or r["runAt"] or r["message"] or r["error"] or ""
        print(f"{who}: {r['status']} {detail}".rstrip())
    if still_running:
        print(f"还没结束，稍后查询：{payload['statusCommand']}")
    return code


def validate_args(args) -> str | None:
    if args.accounts or args.status:
        return None
    if not args.video or not args.text or not args.to:
        return "需要 --video、--text 和 --to（或用 --accounts / --status）"
    path = Path(args.video)
    if not path.is_file():
        return f"找不到视频：{args.video}"
    if path.suffix.lower() not in VIDEO_TYPES:
        return "只支持 .mp4 和 .mov"
    if path.stat().st_size > MAX_VIDEO_BYTES:
        return "视频超过 256 MB，先压缩再发"
    if "youtube" in [t.lower() for t in args.to] and not args.title:
        return "发 YouTube 需要 --title"
    return None


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description="Publish the finished film from the user's own accounts through ViceVox.")
    p.add_argument("--video", help="MP4 or MOV to publish")
    p.add_argument("--text", help="Post text (caption)")
    p.add_argument("--title", help="Title for YouTube, Reddit and other platforms that need one")
    p.add_argument("--to", type=lambda s: [x.strip() for x in s.split(",") if x.strip()],
                   help="Comma-separated platforms (tiktok,youtube,...) or account ids")
    p.add_argument("--run-at", help="Publish later, RFC 3339 with an offset, 1 minute to 30 days ahead")
    p.add_argument("--workspace", default=os.getenv("VICEVOX_WORKSPACE"), help="Workspace id (default $VICEVOX_WORKSPACE)")
    p.add_argument("--accounts", action="store_true", help="List the accounts that can post and exit")
    p.add_argument("--status", metavar="IDS", help="Look up earlier actions (comma-separated ids) and exit")
    p.add_argument("--dry-run", action="store_true", help="Upload to the media library and check the post, publish nothing")
    p.add_argument("--wait-timeout", type=int, default=DEFAULT_WAIT_SECS)
    p.add_argument("--json-out", action="store_true", help="One machine-readable JSON line on stdout")
    return p


def main() -> None:
    args = build_parser().parse_args()
    api_key = os.getenv("VICEVOX_API_KEY")
    if not api_key:
        raise SystemExit("缺少 VICEVOX_API_KEY，设置方法见 references/publish-vicevox.md")
    problem = validate_args(args)
    if problem:
        raise SystemExit(problem)
    try:
        if args.status:
            actions = [api("GET", f"/v1/actions/{i.strip()}", api_key) for i in args.status.split(",") if i.strip()]
            owners = {a["account_id"] for a in actions if a.get("account_id")}
            sys.exit(report(summarize(actions, {i: api("GET", f"/v1/accounts/{i}", api_key) for i in owners}), args.json_out))
        ws = pick_workspace(api_key, args.workspace)
        accounts = list_accounts(api_key, ws)
        if args.accounts:
            rows = [{k: a.get(k) for k in ("id", "platform", "handle", "label")} for a in accounts]
            if args.json_out:
                print(json.dumps({"workspace": ws, "accounts": rows}, ensure_ascii=False))
            else:
                for r in rows:
                    print(f"{r['id']}  {r['platform']:<12} @{r['handle'] or ''}  {r['label'] or ''}".rstrip())
            sys.exit(0)
        targets = resolve_targets(accounts, args.to)
        path = Path(args.video)
        digest = file_digest(path)
        media_id = upload_video(api_key, ws, path, digest)
        body = build_post(args, media_id, [a["id"] for a in targets])
        if args.dry_run:
            api("POST", f"/v1/workspaces/{ws}/actions", api_key, body={**body, "validate": True})
            rows = [{"platform": a["platform"], "handle": a.get("handle"), "accountId": a["id"]} for a in targets]
            if args.json_out:
                print(json.dumps({"ok": True, "dryRun": True, "mediaId": media_id, "targets": rows}, ensure_ascii=False))
            else:
                print(f"校验通过，没有发布。视频已在媒体库：{media_id}")
                for r in rows:
                    print(f"  {r['platform']} @{r['handle'] or r['accountId']}")
            sys.exit(0)
        key = idempotency_key(body, digest)
        log(f"Idempotency-Key: {key}（同样的输入重跑不会重复发布）")
        actions = wait_actions(api_key, submit(api_key, ws, body, key), args.wait_timeout)
        sys.exit(report(summarize(actions, {a["id"]: a for a in targets}), args.json_out))
    except ApiError as e:
        if args.json_out:
            print(json.dumps({"ok": False, "status": e.status, "error": e.code, "message": e.detail}, ensure_ascii=False))
        else:
            print(f"ViceVox 拒绝了请求：HTTP {e.status} {e.code}：{e.detail}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
