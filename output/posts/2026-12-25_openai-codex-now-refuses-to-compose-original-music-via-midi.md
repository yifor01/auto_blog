---
title: OpenAI Codex now refuses to compose original music via MIDI, notation, and
  code
source: Hacker News
url: https://github.com/openai/codex/issues/70477
evidence_grade: B
insights:
  facts: 回報提供了版本，但未提供完整重現內容 Issue 提報者列出的環境包括 Codex CLI 0.179.0、Pro 100 訂閱，以及 Astra-6.3
    模型。重現步驟僅列出一筆已上傳對話的識別碼；提供的素材沒有對話內容，也沒有量化測試數據。
  analysis: 輸出形式可能影響工具選擇 如果團隊需要後續編輯 MIDI 或樂譜，而非只取得音訊，直接輸出目標格式可能是選用工作流程的重要條件。不過，素材沒有比較兩種流程的品質或實作成本。
  limitations: Sound 是否造成問題仍缺乏證據 這是使用者的問題回報，素材未提供原因分析、獨立重現結果或修復資訊，也不足以判定影響範圍或確認 Sound
    整合是原因。
  validation: 建議以相同提示詞比較輸出 驗證時可使用不涉及受版權保護素材的原創作曲提示詞，分別要求 MIDI、樂譜與程式碼，並記錄模型、CLI 版本及是否直接取得要求的格式。若能比較不同設定，應固定提示詞與其他條件；這是驗證建議，並非已完成的測試。
title_zh: OpenAI Codex 遭回報拒絕直接作曲
tldr: 使用者回報 Codex 拒絕輸出原創 MIDI，可能影響需要可編輯樂譜的工作流程。
evidence:
- claim: Issue 提報者列出的環境包括 Codex CLI 0.179.0、Pro 100 訂閱，以及 Astra-6.3 模型。重現步驟僅列出一筆已上傳對話的識別碼；提供的素材沒有對話內容，也沒有量化測試數據。
  excerpt: codex-cli 0.179.0 What subscription do you have?
model: gpt-6.1-terra
generated_at: '2026-12-25T22:04:21.455582'
score: 57
---

📌 OpenAI Codex 遭回報拒絕直接作曲

TL;DR：使用者回報 Codex 拒絕輸出原創 MIDI，可能影響需要可編輯樂譜的工作流程。

🎣 要求模型產生 MIDI，得到的卻可能是拒絕，或先產生音訊再轉錄。對需要編輯作品的使用者來說，這不只是輸出格式不同。

一則 Codex GitHub issue 指稱，Sound 整合後，ChatGPT 與 Codex 即使面對不涉及受版權保護素材的原創作曲需求，也可能拒絕直接透過 MIDI、樂譜或程式碼完成。

🧩 **直接輸出與先產生音訊再轉錄是不同流程**

根據 issue 提報者的描述：

- **預期流程**：要求 MIDI → 直接取得 MIDI。
- **回報中的行為**：要求 MIDI → 模型拒絕，或嘗試先產生 WAV 音訊再轉錄。

提報者認為，產生音訊無法取代可編輯的 MIDI 或樂譜，並要求恢復直接作曲能力，讓使用者能在不失去既有功能的情況下停用 Sound。

📊 **回報提供了版本，但未提供完整重現內容**

Issue 提報者列出的環境包括 Codex CLI 0.179.0、Pro 100 訂閱，以及 Astra-6.3 模型。重現步驟僅列出一筆已上傳對話的識別碼；提供的素材沒有對話內容，也沒有量化測試數據。

💡 **輸出形式可能影響工具選擇**

如果團隊需要後續編輯 MIDI 或樂譜，而非只取得音訊，直接輸出目標格式可能是選用工作流程的重要條件。不過，素材沒有比較兩種流程的品質或實作成本。

⚠️ **Sound 是否造成問題仍缺乏證據**

這是使用者的問題回報，素材未提供原因分析、獨立重現結果或修復資訊，也不足以判定影響範圍或確認 Sound 整合是原因。

🎯 **建議以相同提示詞比較輸出**

驗證時可使用不涉及受版權保護素材的原創作曲提示詞，分別要求 MIDI、樂譜與程式碼，並記錄模型、CLI 版本及是否直接取得要求的格式。若能比較不同設定，應固定提示詞與其他條件；這是驗證建議，並非已完成的測試。

🔗 **來源**
- 標題：OpenAI Codex now refuses to compose original music via MIDI, notation, and code
- 作者／機構：zacalot
- 連結：https://github.com/openai/codex/issues/70477

#OpenAI #Codex #MIDI #MusicNotation #MusicGeneration #Sound #AIModels #ModelBehavior #DeveloperTools #GitHubIssues
