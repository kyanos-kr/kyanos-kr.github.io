# -*- coding: utf-8 -*-
"""
앤트 취재 인텔리전스 브리핑 룸 - GitHub Pages 실시간 배포 모듈
독립 자율 푸시 엔진 (외부 의존성 없음)
"""
import os
import sys
import time
import subprocess
from datetime import datetime

if sys.platform.startswith("win"):
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
BRIEFING_REL = "ant_briefing_room"


def run_git(cmd: list, cwd: str, timeout: int = 60) -> str:
    for attempt in range(3):
        result = subprocess.run(
            cmd,
            cwd=cwd,
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=timeout,
        )
        if result.returncode == 0:
            return (result.stdout or "").strip()
        err = (result.stderr or result.stdout or "Unknown error").strip()
        if "index.lock" in err and attempt < 2:
            time.sleep(2)
            continue
        raise RuntimeError(f"Git 실행 오류: {err}")
    raise RuntimeError("Git 실행 오류: 재시도 한도 초과")


def _has_active_rebase(cwd: str) -> bool:
    git_dir = os.path.join(cwd, ".git")
    return os.path.isdir(os.path.join(git_dir, "rebase-merge")) or os.path.isdir(os.path.join(git_dir, "rebase-apply"))


def publish_briefing_to_github():
    today = datetime.now().strftime("%Y-%m-%d %H:%M")

    # 브리핑 룸 폴더 변경사항 확인
    status = run_git(["git", "status", "--porcelain", BRIEFING_REL], REPO_ROOT)
    if not status:
        print(f"  [Git] 브리핑 룸 변경사항 없음. 푸시 생략. ({today})")
        return

    # 스테이징 -> 커밋 -> 푸시 (필요 시에만 리베이스, 실패 시 즉시 abort)
    run_git(["git", "add", BRIEFING_REL], REPO_ROOT)
    staged = run_git(["git", "diff", "--cached", "--name-only", BRIEFING_REL], REPO_ROOT)
    if staged:
        run_git(["git", "commit", "-m", f"📡 AntNews Briefing Room 자동 갱신 ({today})"], REPO_ROOT)

    max_retries = 3
    for attempt in range(1, max_retries + 1):
        try:
            run_git(["git", "push", "origin", "main"], REPO_ROOT, timeout=60)
            print(f"  [Git] GitHub Pages 라이브 배포 완료: https://kyanos-kr.github.io/ant_briefing_room/ ({today})")
            return
        except RuntimeError as e:
            if _has_active_rebase(REPO_ROOT):
                print(f"  [Git Notice] 기존 rebase 잔류 감지, 자동 푸시 보류: {e}")
                return
            if attempt == max_retries:
                raise
            print(f"  [Git Retry] 원격 브랜치 경합 감지, 재동기화 후 재시도 ({attempt}/{max_retries}): {e}")
            try:
                run_git(["git", "pull", "--rebase", "--autostash", "origin", "main"], REPO_ROOT, timeout=60)
            except Exception as rebase_err:
                print(f"  [Git Notice] git pull rebase 실패 → 자동 복구(--abort): {rebase_err}")
                try:
                    if _has_active_rebase(REPO_ROOT):
                        run_git(["git", "rebase", "--abort"], REPO_ROOT, timeout=30)
                except Exception:
                    pass
                time.sleep(3)


if __name__ == "__main__":
    publish_briefing_to_github()
