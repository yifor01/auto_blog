---
title: '[AINews] Anthropic joins OpenAI and MAI to shows its Pretraining Curve.'
source: Latent Space
url: https://latent.space/p/ainews-anthropic-joins-openai-and-mai-to-shows-its-pretraining-curve/
model: gpt-6.1-terra
generated_at: '2026-12-05T23:23:36.721769'
score: 80
---

📌 Anthropic 曲線揭示後訓練價值

TL;DR：Anthropic 公布預訓練損失趨勢，提醒工程師別只用單一指標判斷模型能力。

🎣 三代模型的預訓練損失幾乎相同，能力評分卻持續上升。這個差異提醒我們：衡量模型進步時，不能只看預訓練曲線。

🧩 **曲線從 Claude 1 延伸到未發布的內部模型**

Latent Space 報導，Anthropic 的 Jared Kaplan 公布了預訓練損失（pretraining loss）曲線，涵蓋 Claude 1 至三個尚未發布的內部模型。

這項公開資訊讓外界多了一個觀察模型訓練趨勢的視角，但 Anthropic 也對過度聚焦預訓練損失表達保留。

📊 **損失幾乎不變，能力評分仍從 130 升至 140**

根據報導中的圖表，Sonnet 3.5、3.6 與 3.7 的預訓練損失幾乎相同；但在 Anthropic 版本的 Epoch Capabilities Index 上，分數依序為 **130 → 133 → 140**。

這項指標結合多種任務的分數。報導指出，這段期間基礎模型大致維持不變，能力提升來自後訓練（post-training）的改善。因此，即使預訓練損失相近，最終模型在該綜合評估上的表現仍可能不同。

⚠️ **不同機構的損失曲線不能直接對照**

報導指出，MAI 經許可使用 OpenAI 的測試集，而 Anthropic 使用自己的程式碼庫，因此不能把 Anthropic 與 OpenAI 的曲線放在相同尺度上直接比較。即使報導形容結果「夠接近」，也不代表曲線數值可以直接排名。

💡 **訓練運算量門檻也可能漏掉強大模型**

Anthropic 認為，多數能力進展來自演算法，因此以訓練 FLOP 計數作為監管門檻，可能漏掉強大的模型。報導指出，2026 年發布的多數 Claude 模型，包括前沿模型，訓練運算量低於 1e26 FLOPs；Anthropic 支持對大型開發者從 1e25 FLOPs 起涵蓋其模型。

報導也提到其他觀點：有批評者認為，從較大教師模型蒸餾而來的模型可能低估總運算量；另有人主張採用以能力為基礎的門檻。

🎯 **評估模型時，同時檢視損失與任務表現**

對工程師而言，預訓練損失適合用來觀察訓練趨勢，但不宜單獨當作最終能力的判斷依據。比較模型時，也應查看後訓練帶來的變化及任務評估結果；跨機構閱讀損失曲線時，則要先確認其衡量方式是否可比。

🔗 **來源**
- 標題：[AINews] Anthropic joins OpenAI and MAI to shows its Pretraining Curve.
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-anthropic-joins-openai-and-mai-to-shows-its-pretraining-curve/

#Anthropic #Pretraining #PretrainingLoss #PostTraining #Claude #ModelEvaluation #LLM #AITransparency #Compute #AIGovernance
