---
title: Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters
source: HuggingFace Blog
url: https://huggingface.co/blog/LiquidAI/lfm3-dflash2
evidence_grade: B
insights:
  facts: 手機文字生成達 178 tokens/s，基準為 40 以下為作者使用自有推論引擎的測試結果，批次大小為 1，目標模型採 4-bit 版本，取樣設定為
    temperature 0.1、top-k 50、repetition penalty 1.1。文字測試使用五個 SpecForge 資料集，視覺測試使用
    MMSpec 測試切分，各集合權重相同。 | 裝置與目標模型 | 不使用草稿模型 | 使用 DFlash2 | 作者提供的加速比 | |---|---:|---:|---:|
    | Apple M5 Max、LFM3-1.7B | 400 tokens/s | 1,353 tokens/s | 3.
  analysis: 候選樹的取捨取決於裝置可用算力 作者建議在有多餘運算能力的近期邊緣晶片上，搭配 4-bit LFM3 使用 DFlash2。若團隊的部署環境符合這個前提，候選樹可作為提升解碼速度的選項；代價是推論時還需要執行草稿模型及候選驗證。
    Apple silicon 的參考引擎 `lfm3-metal` 支援在 Mac 與 iPhone 上執行這兩種模型，但需要具備 Metal 4 Neural
    Accelerators 的晶片，即 M5、A19 或更新版本。素材也提到，算力餘裕較少的裝置可考慮 DSpark 草稿模型。
  limitations: 加速比不應直接推及其他裝置與設定 上述結果只涵蓋素材列出的裝置、模型、量化版本與測試設定，不能據此認定其他晶片或工作負載也能達到相同加速比。文章也沒有提供這些測試的記憶體佔用或耗電數據，因此無法僅憑速度判斷整體部署成本。
  validation: 部署前以相同設定比較是否啟用草稿模型 建議在目標裝置上固定模型、量化版本、取樣設定與測試資料，比較啟用及停用草稿模型的解碼速度；再視部署需求，將記憶體佔用與耗電納入決策。這是建議的驗證方式，並非素材中已完成的測試。
title_zh: LFM3 候選樹解碼加速 4.5 倍
tldr: DFlash2 草稿模型以候選樹加速 LFM3 邊緣推論，手機測試最高達 4.5 倍。
evidence:
- claim: 📌 LFM3 候選樹解碼加速 4.5 倍
  excerpt: 'Back to Articles Up to 4.5x faster LFM3 on laptops and phones with DFlash2
    drafters Team Article Published December 21, 2026 Upvote 16 +10 xx tugot17 Follow
    LiquidAI Leonie Monigatti iamleonie Follow LiquidAI Tarek Dakhran tdakhran Follow
    LiquidAI Yuri Khrustalev ykhrustalev Follow LiquidAI Today, we release the LFM3-DFlash2
    drafter family : LFM3-1.7B-DFlash2 and LFM3-VL-2B-DFlash2 , speculative-decoding
    draft models for LFM3-1.7B and LFM3-VL-2B .'
- claim: TL;DR：DFlash2 草稿模型以候選樹加速 LFM3 邊緣推論，手機測試最高達 4.5 倍。
  excerpt: 'Back to Articles Up to 4.5x faster LFM3 on laptops and phones with DFlash2
    drafters Team Article Published December 21, 2026 Upvote 16 +10 xx tugot17 Follow
    LiquidAI Leonie Monigatti iamleonie Follow LiquidAI Tarek Dakhran tdakhran Follow
    LiquidAI Yuri Khrustalev ykhrustalev Follow LiquidAI Today, we release the LFM3-DFlash2
    drafter family : LFM3-1.7B-DFlash2 and LFM3-VL-2B-DFlash2 , speculative-decoding
    draft models for LFM3-1.7B and LFM3-VL-2B .'
- claim: 🎣 手機上的模型解碼，能不能一次確認多個 token，而不是逐一產生？Hugging Face 分享的 LFM3-DFlash2 方法讓小型草稿模型先提出候選，再由目標模型驗證。作者宣稱，在特定手機測試條件下，文字模型解碼速度達到原本的
    4.5 倍。
  excerpt: 'Back to Articles Up to 4.5x faster LFM3 on laptops and phones with DFlash2
    drafters Team Article Published December 21, 2026 Upvote 16 +10 xx tugot17 Follow
    LiquidAI Leonie Monigatti iamleonie Follow LiquidAI Tarek Dakhran tdakhran Follow
    LiquidAI Yuri Khrustalev ykhrustalev Follow LiquidAI Today, we release the LFM3-DFlash2
    drafter family : LFM3-1.7B-DFlash2 and LFM3-VL-2B-DFlash2 , speculative-decoding
    draft models for LFM3-1.7B and LFM3-VL-2B .'
- claim: 這次發布的兩個草稿模型分別搭配 LFM3-1.7B 與 LFM3-VL-2B，各有 338.8M 參數。兩者以對應 BF16 模型產生的序列訓練，推論時則搭配
    4-bit 目標模型。
  excerpt: ''
- claim: 以下為作者使用自有推論引擎的測試結果，批次大小為 1，目標模型採 4-bit 版本，取樣設定為 temperature 0.1、top-k 50、repetition
    penalty 1.1。文字測試使用五個 SpecForge 資料集，視覺測試使用 MMSpec 測試切分，各集合權重相同。
  excerpt: Inference speed on laptops and phones We measure speed with our own inference
    engine, released for Apple silicon as lfm3-metal , at batch size 1 with 4-bit
    targets and the recommended LFM3 sampling settings (temperature 0.1, top-k 50,
    repetition penalty 1.1).
- claim: '| Apple M5 Max、LFM3-1.7B | 400 tokens/s | 1,353 tokens/s | 3.4 倍 |'
  excerpt: 'Faster on laptops: On an Apple M5 Max, LFM3-1.7B generates 1,353 tokens
    per second with the recommended sampling, 3.4x faster than without a drafter.'
- claim: '| Apple M5 Max、LFM3-VL-2B | 426 tokens/s | 1,283 tokens/s | 3.0 倍 |'
  excerpt: LFM3-VL-2B reaches 1,283 tokens per second, 3.0x its baseline of 426.
- claim: '| Samsung Galaxy S26 Ultra、LFM3-1.7B | 40 tokens/s | 178 tokens/s | 4.5
    倍 |'
  excerpt: 'Back to Articles Up to 4.5x faster LFM3 on laptops and phones with DFlash2
    drafters Team Article Published December 21, 2026 Upvote 16 +10 xx tugot17 Follow
    LiquidAI Leonie Monigatti iamleonie Follow LiquidAI Tarek Dakhran tdakhran Follow
    LiquidAI Yuri Khrustalev ykhrustalev Follow LiquidAI Today, we release the LFM3-DFlash2
    drafter family : LFM3-1.7B-DFlash2 and LFM3-VL-2B-DFlash2 , speculative-decoding
    draft models for LFM3-1.7B and LFM3-VL-2B .'
- claim: '| Samsung Galaxy S26 Ultra、LFM3-VL-2B | 51 tokens/s | 195 tokens/s | 3.8
    倍 |'
  excerpt: LFM3-VL-2B reaches 195 tokens per second, 3.8x its baseline of 51.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:54:22.262338'
score: 91
---

📌 **LFM3 候選樹解碼加速 4.5 倍**

TL;DR：DFlash2 草稿模型以候選樹加速 LFM3 邊緣推論，手機測試最高達 4.5 倍。

🎣 手機上的模型解碼，能不能一次確認多個 token，而不是逐一產生？Hugging Face 分享的 LFM3-DFlash2 方法讓小型草稿模型先提出候選，再由目標模型驗證。作者宣稱，在特定手機測試條件下，文字模型解碼速度達到原本的 4.5 倍。

🧩 **候選樹讓目標模型一次驗證多條路徑**

推測解碼（speculative decoding）先用較小的草稿模型預測接下來的 token，再由目標模型檢查。DFlash 則在單次運算中預測一整個 token 區塊；DFlash2 保留每個位置的多個候選，並用小型選擇器挑選路徑。

LFM3-DFlash2 在此基礎上建立候選樹：

1. 草稿模型一次預測接下來的 15 個 token，並產生候選。
2. 系統依各候選從目前 token 出發的整條路徑機率評分，保留分數最高者。
3. 草稿模型較有把握時，樹傾向形成較長的單一路徑；較不確定時，樹會分支。
4. 目標模型以一次前向傳遞（forward pass）驗證整棵樹。每個節點只對提示與自身祖先進行注意力運算（attention）。

在貪婪解碼（greedy decoding）下，只有目標模型也會選擇的草稿 token 會被保留。使用取樣（sampling）時，作者指出，經修改的拒絕取樣（rejection sampling）可讓**輸出分布與單獨使用目標模型相同**；這不代表兩次隨機取樣的文字必然逐字相同。

🧩 **用 BF16 訓練，以 4-bit 接受率挑選檢查點**

這次發布的兩個草稿模型分別搭配 LFM3-1.7B 與 LFM3-VL-2B，各有 338.8M 參數。兩者以對應 BF16 模型產生的序列訓練，推論時則搭配 4-bit 目標模型。

作者在每個訓練週期（epoch）後測量 4-bit 模型的接受率，並據此選擇檢查點，而不是依驗證損失選擇。文章指出，測試所用的兩種 4-bit 模型與 BF16 模型夠接近，因此同一個草稿模型不需重新訓練即可搭配兩者。

📊 **手機文字生成達 178 tokens/s，基準為 40**

以下為作者使用自有推論引擎的測試結果，批次大小為 1，目標模型採 4-bit 版本，取樣設定為 temperature 0.1、top-k 50、repetition penalty 1.1。文字測試使用五個 SpecForge 資料集，視覺測試使用 MMSpec 測試切分，各集合權重相同。

| 裝置與目標模型 | 不使用草稿模型 | 使用 DFlash2 | 作者提供的加速比 |
|---|---:|---:|---:|
| Apple M5 Max、LFM3-1.7B | 400 tokens/s | 1,353 tokens/s | 3.4 倍 |
| Apple M5 Max、LFM3-VL-2B | 426 tokens/s | 1,283 tokens/s | 3.0 倍 |
| Samsung Galaxy S26 Ultra、LFM3-1.7B | 40 tokens/s | 178 tokens/s | 4.5 倍 |
| Samsung Galaxy S26 Ultra、LFM3-VL-2B | 51 tokens/s | 195 tokens/s | 3.8 倍 |

M5 Max 驗證的候選樹大小為 15，手機則為 34。作者表示手機測試的前向傳遞都在 NPU 執行，數字是在手機已升溫時測得的持續速度。

💡 **候選樹的取捨取決於裝置可用算力**

作者建議在有多餘運算能力的近期邊緣晶片上，搭配 4-bit LFM3 使用 DFlash2。若團隊的部署環境符合這個前提，候選樹可作為提升解碼速度的選項；代價是推論時還需要執行草稿模型及候選驗證。

Apple silicon 的參考引擎 `lfm3-metal` 支援在 Mac 與 iPhone 上執行這兩種模型，但需要具備 Metal 4 Neural Accelerators 的晶片，即 M5、A19 或更新版本。素材也提到，算力餘裕較少的裝置可考慮 DSpark 草稿模型。

⚠️ **加速比不應直接推及其他裝置與設定**

上述結果只涵蓋素材列出的裝置、模型、量化版本與測試設定，不能據此認定其他晶片或工作負載也能達到相同加速比。文章也沒有提供這些測試的記憶體佔用或耗電數據，因此無法僅憑速度判斷整體部署成本。

🎯 **部署前以相同設定比較是否啟用草稿模型**

建議在目標裝置上固定模型、量化版本、取樣設定與測試資料，比較啟用及停用草稿模型的解碼速度；再視部署需求，將記憶體佔用與耗電納入決策。這是建議的驗證方式，並非素材中已完成的測試。

🔗 **來源**
- 標題：Up to 4.5x faster LFM3 on laptops and phones with DFlash2 drafters
- 作者／機構：Hugging Face
- 連結：https://huggingface.co/blog/LiquidAI/lfm3-dflash2

#LFM3 #DFlash2 #SpeculativeDecoding #DraftModels #EdgeAI #Inference #Quantization #LanguageModels #VisionLanguageModels #HuggingFace
