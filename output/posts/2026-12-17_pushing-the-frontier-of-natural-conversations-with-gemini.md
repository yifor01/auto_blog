---
title: Pushing the frontier of natural conversations with Gemini Live 1 and Gemini
  Live Duplex 1
source: Google DeepMind
url: https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/
evidence_grade: B
insights:
  facts: Duplex 1 在全雙工四項任務平均達 88.4% Google DeepMind 宣布，Duplex 1 在 Full-Duplex-Bench
    v1.5 取得 88.4% 平均分數，評估涵蓋使用者打斷、聆聽提示、背景語音及旁支對話四項任務；素材未提供各任務分數或其他模型的比較數值。 另據該公告，Duplex
    1 與 Live 1 在 Artificial Analysis Speech-to-Speech Index 分居整體第 1 與第 3。Google DeepMind
    也宣布推出 LiveAV-Bench，用來評估影片串流期間的對話輪替、打斷處理、視覺問答、螢幕理解與視覺幻覺；素材未提供該基準的具體結果。
  analysis: 工程師可依語言與互動需求選擇模型 兩款模型都可透過 Google AI Studio 試用，並透過 Live Interactions API
    建置應用；Gemini Live 1 也可在 Gemini app 的行動版 Gemini Live 使用。 若團隊優先考量多語言服務，Live 1 的語言支援範圍值得納入評估；若需求是在模型發話時持續接收影音，Duplex
    1 的全雙工設計更貼近這個目標，但它主要針對英文最佳化。 兩款模型都支援隱含式上下文快取（implicit context caching），公告稱快取輸入
    token 享有 95% 折扣。這是快取輸入 token 的折扣，不代表整體工作階段成本降低 95%。
  limitations: 排行榜不足以證明所有場景都能流暢互動 素材沒有提供延遲數值、LiveAV-Bench 結果，或兩款模型在相同場景下的完整比較。因此，尚無法據此判斷實際應用中的影音反應速度、視覺理解表現，或快取能節省多少整體成本。
  validation: 建議用相同對話情境驗證取捨 導入前可讓兩款模型在相同語言、音訊與影片條件下完成同一組任務，特別觀察簡短附和是否造成中斷、使用者重新引導時的反應，以及畫面變化後的回答是否正確；再依任務完成情況與實際成本決定是否採用。
title_zh: Google DeepMind：影音對話不必輪流
tldr: Gemini Live Duplex 1 同時觀看、聆聽與說話，讓語音代理可嘗試更自然的即時互動。
evidence:
- claim: 📊 Duplex 1 在全雙工四項任務平均達 88.4%
  excerpt: 'This fluidity also shows up in the benchmarks: Gemini Live Duplex 1 leads
    Full-Duplex-Bench v1.5 — which measures how models handle interruptions, listening
    cues, and background chatter—with an 88.4% average.'
- claim: Google DeepMind 宣布，Duplex 1 在 Full-Duplex-Bench v1.5 取得 88.4% 平均分數，評估涵蓋使用者打斷、聆聽提示、背景語音及旁支對話四項任務；素材未提供各任務分數或其他模型的比較數值。
  excerpt: 'This fluidity also shows up in the benchmarks: Gemini Live Duplex 1 leads
    Full-Duplex-Bench v1.5 — which measures how models handle interruptions, listening
    cues, and background chatter—with an 88.4% average.'
- claim: 兩款模型都支援隱含式上下文快取（implicit context caching），公告稱快取輸入 token 享有 95% 折扣。這是快取輸入
    token 的折扣，不代表整體工作階段成本降低 95%。
  excerpt: Implicit context caching is now supported on both models with a 95% discount
    on cached input tokens, helping lower costs for long, multi-turn voice agent sessions.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:28:53.003159'
score: 134
---

📌 Google DeepMind：影音對話不必輪流

TL;DR：Gemini Live Duplex 1 同時觀看、聆聽與說話，讓語音代理可嘗試更自然的即時互動。

🎣 **AI 說話時，你的一句「對」不必再打斷它**

語音對話即使反應很快，仍可能受限於輪流發言：使用者說完，模型才回應；模型說話時，簡短附和也可能讓它中斷。

Google DeepMind 宣布的 Gemini Live Duplex 1 試圖改變這種互動方式。它採用全雙工（full-duplex）設計，讓模型在說話時仍持續接收聲音與影像。

🧩 **兩款模型共用基礎，分別面向規模化與全雙工互動**

Google DeepMind 表示，兩款模型都建立在升級後的 Gemini 4 Live 基礎上，支援即時影片與螢幕理解，但定位不同：

- **Gemini Live 1**：面向大規模正式環境語音代理，支援 70 多種語言與 2,000 多種語音，並強化多語言任務完成能力，以及思考和執行多步驟工具呼叫時的敘述流暢度。
- **Gemini Live Duplex 1**：主打同時觀看、聆聽與說話，針對英文最佳化，也支援 2,000 多種語音。

兩款模型都能在獲得授權後存取相機與螢幕。Google DeepMind 指出，Duplex 1 在說話時仍會持續觀看，因此能一邊回應，一邊追蹤畫面變化。

🧩 **三條串流並行，取代僵硬的輪流發言**

相較於等待使用者說完才回覆的互動方式，Duplex 1 將使用者影片、使用者音訊與模型語音視為平行運作的連續串流。依 Google DeepMind 的描述，這讓模型在說話時仍能觀看與聆聽。

使用者因此可以在說話中途暫停、簡短附和，或重新引導對話；模型也會提供簡短的聆聽回應，並可能在討論時主動插話。這些是 Google DeepMind 描述的互動能力，素材沒有提供實作架構或訓練細節。

📊 **Duplex 1 在全雙工四項任務平均達 88.4%**

Google DeepMind 宣布，Duplex 1 在 Full-Duplex-Bench v1.5 取得 **88.4% 平均分數**，評估涵蓋使用者打斷、聆聽提示、背景語音及旁支對話四項任務；素材未提供各任務分數或其他模型的比較數值。

另據該公告，Duplex 1 與 Live 1 在 Artificial Analysis Speech-to-Speech Index 分居整體第 1 與第 3。Google DeepMind 也宣布推出 LiveAV-Bench，用來評估影片串流期間的對話輪替、打斷處理、視覺問答、螢幕理解與視覺幻覺；素材未提供該基準的具體結果。

💡 **工程師可依語言與互動需求選擇模型**

兩款模型都可透過 Google AI Studio 試用，並透過 Live Interactions API 建置應用；Gemini Live 1 也可在 Gemini app 的行動版 Gemini Live 使用。

若團隊優先考量多語言服務，Live 1 的語言支援範圍值得納入評估；若需求是在模型發話時持續接收影音，Duplex 1 的全雙工設計更貼近這個目標，但它主要針對英文最佳化。

兩款模型都支援隱含式上下文快取（implicit context caching），公告稱快取輸入 token 享有 95% 折扣。這是**快取輸入 token 的折扣**，不代表整體工作階段成本降低 95%。

⚠️ **排行榜不足以證明所有場景都能流暢互動**

素材沒有提供延遲數值、LiveAV-Bench 結果，或兩款模型在相同場景下的完整比較。因此，尚無法據此判斷實際應用中的影音反應速度、視覺理解表現，或快取能節省多少整體成本。

🎯 **建議用相同對話情境驗證取捨**

導入前可讓兩款模型在相同語言、音訊與影片條件下完成同一組任務，特別觀察簡短附和是否造成中斷、使用者重新引導時的反應，以及畫面變化後的回答是否正確；再依任務完成情況與實際成本決定是否採用。

🔗 **來源**
- 標題：Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1
- 作者／機構：Google DeepMind
- 連結：https://deepmind.google/blog/introducing-gemini-live-duplex-1-and-gemini-live-1/

#GoogleDeepMind #GeminiLive #FullDuplex #RealTimeAI #VoiceAI #AudioVisualAI #MultimodalAI #VoiceAgents #LiveAVBench #ContextCaching
