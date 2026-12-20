---
title: Google releases an open-source tool that reduces coding agent token usage
source: Hacker News
url: https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner
evidence_grade: B
insights:
  validation: 先建立共享索引，再連接開發工具 素材提供的設定流程包括安裝 CLI、登入並設定 Spanner Enterprise 執行個體，接著進入儲存庫建立索引：
    ```bash npm install -g @google-cloud/spannercg gcloud auth application-default
    login spannercg setup cd /path/to/your-repo spannercg census spannercg index --scip
    path/to/index.scip ``` 其中 `--scip` 是選用參數。團隊也可在 CI/CD 中執行 `spannercg sync`，讓圖譜隨儲存庫更新。
  facts: 內部 A/B 測試宣稱最多減少一半 token Google 表示，在開源儲存庫上比較標準代理檔案搜尋與 SpannerCG 的內部 A/B 測試中，後者最多減少
    50% 的 token 使用量及 65% 的工具呼叫次數。節省幅度會因程式碼庫結構、語言、模型推理程度與代理執行環境的輸出限制而異。 素材未提供測試任務數量、具體模型設定或完整結果，因此這些上限不代表每個團隊都能達到相同幅度。
  analysis: 共享圖譜適合評估多代理重複搜尋的團隊 如果團隊有多位開發者與代理反覆探索同一批儲存庫，共享索引可能減少重複搜尋；相對地，導入前需考量 Spanner
    設定、索引建立與同步的維護工作。這是依其架構推論的取捨，素材未提供實際建置或維運成本。
  limitations: 搜尋節省不等於任務品質已獲證實 現有摘要主要提供 token 與工具呼叫的節省上限，未提供完整任務成功率、變更正確性或總成本比較。圖譜查詢能否在特定程式碼庫中充分涵蓋代理所需的上下文，也需要自行驗證。
title_zh: Google 開源程式碼圖譜工具，減少代理搜尋成本
tldr: SpannerCG 用程式碼圖譜輔助代理導航，降低搜尋時的 token 消耗。
evidence:
- claim: Google 表示，在開源儲存庫上比較標準代理檔案搜尋與 SpannerCG 的內部 A/B 測試中，後者最多減少 50% 的 token 使用量及
    65% 的工具呼叫次數。節省幅度會因程式碼庫結構、語言、模型推理程度與代理執行環境的輸出限制而異。
  excerpt: Based on benchmarks with large multi-file repositories, SpannerCG allows
    AI coding agents to use up to 50% fewer tokens and make up to 65% fewer tool calls.
model: gpt-6.1-terra
generated_at: '2026-12-20T20:40:26.693139'
score: 89
---

📌 Google 開源程式碼圖譜工具，減少代理搜尋成本

TL;DR：SpannerCG 用程式碼圖譜輔助代理導航，降低搜尋時的 token 消耗。

🎣 **寫程式之前，代理可能已花掉大量預算**

面對大型程式碼庫，coding agent 往往得先經過多輪搜尋、讀取檔案，才能找到需要修改的位置。Google 認為，這些探索過程本身就是 token 成本的來源。

SpannerCG 是 Google 推出的開源程式碼圖譜索引與 MCP 工具，讓代理改以查詢圖譜的方式定位程式碼及分析變更影響。

🧩 **用圖譜查詢取代反覆掃描檔案**

傳統搜尋方式包括使用 `grep`、`find` 和讀取完整檔案；SpannerCG 則先將儲存庫的語法結構、符號定義、呼叫路徑與跨儲存庫依賴索引成圖譜，再讓代理透過 Model Context Protocol（MCP）查詢。

流程可概括為：

1. 平臺團隊索引儲存庫，在 Spanner 建立程式碼圖譜。
2. 開發者將 coding agent 連接至團隊的圖譜。
3. 代理查詢相關程式碼片段、呼叫鏈與影響路徑，而不必完全依賴多輪檔案掃描。

Google 表示，圖譜可用於分析跨多個關聯層級的呼叫鏈、參照與測試套件，也支援跨儲存庫導航。建立圖譜時可選擇提供 SCIP 檔案，以取得經編譯器驗證的參照資訊。

🎯 **先建立共享索引，再連接開發工具**

素材提供的設定流程包括安裝 CLI、登入並設定 Spanner Enterprise 執行個體，接著進入儲存庫建立索引：

```bash
npm install -g @google-cloud/spannercg
gcloud auth application-default login
spannercg setup

cd /path/to/your-repo
spannercg census
spannercg index --scip path/to/index.scip
```

其中 `--scip` 是選用參數。團隊也可在 CI/CD 中執行 `spannercg sync`，讓圖譜隨儲存庫更新。其他相容 MCP 的 coding agent 可透過 `spannercg connect` 連接。

這個做法的前提是先完成索引與 Spanner 設定。根據 Google 的說明，原始碼在本機或 CI/CD 管線中解析，結構化圖譜中繼資料則儲存在客戶管理的 Spanner 執行個體。

📊 **內部 A/B 測試宣稱最多減少一半 token**

Google 表示，在開源儲存庫上比較標準代理檔案搜尋與 SpannerCG 的內部 A/B 測試中，後者最多減少 50% 的 token 使用量及 65% 的工具呼叫次數。節省幅度會因程式碼庫結構、語言、模型推理程度與代理執行環境的輸出限制而異。

素材未提供測試任務數量、具體模型設定或完整結果，因此這些上限不代表每個團隊都能達到相同幅度。

💡 **共享圖譜適合評估多代理重複搜尋的團隊**

如果團隊有多位開發者與代理反覆探索同一批儲存庫，共享索引可能減少重複搜尋；相對地，導入前需考量 Spanner 設定、索引建立與同步的維護工作。這是依其架構推論的取捨，素材未提供實際建置或維運成本。

⚠️ **搜尋節省不等於任務品質已獲證實**

現有摘要主要提供 token 與工具呼叫的節省上限，未提供完整任務成功率、變更正確性或總成本比較。圖譜查詢能否在特定程式碼庫中充分涵蓋代理所需的上下文，也需要自行驗證。

🎯 **建議以相同任務比較成本與結果**

可選取團隊實際維護的任務，在相同模型與代理設定下，比較標準檔案搜尋和 SpannerCG。建議同時記錄 token 用量、工具呼叫次數及任務結果，並檢查索引是否與測試時的儲存庫狀態一致，再評估是否值得導入。

🔗 **來源**
- 標題：Google releases an open-source tool that reduces coding agent token usage
- 作者／機構：Charlie Qian、Piyush Mathur／Google；preethamrangu／Hacker News
- 連結：https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner

#SpannerCG #CodeGraph #CodingAgents #MCP #Spanner #TokenEfficiency #CodeSearch #ImpactAnalysis #OpenSource #DeveloperTools
