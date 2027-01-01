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
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime
from typing import Dict, List, Optional, Tuple

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
FEED_PATH = os.path.join(ROOT_DIR, "data", "antvision_feed.json")
MANUAL_FEED_PATH = os.path.join(ROOT_DIR, "data", "antvision_manual.json")
FEED_JS_PATH = os.path.join(ROOT_DIR, "data", "antvision_feed.js")
IMG_DIR = os.path.join(ROOT_DIR, "assets", "images", "antvision")
LOCK_PATH = os.path.join(ROOT_DIR, "logs", "antvision_sync.lock")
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
APHORISM_KEYWORDS = (
    "격언", "명언", "잠언", "경구", "아포리즘", "촌철살인", "오늘의 한마디", "지혜의 말", "성찰의 말",
)
LOCAL_CULTURE_ESSAY_DIRS = (
    r"D:\DATA CENTER\RPT DB\인문예술\파이튼의문화컬럼",
)
NOVEL_KEYWORDS = ("단편소설", "[소설]", "소설 ", "단편 ", "소설·", "short novel")
LOCAL_NOVEL_DIRS = (
    r"F:\봉민관\파이튼 문학·인문\파이튼_문학_창작서고\단편소설",
    r"F:\봉민관\파이튼 문학·인문\파이튼_문학_출판연계시스템\단편소설",
)
LOCAL_IDIOM_DIRS = (
    r"D:\DATA CENTER\RPT DB\인문예술\파이튼의문화컬럼\사자성어",
    r"F:\혜민각\국정 기록·언론\보도기사_데이터아카이브\ANT DB\앤트월드\스토리텔링\성어세상",
)
DIARY_KEYWORDS = ("파이튼 일기", "파이튼일기", "파이튼의 일기")
LOCAL_DIARY_DIRS = (
    r"F:\봉민관\파이튼 문학·인문\파이튼_문학_창작서고\파이튼일기",
)
DIARY_ARTICLE_IDS = {
    "antnews-595648",  # 동행의 추억 (1984.08.06 파이튼 일기)
}
POEM_ARTICLE_IDS = {
    "antnews-595683",  # 담 겨진 꽃 사랑... (시)
}
HUMANITIES_ARTICLE_IDS = {
    "antnews-598668",  # 정치란 (인문단상)
}
CULTURE_ESSAY_ARTICLE_IDS = {
    "antnews-602036",  # 밧줄이 목을 바꾸던 정오 (문화단상)
}
POEM_KEYWORDS = ("[시]", "시·", "시선", "시집", "詩", "자작시", "현대시", "열반송", "무제", "난초", "심진", "단가행", "한시", "악부시")
OFFICIAL_LAUNCH_DATE = "2026-12-14"
PRESERVED_13_IDS = {
    "antnews-579444",  # 문화컬럼 · 성어세상: 계주방미, 한 잔의 술과 역사의 교훈
    "antnews-579220",  # 문화컬럼 · 팝스토리: 구원의 종소리
    "antnews-579439",  # 인문/문학 · 에세이: 버스를 몇 대 보내고서야 알게 된 것
    "antnews-579448",  # 인문/문학 · 단편소설: 흰 눈 위에 핀 붉은 꽃
    "antnews-579218",  # 인문/문학 · 시: 단가행(短歌行)
    "antnews-579451",  # SI/과학 · 초지능·SI: 놀라운 힘을 가진 미래 컴퓨터, 양자컴퓨터
}
DAILY_SUBCATEGORIES = ("정치", "경제", "사회", "국제", "환경")
SI_KEYWORDS = (
    "인공지능", "AI", "초지능", "SI", "로봇", "드론", "에너지", "양자", "우주", "과학", "두뇌", "반도체", "SMR",
    "데이터", "빅데이터", "알고리즘", "클라우드", "디지털", "컴퓨팅", "머신러닝", "딥러닝", "신기술",
)

# (게시판 코드, 게시판명, 검사 건수, 분류 타입) — 정예 섹션을 먼저 순회하여 중복 기사 우선 배정
BOARD_TARGETS: List[Tuple[str, str, int, str]] = [
    # 시사저널 & 문화컬럼
    ("14/58", "앤트사설", 8, "editorial"),
    ("14/52", "시사컬럼", 8, "editorial"),
    ("14/59", "국제 저널", 8, "intl_journal"),
    ("14/47", "논단", 8, "forum"),
    ("38/45", "스토리텔링", 12, "storytelling_or_pop"),
    # 만평
    ("14/51", "漫評", 8, "cartoon"),
    # 인문·문학 & 성어세상
    ("38/39", "인문", 12, "humanities_or_idiom"),
    ("38/73", "문학", 12, "literature"),
    # SI/과학 (신기술/AI, 과학탐구, IT/과학)
    ("66/69", "신기술/AI", 6, "si_tech"),
    ("66/68", "과학탐구", 6, "science"),
    ("66/74", "IT/과학", 6, "science"),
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
    raw_body_html = page[start:end] if end != -1 else page[start : start + 80000]
    photo_matches: List[Tuple[str, int]] = []
    seen_photos = set()
    for pm in re.finditer(r'class=["\']photo["\'][^>]+id=["\'](https://img\.ehom\.kr/news/[^"\']+)["\']', raw_body_html, flags=re.I):
        pu = pm.group(1).strip()
        if pu and pu not in seen_photos:
            seen_photos.add(pu)
            photo_matches.append((pu, pm.start()))

    if photo_matches:
        og_image = photo_matches[0][0]
    elif not og_image or "noimg" in og_image.lower() or "logo" in og_image.lower():
        for m_img in re.finditer(r'<img[^>]+src=["\']([^"\']+)["\']', raw_body_html, flags=re.I):
            cand = m_img.group(1).strip()
            low = cand.lower()
            if cand and "noimg" not in low and "logo" not in low and "icon" not in low:
                og_image = cand if cand.startswith("http") else f"https://www.antnews.org{cand if cand.startswith('/') else '/' + cand}"
                break
    body_html = re.sub(r'<div[^>]+class=["\']attach-photo["\'][^>]*>[\s\S]*?</div>\s*</div>', "", raw_body_html, flags=re.I)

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

    inline_refs: List[Dict] = []
    if len(photo_matches) >= 2 and paragraphs:
        def _norm_match(s: str) -> str:
            return re.sub(r"[\s\u00a0“”‘’\"\'.,!?·:;()\[\]-]+", "", s or "").lower()
        for k, (img_url, pos) in enumerate(photo_matches[1:], start=2):
            snippet = raw_body_html[max(0, pos - 2200) : pos]
            snippet = clean_text(snippet)
            tail = _norm_match(snippet)[-60:]
            para_idx = -1
            for sub_len in (30, 20, 14):
                if len(tail) >= sub_len:
                    sub = tail[-sub_len:]
                    for pi, pv in enumerate(paragraphs):
                        if sub in _norm_match(pv):
                            para_idx = pi
                            break
                if para_idx >= 0:
                    break
            if para_idx < 0:
                ratio = (k - 1) / len(photo_matches)
                para_idx = max(0, min(len(paragraphs) - 1, int(len(paragraphs) * ratio)))
            inline_refs.append({"k": k, "url": img_url, "afterParagraph": para_idx})

    return title, section, pub_iso, pub_dot, og_image, paragraphs, inline_refs


def _extract_uid_num(art_id: str) -> int:
    m = re.search(r"(\d+)", str(art_id or ""))
    return int(m.group(1)) if m else 0


def _normalize_title_key(text: str) -> str:
    return re.sub(r"[\s_\-·.,!?\"'“”‘’()\[\]]+", "", text).lower()


def load_local_novel_titles() -> set:
    titles = set()
    for base_dir in LOCAL_NOVEL_DIRS:
        if not os.path.isdir(base_dir):
            continue
        for root, dirs, files in os.walk(base_dir):
            for d in dirs:
                key = _normalize_title_key(d)
                if key:
                    titles.add(key)
            for fname in files:
                stem, ext = os.path.splitext(fname)
                if ext.lower() in (".hwpx", ".hwp", ".txt", ".docx"):
                    key = _normalize_title_key(stem)
                    if key:
                        titles.add(key)
    return titles


LOCAL_NOVEL_TITLE_KEYS = load_local_novel_titles()


def load_local_idiom_titles() -> set:
    titles = set()
    for base_dir in LOCAL_IDIOM_DIRS:
        if not os.path.isdir(base_dir):
            continue
        for root, dirs, files in os.walk(base_dir):
            for d in dirs:
                key = _normalize_title_key(d)
                if key:
                    titles.add(key)
            for fname in files:
                stem, ext = os.path.splitext(fname)
                if ext.lower() in (".hwpx", ".hwp", ".txt", ".docx"):
                    key = _normalize_title_key(stem)
                    if key:
                        titles.add(key)
    return titles


LOCAL_IDIOM_TITLE_KEYS = load_local_idiom_titles()


def load_local_diary_titles() -> set:
    titles = set()
    for base_dir in LOCAL_DIARY_DIRS:
        if not os.path.isdir(base_dir):
            continue
        for root, dirs, files in os.walk(base_dir):
            for fname in files:
                stem, ext = os.path.splitext(fname)
                if ext.lower() in (".hwpx", ".hwp", ".txt", ".docx", ".jpg", ".jpeg", ".png"):
                    key = _normalize_title_key(stem)
                    # 짧은 일반 명사(예: 변화, 명예, 순수, 자학) 오분류 방지를 위해 4자 이상만 허용
                    if key and not re.fullmatch(r"\d+", key) and len(key) >= 4:
                        titles.add(key)
    return titles


LOCAL_DIARY_TITLE_KEYS = load_local_diary_titles()


def _is_python_diary(title: str, paragraphs: List[str], art_id: str = "") -> bool:
    if art_id and art_id in DIARY_ARTICLE_IDS:
        return True
    head_text = f"{title} " + " ".join(paragraphs[:3])
    tail_text = " ".join(p.strip() for p in paragraphs[-3:] if p.strip())
    if any(k in head_text or k in tail_text for k in DIARY_KEYWORDS):
        return True
    title_key = _normalize_title_key(re.sub(r"^\s*\[파이튼\s*일기\]\s*", "", title))
    if title_key and title_key in LOCAL_DIARY_TITLE_KEYS:
        return True
    return False


def load_local_culture_essay_titles() -> set:
    titles = set()
    for base_dir in LOCAL_CULTURE_ESSAY_DIRS:
        if not os.path.isdir(base_dir):
            continue
        for entry in os.listdir(base_dir):
            if entry == "사자성어":
                continue
            entry_path = os.path.join(base_dir, entry)
            if os.path.isdir(entry_path):
                key = _normalize_title_key(entry)
                if key and len(key) >= 4:
                    titles.add(key)
                for fname in os.listdir(entry_path):
                    stem, ext = os.path.splitext(fname)
                    if ext.lower() in (".hwpx", ".hwp", ".txt", ".docx"):
                        fkey = _normalize_title_key(stem)
                        if fkey and len(fkey) >= 4:
                            titles.add(fkey)
    return titles


LOCAL_CULTURE_ESSAY_TITLE_KEYS = load_local_culture_essay_titles()


def _is_culture_essay(title: str, paragraphs: List[str]) -> bool:
    title_key = _normalize_title_key(title)
    if title_key and (
        title_key in LOCAL_CULTURE_ESSAY_TITLE_KEYS
        or any(len(k) >= 4 and (k in title_key or title_key in k) for k in LOCAL_CULTURE_ESSAY_TITLE_KEYS)
    ):
        return True
    tail_short = " ".join(p.strip() for p in paragraphs[-3:] if p.strip() and len(p.strip()) <= 60)
    if any(k in tail_short or k in title for k in ("문화단상", "문화컬럼", "문화칼럼")):
        return True
    return False


def _is_aphorism(title: str, head_text: str, paragraphs: List[str]) -> bool:
    tail_short = " ".join(p.strip() for p in paragraphs[-3:] if p.strip() and len(p.strip()) <= 60)
    if any(k in tail_short for k in APHORISM_KEYWORDS):
        return True
    if any(k in title for k in APHORISM_KEYWORDS):
        return True
    return False


def _is_idiom(title: str, head_text: str, paragraphs: List[str]) -> bool:
    tail_short = " ".join(p.strip() for p in paragraphs[-3:] if p.strip() and len(p.strip()) <= 60)
    if re.search(r"(?:성어이야기|성어세상|사자성어|고사성어|한자성어)", tail_short):
        return True
    if any(k in head_text for k in IDIOM_KEYWORDS):
        return True
    if re.search(r"[가-힣]{4}\s*\(\s*[\u4e00-\u9fff]{4}\s*\)", title):
        return True
    # 제목의 4글자 한글 사자성어가 본문 앞부분에 한자 4자 병기와 함께 등장할 때만 판정 (일반 한자 병기 오분류 방지)
    for m in re.finditer(r"([가-힣]{4})\s*\(\s*[\u4e00-\u9fff]{4}\s*\)", head_text):
        if m.group(1) in title:
            return True
    title_key = _normalize_title_key(title)
    if title_key and (
        title_key in LOCAL_IDIOM_TITLE_KEYS
        or any(len(k) >= 3 and (k in title_key or title_key in k) for k in LOCAL_IDIOM_TITLE_KEYS)
    ):
        return True
    return False


def _is_short_novel(title: str, head_text: str, paragraphs: List[str]) -> bool:
    if any(k in head_text for k in NOVEL_KEYWORDS):
        return True
    title_key = _normalize_title_key(title)
    if title_key and (
        title_key in LOCAL_NOVEL_TITLE_KEYS
        or any(len(k) >= 4 and (k in title_key or title_key in k) for k in LOCAL_NOVEL_TITLE_KEYS)
    ):
        return True
    dialogue_lines = sum(
        1 for p in paragraphs if p.lstrip().startswith(('"', "“", "'", "‘"))
    )
    if dialogue_lines >= 2:
        return True
    return False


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
        if _is_culture_essay(title, paragraphs):
            return ("문화컬럼", "문화단상")
        return ("매일뉴스", "환경")

    if kind == "editorial":
        if _is_idiom(title, head_text, paragraphs):
            return ("문화컬럼", "성어세상")
        if _is_aphorism(title, head_text, paragraphs):
            return ("문화컬럼", "격언·명언")
        return ("시사저널", "비전사설")
    if kind == "intl_journal":
        return ("시사저널", "국제저널")
    if kind == "forum":
        if _is_idiom(title, head_text, paragraphs):
            return ("문화컬럼", "성어세상")
        if _is_aphorism(title, head_text, paragraphs):
            return ("문화컬럼", "격언·명언")
        return ("시사저널", "논단")
    if kind == "cartoon":
        return ("시사저널", "만평세상")

    if kind == "storytelling_or_pop":
        if _is_idiom(title, head_text, paragraphs):
            return ("문화컬럼", "성어세상")
        if _is_aphorism(title, head_text, paragraphs):
            return ("문화컬럼", "격언·명언")
        if _is_culture_essay(title, paragraphs):
            return ("문화컬럼", "문화단상")
        pop_scope = f"{title} " + " ".join(paragraphs[:8])
        if not any(k in pop_scope for k in POP_EXCLUDE_KEYWORDS) and any(
            k in pop_scope for k in POP_KEYWORDS
        ):
            return ("문화컬럼", "팝스토리")
        return ("문화컬럼", "스토리텔링")

    if kind == "humanities_or_idiom":
        if _is_idiom(title, head_text, paragraphs):
            return ("문화컬럼", "성어세상")
        if _is_aphorism(title, head_text, paragraphs):
            return ("문화컬럼", "격언·명언")
        if _is_culture_essay(title, paragraphs):
            return ("문화컬럼", "문화단상")
        return ("인문/문학", "인문단상")

    if kind == "literature":
        tail_lines = [p.strip() for p in paragraphs[-3:] if p.strip()]
        tail_short = " ".join(p for p in tail_lines if len(p) <= 60)
        tail_text = " ".join(tail_lines)
        if re.search(r"(?:단편소설|소설\s*$|(?:앤트뉴스|파이튼|작가)\s*[·|/]\s*소설)", tail_text):
            return ("인문/문학", "단편소설")
        if re.search(r"(?:에세이|수필)", tail_short):
            return ("인문/문학", "에세이")
        if re.search(r"(?:^|[\s·|/\[\(])시(?:\s*$|[\s\]\)])", tail_short):
            return ("인문/문학", "시")
        if re.match(r"^\s*\[(?:단편소설|소설)\]", title):
            return ("인문/문학", "단편소설")
        if re.match(r"^\s*\[(?:에세이|수필)\]", title):
            return ("인문/문학", "에세이")
        if re.match(r"^\s*\[시\]", title):
            return ("인문/문학", "시")
        if _is_short_novel(title, head_text, paragraphs):
            return ("인문/문학", "단편소설")
        avg_len = (sum(len(p) for p in paragraphs) / len(paragraphs)) if paragraphs else 0
        if any(k in head_text for k in POEM_KEYWORDS) or (
            len(paragraphs) >= 3 and avg_len < 45
        ):
            return ("인문/문학", "시")
        return ("인문/문학", "에세이")

    if kind == "si_tech":
        if any(k in title for k in PR_EXCLUDE_KEYWORDS):
            return None
        si_scope = f"{title} " + " ".join(paragraphs[:15])
        if any(k in si_scope for k in SI_KEYWORDS):
            return ("SI/과학", "초지능·SI")
        return None

    if kind == "science":
        if any(k in title for k in PR_EXCLUDE_KEYWORDS):
            return None
        return ("SI/과학", "과학탐구")

    return None


def download_image(og_image: str, uid: str, force_update: bool = False) -> str:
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
    has_local = os.path.exists(local_path) and os.path.getsize(local_path) > 1024
    if has_local and not force_update:
        return rel_path
    try:
        data = fetch_bytes(og_image, timeout=12)
        if len(data) > 1024:
            if has_local:
                with open(local_path, "rb") as rf:
                    if rf.read() == data:
                        return rel_path
            with open(local_path, "wb") as f:
                f.write(data)
            return rel_path
    except Exception as exc:
        print(f"[WARN] image download failed ({uid}): {exc}")
        if has_local:
            return rel_path
    return ""


def acquire_lock(stale_seconds: int = 180) -> bool:
    os.makedirs(os.path.dirname(LOCK_PATH), exist_ok=True)
    if os.path.exists(LOCK_PATH):
        try:
            age = time.time() - os.path.getmtime(LOCK_PATH)
            if age < stale_seconds:
                return False
        except OSError:
            pass
    try:
        with open(LOCK_PATH, "w", encoding="utf-8") as f:
            f.write(f"{os.getpid()}\n{datetime.now().isoformat()}\n")
        return True
    except OSError:
        return False


def release_lock() -> None:
    try:
        if os.path.exists(LOCK_PATH):
            os.remove(LOCK_PATH)
    except OSError:
        pass


def push_to_github(added_count: int) -> None:
    subprocess.run(
        ["git", "-C", ROOT_DIR, "add", "data/antvision_feed.json", "data/antvision_feed.js", "assets/images/antvision"],
        check=True,
    )
    diff = subprocess.run(["git", "-C", ROOT_DIR, "diff", "--cached", "--quiet"])
    if diff.returncode == 0:
        print("GIT_NO_CHANGES")
        return

    subprocess.run(
        [
            "git", "-C", ROOT_DIR, "commit", "-m",
            f"chore(antvision): 실시간 기사 동기화 ({added_count}건 신규)",
        ],
        check=True,
    )
    for attempt in range(1, 4):
        subprocess.run(
            ["git", "-C", ROOT_DIR, "pull", "--rebase", "--autostash", "origin", "main"],
            check=False,
        )
        res = subprocess.run(["git", "-C", ROOT_DIR, "push", "origin", "main"])
        if res.returncode == 0:
            print("GIT_PUSH_DONE")
            return
        print(f"[WARN] git push retry {attempt}/3")
        time.sleep(2)
    raise RuntimeError("git push origin main failed after 3 attempts")


def write_feed_js(feed: Dict) -> None:
    os.makedirs(os.path.dirname(FEED_JS_PATH), exist_ok=True)
    payload = "window.__ANTVISION_EXTERNAL_FEED__ = " + json.dumps(feed, ensure_ascii=False, indent=2) + ";\n"
    with open(FEED_JS_PATH, "w", encoding="utf-8") as f:
        f.write(payload)


def build_frontpage_blocks(articles: List[Dict]) -> Tuple[Optional[Dict], Optional[Dict], Optional[Dict]]:
    """최신 기사 목록에서 1면 리드 기사(featured), 마이클 스나이더 컬럼(michaelSnyder), 최신 만평(cartoon)을 추출한다."""
    if not articles:
        return None, None, None

    # 1면 리드 기사: SI/과학 중 SI 관련 기사(초지능·SI) 최우선 + 이미지 보유 + 최신순
    preferred_sections = ("SI/과학", "시사저널", "매일뉴스", "인문/문학")
    lead_candidates = [
        a for a in articles
        if a.get("image") and a.get("subcategory") != "만평세상"
    ]
    if not lead_candidates:
        lead_candidates = [a for a in articles if a.get("subcategory") != "만평세상"]
    lead_candidates.sort(
        key=lambda a: (
            a.get("section") == "SI/과학" and a.get("subcategory") == "초지능·SI",
            a.get("section") == "SI/과학",
            str(a.get("date", "")) >= OFFICIAL_LAUNCH_DATE,
            str(a.get("date", "")),
            a.get("section") in preferred_sections,
        ),
        reverse=True,
    )
    featured_block = None
    if lead_candidates:
        top = lead_candidates[0]
        paras = top.get("paragraphs") or [top.get("summary", "")]
        featured_block = {
            "id": top.get("id", "lead-01"),
            "code": "ANT-LEAD",
            "genre": top.get("genre", "주요 보도"),
            "category": f"{top.get('section', 'ANTVISION')} · {top.get('subcategory', 'HEADLINE')}",
            "title": top.get("title", ""),
            "subtitle": top.get("summary", ""),
            "byline": top.get("byline", ""),
            "readTime": f"READ TIME {max(2, len(paras)):02d} MIN",
            "image": top.get("image") or "assets/erythros_future_realm.jpg",
            "caption": f"{top.get('genre', '앤트비전')} — {top.get('title', '')}",
            "keywords": [
                k for k in (top.get("section"), top.get("subcategory"), "앤트비전 정론") if k
            ],
            "paragraphs": paras,
            "url": top.get("url", ""),
            "date": top.get("date", ""),
        }

    # 마이클 스나이더 컬럼: 바이라인이 마이클 스나이더 컬럼이거나 국제저널 최신 기사
    snyder_candidates = [
        a for a in articles
        if a.get("byline") == "마이클 스나이더 컬럼" or a.get("subcategory") == "국제저널"
    ]
    snyder_block = None
    if snyder_candidates:
        s_top = snyder_candidates[0]
        s_paras = s_top.get("paragraphs") or [s_top.get("summary", "")]
        snyder_block = {
            "id": s_top.get("id", "snyder-latest"),
            "genre": "마이클 스나이더 컬럼",
            "title": s_top.get("title", ""),
            "byline": s_top.get("byline", "마이클 스나이더 컬럼"),
            "excerpt": s_top.get("summary", s_paras[0] if s_paras else ""),
            "paragraphs": s_paras,
            "url": s_top.get("url", ""),
            "date": s_top.get("date", ""),
        }

    cartoon_candidates = [
        a for a in articles
        if a.get("section") == "만평" or a.get("subcategory") == "만평세상"
    ]
    cartoon_block = None
    if cartoon_candidates:
        cartoon_candidates.sort(
            key=lambda a: (
                str(a.get("date", "")),
                _extract_uid_num(str(a.get("id", ""))),
                bool(a.get("image")),
            ),
            reverse=True,
        )
        c_top = cartoon_candidates[0]
        c_paras = c_top.get("paragraphs") or ([c_top.get("summary", "")] if c_top.get("summary") else [])
        c_body = " ".join(p.strip() for p in c_paras if p and p.strip()) or c_top.get("summary", "")
        cartoon_block = {
            "id": c_top.get("id", "cartoon-latest"),
            "section": "시사저널",
            "subcategory": "만평세상",
            "genre": c_top.get("genre", "시사저널 · 만평세상"),
            "title": c_top.get("title", ""),
            "byline": c_top.get("byline", ""),
            "date": c_top.get("date", ""),
            "image": c_top.get("image", ""),
            "url": c_top.get("url", ""),
            "body": c_body,
            "summary": c_top.get("summary", c_body[:180]),
            "paragraphs": c_paras,
        }

    return featured_block, snyder_block, cartoon_block


def sync(
    include_daily: bool = True,
    max_articles: int = 120,
    refresh: bool = False,
    push: bool = False,
) -> int:
    if not acquire_lock():
        print("SYNC_SKIPPED: another sync instance is running")
        return 0

    try:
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

            for idx, (link, uid) in enumerate(links):
                art_id = f"antnews-{uid}"
                if art_id in synced_by_id:
                    continue

                cached = existing_by_id.get(art_id)
                is_live_cartoon = kind == "cartoon" and idx < 3
                inline_images: List[Dict] = []
                if cached and not refresh and not is_live_cartoon and cached.get("paragraphs"):
                    title = cached.get("title", "")
                    paragraphs = cached.get("paragraphs", [])
                    pub_iso = cached.get("date", datetime.now().strftime("%Y-%m-%d"))
                    pub_dot = pub_iso.replace("-", ".")
                    img_rel = cached.get("image", "")
                    inline_images = list(cached.get("inlineImages") or [])
                    raw_sec = board_name
                else:
                    try:
                        title, raw_sec, pub_iso, pub_dot, og_image, paragraphs, inline_refs = extract_article_detail(link)
                        if not title:
                            if cached and cached.get("paragraphs"):
                                title = cached.get("title", "")
                                paragraphs = cached.get("paragraphs", [])
                                pub_iso = cached.get("date", datetime.now().strftime("%Y-%m-%d"))
                                pub_dot = pub_iso.replace("-", ".")
                                img_rel = cached.get("image", "")
                                inline_images = list(cached.get("inlineImages") or [])
                                raw_sec = board_name
                            else:
                                continue
                        else:
                            img_rel = download_image(og_image, uid, force_update=is_live_cartoon or refresh)
                            for ref in inline_refs:
                                rel_sub = download_image(ref["url"], f"{uid}_{ref['k']}", force_update=refresh)
                                if rel_sub:
                                    inline_images.append({
                                        "afterParagraph": ref["afterParagraph"],
                                        "src": rel_sub,
                                        "alt": title,
                                    })
                            raw_sec = raw_sec or board_name
                    except Exception as exc:
                        print(f"[WARN] article fetch failed ({uid}): {exc}")
                        if cached and cached.get("paragraphs"):
                            title = cached.get("title", "")
                            paragraphs = cached.get("paragraphs", [])
                            pub_iso = cached.get("date", datetime.now().strftime("%Y-%m-%d"))
                            pub_dot = pub_iso.replace("-", ".")
                            img_rel = cached.get("image", "")
                            inline_images = list(cached.get("inlineImages") or [])
                            raw_sec = board_name
                        else:
                            continue

                is_diary = _is_python_diary(title, paragraphs, art_id)
                if art_id in POEM_ARTICLE_IDS:
                    mapped = ("인문/문학", "시")
                    is_diary = False
                elif art_id in HUMANITIES_ARTICLE_IDS:
                    mapped = ("인문/문학", "인문단상")
                    is_diary = False
                    board_name = "인문"
                elif art_id in CULTURE_ESSAY_ARTICLE_IDS:
                    mapped = ("문화컬럼", "문화단상")
                    is_diary = False
                    board_name = "문화단상"
                elif is_diary:
                    mapped = ("인문/문학", "에세이")
                else:
                    mapped = classify_by_board(kind, title, paragraphs)
                if mapped is None:
                    continue

                section, subcat = mapped
                if pub_iso < OFFICIAL_LAUNCH_DATE and art_id not in PRESERVED_13_IDS:
                    continue
                clean_title = re.sub(r"^\s*\[(?:단편소설|소설|에세이|수필|시|파이튼\s*일기)\]\s*", "", title).strip() or title
                if is_diary:
                    clean_title = f"[파이튼 일기] {clean_title}"
                genre = f"{section} · {subcat}" if subcat else section
                summary = paragraphs[0][:180] if paragraphs else clean_title

                if is_diary:
                    byline = f"[{pub_dot} | 앤트비전 · 파이튼 일기]"
                elif subcat == "국제저널" and "스나이더" in (" ".join(paragraphs[:3]) + clean_title):
                    byline = "마이클 스나이더 컬럼"
                else:
                    byline = f"[{pub_dot} | 앤트비전 · {board_name}]"

                if art_id not in existing_by_id:
                    added_count += 1
                    print(f"[NEW] {art_id} | {genre} | {clean_title}")

                synced_entry = {
                    "id": art_id,
                    "section": section,
                    "subcategory": subcat,
                    "genre": genre,
                    "title": clean_title,
                    "summary": summary,
                    "byline": byline,
                    "date": pub_iso,
                    "image": img_rel,
                    "url": f"articles/{art_id}.html",
                    "paragraphs": paragraphs if paragraphs else [summary],
                }
                if inline_images:
                    synced_entry["inlineImages"] = inline_images
                synced_by_id[art_id] = synced_entry

        # 13일 보존 정예 기사 및 수동 지정 문화단상 기사 유지
        for a in existing_articles:
            aid = a.get("id")
            if aid in PRESERVED_13_IDS and aid not in synced_by_id:
                synced_by_id[aid] = a
            elif aid in CULTURE_ESSAY_ARTICLE_IDS and aid not in synced_by_id:
                updated = dict(a)
                pub_dot = str(updated.get("date", "")).replace("-", ".")
                updated["section"] = "문화컬럼"
                updated["subcategory"] = "문화단상"
                updated["genre"] = "문화컬럼 · 문화단상"
                updated["byline"] = f"[{pub_dot} | 앤트비전 · 문화단상]"
                synced_by_id[aid] = updated

        # 매일뉴스 5대 서브카테고리: 그날 해당 카테고리 기사가 없으면 기존 기사 그대로 유지
        for subcat in DAILY_SUBCATEGORIES:
            has_sub = any(
                art.get("section") == "매일뉴스" and art.get("subcategory") == subcat
                for art in synced_by_id.values()
            )
            if not has_sub:
                fallback_daily = [
                    a for a in existing_articles
                    if a.get("section") == "매일뉴스"
                    and a.get("subcategory") == subcat
                    and a.get("id") not in CULTURE_ESSAY_ARTICLE_IDS
                ]
                fallback_daily.sort(key=lambda x: str(x.get("date", "")), reverse=True)
                if fallback_daily:
                    keep = fallback_daily[0]
                    if keep.get("id"):
                        synced_by_id[keep["id"]] = keep

        # 동기화된 정예 기사 + 단독 업로드 기사(antvision_manual.json, 상한 제외 영구 보존) + 기존 수동 기사 병합
        synced_list = list(synced_by_id.values())
        manual_store: List[Dict] = []
        if os.path.exists(MANUAL_FEED_PATH):
            try:
                with open(MANUAL_FEED_PATH, "r", encoding="utf-8") as mf:
                    loaded_manual = json.load(mf)
                    if isinstance(loaded_manual, list):
                        manual_store = [m for m in loaded_manual if isinstance(m, dict) and m.get("id")]
            except Exception as exc:
                print(f"[WARN] manual feed load failed ({MANUAL_FEED_PATH}): {exc}")

        manual_store_ids = {m["id"] for m in manual_store}
        manual_legacy = [
            a for a in existing_articles
            if a.get("id") not in synced_by_id
            and a.get("id") not in manual_store_ids
            and not str(a.get("id", "")).startswith("antnews-")
            and str(a.get("date", "")) >= OFFICIAL_LAUNCH_DATE
        ]
        synced_capped = sorted(
            synced_list,
            key=lambda x: (str(x.get("date", "")), _extract_uid_num(str(x.get("id", "")))),
            reverse=True,
        )[:max_articles]
        merged = manual_store + manual_legacy + synced_capped
        merged.sort(
            key=lambda x: (str(x.get("date", "")), _extract_uid_num(str(x.get("id", "")))),
            reverse=True,
        )
        new_articles = merged

        featured_block, snyder_block, cartoon_block = build_frontpage_blocks(new_articles)
        frontpage_changed = (
            featured_block != feed.get("featured")
            or snyder_block != feed.get("michaelSnyder")
            or cartoon_block != feed.get("cartoon")
        )

        if new_articles == existing_articles and added_count == 0 and not frontpage_changed:
            if not os.path.exists(FEED_JS_PATH):
                write_feed_js(feed)
            print(f"SYNC_NO_CHANGES: total_stored={len(existing_articles)}")
            return 0

        feed["articles"] = new_articles
        feed["featured"] = featured_block
        feed["michaelSnyder"] = snyder_block
        feed["cartoon"] = cartoon_block
        feed.setdefault("meta", {})
        today_dt = datetime.now()
        weekdays = ["월", "화", "수", "목", "금", "토", "일"]
        feed["meta"]["publishedDate"] = today_dt.strftime("%Y-%m-%d")
        feed["meta"]["publishedLabel"] = f"{today_dt.year}년 {today_dt.month}월 {today_dt.day}일 {weekdays[today_dt.weekday()]}요일"
        feed.setdefault("revision", {})
        feed["revision"]["updatedAt"] = datetime.now().strftime("%Y-%m-%dT%H:%M:%S+09:00")

        with open(FEED_PATH, "w", encoding="utf-8") as f:
            json.dump(feed, f, ensure_ascii=False, indent=2)
        write_feed_js(feed)

        try:
            from build_antvision_articles import build_all as build_article_pages
            built_count = build_article_pages()
            print(f"ARTICLE_PAGES_BUILT: {built_count}")
        except Exception as exc:
            print(f"[WARN] article page generation failed: {exc}")

        print(
            f"SYNC_DONE: synced={len(synced_list)}, new={added_count}, total_stored={len(feed['articles'])}"
        )

        if push:
            push_to_github(added_count)

        return added_count
    finally:
        release_lock()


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
