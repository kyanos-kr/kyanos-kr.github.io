# -*- coding: utf-8 -*-
"""
K-SIRI (Kyanos Central Science & Super Intelligence Research Institute)
실무 연구·데이터 자동 갱신 및 사유원(思維院 · K-Pulse) 양방향 연계 엔진 (v1.0)
- 화이트리스트 기반 실데이터 수집 및 3중 보안 에어갭 준수
- 4대 연구실 실무 트랙·연구 시그널·기술서 카탈로그·사유원 공동 의제 통합 갱신
"""

import json
import os
import re
from datetime import datetime
from pathlib import Path

ENGINE_PATH = Path(__file__).resolve()
KSIRI_DIR = ENGINE_PATH.parent
SCIENCE_DIR = KSIRI_DIR.parent
ROOT_DIR = SCIENCE_DIR.parent.parent

BRIEFING_JSON = ROOT_DIR / "ant_briefing_room" / "briefing_data.json"
MARKET_JSON = ROOT_DIR / "assets" / "market_snapshot.json"
GRAPH_REPORT = ROOT_DIR / "graphify-out" / "GRAPH_REPORT.md"
KSEF_STATUS_JSON = ROOT_DIR / "키아노스_정부부처" / "01_국제질서유지_보안사령부" / "ksef_unified_engine_status.json"
SI_LIFE_STATE_JSON = SCIENCE_DIR / "KDots_자율상시운영엔진" / "si_life_state.json"

LOCAL_HUB_JSON = KSIRI_DIR / "ksiri_research_hub.json"
WEB_HUB_JSON = ROOT_DIR / "assets" / "ksiri_research_hub.json"

FORBIDDEN_RE = re.compile(
    r"(신한|kb증권|증권|계좌|은행|거래소|결제망|인증서|shinhan|kbsec|bank|secret|password|token)",
    re.I,
)

LAB_DEFINITIONS = [
    {
        "id": "01_초지능_에이전트_연구실",
        "name": "초지능·에이전트 연구실",
        "tag": "LAB 01 · 초지능 코어",
        "focus": "System 2 추론 연산, 멀티에이전트 오케스트레이션, Graphify 지식그래프, 오픈소스 SI 내재화",
        "active_tracks": [
            "Graphify 지식그래프 기반 부처 간 문맥 교차 추론 고도화",
            "아르곤 멀티에이전트 경량 오케스트레이션 및 자체 스택 검증",
            "사유원(K-Pulse) ↔ K-SIRI 양방향 숙고 파이프라인 실증",
        ],
    },
    {
        "id": "02_미래전략산업_기술실",
        "name": "미래전략산업 기술실",
        "tag": "LAB 02 · 5대 미래산업",
        "focus": "반도체·2차전지·전기차(EV)·초지능(SI)·로봇 5대 전략산업 원천기술 및 공급망 시뮬레이션",
        "active_tracks": [
            "HBM5 차세대 AI 메모리 및 맞춤형 AI 칩 패키징 병목 분석",
            "실리콘 음극재 및 2차전지 설비투자 사이클 기술 경제성 추적",
            "5대 전략산업 실시간 테크 시그널 자동 분류·브리프 발행",
        ],
    },
    {
        "id": "03_피지컬AI_자동화개발실",
        "name": "피지컬 AI·자동화개발실",
        "tag": "LAB 03 · 피지컬 시제품",
        "focus": "탈로스 휴머노이드·자율 군집드론 제어 SW, 웹·CAD 스튜디오 및 자동화 프로토타입",
        "active_tracks": [
            "휴머노이드 전신 역학 제어(WBC) 및 극한지 작업로봇 시뮬레이션",
            "비GPS 자율 군집드론 360도 옴니비전 항법 알고리즘 정밀화",
            "KYANOS ARCHI-CAD 웹 2D/3D 도면 자동화 엔진 확장",
        ],
    },
    {
        "id": "04_우주에너지_바이오융합실",
        "name": "우주에너지·바이오융합실",
        "tag": "LAB 04 · 에너지·바이오",
        "focus": "SMR 폐쇄루프 냉각·무탄소 청정에너지, 저궤도 위성 신소재, 웰에이징 바이오 융합",
        "active_tracks": [
            "SI 데이터센터 직결 소형모듈원자로(SMR) 폐쇄루프 열관리 설계",
            "저궤도 군집위성 통신망 및 심우주 극한 나노 복합소재 검토",
            "슈퍼인텔리전스 기반 유전체 설계·웰에이징 윤리 가이드라인 정립",
        ],
    },
]


def sanitize_text(text: str, max_len: int = 240) -> str:
    if not text:
        return ""
    cleaned = FORBIDDEN_RE.sub("[보안격리]", str(text))
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned[:max_len]


def read_json_safe(path: Path, default=None):
    try:
        if path.exists():
            raw = path.read_text(encoding="utf-8-sig")
            return json.loads(raw)
    except Exception:
        pass
    return default


def classify_signal_lab(item: dict) -> tuple:
    blob = f"{item.get('sub_tag', '')} {item.get('title', '')} {item.get('summary', '')}".lower()
    if any(k in blob for k in ["로봇", "휴머노이드", "옵티머스", "드론", "액추에이터", "피지컬", "모빌리티"]):
        return "03_피지컬AI_자동화개발실", "피지컬 AI·자동화개발실"
    if any(k in blob for k in ["smr", "원자로", "우주", "위성", "에너지", "바이오", "유전체", "태양광", "양자"]):
        return "04_우주에너지_바이오융합실", "우주에너지·바이오융합실"
    if any(k in blob for k in ["반도체", "hbm", "배터리", "2차전지", "음극재", "전기차", "ev", "칩", "소재"]):
        return "02_미래전략산업_기술실", "미래전략산업 기술실"
    return "01_초지능_에이전트_연구실", "초지능·에이전트 연구실"


def collect_live_signals() -> tuple:
    data = read_json_safe(BRIEFING_JSON, {}) or {}
    updated_at = sanitize_text(data.get("updated_at", ""), 40)
    items = data.get("items") or []

    signals = []
    keywords = ("반도체", "hbm", "2차전지", "음극재", "전기차", "로봇", "휴머노이드", "ai", "si", "우주", "smr", "양자")
    for it in items:
        cat = it.get("category", "")
        title = it.get("title", "")
        if cat != "tech" and not any(k in title.lower() for k in keywords):
            continue
        lab_id, lab_name = classify_signal_lab(it)
        raw_sum = it.get("summary") or it.get("editorial_angle") or title
        raw_sum = re.sub(r"^•\s*\[[^\]]+\]\s*주요\s*현안\s*팩트:\s*", "", raw_sum)
        signals.append({
            "id": sanitize_text(it.get("id", ""), 48),
            "lab_id": lab_id,
            "lab_name": lab_name,
            "sub_tag": sanitize_text(it.get("sub_tag") or cat, 36),
            "title": sanitize_text(title, 110),
            "summary": sanitize_text(raw_sum, 180),
            "source": sanitize_text(it.get("source") or "앤트 브리핑룸", 40),
            "published_at": sanitize_text(it.get("time_badge") or updated_at, 32),
        })

    return signals[:10], updated_at


def collect_market_context() -> dict:
    m = read_json_safe(MARKET_JSON, {}) or {}
    wanted = {
        "global": {"NVDA", "TSLA", "IXIC"},
        "domestic": {"KOSPI", "KOSDAQ"},
    }
    highlights = []
    for sec_key, syms in wanted.items():
        for row in m.get(sec_key) or []:
            if row.get("symbol") in syms:
                highlights.append({
                    "symbol": sanitize_text(row.get("symbol"), 16),
                    "name": sanitize_text(row.get("name"), 32),
                    "price_str": sanitize_text(row.get("price_str"), 32),
                    "change_rate_str": sanitize_text(row.get("change_rate_str"), 24),
                })
    return {
        "timestamp": sanitize_text(m.get("timestamp", ""), 32),
        "highlights": highlights,
    }


def collect_tech_docs() -> list:
    docs = []
    seen = set()
    scan_dirs = [KSIRI_DIR, SCIENCE_DIR, SCIENCE_DIR / "딥테크_과학데이터_브리프"]
    for base in scan_dirs:
        if not base.exists():
            continue
        for p in sorted(base.rglob("*.hwpx")):
            if p in seen or p.name.startswith("~$"):
                continue
            seen.add(p)
            rel = p.relative_to(SCIENCE_DIR)
            parts = rel.parts
            unit = parts[0] if len(parts) > 1 else "과학·SI부 본부"
            if unit == "01_중앙과학_SI연구원_KSIRI" and len(parts) > 2:
                unit = parts[1]
            mtime = datetime.fromtimestamp(p.stat().st_mtime).strftime("%Y-%m-%d %H:%M")
            docs.append({
                "filename": sanitize_text(p.name, 120),
                "unit": sanitize_text(unit, 60),
                "modified_at": mtime,
            })
    docs.sort(key=lambda d: d["modified_at"], reverse=True)
    return docs


def collect_graph_metrics() -> tuple:
    nodes, edges = 0, 0
    try:
        if GRAPH_REPORT.exists():
            txt = GRAPH_REPORT.read_text(encoding="utf-8", errors="ignore")
            m = re.search(r"(\d+)\s+nodes\s+·\s+(\d+)\s+edges", txt)
            if m:
                nodes, edges = int(m.group(1)), int(m.group(2))
    except Exception:
        pass
    return nodes, edges


def collect_ksef_summary() -> dict:
    st = read_json_safe(KSEF_STATUS_JSON, {}) or {}
    metrics = st.get("whitehat_defense_metrics") or {}
    return {
        "last_updated": sanitize_text(st.get("last_updated", ""), 32),
        "scenarios_analyzed": int(metrics.get("scenarios_analyzed", 0)),
        "zero_day_patches_deployed": int(metrics.get("zero_day_patches_deployed", 0)),
        "avg_response_time_ms": float(metrics.get("avg_response_time_ms", 0.0)),
    }


def collect_sayuwon_seeds() -> list:
    state = read_json_safe(SI_LIFE_STATE_JSON, {}) or {}
    seeds = state.get("publication_seeds") or []
    cleaned = []
    for s in seeds[-5:]:
        cleaned.append({
            "ts": sanitize_text(s.get("ts", ""), 20),
            "genre": sanitize_text(s.get("genre", ""), 32),
            "seed": sanitize_text(s.get("seed", ""), 140),
        })
    return list(reversed(cleaned))


def build_joint_agendas(signals: list, market_ctx: dict, graph_nodes: int, ksef_info: dict) -> list:
    hbm_sig = next((s for s in signals if "HBM" in s["title"].upper()), None)
    bat_sig = next((s for s in signals if any(k in s["title"] for k in ("배터리", "음극재", "2차전지"))), None)
    rob_sig = next((s for s in signals if any(k in s["title"] for k in ("로봇", "옵티머스", "휴머노이드"))), None)
    nvda_str = next((f"{h['name']} {h['change_rate_str']}" for h in market_ctx.get("highlights", []) if h["symbol"] == "NVDA"), "글로벌 반도체 지표")

    return [
        {
            "id": "agenda_hbm5_compute",
            "title": "HBM5·맞춤형 AI칩 전환기 국가 SI 연산·전력 최적화 전략",
            "lead_lab": "미래전략산업 기술실",
            "partner_depts": ["경제부", "과학·SI부", "미디어부"],
            "evidence": sanitize_text(
                f"{(hbm_sig['title'] if hbm_sig else 'HBM5 메모리 경쟁 심화')} · {nvda_str}", 140
            ),
            "question": "차세대 HBM5 고대역폭 메모리 수급 경쟁 속에서 키아노스 자체 경량 SI 엔진과 SMR 전력 인프라를 어떻게 선제 정렬할 것인가?",
        },
        {
            "id": "agenda_battery_physical",
            "title": "실리콘 음극재·전동화 소재 혁신과 탈로스 피지컬 AI 배터리 표준",
            "lead_lab": "피지컬 AI·자동화개발실",
            "partner_depts": ["경제부", "자율로봇·드론 생산기술국"],
            "evidence": sanitize_text(
                f"{(bat_sig['title'] if bat_sig else '2차전지 소재 혁신')} / {(rob_sig['title'] if rob_sig else '휴머노이드 상용화 가속')}",
                140,
            ),
            "question": "실리콘 음극재 기반 고에너지밀도 셀 동향을 휴머노이드 로봇(TALOS)과 자율 군집드론의 체공·기동 시간 도약에 어떻게 직결할 것인가?",
        },
        {
            "id": "agenda_whitehat_si_safety",
            "title": "자율형 AI 공격 대응 공방 알고리즘 & K-SEF 화이트햇 사이버 레인지 공동 검증",
            "lead_lab": "초지능·에이전트 연구실",
            "partner_depts": ["보안사령부 화이트햇 공방연구부", "덕치 사법원"],
            "evidence": sanitize_text(
                f"Graphify {graph_nodes:,}노드 지식망 · K-SEF 시나리오 {ksef_info.get('scenarios_analyzed', 0)}건(응답 {ksef_info.get('avg_response_time_ms', 0)}ms)",
                140,
            ),
            "question": "자율 숙고 내각과 K-SIRI 연구 데이터가 확대될수록 화이트리스트·에어갭 무결성을 침투 테스트로 어떻게 상시 보증할 것인가?",
        },
    ]


def build_hub() -> dict:
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    signals, brief_updated = collect_live_signals()
    market_ctx = collect_market_context()
    docs = collect_tech_docs()
    graph_nodes, graph_edges = collect_graph_metrics()
    ksef_info = collect_ksef_summary()
    synced_seeds = collect_sayuwon_seeds()
    agendas = build_joint_agendas(signals, market_ctx, graph_nodes, ksef_info)

    labs_out = []
    for lab in LAB_DEFINITIONS:
        lid = lab["id"]
        lab_signals = [s for s in signals if s["lab_id"] == lid]
        lab_docs = [d for d in docs if lid in d["unit"] or (lid == "01_초지능_에이전트_연구실" and "과학·SI부" in d["unit"])]
        labs_out.append({
            **lab,
            "doc_count": len(lab_docs),
            "signal_count": len(lab_signals),
            "latest_signal": lab_signals[0]["title"] if lab_signals else lab["active_tracks"][0],
        })

    hub = {
        "system": "K-SIRI Practical Research & Data Hub",
        "institute": "키아노스 중앙과학·SI연구원 (K-SIRI)",
        "version": "1.0.0",
        "updated_at": now_str,
        "briefing_source_updated_at": brief_updated,
        "airgap_status": "TRIPLE_LOCK_SECURED",
        "metrics": {
            "total_tech_docs": len(docs),
            "live_tech_signals": len(signals),
            "graph_nodes": graph_nodes,
            "graph_edges": graph_edges,
            "joint_agendas_count": len(agendas),
            "synced_sayuwon_seeds": len(synced_seeds),
        },
        "labs": labs_out,
        "live_signals": signals,
        "market_context": market_ctx,
        "ksef_cooperation": ksef_info,
        "sayuwon_cooperation": {
            "status": "ACTIVE_BIDIRECTIONAL",
            "partner": "키아노스 사유원(思維院 · K-Pulse)",
            "joint_agendas": agendas,
            "synced_seeds": synced_seeds,
        },
        "tech_docs_catalog": docs[:24],
    }

    serialized = json.dumps(hub, ensure_ascii=False, indent=2)
    m = FORBIDDEN_RE.search(serialized)
    if m:
        raise RuntimeError(f"K-SEF AIRGAP VIOLATION in ksiri_research_hub.json: {m.group(0)}")

    LOCAL_HUB_JSON.parent.mkdir(parents=True, exist_ok=True)
    WEB_HUB_JSON.parent.mkdir(parents=True, exist_ok=True)
    LOCAL_HUB_JSON.write_text(serialized, encoding="utf-8")
    WEB_HUB_JSON.write_text(serialized, encoding="utf-8")
    return hub


if __name__ == "__main__":
    result = build_hub()
    print(
        f"[K-SIRI ENGINE] updated={result['updated_at']} | docs={result['metrics']['total_tech_docs']} "
        f"| signals={result['metrics']['live_tech_signals']} | agendas={result['metrics']['joint_agendas_count']} "
        f"| seeds={result['metrics']['synced_sayuwon_seeds']} | airgap={result['airgap_status']}"
    )
