---
title: '[AINews] Live Duplex AI from OpenAI, Google, and Thinking Machines, under
  minimum wage! Plus: Atlassian CEO pod'
source: Latent Space
url: https://latent.space/p/ainews-gpt-live-1-2/
evidence_grade: A
insights:
  limitations: 長對話摘要不保留先前影片畫格 當對話達到 128K 上下文視窗的 90% 時，GPT-Live 會在同一工作階段啟動替代語音引擎，並帶入最多
    8,192 個 token 的對話歷史。先前的影片畫格不會保留在摘要中。 因此，若任務依賴稍早畫面中的細節，不能只假設模型仍能存取原始畫格。素材也未說明摘要對各類視覺任務的影響程度。
    公開分數不足以代表實際任務表現 素材未提供各語音模型的完整測試條件，也未提供相同工作負載下的端到端費用。基準分數、首次音訊時間與每小時輸入音訊估算，不能單獨證明哪個模型最適合特定應用。
  facts: 語音基準與每小時價格不能直接混算 依素材轉述的 Artificial Analysis 資料，各模型的語音表現與估算成本如下： | 模型 | 素材提供的評估結果
    | 輸入音訊估算成本 | |---|---|---:| | Gemini Live Duplex 1 | Speech-to-Speech Index：90.9
    | Medium：每小時 8.12 美元 | | GPT-Live-1.2 | Speech-to-Speech Index：88.3，排名第 5；Full
    Duplex Bench：93.8%；首次音訊時間：1.40 秒 | Astra High：每小時 7.50 美元 | | Meta Muse Realtime
    Voice | 素材未提供上述基準分數 | 每小時 1.
  analysis: 即時互動與後端任務要一起設計 如果團隊需要使用者一邊交談、一邊讓後端處理工作，非同步委派可作為設計選項；但前端無法直接使用工具，應用程式仍須處理委派與取消策略。
    Inkling Interaction 也主打對話期間協調工具呼叫與後端工作；素材指出其 API 初期僅限設計合作夥伴，無法僅憑功能描述判定兩者的實際整合成本或表現差異。
  validation: 以相同任務驗證延遲、完成度與總成本 建議選定一組實際語音任務，固定輸入內容、影片使用方式與後端工具，再比較首次回應時間、打斷後的任務狀態及最終完成度。成本則應分別記錄工作階段、音訊、影片、後端推理與工具費用，避免只用單一每小時報價決策。
title_zh: 全雙工語音模型的成本與取捨
tldr: 全雙工模型能邊對話邊委派任務，工程師需分開評估延遲、成本與任務完成度。
evidence:
- claim: 當對話達到 128K 上下文視窗的 90% 時，GPT-Live 會在同一工作階段啟動替代語音引擎，並帶入最多 8,192 個 token 的對話歷史。先前的影片畫格不會保留在摘要中。
  excerpt: At 90% of the 128K context window, GPT-Live starts a replacement voice
    engine in the same session, with up to 8,192 tokens of conversation history.
- claim: '| Gemini Live Duplex 1 | Speech-to-Speech Index：90.9 | Medium：每小時 8.12 美元
    |'
  excerpt: ''
- claim: '| GPT-Live-1.2 | Speech-to-Speech Index：88.3，排名第 5；Full Duplex Bench：93.8%；首次音訊時間：1.40
    秒 | Astra High：每小時 7.50 美元 |'
  excerpt: ''
- claim: '| Meta Muse Realtime Voice | 素材未提供上述基準分數 | 每小時 1.41 美元 |'
  excerpt: ''
- claim: GPT-Live-1.2 在另一項 τ-Voice 2.0 基準為 89.1%，素材稱先前分數為 80.4%，但未交代該先前分數的完整測試條件。不同基準測量的內容與排名不能視為同一項結果；素材也未提供足以重現上述測試的完整設定。
  excerpt: 'Benchmarks and pricing : Ranks #1 on τ-Voice 2.0 (89.1%, up from 80.4%)
    and #5 on the AA Speech-to-Speech Index (88.3) with 93.8% on Full Duplex Bench,
    1.40s Time to First Audio, and $7.50/hour input audio pricing ($0.05/min + gpt-6.3-astra
    tokens) ( Artificial Analysis , pricing ).'
- claim: 另一組是 OpenAI 的基本工作階段價格：音訊每小時 3 美元、含影片每小時 4.20 美元、待機每小時 1.20 美元，後端推理與工具另計。待機可設在閒置
    5 至 60 秒後啟動。這與表中的輸入音訊估算不是相同報價口徑，不宜直接比較。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-19T20:25:35.708766'
score: 101
---

📌 全雙工語音模型的成本與取捨

TL;DR：全雙工模型能邊對話邊委派任務，工程師需分開評估延遲、成本與任務完成度。

🎣 語音助理不再只是等使用者說完，才開始處理請求。它可以持續觀察、決定是否插話，並在對話繼續時把工作交給後端。

但「會對話」不等於「任務已完成」。GPT-Live-1.2 的設計，正把這兩件事拆成前端互動與後端推理。

🧩 **前端持續對話，後端處理委派任務**

GPT-Live-1.2 將 GPT-Live-1 的全雙工音訊架構延伸至影片。依系統卡描述，前端負責看、聽與說話，並可將請求交給後端推理模型；**前端本身不能直接使用工具**。

這套互動流程可概括為：

1. 前端持續接收音訊與影片，每秒多次判斷要說話、繼續聆聽或暫停。
2. 需要後端處理時，前端可透過 Responses 委派，也能連接開發者既有的代理程式框架（agent harness）。
3. 使用者打斷對話時，後端仍可繼續工作；是否取消任務由應用程式決定。
4. 開發者可用 `speech_eagerness` 設定模型介入對話的積極程度。

在 Responses 模式下，委派請求最多可包含 8 張取樣影片畫格，以及使用者最近 15 秒的音訊；傳送音訊需要選擇啟用。即使使用者沒有說話，模型也可根據看到的內容發起委派。

🤔 **從輪流說話走向持續互動**

素材引用的 OpenAI 課程將語音系統的演進分為三階段：

- 語音轉文字 → LLM → 文字轉語音：以串接流程處理語音。
- GPT-Realtime：原生音訊，但仍以離散輪次互動。
- GPT-Live：連續音訊與影片，加上非同步委派。

對工程師而言，差異不只是回應速度。持續互動意味著應用程式必須決定何時插話、何時保留後端任務，以及如何分開衡量**對話品質與實際任務完成度**。

⚠️ **長對話摘要不保留先前影片畫格**

當對話達到 128K 上下文視窗的 90% 時，GPT-Live 會在同一工作階段啟動替代語音引擎，並帶入最多 8,192 個 token 的對話歷史。先前的影片畫格不會保留在摘要中。

因此，若任務依賴稍早畫面中的細節，不能只假設模型仍能存取原始畫格。素材也未說明摘要對各類視覺任務的影響程度。

📊 **語音基準與每小時價格不能直接混算**

依素材轉述的 Artificial Analysis 資料，各模型的語音表現與估算成本如下：

| 模型 | 素材提供的評估結果 | 輸入音訊估算成本 |
|---|---|---:|
| Gemini Live Duplex 1 | Speech-to-Speech Index：90.9 | Medium：每小時 8.12 美元 |
| GPT-Live-1.2 | Speech-to-Speech Index：88.3，排名第 5；Full Duplex Bench：93.8%；首次音訊時間：1.40 秒 | Astra High：每小時 7.50 美元 |
| Meta Muse Realtime Voice | 素材未提供上述基準分數 | 每小時 1.41 美元 |
| Inkling Interaction | 素材未提供上述基準分數 | API 價格未公開 |

GPT-Live-1.2 在另一項 τ-Voice 2.0 基準為 89.1%，素材稱先前分數為 80.4%，但未交代該先前分數的完整測試條件。不同基準測量的內容與排名不能視為同一項結果；素材也未提供足以重現上述測試的完整設定。

另一組是 OpenAI 的**基本工作階段價格**：音訊每小時 3 美元、含影片每小時 4.20 美元、待機每小時 1.20 美元，後端推理與工具另計。待機可設在閒置 5 至 60 秒後啟動。這與表中的輸入音訊估算不是相同報價口徑，不宜直接比較。

💡 **即時互動與後端任務要一起設計**

如果團隊需要使用者一邊交談、一邊讓後端處理工作，非同步委派可作為設計選項；但前端無法直接使用工具，應用程式仍須處理委派與取消策略。

Inkling Interaction 也主打對話期間協調工具呼叫與後端工作；素材指出其 API 初期僅限設計合作夥伴，無法僅憑功能描述判定兩者的實際整合成本或表現差異。

⚠️ **公開分數不足以代表實際任務表現**

素材未提供各語音模型的完整測試條件，也未提供相同工作負載下的端到端費用。基準分數、首次音訊時間與每小時輸入音訊估算，不能單獨證明哪個模型最適合特定應用。

🎯 **以相同任務驗證延遲、完成度與總成本**

建議選定一組實際語音任務，固定輸入內容、影片使用方式與後端工具，再比較首次回應時間、打斷後的任務狀態及最終完成度。成本則應分別記錄工作階段、音訊、影片、後端推理與工具費用，避免只用單一每小時報價決策。

🔗 **來源**
- 標題：[AINews] Live Duplex AI from OpenAI, Google, and Thinking Machines, under minimum wage! Plus: Atlassian CEO pod
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-gpt-live-1-2/

#AI #MultimodalAI #FullDuplex #VoiceAI #SpeechToSpeech #RealtimeAI #AIAgents #ToolUse #OpenAI #GoogleDeepMind
