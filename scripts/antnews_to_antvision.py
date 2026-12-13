#!/usr/bin/env python3
"""
antnews.org 게시판/RSS -> AntVision (data/antvision_feed.json) 정밀 카테고리 연동 엔진
- 파이튼 님 확정 카테고리 매핑표 기반 1:1 게시판 연동 및 키워드 필터링
- 대표 이미지는 assets/images/antvision/ 에 로컬 저장하여 외부 핫링크 의존 제거
"""

from __future__ import annotations

import argparse
import html as html_lib
import json
import os
import re
import subprocess
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime
from typing import Dict, List, Optional, Tuple

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
FEED_PATH = os.path.join(ROOT_DIR, "data", "antvision_feed.json")
IMG_DIR = os.path.join(ROOT_DIR, "assets", "images", "antvision")
BASE_BOARD_URL = "https://www.antnews.org/?r=s135331&c="
RSS_URL = "https://www.antnews.org/rss"
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

# PR/기업 홍보 제외 키워드 (SI 섹션 필터링용)
PR_EXCLUDE_KEYWORDS = ("출시", "선보여", "MOU", "체결", "프로모션", "할인", "수상", "개최", "모집", "이벤트", "증정")

# 팝스토리 / 성어세상 / 문학 세분화 키워드
POP_KEYWORDS = (
    "팝스토리", "팝컬럼", "팝송", "빌보드", "BillBoard", "노래", "가수",
    "싱어송라이터", "음반", "앨범", "멜로디", "재즈", "록밴드", "콘서트", "OST",
    "뮤지션", "보컬", "싱글", "히트곡", "사운드트랙", "작곡", "작사", "레코드",
    "비틀즈", "비지스", "로빈 기브", "포크", "발라드", "디스코", "기타리스트",
)
POP_EXCLUDE_KEYWORDS = ("이층에서 온 목소리", "파바로티", "오페라", "푸치니", "라 보엠", "지휘봉이 가리킨 경계 너머", "번스타인")
IDIOM_KEYWORDS = (
    "사자성어", "고사성어", "성어세상", "한자성어", "고사(故事)", "성어 ",
    "유언비어", "화복", "새옹지마", "호사다마", "인과응보", "군자", "사필귀정",
)
NOVEL_KEYWORDS = ("단편소설", "[소설]", "소설 ", "단편 ", "소설·")
POEM_KEYWORDS = ("[시]", "시·", "시선", "시집", "詩", "자작시", "현대시", "열반송", "무제", "난초", "심진", "단가행", "한시", "악부시")
OFFICIAL_LAUNCH_DATE = "2026-12-13"
SI_KEYWORDS = ("인공지능", "AI", "초지능", "SI", "로봇", "드론", "에너지", "양자", "우주", "과학", "두뇌", "반도체", "SMR")

# (게시판 코드, 게시판명, 검사 건수, 분류 타입) — 정예 섹션을 먼저 순회하여 중복 기사 우선 배정
BOARD_TARGETS: List[Tuple[str, str, int, str]] = [
    # 시사저널 & 문화컬럼
    ("14/58", "앤트사설", 8, "editorial"),
    ("14/59", "국제 저널", 8, "intl_journal"),
    ("38/45", "스토리텔링", 12, "storytelling_or_pop"),
    # 만평
    ("14/51", "漫評", 8, "cartoon"),
    # 인문·문학 & 성어세상
    ("38/39", "인문", 12, "humanities_or_idiom"),
    ("38/73", "문학", 12, "literature"),
    # SI (신기술/AI, 과학탐구)
    ("66/69", "신기술/AI", 6, "si"),
    ("66/68", "과학탐구", 6, "si"),
    # 매일뉴스 5대 서브메뉴
    ("11/53", "정치", 5, "daily_politics"),
    ("11/54", "AI/경제", 5, "daily_economy"),
    ("11/55", "사회", 5, "daily_society"),
    ("11/56", "국제", 5, "daily_world"),
    ("11/61", "문화/환경", 5, "daily_env"),
]


def fetch_bytes(url: str, timeout: int = 12) -> bytes:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def clean_text(raw_html: str) -> str:
    txt = re.sub(r"<br\s*/?>", "\n", raw_html, flags=re.I)
    txt = re.sub(r"<[^>]+>", " ", txt)
    txt = html_lib.unescape(txt)
    txt = txt.replace("\xa0", " ")
    txt = re.sub(r"[ \t]+", " ", txt)
    return txt.strip()


def fetch_board_links(board_code: str, limit: int) -> List[Tuple[str, str]]:
    url = f"{BASE_BOARD_URL}{board_code}"
    page = fetch_bytes(url, timeout=15).decode("utf-8", errors="ignore")
    links: List[Tuple[str, str]] = []
    seen_uid = set()
    for m in re.finditer(r'href=["\']([^"\']*/news/(\d+)[^"\']*)["\']', page):
        href, uid = m.group(1), m.group(2)
        if uid in seen_uid:
            continue
        seen_uid.add(uid)
        full_url = href if href.startswith("http") else f"https://www.antnews.org{href}"
        links.append((full_url, uid))
        if len(links) >= limit:
            break
    return links


def extract_article_detail(url: str) -> Tuple[str, str, str, str, str, List[str]]:
    page = fetch_bytes(url, timeout=15).decode("utf-8", errors="ignore")

    title_m = re.search(
        r'<meta[^>]+(?:property|name)=["\'](?:og:title|title)["\'][^>]+content=["\']([^"\']*)["\']',
        page,
        re.I,
    )
    raw_title = html_lib.unescape(title_m.group(1)).strip() if title_m else ""
    title = re.sub(r"\s*-\s*개미신문\s*$", "", raw_title).strip()

    sec_m = re.search(
        r'<meta[^>]+(?:property|name)=["\']article:section["\'][^>]+content=["\']([^"\']*)["\']',
        page,
        re.I,
    )
    section = html_lib.unescape(sec_m.group(1)).strip() if sec_m else ""

    pub_m = re.search(
        r'<meta[^>]+(?:property|name)=["\']article:published_time["\'][^>]+content=["\']([^"\']*)["\']',
        page,
        re.I,
    )
    pub_iso = datetime.now().strftime("%Y-%m-%d")
    if pub_m:
        m_date = re.search(r"(\d{4}-\d{2}-\d{2})", pub_m.group(1))
        if m_date:
            pub_iso = m_date.group(1)
    else:
        m_date = re.search(r"(\d{4})[-./](\d{2})[-./](\d{2})", page)
        if m_date:
            pub_iso = f"{m_date.group(1)}-{m_date.group(2)}-{m_date.group(3)}"
    pub_dot = pub_iso.replace("-", ".")

    img_m = re.search(
        r'<meta[^>]+(?:property|name)=["\']og:image["\'][^>]+content=["\']([^"\']*)["\']',
        page,
        re.I,
    )
    og_image = img_m.group(1).strip() if img_m else ""

    v_idx = page.find('id="vContent"')
    if v_idx == -1:
        return title, section, pub_iso, pub_dot, og_image, []

    start = page.find("<!--문의하기-->", v_idx + 50)
    if start == -1:
        start = page.find("</form>", v_idx)
    if start == -1:
        start = v_idx

    end = page.find("<!--기사 배너", start)
    body_html = page[start:end] if end != -1 else page[start : start + 80000]
    body_html = re.sub(r'<div[^>]+class=["\']attach-photo["\'][^>]*>[\s\S]*?</div>\s*</div>', "", body_html, flags=re.I)

    paragraphs: List[str] = []
    for p_raw in re.findall(r"<p\b[^>]*>([\s\S]*?)</p>", body_html, flags=re.I):
        text = clean_text(p_raw)
        if not text:
            continue
        if re.match(r"^[<\[]\s*(?:사진|이미지|그림|출처)[^>\]]*[>\]]$", text):
            continue
        if text.startswith("<이미지:") or text.startswith("<사진:"):
            continue
        paragraphs.append(text)

    return title, section, pub_iso, pub_dot, og_image, paragraphs


def classify_by_board(kind: str, title: str, paragraphs: List[str]) -> Optional[Tuple[str, str]]:
    head_text = f"{title} " + " ".join(paragraphs[:3])
    full_head = f"{title} " + " ".join(paragraphs[:5])

    if kind == "daily_politics":
        return ("매일뉴스", "정치")
    if kind == "daily_economy":
        return ("매일뉴스", "경제")
    if kind == "daily_society":
        return ("매일뉴스", "사회")
    if kind == "daily_world":
        return ("매일뉴스", "국제")
    if kind == "daily_env":
        return ("매일뉴스", "환경")

    if kind == "editorial":
        return ("시사저널", "비전사설")
    if kind == "intl_journal":
        return ("시사저널", "국제저널")
    if kind == "cartoon":
        return ("만평", "만평세상")

    if kind == "storytelling_or_pop":
        pop_scope = f"{title} " + " ".join(paragraphs[:8])
        if not any(k in pop_scope for k in POP_EXCLUDE_KEYWORDS) and any(
            k in pop_scope for k in POP_KEYWORDS
        ):
            return ("문화컬럼", "팝스토리")
        return ("시사저널", "스토리텔링")

    if kind == "humanities_or_idiom":
        if any(k in head_text for k in IDIOM_KEYWORDS):
            return ("문화컬럼", "성어세상")
        return ("인문·문학", "인문단상")

    if kind == "literature":
        if any(k in head_text for k in NOVEL_KEYWORDS):
            return ("인문·문학", "단편소설")
        avg_len = (sum(len(p) for p in paragraphs) / len(paragraphs)) if paragraphs else 0
        if any(k in head_text for k in POEM_KEYWORDS) or (
            len(paragraphs) >= 3 and avg_len < 45
        ):
            return ("인문·문학", "시")
        return ("인문·문학", "에세이")

    if kind == "si":
        if any(k in title for k in PR_EXCLUDE_KEYWORDS):
            return None
        if any(k in full_head for k in SI_KEYWORDS):
            return ("SI", "")
        return None

    return None


def download_image(og_image: str, uid: str) -> str:
    if not og_image or not og_image.startswith("http"):
        return ""
    if "noimg" in og_image.lower() or "logo" in og_image.lower():
        return ""
    os.makedirs(IMG_DIR, exist_ok=True)
    ext = ".jpg"
    lower = og_image.lower()
    if lower.endswith(".png"):
        ext = ".png"
    elif lower.endswith(".webp"):
        ext = ".webp"
    filename = f"antnews_{uid}{ext}"
    local_path = os.path.join(IMG_DIR, filename)
    rel_path = f"assets/images/antvision/{filename}"
    if os.path.exists(local_path) and os.path.getsize(local_path) > 1024:
        return rel_path
    try:
        data = fetch_bytes(og_image, timeout=12)
        if len(data) > 1024:
            with open(local_path, "wb") as f:
                f.write(data)
            return rel_path
    except Exception as exc:
        print(f"[WARN] image download failed ({uid}): {exc}")
    return ""


def sync(
    include_daily: bool = True,
    max_articles: int = 120,
    refresh: bool = False,
    push: bool = False,
) -> int:
    with open(FEED_PATH, "r", encoding="utf-8") as f:
        feed = json.load(f)

    existing_articles: List[Dict] = feed.get("articles", [])
    existing_by_id = {a.get("id"): a for a in existing_articles if a.get("id")}

    synced_by_id: Dict[str, Dict] = {}
    added_count = 0

    for board_code, board_name, limit, kind in BOARD_TARGETS:
        if not include_daily and kind.startswith("daily_"):
            continue
        try:
            links = fetch_board_links(board_code, limit)
        except Exception as exc:
            print(f"[WARN] board fetch failed ({board_code} {board_name}): {exc}")
            continue

        for link, uid in links:
            art_id = f"antnews-{uid}"
            if art_id in synced_by_id:
                continue

            cached = existing_by_id.get(art_id)
            if cached and not refresh and cached.get("paragraphs"):
                title = cached.get("title", "")
                paragraphs = cached.get("paragraphs", [])
                pub_iso = cached.get("date", datetime.now().strftime("%Y-%m-%d"))
                pub_dot = pub_iso.replace("-", ".")
                img_rel = cached.get("image", "")
                raw_sec = board_name
            else:
                try:
                    title, raw_sec, pub_iso, pub_dot, og_image, paragraphs = extract_article_detail(link)
                except Exception as exc:
                    print(f"[WARN] article fetch failed ({uid}): {exc}")
                    continue
                if not title:
                    continue
                img_rel = download_image(og_image, uid)
                raw_sec = raw_sec or board_name

            mapped = classify_by_board(kind, title, paragraphs)
            if mapped is None:
                continue

            section, subcat = mapped
            if pub_iso < OFFICIAL_LAUNCH_DATE and subcat not in ("팝스토리", "만평세상"):
                continue
            genre = f"{section} · {subcat}" if subcat else section
            summary = paragraphs[0][:180] if paragraphs else title

            if subcat == "국제저널" and "스나이더" in (" ".join(paragraphs[:3]) + title):
                byline = "마이클 스나이더 컬럼"
            else:
                byline = f"[{pub_dot} | 앤트비전 · {board_name}]"

            if art_id not in existing_by_id:
                added_count += 1
                print(f"[NEW] {art_id} | {genre} | {title}")

            synced_by_id[art_id] = {
                "id": art_id,
                "section": section,
                "subcategory": subcat,
                "genre": genre,
                "title": title,
                "summary": summary,
                "byline": byline,
                "date": pub_iso,
                "image": img_rel,
                "url": link,
                "paragraphs": paragraphs[:20] if paragraphs else [summary],
            }

    # 동기화된 정예 기사 + 기존 비-antnews 수동 기사 병합 후 최신 날짜순 정렬
    synced_list = list(synced_by_id.values())
    manual_legacy = [
        a for a in existing_articles
        if a.get("id") not in synced_by_id and not str(a.get("id", "")).startswith("antnews-")
    ]
    merged = synced_list + manual_legacy
    merged.sort(key=lambda x: str(x.get("date", "")), reverse=True)

    feed["articles"] = merged[:max_articles]
    feed.setdefault("revision", {})
    feed["revision"]["updatedAt"] = datetime.now().strftime("%Y-%m-%dT%H:%M:%S+09:00")

    with open(FEED_PATH, "w", encoding="utf-8") as f:
        json.dump(feed, f, ensure_ascii=False, indent=2)

    print(
        f"SYNC_DONE: synced={len(synced_list)}, new={added_count}, total_stored={len(feed['articles'])}"
    )

    if push:
        subprocess.run(
            ["git", "-C", ROOT_DIR, "add", "data/antvision_feed.json", "assets/images/antvision"],
            check=True,
        )
        diff = subprocess.run(["git", "-C", ROOT_DIR, "diff", "--cached", "--quiet"])
        if diff.returncode != 0:
            subprocess.run(
                [
                    "git", "-C", ROOT_DIR, "commit", "-m",
                    f"chore(antvision): 카테고리별 정밀 기사 동기화 ({added_count}건 신규)",
                ],
                check=True,
            )
            subprocess.run(["git", "-C", ROOT_DIR, "push", "origin", "main"], check=True)
            print("GIT_PUSH_DONE")
        else:
            print("GIT_NO_CHANGES")

    return added_count


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Sync curated antnews.org boards to AntVision feed by exact category mapping."
    )
    parser.add_argument("--no-daily", action="store_true", help="Skip 매일뉴스 5대 서브메뉴 동기화")
    parser.add_argument("--max-articles", type=int, default=120, help="Max articles kept in JSON")
    parser.add_argument("--refresh", action="store_true", help="Re-fetch already cached articles")
    parser.add_argument("--push", action="store_true", help="Commit and push changes to origin/main")
    args = parser.parse_args()
    sync(
        include_daily=not args.no_daily,
        max_articles=args.max_articles,
        refresh=args.refresh,
        push=args.push,
    )


if __name__ == "__main__":
    main()
