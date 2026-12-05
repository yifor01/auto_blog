---
title: IBM is open sourcing CoFrNets
source: IBM Research
url: https://research.ibm.com/blog/ibm-is-open-sourcing-cofrnets?utm_medium=rss&utm_source=rss
model: gpt-6.1-terra
generated_at: '2026-12-05T00:10:26.892589'
score: 105
---

📌 IBM 開源連分數網路 CoFrNets

TL;DR：IBM 開源輕量連分數網路，提供 GPT 層替換與不同訓練方法的探索工具。

🎣 神經網路不一定只能靠常見的多層感知器來表達複雜函式。IBM 開源的 CoFrNets 嘗試用連分數結構完成這件事，但也必須面對除法帶來的效能與穩定性問題。

🧩 **從連分數階梯到 GPT 層替換**

CoFrNets（Continued Fraction Networks）是受連分數啟發的輕量神經網路架構。連分數具有由多次除法組成的階梯式結構；IBM 指出，這類網路能以精簡方式表達形狀複雜的函式。

開源儲存庫提供多種變體，讓開發者在不同設定下測試，包括：

- 使用含除法的基礎版本處理單變數函式。
- 在真實表格資料集上測試對數與指數改寫版本。
- 在 nanoGPT 或 GPT-2 中，以重新參數化的 CoFrNets 替換前饋網路（FFN），甚至注意力層（attention layer）。

💡 **改寫除法，降低深層訓練的難度**

CoFrNets 的挑戰之一是除法：IBM 指出，除法非線性運算在現代硬體上的擴展效率不佳，而分母過小可能產生極大的啟動值，導致訓練與推論不穩定。

IBM 描述了幾種處理方式：

1. **減少除法次數**：不論階梯深度，只需執行一次除法，其餘運算改為矩陣加法或乘法。IBM 表示，這使其能有效訓練數十億參數的 LLM，但穩定訓練深層階梯仍需逐層增量訓練。
2. **以對數與指數改寫除法**：IBM 表示，這能穩定深層階梯的訓練與推論，省去增量訓練的複雜性。
3. **依頻譜條件重新參數化**：先前方法需要調整避免除以零的 epsilon 參數，並可能因最佳化不平滑而影響模型效能。最新方法不再需要搜尋 epsilon 值；IBM 表示，這也讓團隊能成功訓練影像生成的擴散模型（diffusion model）。

📊 **減少參數後仍具競爭力，但數據細節未公開**

IBM 提出的門控非擴張 CoFrNet 架構可用來替換 LLM 中的多層感知器（MLP）。依 IBM 說法，在參數減少 30% 至 50% 的情況下，其表現仍有競爭力，甚至更好。

IBM 也表示，將 CoFrNets 用於專家混合（MoE）架構時觀察到更大的效能提升。不過，提供的摘要未列出評估指標、基準模型或具體測試結果，因此目前無法從這些資訊判斷各場景的提升幅度。

🎯 **從替換單層開始評估架構取捨**

對想探索替代網路架構的工程師而言，儲存庫提供了從單變數函式、表格資料到 GPT 層替換的測試方向。若目標是減少模型參數，可以特別留意門控非擴張架構；若關注深層訓練穩定性，則可比較不同除法改寫與重新參數化方法。

IBM 也歡迎社群擴充功能或修正問題。至於 CoFrNets 在更多開源與專有 LLM 中能否維持較少參數、較佳表現，仍是 IBM 提出的後續探索方向。

🔗 **來源**
- 標題：IBM is open sourcing CoFrNets
- 作者／機構：IBM
- 連結：https://research.ibm.com/blog/ibm-is-open-sourcing-cofrnets?utm_medium=rss&utm_source=rss

#IBM #CoFrNets #ContinuedFractions #NeuralNetworks #OpenSource #LLM #ModelArchitecture #DeepLearning #ModelOptimization #GenerativeAI
