---
title: 'Introducing Chronos-3: Steering forecasts with natural language'
source: Amazon Science
url: https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language
model: gpt-6.1-terra
generated_at: '2026-12-05T00:10:57.103953'
score: 103
---

📌 Amazon Chronos-3 用文字引導時序預測

TL;DR：Chronos-3 結合文字與時序資料，讓工程師能把事件背景納入預測。

🎣 歷史資料裡沒有出現過的變化，預測模型該怎麼處理？例如，新模型即將接手正式環境流量，但目前只在影子模式（shadow mode）接收少量請求。

Amazon 推出的 Chronos-3 嘗試讓使用者透過文字提供這類背景，再結合數值時序資料產生預測。

🤔 **從數值協變數，走向文字背景**

時間序列基礎模型（time series foundation model，TSFM）可在不針對特定任務訓練的情況下產生預測。Amazon 表示，前一代 Chronos-2 已支援零樣本（zero-shot）多變量預測，以及利用協變數（covariates）納入額外的數值資訊。

但假日、政策變動或部署通知等背景，未必現成地存在於數值時序中。使用者過去可能需要手動將其轉成協變數；Chronos-3 則新增以自然語言引導預測的能力。

🧩 **LLM 先翻譯背景，再與時序資料一起預測**

Chronos-3 的文字引導流程包括：

1. **整理領域背景**：使用者提供事件或業務背景。
2. **轉換文字**：LLM 將領域資訊轉成模型使用的「受限詞彙」，以較抽象、跨領域的方式描述文字與時序的關係。
3. **結合輸入**：文字編碼器（text encoder）將文字轉為 token，並作為前綴 token 加到時序 token 之前。
4. **產生預測**：Chronos-3 同時使用文字與數值資料進行預測。

由於公開領域缺乏大規模文字標註時序資料，Amazon 使用合成資料產生器，在時序中注入尖峰、水準位移與趨勢，再以文字範本描述變化。這些描述依據產生器對事件的表示建立，可大量產生；範本也構成上述受限詞彙。

💡 **部署通知可描述歷史資料尚未反映的交接**

Amazon 提出一個雲端維運情境：新模型目前在影子模式接收約 5% 的舊模型請求副本，但部署通知指出，正式環境流量將在接下來 24 小時轉移至新模型。

Amazon 表示，Chronos-3 使用這段通知後，預測舊部署的 CPU 需求會降至零，新模型的需求則逐漸上升。這項流量交接尚未反映在兩者的歷史資料中。

另一個例子是電力負載預測：使用者可以描述下一個週一是假日，以及過去同類假日的需求下降情況，而不必先建立假日協變數。

📊 **文字輔助評測的平均預測誤差下降約 30%**

Amazon 自行開發的 fev-text 基準包含真實與模擬預測情境，以及對應的文字背景。Amazon 表示，使用這些背景後，Chronos-3 的預測誤差平均降低約 30%。

在同一評估中，若由 Opus 5.5 將背景轉換為受限詞彙，預測速度約為讓 Opus 5.5 修改 Chronos-3 預測結果的 12 倍：每次預測不到 10 秒，後者約為 100 秒。依 Amazon Bedrock 在 2026 年 12 月的隨需定價，兩種方式每 1,000 次預測的成本分別約為 27 美元與 1,120 美元。

Amazon 也表示，Chronos-3 Large 在 fev-bench、GIFT-Eval 與 TIME 三個基準上，於其評估的預測模型中排名第一；Base 在這些基準的 90% 任務上比 Chronos-2 更準確。

🧩 **聚合層直接預測一段期間的總量或極值**

逐步預測的結果不一定能直接相加，得到合理的期間預測。Amazon 舉例：商品每週約賣出一件，但銷售日無法預測。每天最可能的結果都是零件，將每日預測相加會得到零，但最可能的每週總量是一件。

Chronos-3 加入聚合層（aggregation layer），可預測任意數量時間步的總和、最大值或最小值，並提供預測不確定性的衡量。Amazon 表示，相較於直接組合逐步預測結果，這個設計在 fev-bench 上最多可降低 30% 的誤差。

🎯 **把文字情境與期間預測納入評估**

對預測工程而言，Chronos-3 值得測試的重點不只是單步準確度，還包括兩種需求：能否利用部署通知等文字背景調整預測，以及能否直接回答一段期間的總量或峰值問題。

Chronos-3 提供 Tiny、Mini、Small、Base、Large 五種尺寸，模型權重以 Apache 2.0 授權開放。上述效能、速度與成本數字均來自 Amazon 的評估，實際使用時可依自身資料與預測需求驗證。

🔗 **來源**
- 標題：Introducing Chronos-3: Steering forecasts with natural language
- 作者／機構：Amazon
- 連結：https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language

#Chronos3 #TimeSeries #Forecasting #FoundationModels #NaturalLanguage #LLM #SyntheticData #MultivariateForecasting #AmazonScience #OpenWeights
