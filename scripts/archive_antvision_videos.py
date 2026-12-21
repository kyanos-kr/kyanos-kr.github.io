# -*- coding: utf-8 -*-
"""앤트비전 영상 주간 F: 드라이브 이관 보관 스크립트.

- 대상: D:\\안티그래비티파이튼\\assets\\video\\*.mp4 중 수정일 기준 7일 초과 파일
- 보호: antvision.html / antvision_tv.html 에서 현재 참조 중인 영상은 이동하지 않음
- 목적지: F:\\국정_기록_언론\\앤트비전_영상아카이브\\YYYY-MM\\
- 검증: 복사 후 바이트 크기 일치 확인 시에만 원본 삭제
"""
from __future__ import annotations

import datetime as dt
import os
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(r"D:\안티그래비티파이튼")
VIDEO_DIR = ROOT / "assets" / "video"
ARCHIVE_ROOT = Path(r"F:\국정_기록_언론\앤트비전_영상아카이브")
LOG_PATH = ROOT / "logs" / "antvision_video_archive.log"
HTML_FILES = [ROOT / "antvision.html", ROOT / "antvision_tv.html"]
RETENTION_DAYS = 7


def log(msg: str) -> None:
    LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    ts = dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line)
    with LOG_PATH.open("a", encoding="utf-8") as f:
        f.write(line + "\n")


def get_protected_filenames() -> set[str]:
    protected: set[str] = set()
    pattern = re.compile(r"assets/video/([A-Za-z0-9._-]+\.mp4)")
    for html in HTML_FILES:
        if not html.exists():
            continue
        text = html.read_text(encoding="utf-8", errors="ignore")
        for m in pattern.finditer(text):
            protected.add(m.group(1))
    return protected


def run(dry_run: bool = False) -> int:
    if not VIDEO_DIR.exists():
        log(f"SKIP: video dir not found: {VIDEO_DIR}")
        return 0
    if not Path("F:\\").exists():
        log("ERROR: F: drive is not mounted; aborting archive run.")
        return 1

    protected = get_protected_filenames()
    now = dt.datetime.now()
    cutoff = now - dt.timedelta(days=RETENTION_DAYS)
    moved_count = 0
    skipped_protected = 0

    for mp4 in sorted(VIDEO_DIR.glob("*.mp4")):
        mtime = dt.datetime.fromtimestamp(mp4.stat().st_mtime)
        if mtime >= cutoff:
            continue
        if mp4.name in protected:
            log(f"KEEP (active in HTML): {mp4.name} ({mp4.stat().st_size / 1048576:.2f} MB)")
            skipped_protected += 1
            continue

        ym = mtime.strftime("%Y-%m")
        dest_dir = ARCHIVE_ROOT / ym
        dest = dest_dir / mp4.name
        size_bytes = mp4.stat().st_size

        if dry_run:
            log(f"DRY-RUN MOVE: {mp4.name} -> {dest} ({size_bytes / 1048576:.2f} MB)")
            moved_count += 1
            continue

        dest_dir.mkdir(parents=True, exist_ok=True)
        shutil.copy2(mp4, dest)
        if dest.exists() and dest.stat().st_size == size_bytes:
            mp4.unlink()
            log(f"MOVED: {mp4.name} -> {dest} ({size_bytes / 1048576:.2f} MB)")
            moved_count += 1
        else:
            log(f"ERROR: size mismatch after copy for {mp4.name}; original kept")

    log(f"DONE (dry_run={dry_run}): moved={moved_count}, protected_kept={skipped_protected}")
    return 0


if __name__ == "__main__":
    raise SystemExit(run(dry_run=("--dry-run" in sys.argv)))
