"""從現有素材取樣和定位數據。字面命中僅供查證，不代表事實已驗證。"""

import re
from decimal import Decimal

from src.utils import truncate_at_boundary

_SENTENCES = re.compile(r"(?<=[。！？])|(?<=[.!?])\s+|\n+")
_METHOD = re.compile(
    r"\b(?:method|using|architecture|approach|introduce|propose|trained|implement\w*)\b|方法|架構|採用|訓練|實作",
    re.I,
)
_RESULT = re.compile(
    r"\d(?:\.\d+)?\s*(?:%|percent|x\b|倍|ms\b)|baseline|benchmark|實驗|評測|比較", re.I
)
_LIMIT = re.compile(
    r"\b(?:limitations?|however|trade-?off|caveat|fails?|unlike)\b|限制|然而|代價|缺點|取捨",
    re.I,
)


def grade(text: str) -> str:
    """D 僅攔截高信心雜訊，保留短篇公告給 C。"""
    text = text.strip()
    if len(text) < 100:
        return "D"
    if (
        len(text) < 1000
        and len(_SENTENCES.split(text)) < 3
        and re.search(
            r"^(?:table of contents|目錄|skip to content|sign in to continue|"
            r"(?:NeurIPS|ICML|ICLR) accepted (?:oral|poster|spotlight))",
            text,
            re.I,
        )
    ):
        return "D"
    method, result = _METHOD.search(text), _RESULT.search(text)
    if method and result and _LIMIT.search(text) and len(text) >= 800:
        return "A"
    return "B" if len(text) >= 400 and (method or result) else "C"


def sample(text: str) -> str:
    """保留前文、方法、結果、限制及結論，沿原文排序，總長 ≤ 1500。"""
    if len(text) <= 1500:
        return text
    parts = [p.strip() for p in _SENTENCES.split(text) if p.strip()]
    if not parts:
        return ""
    chosen = {0: truncate_at_boundary(parts[0], 360)}
    for pattern in (_RESULT, _METHOD, _LIMIT):
        matches = [
            (i, m)
            for i, part in enumerate(parts)
            if (m := pattern.search(part))
            and (i not in chosen or m.start() >= len(chosen[i]))
        ]
        if not matches:
            continue
        i, m = max(matches, key=lambda x: (bool(re.search(r"\d", x[1][0])), -x[0]))
        start = max(0, m.start() - 100)
        snippet = truncate_at_boundary(parts[i][start:], 280)
        if i in chosen:
            chosen[i] += " … " + snippet
        else:
            chosen[i] = snippet
    if len(parts) - 1 not in chosen or len(parts[-1]) > 360:
        chosen[len(parts)] = parts[-1][-245:]
    # 短句來源利用剩餘額度補回開頭脈絡。
    space = 1500 - len(" … ".join(chosen.values()))
    for i, part in enumerate(parts):
        if i not in chosen and len(part) + 3 <= space:
            chosen[i] = part
            space -= len(part) + 3
    return " … ".join(chosen[i] for i in sorted(chosen))


GUIDES = {
    "A": "深度分析。對照基準與測試條件，指出核心差異、取捨、適用邊界及尚待驗證之處。",
    "B": "技術解讀。說明方法與現有做法差異、使用前提、缺少的證據。",
    "C": "短訊。正文限 180 字，僅交代事件、影響與待確認事項。省略其餘段落。",
    "D": "素材殘缺，待補充。",
}


def guidance(text: str) -> str:
    level = grade(text)
    return f"素材等級 {level}。{GUIDES[level]}"


# 同一比率可寫為 0.688、68.8 percent 或 68.8%。不把整數 68 當成 68%。
_NUM = re.compile(
    r"(?<![\d.])(\d{1,12}(?:\.\d{1,10})?)\s*(%|％|percent\b|ms\b|倍|x\b|GB\b|MB\b|[BMK]\b|美元)?",
    re.I,
)


def quantities(line: str) -> set[tuple[Decimal, str]]:
    result = set()
    for n, unit in _NUM.findall(line):
        unit = unit.lower()
        value = Decimal(n)
        if unit in {"%", "％", "percent"}:
            value, unit = value / 100, "ratio"
        elif not unit and "." in n and 0 < value < 1:
            unit = "ratio"
        elif unit in {"倍", "x"}:
            unit = "x"
        result.add((value, unit))
    return result


SECTIONS = {"📊": "facts", "💡": "analysis", "⚠": "limitations", "🎯": "validation"}


def insights(body: str) -> dict[str, str]:
    """四種語意分開擷取，避免來源或前言混入。"""
    blocks = {}
    current = None
    for line in body.splitlines():
        text = line.strip().replace("**", "").lstrip("# ")
        if not text:
            continue
        if text.startswith("🔗"):
            break
        if text[0] in SECTIONS or text[0] in "📌🎣🤔🧩":
            current = SECTIONS.get(text[0])
            if current:
                blocks.setdefault(current, []).append(text[1:].lstrip("\ufe0f "))
        elif current:
            blocks[current].append(text)
    return {
        key: truncate_at_boundary(" ".join(lines), 360)
        for key, lines in blocks.items()
        if len(" ".join(lines)) >= 10
    }


def complete_analysis(body: str, source: str) -> bool:
    if grade(source) not in ("A", "B"):
        return True
    return len(insights(body)) == len(SECTIONS) and bool(
        re.search(r"TL;?DR", body, re.I)
    )


def metadata(body: str, source: str) -> dict:
    lines = [
        line.strip().replace("**", "") for line in body.splitlines() if line.strip()
    ]
    meta = {"evidence_grade": grade(source)}
    if sections := insights(body):
        meta["insights"] = sections
    for line in lines[:8]:
        if line.startswith("📌"):
            meta["title_zh"] = re.sub(r"^📌\s*(?:標題[：:]\s*)?", "", line)
        if re.match(r"TL;?DR", line, re.I):
            meta["tldr"] = re.sub(r"^TL;?DR\s*[：:]?\s*", "", line, flags=re.I)
    spans = [(s, quantities(s)) for s in _SENTENCES.split(source) if _NUM.search(s)]
    evidence = []
    for line in lines:
        if line.startswith("🔗"):
            break
        values = {v for v in quantities(line) if v[1]}
        if not values:
            continue
        match = next((s for s, nums in spans if values <= nums), "")
        evidence.append({"claim": truncate_at_boundary(line, 300), "excerpt": match})
    if evidence:
        meta["evidence"] = evidence
    return meta
