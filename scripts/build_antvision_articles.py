#!/usr/bin/env python3
"""
AntVision 독립 기사 정적 페이지(articles/<id>.html) 및 sitemap.xml 생성기.
- 모든 기사를 모달 팝업이 아닌 독립 URL HTML 페이지로 발행한다.
- 외부 antnews.org 링크를 완전히 배제하여 독립 언론사 및 애드센스 규정에 부합시킨다.
"""

from __future__ import annotations

import html
import json
import os
import re
from datetime import datetime
from typing import Dict, List

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FEED_PATH = os.path.join(BASE_DIR, "data", "antvision_feed.json")
ARTICLES_DIR = os.path.join(BASE_DIR, "articles")
SITEMAP_PATH = os.path.join(BASE_DIR, "sitemap.xml")

SPOTLIGHT_FALLBACK = {
    "id": "spot-foundry-solidstate",
    "section": "SI/과학",
    "subcategory": "초지능·SI",
    "genre": "글로벌 경제·5대 산업",
    "title": "자율 파운드리와 전고체 배터리의 결합 — 물리 제조 생태계의 대전환",
    "summary": (
        "AI 데이터센터 전력망과 차세대 전고체 배터리 공정이 무인 자율 제조 시스템과 결합하며 나타나는 "
        "원가 구조와 공급망 주권의 변화를 심층 해부합니다. 웨이퍼 단위 초정밀 공정 제어가 이차전지 전극·고체전해질 계면 난제를 정면 돌파하고 있습니다."
    ),
    "byline": "[2026.12.08 | 앤트비전 산업경제부 @앤트]",
    "date": "2026-12-08",
    "image": "assets/images/si/06_autonomous_foundry_solidstate_battery.jpg",
    "paragraphs": [
        "전고체 배터리 상용화의 최대 관문으로 꼽히던 초고압 소결 공정과 고체-고체 계면 저항 문제가 자율 센서 기반의 실시간 피드백 공정을 통해 빠른 속도로 풀리고 있다.",
        "글로벌 완성차 및 배터리 진영이 LFP 저가형 공세와 고밀도 차세대 셀 개발 사이에서 양면 전략을 구사하는 가운데, 반도체 웨이퍼 단위 정밀 공정 기술을 2차전지 전극 설계에 이식하는 융합 시도가 산업 지형을 바꾸고 있다.",
        "여기에 AI 데이터센터 전력 수요 폭증을 뒷받침할 소형모듈원전(SMR) 기저 부하가 결합될 때, 에너지·반도체·피지컬 AI로 이어지는 완결형 실물 제조 생태계가 완성된다.",
    ],
}


def resolve_rel_asset(path_str: str) -> str:
    if not path_str:
        return ""
    if path_str.startswith(("http://", "https://", "data:", "../")):
        return path_str
    return f"../{path_str.lstrip('/')}"


def safe_filename_id(article_id: str) -> str:
    return re.sub(r"[^A-Za-z0-9._-]", "_", article_id).strip("_") or "article"


def format_korean_date(date_str: str) -> str:
    if not date_str or len(date_str) < 10:
        return date_str or ""
    return date_str[:10].replace("-", ".")


def build_json_ld(article: Dict, img_rel: str) -> str:
    data = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        "headline": article.get("title", ""),
        "description": article.get("summary", ""),
        "datePublished": article.get("date", ""),
        "dateModified": article.get("date", ""),
        "author": {
            "@type": "Organization",
            "name": "앤트비전 저널 (ANTVISION)",
        },
        "publisher": {
            "@type": "Organization",
            "name": "앤트비전 저널 (ANTVISION)",
        },
    }
    if img_rel:
        data["image"] = [img_rel]
    return json.dumps(data, ensure_ascii=False)


def render_article_html(
    article: Dict,
    all_articles: List[Dict],
    published_label: str,
) -> str:
    art_id = str(article.get("id", "article"))
    title = str(article.get("title", "제목 없음"))
    section = str(article.get("section", "종합"))
    subcat = str(article.get("subcategory", ""))
    genre = str(article.get("genre") or (f"{section} · {subcat}" if subcat else section))
    summary = str(article.get("summary", "")).strip()
    byline = str(article.get("byline", "")).strip() or f"[{format_korean_date(str(article.get('date', '')))} | 앤트비전]"
    date_iso = str(article.get("date", ""))
    date_dot = format_korean_date(date_iso)
    is_cartoon = section == "만평" or subcat == "만평세상"

    raw_img = str(article.get("image", "")).strip()
    img_rel = resolve_rel_asset(raw_img)

    paragraphs = [str(p).strip() for p in (article.get("paragraphs") or []) if str(p).strip()]
    if not paragraphs and summary:
        paragraphs = [summary]

    # 본문 첫 문단과 summary가 사실상 동일하면 중복 요약 박스를 숨김
    show_lead = bool(summary) and not is_cartoon
    if show_lead and paragraphs:
        p0_clean = re.sub(r"\s+", " ", paragraphs[0])[:120]
        sum_clean = re.sub(r"\s+", " ", summary)[:120]
        if p0_clean == sum_clean or paragraphs[0].startswith(summary[:60]):
            show_lead = False

    # 본문 문단 HTML 조립 (장문 전문 수록, 인라인 이미지 및 인아티클 광고 슬롯 지원)
    inline_by_idx: Dict[int, List[Dict]] = {}
    for im in (article.get("inlineImages") or []):
        if isinstance(im, dict) and im.get("src") is not None:
            try:
                pos = int(im.get("afterParagraph", -1))
            except (TypeError, ValueError):
                pos = -1
            inline_by_idx.setdefault(pos, []).append(im)

    body_parts: List[str] = []
    for idx, para in enumerate(paragraphs):
        body_parts.append(f"          <p>{html.escape(para)}</p>")
        for im in inline_by_idx.get(idx, []):
            im_src = resolve_rel_asset(str(im.get("src", "")))
            im_alt = html.escape(str(im.get("alt") or title))
            if im_src:
                body_parts.append(
                    f'          <figure class="article-hero" style="margin: 28px 0;">\n'
                    f'            <img src="{html.escape(im_src)}" alt="{im_alt}" loading="lazy">\n'
                    f'          </figure>'
                )
        if idx == 3 and len(paragraphs) >= 7:
            body_parts.append("          <!-- AD_SLOT: IN_ARTICLE_MID -->")
    body_html = "\n".join(body_parts)

    # 같은 대분류 관련 기사 4건 + 사이드바 최신 기사 6건
    same_sec = [
        a for a in all_articles
        if str(a.get("id")) != art_id and a.get("section") == section
    ]
    if len(same_sec) < 4:
        others = [
            a for a in all_articles
            if str(a.get("id")) != art_id and a not in same_sec
        ]
        related_list = (same_sec + others)[:4]
    else:
        related_list = same_sec[:4]

    sidebar_list = [a for a in all_articles if str(a.get("id")) != art_id][:6]

    related_cards_html = []
    for rel in related_list:
        rid = safe_filename_id(str(rel.get("id", "")))
        rtitle = html.escape(str(rel.get("title", "")))
        rgenre = html.escape(str(rel.get("genre") or rel.get("section") or ""))
        rdate = html.escape(format_korean_date(str(rel.get("date", ""))))
        rimg = resolve_rel_asset(str(rel.get("image", "")))
        img_tag = (
            f'<div class="rel-thumb"><img src="{html.escape(rimg)}" alt="{rtitle}" loading="lazy"></div>'
            if rimg
            else ""
        )
        related_cards_html.append(
            f"""            <a href="{html.escape(rid)}.html" class="rel-card">
              {img_tag}
              <div class="rel-meta"><span>{rgenre}</span><span>{rdate}</span></div>
              <h3 class="rel-title">{rtitle}</h3>
            </a>"""
        )

    sidebar_items_html = []
    for sb in sidebar_list:
        sid = safe_filename_id(str(sb.get("id", "")))
        stitle = html.escape(str(sb.get("title", "")))
        sgenre = html.escape(str(sb.get("genre") or sb.get("section") or ""))
        sdate = html.escape(format_korean_date(str(sb.get("date", ""))))
        sidebar_items_html.append(
            f"""          <li class="rail-item">
            <a href="{html.escape(sid)}.html">
              <div class="rail-meta"><span>{sgenre}</span><span>{sdate}</span></div>
              <div class="rail-title">{stitle}</div>
            </a>
          </li>"""
        )

    media_html = ""
    if img_rel:
        media_cls = "article-hero is-cartoon" if is_cartoon else "article-hero"
        media_html = f"""        <figure class="{media_cls}">
          <img src="{html.escape(img_rel)}" alt="{html.escape(title)}">
        </figure>"""

    lead_html = f'        <p class="article-lead">{html.escape(summary)}</p>\n' if show_lead else ""
    subcat_crumb = f' <span aria-hidden="true">›</span> <a href="../antvision_archive.html?section={html.escape(section)}&sub={html.escape(subcat)}">{html.escape(subcat)}</a>' if subcat else ""
    esc_title = html.escape(title)
    esc_desc = html.escape(summary or title)
    json_ld = build_json_ld(article, img_rel)

    og_img_meta = f'  <meta property="og:image" content="{html.escape(img_rel)}">\n' if img_rel else ""
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{esc_title} — ANTVISION 앤트비전 저널</title>
  <meta name="description" content="{esc_desc}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="ANTVISION 앤트비전 저널">
  <meta property="og:title" content="{esc_title}">
  <meta property="og:description" content="{esc_desc}">
{og_img_meta}  <meta property="article:published_time" content="{html.escape(date_iso)}">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%230B1120'/%3E%3Cpath d='M22 14 L21.5 21 C26.6 30.6 31.2 39.6 36.8 50 L37.3 43 C32 33 27.2 23.6 22 14 Z' fill='%23B5871B'/%3E%3Cpath d='M7.5 49 C12.3 35.7 17 24.5 22.4 14 L22.4 20.8 C18.1 29.8 14.9 38.9 12.3 49 Z' fill='%23D4AF37'/%3E%3Cpath d='M36.8 50 L36.8 43.1 C43.7 34.1 50.1 23.4 56 11.7 C51.7 28.8 45.3 40.5 36.8 50 Z' fill='%23E9CD70'/%3E%3Cpath d='M12 37.3 C21 32.5 32 31.7 43.2 30.1 C32.5 34.1 22.4 36.3 12 37.3 Z' fill='%23D4AF37'/%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Cinzel:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+KR:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script type="application/ld+json">{json_ld}</script>
  <style>
    :root {{
      --navy-deep: #070B14;
      --navy-masthead: #0B1120;
      --navy-border: #1E293B;
      --paper-bg: #F8F6F1;
      --paper-elevated: #F1EDE4;
      --paper-card: #FFFFFF;
      --paper-rule: #DDD6C8;
      --paper-rule-strong: #B9B09E;
      --ink-primary: #141821;
      --ink-secondary: #2D3442;
      --ink-muted: #646D7A;
      --ink-inverse: #F3F4F6;
      --ink-inverse-muted: #9CA3AF;
      --gold-royal: #D4AF37;
      --gold-ink: #845E0E;
      --font-wordmark: 'Cinzel Decorative', 'Cinzel', Georgia, serif;
      --font-sans: 'Haan YoonGothic 740', '한컴 윤고딕 740', 'Hancom YoonGothic 740', 'Noto Sans KR', 'Malgun Gothic', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-mono: 'IBM Plex Mono', Consolas, monospace;
    }}
    *, *::before, *::after {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html {{ background: var(--paper-bg); color: var(--ink-primary); font-family: var(--font-sans); -webkit-font-smoothing: antialiased; }}
    body {{ background: var(--paper-bg); color: var(--ink-primary); line-height: 1.75; }}
    a {{ color: inherit; text-decoration: none; }}
    img {{ display: block; max-width: 100%; }}
    .container {{ max-width: 1240px; margin: 0 auto; padding: 0 24px; }}

    .utility-strip {{ background: var(--navy-deep); color: var(--ink-inverse-muted); border-bottom: 1px solid var(--navy-border); font-size: 12px; }}
    .utility-inner {{ display: flex; justify-content: space-between; align-items: center; padding: 8px 0; gap: 12px; flex-wrap: wrap; }}
    .utility-badge {{ color: var(--gold-royal); font-family: var(--font-mono); font-weight: 600; letter-spacing: 0.06em; }}

    .masthead {{ background: var(--navy-masthead); color: var(--ink-inverse); border-bottom: 2px solid var(--gold-royal); }}
    .masthead-top {{ display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 18px 0 14px; border-bottom: 1px solid var(--navy-border); flex-wrap: wrap; }}
    .brand-link {{ display: inline-flex; align-items: center; gap: 14px; }}
    .wordmark-en {{ font-family: var(--font-wordmark); font-size: 26px; font-weight: 900; letter-spacing: 0.14em; color: #FFFFFF; line-height: 1; }}
    .wordmark-sub {{ font-size: 11px; letter-spacing: 0.12em; color: var(--gold-royal); margin-top: 4px; }}
    .masthead-actions {{ display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }}
    .btn-nav {{ padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; border: 1px solid var(--navy-border); color: var(--ink-inverse); transition: border-color .2s, color .2s; }}
    .btn-nav:hover {{ border-color: var(--gold-royal); color: var(--gold-royal); }}
    .btn-nav.is-primary {{ background: var(--gold-royal); color: var(--navy-deep); border-color: var(--gold-royal); }}

    .masthead-nav {{ display: flex; align-items: center; gap: 18px; padding: 10px 0; overflow-x: auto; font-size: 14px; font-weight: 600; color: #D1D5DB; }}
    .masthead-nav a:hover {{ color: var(--gold-royal); }}

    .article-shell {{ display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 40px; padding: 36px 0 64px; align-items: start; }}
    .article-main {{ background: var(--paper-card); border: 1px solid var(--paper-rule); border-radius: 8px; padding: 40px 44px; }}
    .breadcrumb {{ display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--ink-muted); margin-bottom: 18px; flex-wrap: wrap; }}
    .breadcrumb a:hover {{ color: var(--gold-ink); text-decoration: underline; }}

    .genre-pill {{ display: inline-block; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; color: var(--gold-ink); background: var(--paper-elevated); border: 1px solid var(--paper-rule-strong); padding: 4px 10px; border-radius: 4px; margin-bottom: 14px; }}
    .article-title {{ font-size: clamp(24px, 3.2vw, 34px); font-weight: 700; line-height: 1.35; color: var(--ink-primary); word-break: keep-all; margin-bottom: 16px; }}
    .article-lead {{ font-size: 17px; line-height: 1.65; color: var(--ink-secondary); border-left: 3px solid var(--gold-royal); padding-left: 14px; margin-bottom: 20px; word-break: keep-all; }}

    .article-meta-bar {{ display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 0; border-top: 1px solid var(--paper-rule); border-bottom: 1px solid var(--paper-rule); margin-bottom: 28px; flex-wrap: wrap; font-size: 13px; color: var(--ink-muted); }}
    .copy-btn {{ background: var(--paper-elevated); border: 1px solid var(--paper-rule-strong); color: var(--ink-primary); padding: 6px 12px; border-radius: 5px; font-size: 12px; font-weight: 600; cursor: pointer; }}
    .copy-btn:hover {{ border-color: var(--gold-ink); color: var(--gold-ink); }}

    .article-hero {{ margin-bottom: 28px; border-radius: 6px; overflow: hidden; border: 1px solid var(--paper-rule); background: #0B1120; }}
    .article-hero img {{ width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }}
    .article-hero.is-cartoon img {{ aspect-ratio: auto; object-fit: contain; background: #FAF7F0; }}

    .article-body {{ font-size: 17px; line-height: 1.9; color: var(--ink-primary); }}
    .article-body p {{ margin-bottom: 22px; word-break: keep-all; overflow-wrap: break-word; }}
    .article-body p:last-child {{ margin-bottom: 0; }}

    .article-end-bar {{ margin-top: 36px; padding-top: 22px; border-top: 1px solid var(--paper-rule-strong); display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }}
    .btn-paper {{ display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border: 1px solid var(--paper-rule-strong); border-radius: 6px; font-size: 13px; font-weight: 600; background: var(--paper-bg); color: var(--ink-primary); }}
    .btn-paper:hover {{ border-color: var(--gold-ink); color: var(--gold-ink); }}
    .btn-paper.is-dark {{ background: var(--navy-masthead); color: #FFFFFF; border-color: var(--navy-masthead); }}

    .related-section {{ margin-top: 40px; }}
    .section-heading {{ font-size: 18px; font-weight: 700; padding-bottom: 10px; border-bottom: 2px solid var(--ink-primary); margin-bottom: 18px; }}
    .related-grid {{ display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }}
    .rel-card {{ background: var(--paper-card); border: 1px solid var(--paper-rule); border-radius: 6px; padding: 14px; transition: border-color .2s; }}
    .rel-card:hover {{ border-color: var(--gold-ink); }}
    .rel-thumb {{ margin-bottom: 10px; border-radius: 4px; overflow: hidden; }}
    .rel-thumb img {{ width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }}
    .rel-meta {{ display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-muted); margin-bottom: 6px; }}
    .rel-title {{ font-size: 15px; font-weight: 700; line-height: 1.45; color: var(--ink-primary); word-break: keep-all; }}

    .article-rail {{ position: sticky; top: 24px; display: flex; flex-direction: column; gap: 24px; }}
    .rail-box {{ background: var(--paper-card); border: 1px solid var(--paper-rule); border-radius: 8px; padding: 20px; }}
    .rail-heading {{ font-size: 15px; font-weight: 700; padding-bottom: 10px; border-bottom: 2px solid var(--navy-masthead); margin-bottom: 12px; }}
    .rail-list {{ list-style: none; }}
    .rail-item {{ padding: 11px 0; border-bottom: 1px solid var(--paper-rule); }}
    .rail-item:last-child {{ border-bottom: none; padding-bottom: 0; }}
    .rail-item a:hover .rail-title {{ color: var(--gold-ink); }}
    .rail-meta {{ display: flex; justify-content: space-between; font-size: 11px; color: var(--ink-muted); margin-bottom: 4px; }}
    .rail-title {{ font-size: 14px; font-weight: 600; line-height: 1.45; color: var(--ink-primary); word-break: keep-all; }}

    .site-footer {{ background: var(--navy-deep); color: var(--ink-inverse-muted); border-top: 2px solid var(--gold-royal); padding: 28px 0; font-size: 13px; }}
    .footer-inner {{ display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }}

    @media (max-width: 960px) {{
      .article-shell {{ grid-template-columns: 1fr; gap: 28px; }}
      .article-main {{ padding: 26px 20px; }}
      .article-rail {{ position: static; }}
    }}
    @media (max-width: 600px) {{
      .related-grid {{ grid-template-columns: 1fr; }}
    }}
  </style>
</head>
<body>
  <div class="utility-strip">
    <div class="container utility-inner">
      <div><span class="utility-badge">ANTVISION JOURNAL</span> · 독립 정론 미디어 아카이브</div>
      <div>{html.escape(published_label or date_dot)}</div>
    </div>
  </div>

  <header class="masthead">
    <div class="container">
      <div class="masthead-top">
        <a href="../antvision.html" class="brand-link">
          <div class="masthead-wordmark">
            <div class="wordmark-en">ANTVISION</div>
            <div class="wordmark-sub">앤트비전 저널 · KYANOS PRESS EDITION</div>
          </div>
        </a>
        <div class="masthead-actions">
          <a href="../antvision.html" class="btn-nav">1면 홈</a>
          <a href="../antvision_archive.html" class="btn-nav">전체 아카이브</a>
          <a href="../antvision_tv.html" class="btn-nav is-primary">앤트비전 TV</a>
        </div>
      </div>
      <nav class="masthead-nav" aria-label="섹션 메뉴">
        <a href="../antvision_archive.html?section=%EB%A7%A4%EC%9D%BC%EB%89%B4%EC%8A%A4&sub=%EC%A0%84%EC%B2%B4">매일뉴스</a>
        <a href="../antvision_archive.html?section=%EC%8B%9C%EC%82%AC%EC%A0%80%EB%84%90&sub=%EC%A0%84%EC%B2%B4">시사저널</a>
        <a href="../antvision_archive.html?section=SI%2F%EA%B3%BC%ED%95%99&sub=%EC%A0%84%EC%B2%B4">SI/과학</a>
        <a href="../antvision_archive.html?section=%EB%AC%B8%ED%99%94%EC%BB%AC%EB%9F%BC&sub=%EC%A0%84%EC%B2%B4">문화컬럼</a>
        <a href="../antvision_archive.html?section=%EC%9D%B8%EB%AC%B8%2F%EB%AC%B8%ED%95%99&sub=%EC%A0%84%EC%B2%B4">인문/문학</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <div class="article-shell">
      <div>
        <article class="article-main">
          <nav class="breadcrumb" aria-label="현재 위치">
            <a href="../antvision.html">홈</a>
            <span aria-hidden="true">›</span>
            <a href="../antvision_archive.html?section={html.escape(section)}&sub=%EC%A0%84%EC%B2%B4">{html.escape(section)}</a>
            {subcat_crumb}
          </nav>

          <span class="genre-pill">{html.escape(genre)}</span>
          <h1 class="article-title">{esc_title}</h1>
{lead_html}
          <div class="article-meta-bar">
            <div>{html.escape(byline)} · 발행 {html.escape(date_dot)}</div>
            <button type="button" class="copy-btn" id="copy-url-btn">기사 링크 복사</button>
          </div>

{media_html}
          <!-- AD_SLOT: ARTICLE_TOP -->
          <div class="article-body">
{body_html}
          </div>
          <!-- AD_SLOT: ARTICLE_BOTTOM -->

          <div class="article-end-bar">
            <a href="../antvision.html" class="btn-paper is-dark">← 앤트비전 1면으로</a>
            <a href="../antvision_archive.html?section={html.escape(section)}&sub=%EC%A0%84%EC%B2%B4" class="btn-paper">{html.escape(section)} 전체 기사 보기 →</a>
          </div>
        </article>

        <section class="related-section" aria-label="관련 기사">
          <h2 class="section-heading">함께 읽을 만한 기사</h2>
          <div class="related-grid">
{chr(10).join(related_cards_html)}
          </div>
        </section>
      </div>

      <aside class="article-rail" aria-label="최신 기사 사이드바">
        <!-- AD_SLOT: SIDEBAR_TOP -->
        <div class="rail-box">
          <h2 class="rail-heading">앤트비전 최신 주요 기사</h2>
          <ul class="rail-list">
{chr(10).join(sidebar_items_html)}
          </ul>
        </div>
        <!-- AD_SLOT: SIDEBAR_BOTTOM -->
      </aside>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong>ANTVISION JOURNAL</strong> · 키아노스 독립 정론 미디어</div>
      <div>100% ORIGINAL SOVEREIGN JOURNALISM · ZERO PLAGIARISM</div>
    </div>
  </footer>

  <script>
    (function () {{
      var btn = document.getElementById("copy-url-btn");
      if (!btn) return;
      btn.addEventListener("click", function () {{
        if (navigator.clipboard && navigator.clipboard.writeText) {{
          navigator.clipboard.writeText(window.location.href).then(function () {{
            btn.textContent = "링크 복사됨";
            setTimeout(function () {{ btn.textContent = "기사 링크 복사"; }}, 2000);
          }});
        }}
      }});
    }})();
  </script>
</body>
</html>
"""


def build_all() -> int:
    if not os.path.exists(FEED_PATH):
        raise FileNotFoundError(f"Feed JSON not found: {FEED_PATH}")

    with open(FEED_PATH, "r", encoding="utf-8") as f:
        feed = json.load(f)

    articles = list(feed.get("articles") or [])
    existing_ids = {str(a.get("id")) for a in articles if a.get("id")}

    for extra_key in ("featured", "michaelSnyder", "cartoon"):
        item = feed.get(extra_key)
        if isinstance(item, dict) and item.get("id") and str(item["id"]) not in existing_ids:
            articles.append(item)
            existing_ids.add(str(item["id"]))

    if SPOTLIGHT_FALLBACK["id"] not in existing_ids:
        articles.append(SPOTLIGHT_FALLBACK)
        existing_ids.add(SPOTLIGHT_FALLBACK["id"])

    published_label = str((feed.get("meta") or {}).get("publishedLabel", ""))
    os.makedirs(ARTICLES_DIR, exist_ok=True)

    generated_files: List[str] = []
    for art in articles:
        raw_id = str(art.get("id") or "").strip()
        if not raw_id:
            continue
        fname = f"{safe_filename_id(raw_id)}.html"
        out_path = os.path.join(ARTICLES_DIR, fname)
        html_doc = render_article_html(art, articles, published_label)
        with open(out_path, "w", encoding="utf-8") as wf:
            wf.write(html_doc)
        generated_files.append((fname, str(art.get("date") or datetime.now().strftime("%Y-%m-%d"))[:10]))

    # sitemap.xml 생성 (상대 URL 및 향후 독립 도메인 교체 용이 구조)
    today_iso = datetime.now().strftime("%Y-%m-%d")
    url_entries = [
        f"  <url><loc>antvision.html</loc><lastmod>{today_iso}</lastmod></url>",
        f"  <url><loc>antvision_archive.html</loc><lastmod>{today_iso}</lastmod></url>",
        f"  <url><loc>antvision_tv.html</loc><lastmod>{today_iso}</lastmod></url>",
    ]
    for fname, lastmod in generated_files:
        url_entries.append(f"  <url><loc>articles/{html.escape(fname)}</loc><lastmod>{html.escape(lastmod)}</lastmod></url>")

    sitemap_xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(url_entries)
        + "\n</urlset>\n"
    )
    with open(SITEMAP_PATH, "w", encoding="utf-8") as sf:
        sf.write(sitemap_xml)

    print(f"BUILD_ARTICLES_DONE: count={len(generated_files)}, dir={ARTICLES_DIR}")
    audit_generated_articles()
    return len(generated_files)


def audit_generated_articles() -> Dict[str, int]:
    """가인(街人) 자동 무결성 감사 게이트: 외부 링크 0건 및 로컬 이미지 실존 검증."""
    ext_link_hits = 0
    missing_imgs = 0
    total_html = 0

    for fname in os.listdir(ARTICLES_DIR):
        if not fname.endswith(".html"):
            continue
        total_html += 1
        fpath = os.path.join(ARTICLES_DIR, fname)
        with open(fpath, "r", encoding="utf-8") as rf:
            doc = rf.read()
        if re.search(r"https?://(?:www\.)?antnews\.org", doc, flags=re.I):
            ext_link_hits += 1
        for src in re.findall(r'<img[^>]+src="(\.\./assets/[^"]+)"', doc):
            local_path = os.path.normpath(os.path.join(ARTICLES_DIR, src))
            if not os.path.exists(local_path) or os.path.getsize(local_path) == 0:
                missing_imgs += 1
                print(f"[GAIN_AUDIT_WARN] missing_img in {fname}: {src}")

    status = "GAIN_AUDIT_PASS" if (ext_link_hits == 0 and missing_imgs == 0) else "GAIN_AUDIT_WARN"
    print(f"{status}: html={total_html}, antnews_links={ext_link_hits}, missing_imgs={missing_imgs}")
    return {"html": total_html, "antnews_links": ext_link_hits, "missing_imgs": missing_imgs}


if __name__ == "__main__":
    build_all()
