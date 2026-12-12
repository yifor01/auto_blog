---
title: '[AINews] TRACE Act tracks Open Weights Downloads'
source: Latent Space
url: https://latent.space/p/ainews-template-substack-style-02ee96225573512b/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:55:09.712984'
score: 84
---

📌 TRACE 法案擬追蹤開放權重下載

TL;DR：美國 TRACE 法案擬追蹤特定開放權重的下載者，命令列下載也在範圍內。

🎣 開放權重的下載方式可能很簡單，但未來取得特定模型時，平臺或許需要先蒐集使用者資料。Latent Space 指出，美國國會提出的 TRACE Act 不只關注網頁下載，從命令列取得權重也算在內。

🤔 **上傳者須出示證件，下載者須提供身分資訊**

根據 Latent Space 對法案內容的整理，個人上傳受涵蓋模型時，必須出示政府核發的身分證件。下載者則須向平臺提供姓名、國家、所屬機構、已驗證的電子郵件與電話；適用時還需提供付款資訊。

報導亦提到，法案所列罰款可達平臺 5 萬美元、使用者 1 萬美元。TRACE Act 目前仍是法案，**尚未成為法律**。

🧩 **是否受涵蓋，取決於來源與額外條件**

Latent Space 強調，判斷範圍時，「而且」是重要的連接詞：基礎模型須來自受關注的外國實體，或衍生自其模型，**並且**符合以下至少一項條件：

- 達到參數門檻。
- 被美國商務部明確指定。
- 上傳者聲明模型有受涵蓋的用途。

參數門檻將由商務部訂定，依據的是模型的**總參數量**。報導指出，中國模型是法案的主要目標。

💡 **量化會縮小檔案，卻不會減少總參數量**

法案若以總參數量判斷，工程師需要區分檔案大小、每次運算啟用的參數，以及模型總參數量。

Latent Space 指出，將權重量化（quantization）至四位元可以縮小檔案；路由機制也可能讓模型每個 token 只啟用部分參數。但這兩種情況都不會減少模型的總參數量，因此不能僅憑檔案大小或單次啟用參數判斷是否達到門檻。

⚠️ **另一份 SAFE AI 討論草案也關注衍生模型**

報導另提及尚未立法的 SAFE AI 討論草案，其規劃會追溯權重至原始模型檢查點（checkpoint）。前沿模型的量化版本也會被推定為前沿模型，但製作者可以提出反證。

草案中的 1,000 萬美元測試則涉及開發者在衍生模型上的支出，與 TRACE Act 的參數門檻是不同的規定。

🎯 **檢視模型來源與總參數量，而不只看下載大小**

對使用或發布開放權重的工程團隊來說，值得持續關注法案後續內容，並區分模型的來源、總參數量與量化後檔案大小。命令列下載也被納入 TRACE Act 的描述，因此自動化取得權重的流程同樣值得留意。

🔗 **來源**
- 標題：[AINews] TRACE Act tracks Open Weights Downloads
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-template-substack-style-02ee96225573512b/

#AI #OpenWeights #TRACEAct #SAFEAI #ModelWeights #Quantization #ModelParameters #AIRegulation #ModelGovernance #MachineLearning
