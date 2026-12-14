---
title: Cloudflare Releases Clef 2, an Open-Weight Decision Model on Workers AI
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/12/cloudflare-clef-2-decision-model-workers-ai/
evidence_grade: B
insights:
  facts: Cloudflare 自報 12 項基準中有 9 項領先 以下數據來自 Cloudflare 的 changelog，由 Cloudflare 自行回報；素材未引用獨立重跑結果，也未提供完整測試設定。
    - HLE：在 Cloudflare 的 0 至 100 Decision Score 上，Clef 2 為 60.1，對照的 OpenAI GPT-6 Luna（Decisions）為
    42.6。 - BRIGHT：Clef 2 得分 47.2，低於 Perplexity Decider v1.3 的 48.9，也略低於第一代 Clef。
    - 延遲：Cloudflare 團隊表示典型請求約為 100 毫秒。
  analysis: 選項已知的流程，可考慮批次決策 如果應用程式能事先定義問題型別與允許的選項，Clef 2 的一次多題評分方式，可能比先取得生成文字再解析結果更容易銜接程式分支。不過，選用時仍需衡量輸入成本：素材列出的
    Clef 2 價格高於 Jev 1.14 的每百萬輸入 token 0.042 美元，以及 Bison 1 的 0.10 美元。
  limitations: 領先部分基準，不代表所有工作流程都較佳 Clef 2 並非在所有測試中勝出。例如在 TypeSafe 的客戶服務工作流程評估中，Clef
    2 為 74.5，低於 Jev 的 78.3。由於目前數據來自 Cloudflare 自報，且缺少完整測試條件與獨立驗證，不能直接推定其他場景也會有相同表現。
  validation: 建議用實際決策任務驗證品質與成本 導入前可選一個既有工作流程，固定輸入內容、問題與允許選項，比較 Clef 2 與現用方案的決策品質、延遲及每次請求成本。若會批次處理圖片，也應分別測試合併提問與逐圖回答的需求，確認請求上限符合流程。
title_zh: Cloudflare Clef 2：一次評分多題的決策模型
tldr: Clef 2 輸出選項機率，讓程式依型別化結果決策。
evidence:
- claim: 新模型採用混合專家（mixture-of-experts，MoE）架構的 Qwen4 骨幹，包括 BF16 格式的 Qwen4-35B-A3B 與視覺編碼器。相較之下，第一代
    Clef 使用凍結的 Qwen3.8-27B 搭配低秩適配器（low-rank adapters）。
  excerpt: ''
- claim: '- 價格：Clef 2 每百萬輸入 token 為 0.24 美元，輸出不收費；媒體輸入按輸入費率計價。'
  excerpt: ''
- claim: 如果應用程式能事先定義問題型別與允許的選項，Clef 2 的一次多題評分方式，可能比先取得生成文字再解析結果更容易銜接程式分支。不過，選用時仍需衡量輸入成本：素材列出的
    Clef 2 價格高於 Jev 1.14 的每百萬輸入 token 0.042 美元，以及 Bison 1 的 0.10 美元。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-14T07:09:13.705643'
score: 99
---

📌 Cloudflare Clef 2：一次評分多題的決策模型

TL;DR：Clef 2 輸出選項機率，讓程式依型別化結果決策。

🎣 **不必先生成文字，再從回答中解析選項**

一般生成式模型會逐 token 產生文字；Clef 2 則針對請求中允許的選項直接評分，回傳機率。對需要讓程式依結果分支的工程師而言，這改變了模型輸出與應用程式銜接的方式。

🧩 **一次處理狀態與多個決策問題**

Cloudflare 的 Clef 2 是開放權重的多模態決策模型，輸入可包含文字、JSON 或圖片，以及具型別的問題。模型會在一次處理中，評分每個問題的所有允許選項，而不是逐 token 生成答案。

支援的問題型別包括 `noul`（是／否）、`choice` 和 `score`，每個請求最多可包含 64 個問題。模型使用聯合綱要評分頭（joint schema head），一起評分所有問題的選項。

新模型採用混合專家（mixture-of-experts，MoE）架構的 Qwen4 骨幹，包括 BF16 格式的 Qwen4-35B-A3B 與視覺編碼器。相較之下，第一代 Clef 使用凍結的 Qwen3.8-27B 搭配低秩適配器（low-rank adapters）。

🧩 **圖片上限提高，既有介面可遷移**

Clef 2 每個請求最多接受 32 張圖片，高於第一代的 4 張；若需要每張圖片各自的答案，上限為 12 張。每張圖片最多計入 1,024 個 token。音訊與影片則由 Clef-omni 處理。

開發者可透過 Workers AI 的 `env.AI.run()` 綁定或 REST 的 `/ai/run` 呼叫 Clef 2，兩種端點都可搭配 AI Gateway。從 Clef 遷移時，素材列出兩處修改：

1. 將模型 ID 改為 `@cf/cloudflare/clef-2`。
2. 將選擇器改為 `clef-2`。

問題型別與回應格式維持相同，但圖片輸入上限已有變更。模型採 Apache 2.0 授權，也可使用開放權重自行架設。

📊 **Cloudflare 自報 12 項基準中有 9 項領先**

以下數據來自 Cloudflare 的 changelog，由 Cloudflare 自行回報；素材未引用獨立重跑結果，也未提供完整測試設定。

- **HLE**：在 Cloudflare 的 0 至 100 Decision Score 上，Clef 2 為 60.1，對照的 OpenAI GPT-6 Luna（Decisions）為 42.6。
- **BRIGHT**：Clef 2 得分 47.2，低於 Perplexity Decider v1.3 的 48.9，也略低於第一代 Clef。
- **延遲**：Cloudflare 團隊表示典型請求約為 100 毫秒。ToolRet 的中位延遲從 Clef 的 1,802 毫秒降至 Clef 2 的 677 毫秒；素材未提供完整硬體與請求條件。
- **價格**：Clef 2 每百萬輸入 token 為 0.24 美元，輸出不收費；媒體輸入按輸入費率計價。

💡 **選項已知的流程，可考慮批次決策**

如果應用程式能事先定義問題型別與允許的選項，Clef 2 的一次多題評分方式，可能比先取得生成文字再解析結果更容易銜接程式分支。不過，選用時仍需衡量輸入成本：素材列出的 Clef 2 價格高於 Jev 1.14 的每百萬輸入 token 0.042 美元，以及 Bison 1 的 0.10 美元。

⚠️ **領先部分基準，不代表所有工作流程都較佳**

Clef 2 並非在所有測試中勝出。例如在 TypeSafe 的客戶服務工作流程評估中，Clef 2 為 74.5，低於 Jev 的 78.3。由於目前數據來自 Cloudflare 自報，且缺少完整測試條件與獨立驗證，不能直接推定其他場景也會有相同表現。

🎯 **建議用實際決策任務驗證品質與成本**

導入前可選一個既有工作流程，固定輸入內容、問題與允許選項，比較 Clef 2 與現用方案的決策品質、延遲及每次請求成本。若會批次處理圖片，也應分別測試合併提問與逐圖回答的需求，確認請求上限符合流程。

🔗 **來源**
- 標題：Cloudflare Releases Clef 2, an Open-Weight Decision Model on Workers AI
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/12/cloudflare-clef-2-decision-model-workers-ai/

#Cloudflare #Clef2 #WorkersAI #DecisionModel #MultimodalAI #OpenWeights #MixtureOfExperts #ModelInference #AIEngineering #MachineLearning
