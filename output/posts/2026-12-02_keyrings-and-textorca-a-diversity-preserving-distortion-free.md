---
title: 'Keyrings and TextOrca: a diversity-preserving, distortion-free watermark and
  a stronger detector, served under speculative decoding'
source: Mistral AI
url: https://mistral.ai/news/keyrings-textorca-watermark/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:43:23.155561'
pinned: true
---

📌 Mistral：兼顧多樣性的文字浮水印

TL;DR：Keyrings 在取樣時加入浮水印，TextOrca 則免校準偵測文字。

🎣 **浮水印不一定要改變模型的輸出機率**

文字浮水印常透過調整 token 機率來植入訊號，但這也可能影響生成結果。Mistral 提出另一種做法：保留模型的下一個 token 分布，改以秘密金鑰控制取樣時使用的隨機性。

🤔 **不扭曲分布，還要避免重複回答**

Keyrings 是 LLM 文字生成時使用的浮水印方法；TextOrca 是對應的偵測器。Mistral 希望同時滿足三個需求：維持輸出品質與多樣性、控制誤判率，以及支援推測解碼（speculative decoding）。

其中一個難題是，同樣的提示如果總是使用相同金鑰產生隨機訊號，可能反覆得到相同的回答。Keyrings 的設計正是要在不改變單步取樣分布的前提下，改善這種多樣性流失。

🧩 **用隱藏金鑰組控制取樣隨機性**

Keyrings 的生成流程可概括為：

1. 每次請求隱藏地選取一組金鑰。系統共有 L 組金鑰環（keyring），每組包含 m 個金鑰。
2. 生成 token 時，以秘密金鑰和先前 token 透過偽隨機函式（PRF）產生隨機訊號。
3. 使用 Gumbel-max 取樣：為候選 token 加入 Gumbel 雜訊，再依結果選出 token。

依 Mistral 的說明，每一步選出的 token 仍遵循模型原本的下一個 token 分布，不需要偏置 logits 或重新加權。多組隱藏金鑰則用來恢復相同提示多次生成時的多樣性。

系統也可選擇加入高斯 copula（Gaussian copula）混合私有雜訊，以犧牲部分偵測力換取更多多樣性。

🧩 **TextOrca 不只偵測 Keyrings 輸出**

TextOrca 依 token 機率分組加權，回傳具有解析尾機率的保守 p 值，無須校準偵測門檻。Mistral 表示，這項設計不依賴特定取樣器，因此也能處理 TextSeal 的逐 token 分數。

在相同的 TextSeal 輸出上，TextOrca 偵測到的浮水印回應比 TextSeal 官方的熵加權偵測器更多。

📊 **在指定測試條件下，偵測率達 91–95%**

Mistral 報告，在多樣性成本相當、輸出長度為 256 token、誤判率（FPR）目標為 0.1% 的 ML4 測試中，Keyrings 與 Keyrings + Copula 偵測到 **91–95%** 的帶浮水印回應，領先文中比較的 SynthID-Text、textGrain 與 TextSeal-2。

文中以相對於無浮水印生成的 Self-BLEU 分數差異衡量多樣性成本，並表示這項領先趨勢也出現在 Qwen3.6-27B 和 Qwen3.5-9B。服務品質與代理任務基準測試則未發現顯著差異。

💡 **推測解碼與正確性驗證也納入設計**

Keyrings 支援推測解碼，並採用共享雜訊的方式銜接生成流程。Mistral 表示，該方法維持接近原生生成的多樣性與服務效率；其方法保證也使用 Lean 4 和 Mathlib 進行機器檢查。

🎯 **評估浮水印時，同時看偵測力與生成成本**

對工程師而言，這項工作提供了一個值得評估的方向：不要只看偵測率，也要在相同誤判率下比較輸出多樣性，並確認方法是否能配合現有推測解碼流程。TextOrca 能評分 TextSeal 輸出的結果，也顯示偵測器本身是可獨立比較的環節。

🔗 **來源**
- 標題：Keyrings and TextOrca: a diversity-preserving, distortion-free watermark and a stronger detector, served under speculative decoding
- 作者／機構：Mistral
- 連結：https://mistral.ai/news/keyrings-textorca-watermark/

#Mistral #LLM #TextWatermarking #Keyrings #TextOrca #GumbelMax #PseudorandomFunction #SpeculativeDecoding #StatisticalDetection #Lean4
