---
title: Harness Adapters for All, Now!
source: HuggingFace Blog
url: https://huggingface.co/blog/harness-adapters-for-all
model: gpt-6.1-terra
generated_at: '2026-12-08T05:54:22.369620'
score: 98
---

📌 Hugging Face 用 Adapter 改善工具使用

TL;DR：Harness Adapter 讓開放權重模型適應工具流程，並提供訓練配方與評測結果。

🎣 同一個模型在不同工具環境中，表現為何可能不同？除了模型本身，提示詞、可用工具與執行流程也會影響結果。Hugging Face 的做法是保留原有工具流程，只訓練一小組額外權重，讓模型更熟悉特定環境。

🧩 **凍結基礎模型，讓 Adapter 學習工具流程**

Harness Adapter 是附加在語言模型上的一小組權重，用來協助模型使用特定的工具執行環境（harness）。Hugging Face 以 Inkling 2 Mini 訓練了六個 Adapter，分別對應 Pi、Hermes Agent、Codex CLI、Oh My Pi、OpenCode 和 DeepSeek Harness。

訓練時，基礎模型權重保持凍結，只更新低秩適配器（LoRA）。推論時可將 Adapter 與基礎模型一起載入，並搭配訓練時使用的 harness；也可以合併權重，以單一模型部署。

訓練流程如下：

1. Harness 在沙箱中執行任務，照常呼叫模型。
2. Proxy 記錄模型產生的 token；驗證器檢查任務結果，例如執行程式碼變更的測試。
3. TRL 的非同步 GRPO 訓練器比較同一任務的多次嘗試，更新 LoRA；下一批嘗試可同時執行。
4. 更新後的權重用於後續嘗試。

獎勵設計除了考慮任務是否成功，也偏好使用較少工具呼叫的成功嘗試。配方消融中，作者對正確執行軌跡的長度懲罰設定 65,536 token 上限，並讓額外獎勵隨工具呼叫次數增加而降低，得到最佳的 token 使用效率，且未損害下游評測分數。

📊 **Pi Adapter 在一小時限制下完成更多任務**

在 Terminal-Bench 2.1 的 89 個任務中，每題嘗試三次、每次限時一小時，Pi Adapter 至少成功一次的任務比例為 70.8%，基礎模型為 56.2%。兩者都使用 Pi 的高推理強度設定。

時間限制會影響結果：延長至四小時後，基礎模型的通過率追上至相近水準，但 Adapter 完成相同任務時，仍少用了 38% 的輸出 token 和 22% 的工具呼叫。另一項一小時內的比較顯示，Adapter 在 25 分鐘時就達到基礎模型一小時的分數。

Hermes Agent Adapter 的結果也因評測而異：

- **SWE-bench Pro**：50 個困難任務、每次限時兩小時、每題嘗試三次，Adapter 至少成功一次的任務有 42 題，基礎模型有 36 題。
- **Terminal-Bench 2.1**：兩者三次嘗試的平均通過率皆為 60.9%；在兩個版本每次都成功的任務上，Adapter 的輸出 token 少了 40%。

🤔 **訓練任務要能讓模型產生成功與失敗的差異**

GRPO 會比較同一任務的多次嘗試。如果每次獎勵都相同，該組就沒有相對學習訊號。因此，任務是否適合訓練，取決於目標模型能否在多次嘗試中產生成功與失敗混合的結果。

Hugging Face 建立了 UltraTerminal，將既有程式開發環境與新任務整理成 Harbor 格式，目前收錄約 5,000 個任務。每個任務組合都包含任務描述、執行環境與評分方式。訓練前可先用目標模型評估難度，優先選擇較可能產生混合結果的任務。

在 UltraTerminal Hard 的 1,060 個已評分任務中，GLM-5.3 每題嘗試四次後，有 46.4% 的任務同時出現成功與失敗，是適合該模型的訓練候選。作者也在切分訓練與測試資料前，先將相關任務分組，避免同一任務家族跨越兩邊造成洩漏。

🎯 **先在目標 Harness 評估，再決定訓練任務**

這份配方的實務重點不是只看最終通過率，還要一起觀察時間限制、輸出 token 和工具呼叫次數。文章顯示，Adapter 的效益可能表現在更快完成任務或降低資源使用，而不一定提高每項評測的通過率。

若要套用到自己的模型，作者建議先在目標 harness 中替基礎模型評分，再選擇能產生混合結果的任務。訓練配方已提供試用，但現有結果仍需放在各自的模型、harness 與時間限制下解讀。

🔗 **來源**
- 標題：Harness Adapters for All, Now!
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/harness-adapters-for-all

#HuggingFace #HarnessAdapters #LoRA #GRPO #OpenWeightModels #ToolUse #AgentTraining #TerminalBench #SWEBench #UltraTerminal
