#!/usr/bin/env python3
"""Extend the Instagram access token for another 60 days and save it back to GitHub Secrets.

憑證不會寫入檔案，也不會顯示在執行記錄中。由 .github/workflows/refresh-instagram-token.yml 每週執行。
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

SECRET_NAME = "INSTAGRAM_ACCESS_TOKEN"
REFRESH_URL = "https://graph.instagram.com/refresh_access_token"


def run_gh(*args: str, stdin: str | None = None) -> bool:
    """Run the GitHub CLI. Its output is not printed, so nothing sensitive can reach the log."""
    try:
        return subprocess.run(["gh", *args], input=stdin, text=True, capture_output=True, timeout=60).returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def refresh(token: str) -> tuple[str, int]:
    query = urllib.parse.urlencode({"grant_type": "ig_refresh_token", "access_token": token})
    request = urllib.request.Request(f"{REFRESH_URL}?{query}", headers={"User-Agent": "ClassicJung-Site/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=35) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        try:
            message = str(json.loads(exc.read().decode("utf-8"))["error"]["message"])
        except Exception:
            message = "沒有提供原因"
        message = " ".join(message.replace(token, "***").split())
        raise RuntimeError(
            f"Meta 拒絕續期（HTTP {exc.code}：{message}）。"
            "憑證產生未滿 24 小時的話，明天再試；已過期的話，要到 Meta 重新產生。"
        ) from None
    except (OSError, ValueError):
        raise RuntimeError("暫時連不上 Instagram，下次排程會再試。") from None

    new_token = payload.get("access_token") if isinstance(payload, dict) else None
    if not isinstance(new_token, str) or not new_token or any(c.isspace() for c in new_token):
        raise RuntimeError("Meta 的回覆沒有有效憑證，原有憑證保持不變。")
    try:
        seconds = int(payload.get("expires_in", 0))
    except (TypeError, ValueError):
        seconds = 0
    return new_token, seconds


def main() -> int:
    token = os.environ.get(SECRET_NAME, "").strip()
    if not token:
        raise RuntimeError(f"GitHub Secrets 沒有 {SECRET_NAME}。")
    if not os.environ.get("GH_TOKEN", "").strip():
        raise RuntimeError("GitHub Secrets 沒有 SECRETS_UPDATE_TOKEN，未能儲存新憑證。設定方法見 docs/Instagram自動更新設定.md。")
    # 先確認 GitHub 權杖可用，再向 Meta 續期。
    if not run_gh("secret", "list"):
        raise RuntimeError("SECRETS_UPDATE_TOKEN 無效、已過期，或沒有這個專案的 Secrets 權限。")

    new_token, seconds = refresh(token)
    print(f"::add-mask::{new_token}", flush=True)
    if not run_gh("secret", "set", SECRET_NAME, stdin=new_token):
        raise RuntimeError("已向 Meta 續期，但未能把新憑證存回 GitHub。請確認 SECRETS_UPDATE_TOKEN 的 Secrets 權限是 Read and write。")
    print(f"續期成功，憑證有效期約 {seconds // 86400} 天。" if seconds else "續期成功。")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except RuntimeError as error:
        print(f"::error title=Instagram 憑證續期失敗::{error}")
        raise SystemExit(1)
