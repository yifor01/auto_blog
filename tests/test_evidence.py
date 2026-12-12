from datetime import date
import json

import pytest

from src.evidence import grade, metadata, quantities, sample
from src.generators import research


def test_sample_uses_budget_and_keeps_late_evidence():
    raw = (
        "An introductory point. " * 150 + "Our method uses two stages. "
        "Compared with the baseline, accuracy improved by 16%. "
        "However inference requires more memory. "
        + "Further discussion. " * 60
        + "Final conclusion."
    )
    excerpt = sample(raw)
    assert len(excerpt) <= 1500
    assert all(
        term in excerpt
        for term in ("introductory", "method", "16%", "However", "Final")
    )
    assert grade(raw) == "A"
    assert len(sample("方法" * 2000 + "率 30% 但代價未知")) <= 1500


def test_material_grades():
    assert grade("Table of Contents " + "Step 1: getting started " * 10) == "D"
    assert grade("NeurIPS accepted Oral " + "Some author, " * 12) == "D"
    assert grade("現有公告只有活動的消息。" * 12) == "C"
    assert grade("這裡介紹架構與訓練方法。" * 40) == "B"


def test_metadata_cites_sentence_or_flags_miss():
    source = "The score was 0.688 on dev. No test result."
    meta = metadata(
        "📌 **中文標題**\n**TL;DR**：結論\n正確率 68.8%。\n速度 4 倍。\n🔗 來源\n網址 50%",
        source,
    )
    assert meta["title_zh"] == "中文標題"
    assert meta["tldr"] == "結論"
    assert [item["excerpt"] for item in meta["evidence"]] == [
        "The score was 0.688 on dev.",
        "",
    ]
    assert quantities("68.8 percent") == quantities("68.8%")
    assert quantities("68") != quantities("68%")
    assert quantities("0.68B") != quantities("68%")


def _data():
    return {
        "papers": [],
        "articles": [{"source": "A", "url": "a"}, {"source": "B", "url": "b"}],
    }


def _report(ids):
    return json.dumps(
        {
            "events": [
                dict(
                    indices=ids,
                    title="版本比較",
                    findings=["第一 [0]", "第二 [1]"],
                    differences="測量條件不同",
                    next_step="固定硬體重測",
                )
            ],
            "papers": [],
        }
    )


@pytest.mark.parametrize("ids", [[0, 0], [0, -1], [0, 2], [0, "1"], [0, 1, 1]])
def test_invalid_indices_rejected(ids):
    assert research.parse_report(_report(ids), _data()) is None


def test_report_persists_urls_and_reuses_checkpoint(tmp_path, monkeypatch):
    day = date(2026, 12, 12)
    monkeypatch.setattr(research, "DIGESTS_DIR", tmp_path)
    monkeypatch.setattr(research, "inputs", lambda _: _data())
    monkeypatch.setattr(research, "llm_chat", lambda *a, **kw: _report([0, 1]))
    research.generate_research(day)
    event = json.loads((tmp_path / "2026-12-12_research.json").read_text())["events"][0]
    assert event["urls"] == ["a", "b"]
    assert event["findings"] == "第一 [0]\n第二 [1]"
    monkeypatch.setattr(
        research, "llm_chat", lambda *a, **kw: pytest.fail("cache miss")
    )
    assert "沿用" in research.generate_research(day)


def test_paper_ids_must_cover_inputs_once():
    data = _data()
    data["papers"] = [{"url": "url"}]
    assert research.parse_report(_report([0, 1]), data) is None
    note = dict(
        index=0, problem="問題", method="方法", result="結果", replication="未公開"
    )
    text = json.dumps({"papers": [note], "events": []})
    assert research.parse_report(text, data)["papers"][0]["url"] == "url"


def test_event_must_cite_every_source():
    for findings in ("只有主張，無引用", "僅引用 [0]", "越界 [0][1][9]"):
        report = json.loads(_report([0, 1]))
        report["events"][0]["findings"] = findings
        assert research.parse_report(json.dumps(report), _data()) is None


def test_separate_insight_sections_and_reject_incomplete_analysis():
    from src.evidence import complete_analysis

    source = "我們使用資料集來比較方法，實驗設計採用同一組權重，然而並未納入成本。" * 30
    body = """📌 中文標題
TL;DR：模型訓練
📊 來源事實
實驗設計採用同一組權重。
💡 編輯分析
可先考慮在相似的工作負載上評估。
⚠️ 限制
並未提供任何有關成本的比較資料。
🎯 驗證建議
測量相同請求量下的成本與效能。
🔗 來源
https://example.org"""
    assert complete_analysis(body, source)
    assert not complete_analysis(body.replace("⚠️", ""), source)
    sections = metadata(body, source)["insights"]
    assert set(sections) == {"facts", "analysis", "limitations", "validation"}
    assert "成本" not in sections["facts"]
    assert "https://" not in sections["validation"]
