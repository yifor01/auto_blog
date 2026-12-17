---
title: Gemini Live 1 and Gemini Live Duplex 1
source: Hacker News
url: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/
evidence_grade: B
insights:
  validation: 兩款模型可試用，長對話可使用快取 兩款模型目前可在 Google AI Studio 試用，並可透過 Live Interactions
    API 開發；Gemini Live 1 也已在行動版 Gemini app 的 Gemini Live 中提供。兩款模型都需要取得使用者授權，才能觀看攝影機或螢幕。
    兩款模型支援隱含式上下文快取（implicit context caching），快取命中的輸入 token 可享 95% 折扣。Google 表示，這有助降低長時間、多輪語音代理工作階段的成本；實際節省幅度仍取決於快取命中量。
    先用相同任務比較，再決定是否採用 建議以相同語言、畫面與對話腳本，比較 Live 1 和 Duplex 1 在目標任務中的表現。
  facts: Duplex 1 在全雙工評測取得 88.4% 平均分 Google 引述的 Full-Duplex-Bench v1.5 結果中，Gemini
    Live Duplex 1 在四項任務取得 88.4% 平均分；任務涵蓋使用者打斷、聆聽提示、背景語音與旁人對話。素材未提供各項分數、比較模型的數據或完整測試條件。
    Google 也表示，在衡量任務完成、推理與人類偏好的 Artificial Analysis Speech-to-Speech Index 中，Duplex
    1 排名第 1，Live 1 排名第 3。素材未提供兩者的實際分數或差距。
  analysis: 影音同時進行，適合需要持續協作的語音代理 如果團隊的應用需要使用者一邊展示畫面、一邊與 AI 討論，全雙工可能比嚴格輪流發言更符合互動需求。但這是根據產品設計做出的推論；是否值得採用，仍要看實際任務中的打斷處理、畫面理解與成本。
  limitations: 影音評測已提出，細節與結果仍待查證 Google 新提出 LiveAV-Bench，評估影片串流期間的輪流發言、打斷處理、即時視覺問答、螢幕理解與避免視覺幻覺的能力。不過，現有素材沒有提供該評測的完整方法或具體結果，也不足以判斷模型在其他語言或實際部署情境下的表現。
title_zh: Google 推出全雙工影音對話模型
tldr: Gemini Live Duplex 1 同步處理影音與語音，讓語音代理不必嚴格輪流發言。
evidence:
- claim: 兩款模型支援隱含式上下文快取（implicit context caching），快取命中的輸入 token 可享 95% 折扣。Google 表示，這有助降低長時間、多輪語音代理工作階段的成本；實際節省幅度仍取決於快取命中量。
  excerpt: Implicit context caching is now supported on both models with a 95% discount
    on cached input tokens, helping lower costs for long, multi-turn voice agent sessions.
- claim: 📊 Duplex 1 在全雙工評測取得 88.4% 平均分
  excerpt: 'This fluidity also shows up in the benchmarks: Gemini Live Duplex 1 leads
    Full-Duplex-Bench v1.5 — which measures how models handle interruptions, listening
    cues, and background chatter—with an 88.4% average.'
- claim: Google 引述的 Full-Duplex-Bench v1.5 結果中，Gemini Live Duplex 1 在四項任務取得 88.4%
    平均分；任務涵蓋使用者打斷、聆聽提示、背景語音與旁人對話。素材未提供各項分數、比較模型的數據或完整測試條件。
  excerpt: 'This fluidity also shows up in the benchmarks: Gemini Live Duplex 1 leads
    Full-Duplex-Bench v1.5 — which measures how models handle interruptions, listening
    cues, and background chatter—with an 88.4% average.'
model: gpt-6.1-terra
generated_at: '2026-12-17T21:36:13.647793'
score: 96
---

📌 **Google 推出全雙工影音對話模型**

TL;DR：Gemini Live Duplex 1 同步處理影音與語音，讓語音代理不必嚴格輪流發言。

🎣 **對話不必等模型說完才能繼續**

即使語音 AI 回應很快，使用者的一句「嗯」仍可能被當成打斷，讓回答突然停止。Google 新推出的 Gemini Live Duplex 1 試圖改變這種互動：模型說話時仍持續看、聽，並能在適當時機插話。

🤔 **兩款模型各有定位：規模化服務與全雙工協作**

Google 同時發表 Gemini Live 1 與 Gemini Live Duplex 1。兩者共用升級後的低延遲影音對話基礎，也都支援即時影片與螢幕理解。

- **Gemini Live 1**：面向全球規模的正式服務與語音代理，支援 70 多種語言、2,000 多種語音。Google 表示，它在多語言任務完成，以及思考和執行多步驟工具呼叫時的敘述流暢度有所提升。
- **Gemini Live Duplex 1**：主打全雙工（full-duplex）對話，能同時看、聽、說，主要針對英語最佳化，也支援 2,000 多種語音。

🧩 **三條串流並行，讓模型說話時繼續看與聽**

Google 將一般語音 AI 描述為依賴較僵硬的輪流發言：使用者說完、模型回答，過程中的簡短回應可能中斷模型。

Duplex 1 的設計則讓使用者的影片、使用者的聲音，以及模型自己的語音三條串流持續並行。Google 表示，模型會將輸入的音訊、即時影片與自身語音整合成連續串流，因此說話時仍能觀察畫面與聆聽。

這讓模型能在使用者說話時給出簡短聆聽提示，也能在討論中插話；使用者則可用簡短附和維持對話，或直接重新引導話題。至於三條串流如何在模型內部整合，現有素材沒有提供架構細節。

🎯 **兩款模型可試用，長對話可使用快取**

兩款模型目前可在 Google AI Studio 試用，並可透過 Live Interactions API 開發；Gemini Live 1 也已在行動版 Gemini app 的 Gemini Live 中提供。兩款模型都需要取得使用者授權，才能觀看攝影機或螢幕。

兩款模型支援隱含式上下文快取（implicit context caching），快取命中的輸入 token 可享 95% 折扣。Google 表示，這有助降低長時間、多輪語音代理工作階段的成本；實際節省幅度仍取決於快取命中量。

📊 **Duplex 1 在全雙工評測取得 88.4% 平均分**

Google 引述的 Full-Duplex-Bench v1.5 結果中，Gemini Live Duplex 1 在四項任務取得 **88.4% 平均分**；任務涵蓋使用者打斷、聆聽提示、背景語音與旁人對話。素材未提供各項分數、比較模型的數據或完整測試條件。

Google 也表示，在衡量任務完成、推理與人類偏好的 Artificial Analysis Speech-to-Speech Index 中，Duplex 1 排名第 1，Live 1 排名第 3。素材未提供兩者的實際分數或差距。

💡 **影音同時進行，適合需要持續協作的語音代理**

如果團隊的應用需要使用者一邊展示畫面、一邊與 AI 討論，全雙工可能比嚴格輪流發言更符合互動需求。但這是根據產品設計做出的推論；是否值得採用，仍要看實際任務中的打斷處理、畫面理解與成本。

⚠️ **影音評測已提出，細節與結果仍待查證**

Google 新提出 LiveAV-Bench，評估影片串流期間的輪流發言、打斷處理、即時視覺問答、螢幕理解與避免視覺幻覺的能力。不過，現有素材沒有提供該評測的完整方法或具體結果，也不足以判斷模型在其他語言或實際部署情境下的表現。

🎯 **先用相同任務比較，再決定是否採用**

建議以相同語言、畫面與對話腳本，比較 Live 1 和 Duplex 1 在目標任務中的表現。可記錄簡短附和是否造成非預期中斷、使用者重新引導是否成功，以及畫面變化後回答是否正確；再依實際快取命中量估算成本。

🔗 **來源**
- 標題：Gemini Live 1 and Gemini Live Duplex 1
- 作者／機構：Slav Petrov、Tara Sainath／Google DeepMind
- 連結：https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/

#Gemini #GoogleDeepMind #FullDuplex #VoiceAI #AudioVisualAI #RealTimeAI #SpeechToSpeech #VoiceAgents #LiveAVBench #ContextCaching
