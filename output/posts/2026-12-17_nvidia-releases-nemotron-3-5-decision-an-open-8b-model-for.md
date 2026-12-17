---
title: NVIDIA Releases Nemotron 3.5 Decision, an Open 8B Model for AI Agents
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/16/nvidia-nemotron-3-5-decision-open-8b-model/
evidence_grade: B
insights:
  facts: 兩項排行榜結果不同，延遲也不能直接比較 根據報導，截至 2026 年 12 月 16 日： - Artificial Analysis 指數：Nemotron
    得分 66，與 Elephant 9B、Jev 1.14 持平，高於 Decider Flash v1.3 的 64。Nemotron 的託管端點平均每項任務耗時
    98 毫秒，低於所報中位數 206 毫秒；Elephant 9B 的 70 毫秒與 Jev 1.14 的 92 毫秒則更快。 - Hugging Face
    Decision Index：Nemotron 在 0.4.1 版的 Full 分數為 56.53，Jev 1.14 在同版為 60.24；Elephant
    9B 的 62.65 則來自 0.4 版，版本不同。
  analysis: 適合評估固定選項流程，但需另行處理解釋需求 如果團隊的流程能預先列出候選選項，機率輸出可作為路由或分流的決策依據。不過，若流程需要文字理由，模型本身不產生這類說明，系統設計時就需要考慮這項限制。
    模型權重以 OpenMDW 1.1 授權提供，允許商業使用，並可在 vLLM、SGLang、llama.cpp 與 NVIDIA NIM 上執行。微調從 BF16
    權重開始；NVIDIA 的 LoRA 配方在單張 GPU 上的記憶體用量峰值約為 18 GiB。
  limitations: 排行榜與案例尚不足以保證任務表現 兩項排行榜結果不一致，且素材未提供預設準確度模式的指數分數。報導雖列出提示注入檢查等用途，但這些用途本身不能證明模型在特定安全流程中的可靠性。
    素材另引述 Docusign 的文件分類案例：短時間 LoRA 微調後，F1 約從 66% 升至 82%；但未提供足夠測試細節，不能據此推定其他團隊會有相同幅度的改善。
  validation: 先用自有決策題比較準確度與延遲 建議挑選一小批真實任務，固定相同的證據、問題與選項，比較既有決策方式和 Nemotron 的結果。依任務衡量判斷正確率、錯誤類型與延遲；若比較兩種讀取模式，也應維持相同的測試條件，再決定是否導入或微調。
title_zh: NVIDIA 開放模型專攻選項決策
tldr: NVIDIA 開放 8B 決策模型，替 AI agent 的指定選項輸出機率。
evidence:
- claim: TL;DR：NVIDIA 開放 8B 決策模型，替 AI agent 的指定選項輸出機率。
  excerpt: NVIDIA has released Nemotron 3.5 Decision , an open 8B decision model for
    AI agents.
- claim: 模型以 NVIDIA 的擴散語言模型（diffusion language model）Nemotron-Labs-Diffusion-8B 為基礎，後者建立在
    Ministral 3 之上。NVIDIA 隨後使用超過 1,900 萬筆決策資料訓練此模型。模型卡列出準確度與吞吐量兩種讀取模式。
  excerpt: NVIDIA has released Nemotron 3.5 Decision , an open 8B decision model for
    AI agents.
- claim: '- Artificial Analysis 指數：Nemotron 得分 66，與 Elephant 9B、Jev 1.14 持平，高於 Decider
    Flash v1.3 的 64。Nemotron 的託管端點平均每項任務耗時 98 毫秒，低於所報中位數 206 毫秒；Elephant 9B 的 70 毫秒與
    Jev 1.14 的 92 毫秒則更快。'
  excerpt: Nemotron 3.5 Decision scores 66 on the Artificial Analysis index, level
    with Elephant 9B and Jev 1.14.
- claim: '- Hugging Face Decision Index：Nemotron 在 0.4.1 版的 Full 分數為 56.53，Jev 1.14
    在同版為 60.24；Elephant 9B 的 62.65 則來自 0.4 版，版本不同。'
  excerpt: Elephant 9B reports 62.65 on edition 0.4 .
- claim: 素材另引述 Docusign 的文件分類案例：短時間 LoRA 微調後，F1 約從 66% 升至 82%；但未提供足夠測試細節，不能據此推定其他團隊會有相同幅度的改善。
  excerpt: Docusign reports document-classification F1 rising from about 66% to 82%
    after a short LoRA run.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:31:47.325272'
score: 102
---

📌 NVIDIA 開放模型專攻選項決策

TL;DR：NVIDIA 開放 8B 決策模型，替 AI agent 的指定選項輸出機率。

🎣 AI agent 不只要回答問題，還得決定呼叫哪個工具、是否允許一個動作，或何時將問題升級處理。

NVIDIA 的 Nemotron 3.5 Decision 採取不同於文字生成的輸出方式：開發者先定義問題與選項，模型只回傳各選項的機率，不產生文字說明。

🧩 **一次前向傳播填入所有答案欄位**

Nemotron 3.5 Decision 是 NVIDIA 首個此類決策模型。輸入包含證據、問題與開發者提供的選項，支援三種問題類型：選擇題、是非題，以及依有序評分規準打分。

每個問題最多可有 256 個選項，每次請求最多可包含 512 個問題。模型使用自訂注意力遮罩（attention mask），在一次前向傳播（forward pass）中填入所有答案欄位。

模型以 NVIDIA 的擴散語言模型（diffusion language model）Nemotron-Labs-Diffusion-8B 為基礎，後者建立在 Ministral 3 之上。NVIDIA 隨後使用超過 1,900 萬筆決策資料訓練此模型。模型卡列出準確度與吞吐量兩種讀取模式。

🤔 **適用於能預先定義選項的決策**

NVIDIA 將用途分為安全防護、路由與分流，例如提示注入（prompt injection）檢查、模型選擇和工單分類。這種介面與要求模型產生文字回答的方式不同：它回傳選項機率，但不提供文字解釋。

使用前提是開發者能將任務整理成證據、問題和選項。素材未提供具體請求格式或程式碼範例。

📊 **兩項排行榜結果不同，延遲也不能直接比較**

根據報導，截至 2026 年 12 月 16 日：

- **Artificial Analysis 指數**：Nemotron 得分 66，與 Elephant 9B、Jev 1.14 持平，高於 Decider Flash v1.3 的 64。Nemotron 的託管端點平均每項任務耗時 98 毫秒，低於所報中位數 206 毫秒；Elephant 9B 的 70 毫秒與 Jev 1.14 的 92 毫秒則更快。
- **Hugging Face Decision Index**：Nemotron 在 0.4.1 版的 Full 分數為 56.53，Jev 1.14 在同版為 60.24；Elephant 9B 的 62.65 則來自 0.4 版，版本不同。
- **NVIDIA 的硬體測量**：單張 RTX PRO 6000 上，每個決策的延遲中位數約為 18 毫秒。報導指出，這與上述託管端點的 98 毫秒數字不可直接比較。

兩個排行榜使用的都是 NVFP4 與吞吐量模式；模型卡未提供預設準確度模式的指數分數。

💡 **適合評估固定選項流程，但需另行處理解釋需求**

如果團隊的流程能預先列出候選選項，機率輸出可作為路由或分流的決策依據。不過，若流程需要文字理由，模型本身不產生這類說明，系統設計時就需要考慮這項限制。

模型權重以 OpenMDW 1.1 授權提供，允許商業使用，並可在 vLLM、SGLang、llama.cpp 與 NVIDIA NIM 上執行。微調從 BF16 權重開始；NVIDIA 的 LoRA 配方在單張 GPU 上的記憶體用量峰值約為 18 GiB。

⚠️ **排行榜與案例尚不足以保證任務表現**

兩項排行榜結果不一致，且素材未提供預設準確度模式的指數分數。報導雖列出提示注入檢查等用途，但這些用途本身不能證明模型在特定安全流程中的可靠性。

素材另引述 Docusign 的文件分類案例：短時間 LoRA 微調後，F1 約從 66% 升至 82%；但未提供足夠測試細節，不能據此推定其他團隊會有相同幅度的改善。

🎯 **先用自有決策題比較準確度與延遲**

建議挑選一小批真實任務，固定相同的證據、問題與選項，比較既有決策方式和 Nemotron 的結果。依任務衡量判斷正確率、錯誤類型與延遲；若比較兩種讀取模式，也應維持相同的測試條件，再決定是否導入或微調。

🔗 **來源**
- 標題：NVIDIA Releases Nemotron 3.5 Decision, an Open 8B Model for AI Agents
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/16/nvidia-nemotron-3-5-decision-open-8b-model/

#NVIDIA #Nemotron #AIAgents #DecisionModels #OpenWeights #MachineLearning #ModelInference #LoRA #ModelEvaluation #AgentRouting
