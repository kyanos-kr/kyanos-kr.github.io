#!/usr/bin/env python3
"""
antnews.org RSS -> AntVision (data/antvision_feed.json) 선별 동기화 엔진
- 일반 보도자료('앤트 뉴스')는 제외하고 앤트비전 결에 맞는 정예 섹션만 선별
- 대표 이미지는 assets/images/antvision/ 에 로컬 저장하여 외부 핫링크 의존 제거
"""

from __future__ import annotations

import argparse
import email.utils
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
RSS_URL = "https://www.antnews.org/rss"
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

# 앤트비전 결에 맞는 허용 섹션 (일반 '앤트 뉴스' 보도자료 제외)
ALLOWED_SECTIONS = {"앤트컬럼", "IT/과학", "사설", "문학", "만평"}

# IT/과학 중 단순 기업 홍보/제품 출시 제외 키워드
PR_EXCLUDE_KEYWORDS = ("출시", "선보여", "MOU", "체결", "프로모션", "할인", "수상", "개최", "모집")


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


def extract_article_detail(url: str) -> Tuple[str, str, List[str]]:
    page = fetch_bytes(url).decode("utf-8", errors="ignore")

    sec_m = re.search(
        r'<meta[^>]+(?:property|name)=["\']article:section["\'][^>]+content=["\']([^"\']*)["\']',
        page,
        re.I,
    )
    section = sec_m.group(1).strip() if sec_m else ""

    img_m = re.search(
        r'<meta[^>]+(?:property|name)=["\']og:image["\'][^>]+content=["\']([^"\']*)["\']',
        page,
        re.I,
    )
    og_image = img_m.group(1).strip() if img_m else ""

    # vContent 내부 <!--문의하기--> 닫는 주석 이후 ~ <!--기사 배너 이전 본문 추출
    v_idx = page.find('id="vContent"')
    if v_idx == -1:
        return section, og_image, []

    start = page.find("<!--문의하기-->", v_idx + 50)
    if start == -1:
        start = page.find("</form>", v_idx)
    if start == -1:
        start = v_idx

    end = page.find("<!--기사 배너", start)
    body_html = page[start:end] if end != -1 else page[start : start + 80000]

    # 사진 캡션/첨부 박스 제거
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

    return section, og_image, paragraphs


def classify_for_antvision(raw_sec: str, title: str, paragraphs: List[str]) -> Optional[Tuple[str, str]]:
    """앤트뉴스 섹션과 내용 성격을 바탕으로 (section, subcategory) 반환. 제외 대상이면 None."""
    if raw_sec not in ALLOWED_SECTIONS:
        return None

    joined = f"{title} " + " ".join(paragraphs[:4])

    if raw_sec == "IT/과학":
        if any(k in title for k in PR_EXCLUDE_KEYWORDS):
            return None
        if any(k in joined for k in ("인공지능", "AI", "초지능", "SI", "로봇", "드론", "에너지", "양자", "우주", "과학", "두뇌")):
            return ("SI", "")
        return None

    if raw_sec == "만평":
        return ("만평", "만평세상")

    if raw_sec == "문학":
        if "시" in title and len(paragraphs) < 20:
            return ("인문·문학", "시")
        return ("인문·문학", "에세이")

    # 앤트컬럼 / 사설 세분화
    if any(k in joined for k in ("마이클 스나이더", "사이버 공격", "항공편 운항 중단", "나토·G7")):
        return ("시사저널", "국제저널")

    if any(k in joined for k in ("SI", "초지능", "윤리", "도덕", "철학", "인문학", "인간 고유의")):
        return ("인문·문학", "인문단상")

    if any(k in title for k in ("삶", "꿈", "환상", "행복", "도박", "인생", "고독", "마음")):
        return ("인문·문학", "에세이")

    return ("시사저널", "비전사설")


def download_image(og_image: str, uid: str) -> str:
    if not og_image or not og_image.startswith("http"):
        return ""
    if "noimg" in og_image.lower() or "logo" in og_image.lower():
        return ""
    os.makedirs(IMG_DIR, exist_ok=True)
    ext = ".jpg"
    if og_image.lower().endswith(".png"):
        ext = ".png"
    elif og_image.lower().endswith(".webp"):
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


def parse_pubdate(pub_raw: str) -> Tuple[str, str]:
    try:
        dt = email.utils.parsedate_to_datetime(pub_raw)
        return dt.strftime("%Y-%m-%d"), dt.strftime("%Y.%m.%d")
    except Exception:
        now = datetime.now()
        return now.strftime("%Y-%m-%d"), now.strftime("%Y.%m.%d")


def sync(limit: int = 25, max_articles: int = 40, push: bool = False) -> int:
    xml_bytes = fetch_bytes(RSS_URL, timeout=15)
    root = ET.fromstring(xml_bytes)
    items = root.findall(".//item")[:limit]

    with open(FEED_PATH, "r", encoding="utf-8") as f:
        feed = json.load(f)

    existing_articles: List[Dict] = feed.get("articles", [])
    existing_by_id = {a.get("id"): a for a in existing_articles if a.get("id")}

    synced_articles: List[Dict] = []
    added_count = 0

    for item in items:
        link = (item.findtext("link") or "").strip()
        uid_m = re.search(r"/news/(\d+)", link)
        uid = uid_m.group(1) if uid_m else str(abs(hash(link)))
        art_id = f"antnews-{uid}"

        raw_title = (item.findtext("title") or "").strip()
        title = re.sub(r"\s*-\s*개미신문\s*$", "", raw_title).strip()
        pub_iso, pub_dot = parse_pubdate((item.findtext("pubDate") or "").strip())

        raw_sec, og_image, paragraphs = extract_article_detail(link)
        mapped = classify_for_antvision(raw_sec, title, paragraphs)
        if mapped is None:
            continue

        section, subcat = mapped
        genre = f"{section} · {subcat}" if subcat else section
        img_rel = download_image(og_image, uid)

        summary = paragraphs[0][:180] if paragraphs else clean_text(item.findtext("description") or "")[:180]
        if subcat == "국제저널" and "스나이더" in (" ".join(paragraphs[:3]) + title):
            byline = "마이클 스나이더 컬럼"
        else:
            byline = f"[{pub_dot} | 앤트비전 · {raw_sec}]"

        if art_id not in existing_by_id:
            added_count += 1
            print(f"[NEW] {art_id} | {genre} | {title}")

        synced_articles.append({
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
            "paragraphs": paragraphs[:15] if paragraphs else [summary],
        })

    # 신규/동기화 기사 우선 + 기존 수동/기타 기사 유지
    seen = {a["id"] for a in synced_articles}
    merged = synced_articles + [a for a in existing_articles if a.get("id") not in seen]
    feed["articles"] = merged[:max_articles]
    feed.setdefault("revision", {})
    feed["revision"]["updatedAt"] = datetime.now().strftime("%Y-%m-%dT%H:%M:%S+09:00")

    with open(FEED_PATH, "w", encoding="utf-8") as f:
        json.dump(feed, f, ensure_ascii=False, indent=2)

    print(f"SYNC_DONE: matched={len(synced_articles)}, new={added_count}, total_stored={len(feed['articles'])}")

    if push:
        subprocess.run(["git", "-C", ROOT_DIR, "add", "data/antvision_feed.json", "assets/images/antvision"], check=True)
        diff = subprocess.run(["git", "-C", ROOT_DIR, "diff", "--cached", "--quiet"])
        if diff.returncode != 0:
            subprocess.run(
                ["git", "-C", ROOT_DIR, "commit", "-m", f"chore(antvision): RSS 선별 기사 동기화 ({added_count}건 신규)"],
                check=True,
            )
            subprocess.run(["git", "-C", ROOT_DIR, "push", "origin", "main"], check=True)
            print("GIT_PUSH_DONE")
        else:
            print("GIT_NO_CHANGES")

    return added_count


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync curated antnews.org RSS articles to AntVision feed.")
    parser.add_argument("--limit", type=int, default=25, help="RSS items to inspect")
    parser.add_argument("--max-articles", type=int, default=40, help="Max articles kept in JSON")
    parser.add_argument("--push", action="store_true", help="Commit and push changes to origin/main")
    args = parser.parse_args()
    sync(limit=args.limit, max_articles=args.max_articles, push=args.push)


if __name__ == "__main__":
    main()
