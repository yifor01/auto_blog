---
title: 'Introducing migrating-evaluators-to-agentcore skill: Automated migration of
  custom evaluators to Amazon Bedrock AgentCore'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/introducing-migrating-evaluators-to-agentcore-skill-automated-migration-of-custom-evaluators-to-amazon-bedrock-agentcore/
evidence_grade: B
insights:
  facts: 內部基準測試：成功率 +45-53%、單次成功成本降 3 倍 AWS 以 47 項遷移任務、89 個不同自訂指標進行內部驗證，涵蓋四大評估庫與無庫自寫評估器，對象包含
    Strands、LangGraph、LlamaIndex、CrewAI、AutoGen、Anthropic SDK 等多框架 Agent。目標指標為 Session
    Success Rate（SSR）：單一 Agent session（≤1 小時）內完成遷移且遷移前後分數無顯著差異。 結果顯示，啟用技能的編碼 Agent
    相較無技能基準，SSR 絕對值提升 45-53 個百分點；單次成功遷移成本降為基準的 1/3.3～1/3.7（Kiro 以 credits 計、Claude
    Code 以 output tokens 計，均相對於各自基準）。
  analysis: 編輯分析：解決工程雜務，非評估科學突破 技能本質是「編排器」：串接 Bedrock AgentCore Python SDK、AgentCore
    CLI、Strands 工具，將既有腳本「翻譯」為 AgentCore 可部署制品，並自帶驗證迴路。對工程團隊而言，價值在於將重複、易錯的對齊介面、處理相依、注入追蹤等雜務自動化，尤其適合擁有大量歷史評估資產、欲統一納管至
    AgentCore 的組織。 但須注意：素材明確說明驗證機制僅比對「遷移前後平均分數差異 ≤ 0.1」，測試案例「測試的是遷移，而非你的評估器」。換句話說，技能保證的是
    行為一致性，而非 評估品質。若原評估器本身有盲點，遷移後依然保留。
  limitations: 適用邊界：僅驗證一致性、內部基準、特定生態系 - 驗證門檻固定為平均分數差異 0.1，未開放自訂容忍度或統計顯著性檢定。 - 基準僅涵蓋
    47 任務、89 指標，未涵蓋所有評估庫版本與 Agent 框架組合。 - 技能綁定 AWS AgentCore 生態系（SDK、CLI、OpenTelemetry/OpenInference
    追蹤），非多雲或自管環境通用方案。 - 前置條件檢查僅在遷移開始時執行，運行時環境漂移（如相依套件版本衝突）仍需自行處理。
  validation: 驗證建議：以最小可行比較確認遷移可信度 建議團隊在正式採用前，先挑選 3-5 個具代表性的評估器（含 LLM-as-a-Judge 與確定性檢查），跑一次完整遷移流程，並人工抽檢
    `evaluation_requests.jsonl` 中的請求載體與 `summary.json` 的指標對應關係。決策指標：遷移耗時、SSR（自行定義成功條件）、遷移後評估器在實際生產流量上的穩定度。若團隊無既有評估資產或已直接使用受管評估器，則無須引入此技能。
title_zh: AWS 推出評估器自動遷移技能，將自訂評估器搬上 Bedrock AgentCore 省去人工改寫
tldr: AWS 開源技能自動將既有評估腳本遷移至 AgentCore Evaluations，內部測試顯示成功率提升 45-53%、成本降 3 倍，但驗證僅確認分數一致性而非評估品質。
evidence:
- claim: TL;DR：AWS 開源技能自動將既有評估腳本遷移至 AgentCore Evaluations，內部測試顯示成功率提升 45-53%、成本降 3
    倍，但驗證僅確認分數一致性而非評估品質。
  excerpt: ''
- claim: 4. Validate：以相同測試案例跑原版與遷移版，檢查各指標平均分數差異 ≤ 0.1。
  excerpt: 'You can also invoke it directly by typing its name as a slash command,
    followed by your request: The skill guides the coding agent through the migration
    workflow: After migration completes, the migrated script reports the divergence
    of each metric’s mean score from the baseline, and exits with an error if any
    metric exceeds 0.1: The skill also writes scores_before.json and scores_after.json
    with per-case and mean scores, a summary.json with the source evaluators, the
    AgentCore evaluators they became, and the per-metric divergence, and evaluation_requests.jsonl
    , a record of every evaluation request sent, so you can re-score a case without
    re-running the migration.'
- claim: 📊 內部基準測試：成功率 +45-53%、單次成功成本降 3 倍
  excerpt: ''
- claim: 結果顯示，啟用技能的編碼 Agent 相較無技能基準，SSR 絕對值提升 45-53 個百分點；單次成功遷移成本降為基準的 1/3.3～1/3.7（Kiro
    以 credits 計、Claude Code 以 output tokens 計，均相對於各自基準）。素材強調「技能效應（約 50% 改善）主導 Agent
    差異與指令細節變異」，指令詳略不影響增益，說明改善來自技能本身而非提示詞手把手。
  excerpt: The skill effect (about 50 percent improvement) dominates agent differences
    and instruction detail variations.
- claim: 但須注意：素材明確說明驗證機制僅比對「遷移前後平均分數差異 ≤ 0.1」，測試案例「測試的是遷移，而非你的評估器」。換句話說，技能保證的是 行為一致性，而非
    評估品質。若原評估器本身有盲點，遷移後依然保留。此外，基準測試為 AWS 內部實驗，未見第三方獨立複現；成本比較採「重試至成功」模型（單次嘗試成本除以 SSR），實際部署若不重試，成本結構會不同。
  excerpt: 'You can also invoke it directly by typing its name as a slash command,
    followed by your request: The skill guides the coding agent through the migration
    workflow: After migration completes, the migrated script reports the divergence
    of each metric’s mean score from the baseline, and exits with an error if any
    metric exceeds 0.1: The skill also writes scores_before.json and scores_after.json
    with per-case and mean scores, a summary.json with the source evaluators, the
    AgentCore evaluators they became, and the per-metric divergence, and evaluation_requests.jsonl
    , a record of every evaluation request sent, so you can re-score a case without
    re-running the migration.'
- claim: '- 驗證門檻固定為平均分數差異 0.1，未開放自訂容忍度或統計顯著性檢定。'
  excerpt: 'You can also invoke it directly by typing its name as a slash command,
    followed by your request: The skill guides the coding agent through the migration
    workflow: After migration completes, the migrated script reports the divergence
    of each metric’s mean score from the baseline, and exits with an error if any
    metric exceeds 0.1: The skill also writes scores_before.json and scores_after.json
    with per-case and mean scores, a summary.json with the source evaluators, the
    AgentCore evaluators they became, and the per-metric divergence, and evaluation_requests.jsonl
    , a record of every evaluation request sent, so you can re-score a case without
    re-running the migration.'
model: gpt-6.1-terra
generated_at: '2026-12-22T22:58:17.912140'
score: 79
---

📌 AWS 推出評估器自動遷移技能，將自訂評估器搬上 Bedrock AgentCore 省去人工改寫

TL;DR：AWS 開源技能自動將既有評估腳本遷移至 AgentCore Evaluations，內部測試顯示成功率提升 45-53%、成本降 3 倍，但驗證僅確認分數一致性而非評估品質。

隨著 Agent 應用落地，團隊往往累積大量客製化評估腳本——涵蓋領域知識、業務規則與最佳實踐，通用指標無法取代。Amazon Bedrock AgentCore Evaluations 雖支援四類評估器（內建、受管第三方、自訂 LLM-as-a-Judge、自訂程式碼），但將既有腳本對應到 SDK/CLI 的「最後一哩」仍需手工處理。AWS 針對此痛點推出 `migrating-evaluators-to-agentcore` 技能，號稱能自動完成對應、部署與驗證。

🤔 **評估器遷移的「最後一哩」為何成痛點**

AgentCore Evaluations 要求評估器符合特定介面規格。成熟團隊常使用 DeepEval、RAGAS、Phoenix、Strands Evals 或純自寫程式碼，評估器數量隨專案增長。每個評估器需決定部署路徑（內建、LLM-as-a-Judge、Lambda）、對齊指標鍵值、處理相依套件、注入 OpenTelemetry 追蹤。素材指出：「跨越評估器長尾，這最後一哩的工夫會累積起來」，且不同 Agent 框架（LangGraph、LlamaIndex、CrewAI 等）的追蹤格式不一，手工遷移極易出錯且耗時。

🧩 **四階段管線與三步驟工作流**

技能內建於 Agent Toolkit for AWS，供 Kiro、Claude Code 等編碼 Agent 呼叫。核心流程分四階段：
1. **Map**：分類評估器至三種部署路徑（內建、LLM-as-a-Judge、Lambda）並對齊指標鍵。
2. **Generate**：為複雜評估器產出 Lambda Handler 與自足客戶端腳本。
3. **Deploy**：透過 AgentCore Python SDK 與 CLI 打包部署並驗證相依性。
4. **Validate**：以相同測試案例跑原版與遷移版，檢查各指標平均分數差異 ≤ 0.1。

使用者僅需三步驟：準備可執行的本地評估腳本（單檔或資料夾）、將技能資料夾複製至編碼 Agent 的 skills 目錄並確保 AWS 憑證可用、以斜線指令喚起技能（如 `/migrating-evaluators-to-agentcore 遷移我的評估器`）。技能會引導 Agent 完成上述管線，並產出 `scores_before.json`、`scores_after.json`、`summary.json`、`evaluation_requests.jsonl` 供追溯。

素材以三個 DeepEval 評估器為例：`RefundPolicyCompliance`（GEval，LLM 依準則打分）、`PatternMatchMetric`、`ToolCorrectnessMetric`（確定性檢查）。三者皆不在 AgentCore 受管 DeepEval 目錄中，故需遷移為自訂評估器。若指標已存在受管目錄（如 Bias、TaskCompletion），可直接用 `ThirdParty.DeepEval.Bias`，僅在需自訂判斷模型、配置或庫版本時才用技能遷移。

📊 **內部基準測試：成功率 +45-53%、單次成功成本降 3 倍**

AWS 以 47 項遷移任務、89 個不同自訂指標進行內部驗證，涵蓋四大評估庫與無庫自寫評估器，對象包含 Strands、LangGraph、LlamaIndex、CrewAI、AutoGen、Anthropic SDK 等多框架 Agent。目標指標為 Session Success Rate（SSR）：單一 Agent session（≤1 小時）內完成遷移且遷移前後分數無顯著差異。

結果顯示，啟用技能的編碼 Agent 相較無技能基準，SSR 絕對值提升 45-53 個百分點；單次成功遷移成本降為基準的 1/3.3～1/3.7（Kiro 以 credits 計、Claude Code 以 output tokens 計，均相對於各自基準）。素材強調「技能效應（約 50% 改善）主導 Agent 差異與指令細節變異」，指令詳略不影響增益，說明改善來自技能本身而非提示詞手把手。

💡 **編輯分析：解決工程雜務，非評估科學突破**

技能本質是「編排器」：串接 Bedrock AgentCore Python SDK、AgentCore CLI、Strands 工具，將既有腳本「翻譯」為 AgentCore 可部署制品，並自帶驗證迴路。對工程團隊而言，價值在於將重複、易錯的對齊介面、處理相依、注入追蹤等雜務自動化，尤其適合擁有大量歷史評估資產、欲統一納管至 AgentCore 的組織。

但須注意：素材明確說明驗證機制僅比對「遷移前後平均分數差異 ≤ 0.1」，測試案例「測試的是遷移，而非你的評估器」。換句話說，技能保證的是 行為一致性，而非 評估品質。若原評估器本身有盲點，遷移後依然保留。此外，基準測試為 AWS 內部實驗，未見第三方獨立複現；成本比較採「重試至成功」模型（單次嘗試成本除以 SSR），實際部署若不重試，成本結構會不同。

⚠️ **適用邊界：僅驗證一致性、內部基準、特定生態系**

- 驗證門檻固定為平均分數差異 0.1，未開放自訂容忍度或統計顯著性檢定。
- 基準僅涵蓋 47 任務、89 指標，未涵蓋所有評估庫版本與 Agent 框架組合。
- 技能綁定 AWS AgentCore 生態系（SDK、CLI、OpenTelemetry/OpenInference 追蹤），非多雲或自管環境通用方案。
- 前置條件檢查僅在遷移開始時執行，運行時環境漂移（如相依套件版本衝突）仍需自行處理。

🎯 **驗證建議：以最小可行比較確認遷移可信度**

建議團隊在正式採用前，先挑選 3-5 個具代表性的評估器（含 LLM-as-a-Judge 與確定性檢查），跑一次完整遷移流程，並人工抽檢 `evaluation_requests.jsonl` 中的請求載體與 `summary.json` 的指標對應關係。決策指標：遷移耗時、SSR（自行定義成功條件）、遷移後評估器在實際生產流量上的穩定度。若團隊無既有評估資產或已直接使用受管評估器，則無須引入此技能。

🔗 **來源**
- 標題：Introducing migrating-evaluators-to-agentcore skill: Automated migration of custom evaluators to Amazon Bedrock AgentCore
- 作者／機構：Darren Wang @ AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/introducing-migrating-evaluators-to-agentcore-skill-automated-migration-of-custom-evaluators-to-amazon-bedrock-agentcore/

#AWS #BedrockAgentCore #LLMEvaluation #AgentToolkit #MigrationAutomation #MLOps #GenerativeAI #CloudEngineering #DevTools #AIEvaluation
