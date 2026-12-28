# -*- coding: utf-8 -*-
"""
Build Erythros Sayuwon (SECTOR 03) literary & humanities catalog from HWPX archives.
Outputs data/erythros_library.json and data/erythros_library.js for both HTTP and file:// usage.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import zipfile
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path

SOURCE_ROOT = Path(r"F:\봉민관\파이튼 문학·인문\파이튼_문학_창작서고")
CIVILIZATION_SOURCES = [
    (Path(r"F:\혜민각\키아노스_국가서고\세계문학_불멸의문학선"), "세계문학_불멸의문학선", "세계문학 · 고전"),
    (Path(r"F:\혜민각\키아노스_국가서고\인류문명사_서고"), "인류문명사_서고", "인류문명사 · 철학"),
]
REPO_ROOT = Path(r"D:\안티그래비티파이튼")
OUT_JSON = REPO_ROOT / "data" / "erythros_library.json"
OUT_JS = REPO_ROOT / "data" / "erythros_library.js"
IMG_OUT_DIR = REPO_ROOT / "assets" / "images" / "erythros_library"

GENRE_MAP = {
    "단편소설": "단편소설",
    "스토리텔링": "스토리텔링",
    "파이튼시": "시문학",
    "파이튼글": "에세이 · 단상",
    "파이튼낙서": "사색 노트",
    "파이튼일기": "일기 · 기록",
    "팝컬럼": "팝 컬럼",
    "여행사진": "기행 · 포토 에세이",
}


def extract_hwpx_paragraphs(hwpx_path: Path) -> list[str]:
    """Extract non-empty paragraphs in reading order from a HWPX archive."""
    paragraphs: list[str] = []
    with zipfile.ZipFile(hwpx_path, "r") as zf:
        section_names = sorted(
            n for n in zf.namelist()
            if n.startswith("Contents/section") and n.endswith(".xml")
        )
        for sec in section_names:
            root = ET.fromstring(zf.read(sec))
            for elem in root.iter():
                if elem.tag.endswith("}p") or elem.tag == "p":
                    parts = [
                        t.text for t in elem.iter()
                        if (t.tag.endswith("}t") or t.tag == "t") and t.text
                    ]
                    line = "".join(parts).strip()
                    if line:
                        paragraphs.append(line)
    return paragraphs


def find_matching_image(hwpx_path: Path) -> Path | None:
    """Find a matching JPG/PNG image in the same directory as the HWPX file."""
    parent = hwpx_path.parent
    stem = hwpx_path.stem.strip()
    exts = (".jpg", ".jpeg", ".png", ".webp")
    for ext in exts:
        candidate = parent / f"{stem}{ext}"
        if candidate.is_file():
            return candidate
    # Fallback: first image file in the same leaf folder (for packaged article folders)
    if parent != SOURCE_ROOT and parent.name not in GENRE_MAP:
        for item in sorted(parent.iterdir()):
            if item.is_file() and item.suffix.lower() in exts:
                return item
    return None


def stage_image(src_img: Path, item_id: str) -> str:
    """Copy image into assets/images/erythros_library with a URL-safe filename."""
    IMG_OUT_DIR.mkdir(parents=True, exist_ok=True)
    ext = src_img.suffix.lower()
    if ext == ".jpeg":
        ext = ".jpg"
    dest_name = f"{item_id}{ext}"
    dest_path = IMG_OUT_DIR / dest_name
    if not dest_path.exists() or src_img.stat().st_mtime > dest_path.stat().st_mtime:
        shutil.copy2(src_img, dest_path)
    return f"assets/images/erythros_library/{dest_name}"


def detect_genre(hwpx_path: Path) -> str:
    """Determine display genre from top-level directory under SOURCE_ROOT."""
    try:
        rel = hwpx_path.relative_to(SOURCE_ROOT)
        top = rel.parts[0] if rel.parts else ""
        return GENRE_MAP.get(top, "문학 · 인문")
    except ValueError:
        return "문학 · 인문"


def clean_title(raw: str) -> str:
    return re.sub(r"\s+", " ", raw).strip()


def main() -> None:
    if not SOURCE_ROOT.exists():
        raise SystemExit(f"Source directory not found: {SOURCE_ROOT}")

    scan_targets: list[tuple[Path, str, str | None]] = [
        (SOURCE_ROOT, "파이튼_문학_창작서고", None),
    ]
    for path, source_name, fixed_genre in CIVILIZATION_SOURCES:
        if path.exists():
            scan_targets.append((path, source_name, fixed_genre))

    seen_stems: set[str] = set()
    works: list[dict] = []

    for root_dir, source_name, fixed_genre in scan_targets:
        for hwpx_path in sorted(root_dir.rglob("*.hwpx")):
            stem_key = clean_title(hwpx_path.stem).lower()
            if not stem_key or stem_key in seen_stems:
                continue

            try:
                paragraphs = extract_hwpx_paragraphs(hwpx_path)
            except Exception as exc:
                print(f"[SKIP] {hwpx_path.name}: {exc}")
                continue

            if not paragraphs:
                continue

            seen_stems.add(stem_key)
            genre = fixed_genre if fixed_genre else detect_genre(hwpx_path)
            item_hash = hashlib.sha1(str(hwpx_path).encode("utf-8")).hexdigest()[:10]
            id_prefix = "sayuwon" if source_name == "파이튼_문학_창작서고" else "civil"
            item_id = f"{id_prefix}-{item_hash}"

            # Use first paragraph as title if it looks like a short headline, else filename stem
            first_line = clean_title(paragraphs[0])
            if 2 <= len(first_line) <= 45:
                title = first_line
                body_paragraphs = paragraphs[1:] if len(paragraphs) > 1 else paragraphs
            else:
                title = clean_title(hwpx_path.stem)
                body_paragraphs = paragraphs

            # Subtitle / excerpt
            excerpt = ""
            for p in body_paragraphs:
                if len(p) >= 20:
                    excerpt = p[:160] + ("…" if len(p) > 160 else "")
                    break
            if not excerpt and body_paragraphs:
                excerpt = body_paragraphs[0][:160]

            char_count = sum(len(p) for p in body_paragraphs)
            read_minutes = max(1, round(char_count / 500))

            img_src = find_matching_image(hwpx_path)
            image_rel = stage_image(img_src, item_id) if img_src else ""

            mtime = datetime.fromtimestamp(hwpx_path.stat().st_mtime).strftime("%Y-%m-%d")

            works.append({
                "id": item_id,
                "source": source_name,
                "genre": genre,
                "title": title,
                "excerpt": excerpt,
                "date": mtime,
                "charCount": char_count,
                "readMinutes": read_minutes,
                "image": image_rel,
                "paragraphs": body_paragraphs,
            })

    # Sort newest first
    works.sort(key=lambda w: w["date"], reverse=True)

    genre_counts: dict[str, int] = {}
    for w in works:
        genre_counts[w["genre"]] = genre_counts.get(w["genre"], 0) + 1

    payload = {
        "schemaVersion": "1.1.0",
        "updatedAt": datetime.now().strftime("%Y-%m-%dT%H:%M:%S+09:00"),
        "source": "파이튼_문학_창작서고 · 키아노스_문명사서고",
        "totalWorks": len(works),
        "genres": [{"name": k, "count": v} for k, v in sorted(genre_counts.items(), key=lambda x: -x[1])],
        "works": works,
    }

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    json_text = json.dumps(payload, ensure_ascii=False, indent=2)
    OUT_JSON.write_text(json_text, encoding="utf-8")
    OUT_JS.write_text(f"window.__ERYTHROS_LIBRARY__ = {json_text};\n", encoding="utf-8")
    print(f"Generated {len(works)} works -> {OUT_JSON} & {OUT_JS}")


if __name__ == "__main__":
    main()
