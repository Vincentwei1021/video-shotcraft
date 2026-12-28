"""vicevox.py 离线单测（不联网，不需要 key）。

    python3 -m unittest publish/test_vicevox.py -v
"""
import copy
import io
import json
import sys
import tempfile
import unittest
import urllib.error
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).parent))
import vicevox as vv  # noqa: E402

WS = "ws-1"
ACCOUNTS = {"accounts": [
    {"id": "a-tt", "platform": "tiktok", "handle": "studio", "actions": ["post", "reply"]},
    {"id": "a-yt", "platform": "youtube", "handle": "studio", "actions": ["post"]},
    {"id": "a-x1", "platform": "x", "handle": "one", "actions": ["post"]},
    {"id": "a-x2", "platform": "x", "handle": "two", "actions": ["post"]},
    {"id": "a-ro", "platform": "g2", "handle": "ro", "actions": ["read_reviews"]},
], "next_cursor": None}


class FakeApi:
    """按 (method, path 前缀) 返回样例响应，并记下每次请求。"""

    def __init__(self, *, actions=None, polls=(), post_errors=(), media_outcome="upload_required"):
        self.calls = []
        self.actions = actions or [{"id": "act-tt", "account_id": "a-tt", "status": "succeeded",
                                    "result": {"url": "https://www.tiktok.com/@studio/video/1"}}]
        self.polls = list(polls)
        self.post_errors = list(post_errors)
        self.media_outcome = media_outcome

    def __call__(self, method, url, api_key, *, body=None, data=None, headers=None, timeout=130):
        path = url.replace(vv.API_BASE, "")
        self.calls.append({"method": method, "path": path, "body": copy.deepcopy(body),
                           "headers": dict(headers or {}), "key": api_key, "data": data})
        if path == "/v1/agency/workspaces":
            return [{"id": WS, "name": "Studio"}]
        if path.startswith(f"/v1/workspaces/{WS}/accounts"):
            return copy.deepcopy(ACCOUNTS)
        if path == f"/v1/workspaces/{WS}/media" and method == "POST":
            if self.media_outcome == "already_present":
                return {"outcome": "already_present", "asset": {"id": "m-1", "status": "ready"}}
            return {"outcome": "upload_required", "asset": {"id": "m-1", "status": "uploading"},
                    "upload_url": "https://storage.example/put", "required_headers": {"content-type": "video/mp4"},
                    "finalize_url": f"/v1/workspaces/{WS}/media/m-1/finalize"}
        if url == "https://storage.example/put":
            return {}
        if path.endswith("/finalize"):
            return {"id": "m-1", "status": "processing"}
        if path == f"/v1/workspaces/{WS}/media/m-1":
            return {"id": "m-1", "status": "ready"}
        if path == f"/v1/workspaces/{WS}/actions":
            if body.get("validate"):
                return {"valid": True}
            if self.post_errors:
                raise self.post_errors.pop(0)
            return {"actions": copy.deepcopy(self.actions)}
        if path.startswith("/v1/accounts/"):
            return next(a for a in ACCOUNTS["accounts"] if a["id"] == path.rsplit("/", 1)[1])
        if path.startswith("/v1/actions/"):
            return copy.deepcopy(self.polls.pop(0) if len(self.polls) > 1 else self.polls[0])
        raise AssertionError(f"unexpected {method} {path}")


def run_cli(argv, fake, env=None):
    out, err = io.StringIO(), io.StringIO()
    with mock.patch.object(sys, "argv", ["vicevox.py", *argv]), \
         mock.patch.dict("os.environ", env if env is not None else {"VICEVOX_API_KEY": "k"}, clear=True), \
         mock.patch.object(vv, "_request", side_effect=fake), \
         mock.patch.object(vv.time, "sleep"), \
         mock.patch.object(sys, "stdout", out), mock.patch.object(sys, "stderr", err):
        try:
            vv.main()
            code = 0
        except SystemExit as e:
            code = e.code
    line = out.getvalue().strip().splitlines()[-1] if out.getvalue().strip() else ""
    return code, (json.loads(line) if line.startswith("{") else None), out.getvalue(), err.getvalue()


class PublishTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.video = Path(self.tmp.name) / "promo.mp4"
        self.video.write_bytes(b"\x00\x00\x00\x18ftypmp42" + b"x" * 1000)

    def tearDown(self):
        self.tmp.cleanup()

    def publish(self, fake, *extra):
        return run_cli(["--video", str(self.video), "--text", "New film", "--to", "tiktok", "--json-out", *extra], fake)

    def test_publish_uploads_once_and_posts_with_media(self):
        fake = FakeApi()
        code, out, _, _ = self.publish(fake)
        self.assertEqual(code, 0)
        self.assertEqual(out["results"][0]["url"], "https://www.tiktok.com/@studio/video/1")
        put = [c for c in fake.calls if c["method"] == "PUT"]
        self.assertEqual(len(put), 1)
        self.assertIsNone(put[0]["key"], "storage PUT must not carry the API key")
        post = [c for c in fake.calls if c["path"] == f"/v1/workspaces/{WS}/actions"][0]
        self.assertEqual(post["body"]["account_ids"], ["a-tt"])
        self.assertEqual(post["body"]["media"], ["m-1"])
        self.assertTrue(post["headers"]["Idempotency-Key"].startswith("video-shotcraft-"))

    def test_same_input_gives_same_idempotency_key(self):
        keys = []
        for _ in range(2):
            fake = FakeApi()
            self.publish(fake)
            keys.append([c for c in fake.calls if "Idempotency-Key" in c["headers"]][0]["headers"]["Idempotency-Key"])
        self.assertEqual(keys[0], keys[1])
        fake = FakeApi()
        run_cli(["--video", str(self.video), "--text", "Other text", "--to", "tiktok", "--json-out"], fake)
        other = [c for c in fake.calls if "Idempotency-Key" in c["headers"]][0]["headers"]["Idempotency-Key"]
        self.assertNotEqual(keys[0], other)

    def test_network_error_retries_with_the_same_key(self):
        fake = FakeApi(post_errors=[urllib.error.URLError("reset"), vv.ApiError(502, "bad_gateway", "x")])
        code, out, _, _ = self.publish(fake)
        self.assertEqual(code, 0)
        posts = [c for c in fake.calls if c["path"] == f"/v1/workspaces/{WS}/actions"]
        self.assertEqual(len(posts), 3)
        self.assertEqual(len({p["headers"]["Idempotency-Key"] for p in posts}), 1)

    def test_rejected_request_is_not_retried(self):
        fake = FakeApi(post_errors=[vv.ApiError(422, "invalid_input", "TikTok needs exactly one video")])
        code, out, _, _ = self.publish(fake)
        self.assertEqual(code, 1)
        self.assertEqual(out["error"], "invalid_input")
        self.assertEqual(len([c for c in fake.calls if c["path"] == f"/v1/workspaces/{WS}/actions"]), 1)

    def test_dry_run_validates_and_posts_nothing(self):
        fake = FakeApi()
        code, out, _, _ = self.publish(fake, "--dry-run")
        self.assertEqual(code, 0)
        self.assertTrue(out["dryRun"])
        posts = [c for c in fake.calls if c["path"] == f"/v1/workspaces/{WS}/actions"]
        self.assertEqual(len(posts), 1)
        self.assertTrue(posts[0]["body"]["validate"])

    def test_already_present_video_skips_the_upload(self):
        fake = FakeApi(media_outcome="already_present")
        code, _, _, _ = self.publish(fake)
        self.assertEqual(code, 0)
        self.assertFalse([c for c in fake.calls if c["method"] == "PUT"])

    def test_running_action_is_polled_until_done(self):
        fake = FakeApi(actions=[{"id": "act-tt", "account_id": "a-tt", "status": "running"}],
                       polls=[{"id": "act-tt", "account_id": "a-tt", "status": "running"},
                              {"id": "act-tt", "account_id": "a-tt", "status": "succeeded", "result": {"url": "u"}}])
        code, out, _, _ = self.publish(fake)
        self.assertEqual(code, 0)
        self.assertEqual(out["results"][0]["status"], "succeeded")

    def test_failed_action_exits_1_with_reason(self):
        fake = FakeApi(actions=[{"id": "act-tt", "account_id": "a-tt", "status": "failed",
                                 "error": {"code": "signed_out", "message": "Sign in again"}}])
        code, out, _, _ = self.publish(fake)
        self.assertEqual(code, 1)
        self.assertEqual(out["results"][0]["error"], "signed_out")

    def test_timeout_reports_status_command(self):
        fake = FakeApi(actions=[{"id": "act-tt", "account_id": "a-tt", "status": "queued"}],
                       polls=[{"id": "act-tt", "account_id": "a-tt", "status": "queued"}])
        code, out, _, _ = self.publish(fake, "--wait-timeout", "0")
        self.assertEqual(code, 2)
        self.assertIn("--status act-tt", out["statusCommand"])

    def test_run_at_is_sent_without_wait(self):
        fake = FakeApi(actions=[{"id": "act-tt", "account_id": "a-tt", "status": "scheduled", "run_at": "2026-10-01T01:00:00Z"}])
        code, out, _, _ = self.publish(fake, "--run-at", "2026-10-01T09:00:00+08:00")
        self.assertEqual(code, 0)
        post = [c for c in fake.calls if c["path"] == f"/v1/workspaces/{WS}/actions"][0]
        self.assertEqual(post["body"]["run_at"], "2026-10-01T09:00:00+08:00")
        self.assertNotIn("wait", post["body"])


    def test_status_reads_actions_and_names_their_accounts(self):
        fake = FakeApi(polls=[{"id": "act-tt", "account_id": "a-tt", "status": "succeeded", "result": {"url": "u"}}])
        code, out, _, _ = run_cli(["--status", "act-tt", "--json-out"], fake)
        self.assertEqual(code, 0)
        self.assertEqual((out["results"][0]["platform"], out["results"][0]["url"]), ("tiktok", "u"))
        self.assertFalse([c for c in fake.calls if c["method"] == "POST"])


class RequestTest(unittest.TestCase):
    def test_requests_send_a_user_agent_and_the_key(self):
        seen = {}

        class Resp(io.BytesIO):
            def __enter__(self):
                return self

            def __exit__(self, *a):
                return False

        def fake_urlopen(req, timeout):
            seen.update(req.headers)
            return Resp(b"{}")

        with mock.patch.object(vv.urllib.request, "urlopen", side_effect=fake_urlopen):
            vv._request("GET", vv.API_BASE + "/v1/agency/workspaces", "k")
        self.assertEqual(seen["User-agent"], vv.USER_AGENT)
        self.assertEqual(seen["Authorization"], "Bearer k")


class ArgsTest(unittest.TestCase):
    def test_platform_with_two_accounts_needs_an_id(self):
        with self.assertRaises(SystemExit) as e:
            vv.resolve_targets([a for a in ACCOUNTS["accounts"] if "post" in a["actions"]], ["x"])
        self.assertIn("a-x1", str(e.exception))

    def test_account_id_and_platform_mix(self):
        accts = [a for a in ACCOUNTS["accounts"] if "post" in a["actions"]]
        got = vv.resolve_targets(accts, ["a-x2", "tiktok", "a-x2"])
        self.assertEqual([a["id"] for a in got], ["a-x2", "a-tt"])

    def test_missing_key_stops_before_any_request(self):
        fake = FakeApi()
        code, _, _, _ = run_cli(["--accounts"], fake, env={})
        self.assertIn("VICEVOX_API_KEY", str(code))
        self.assertFalse(fake.calls)

    def test_youtube_needs_a_title(self):
        with tempfile.NamedTemporaryFile(suffix=".mp4") as f:
            args = vv.build_parser().parse_args(["--video", f.name, "--text", "t", "--to", "youtube"])
            self.assertIn("--title", vv.validate_args(args))

    def test_accounts_lists_only_accounts_that_can_post(self):
        code, out, _, _ = run_cli(["--accounts", "--json-out"], FakeApi())
        self.assertEqual(code, 0)
        self.assertEqual([a["id"] for a in out["accounts"]], ["a-tt", "a-yt", "a-x1", "a-x2"])


if __name__ == "__main__":
    unittest.main()
