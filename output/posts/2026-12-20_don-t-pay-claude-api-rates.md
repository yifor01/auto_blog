---
title: Don't pay Claude API rates
source: Hacker News
url: https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html
evidence_grade: B
insights:
  facts: 同單價下，作者估算任務成本仍有差距 依作者引用的價格，Claude Fable 5.2 與 GPT-6.3 Astra 均為每百萬輸入 token
    8 美元、每百萬輸出 token 40 美元。 在作者的 Intelligence Index 比較中，Fable 5.2 比 Astra 高 0.74 分，但每任務成本為後者的
    4.3 倍。作者將成本差距歸因於完成任務所用的 token 數不同；素材未提供這組比較的實際 token 用量。
  analysis: 選型應比較任務成果與總成本 如果團隊的工作負載接近該指數涵蓋的任務，作者的呈現方式可作為篩選模型的起點：除了單價，也要看完成任務所消耗的 token
    與達成的結果。 但若要用於採購或產品決策，仍須把自身任務的需求與費用納入比較，不能僅憑指數排名決定。
  limitations: 不同基準可能改變結論 作者承認，基準測試可能存在品質或透明度問題，不同指數也可能得出不同結論；他提到 Vals Index 對 Claude
    的排名較有競爭力。此外，模型與價格都可能變動，本文數值不應視為持續有效的報價。
  validation: 用相同任務驗證每次完成成本 建議先選取代表性任務，讓候選模型在相同任務與評分標準下執行，再比較結果品質、輸入與輸出 token 用量，以及每次任務成本。若品質差異會影響採用，應先訂出最低可接受標準，再比較符合標準的模型成本。
title_zh: 別只看 token 單價：比較模型的任務成本
tldr: 作者主張以每任務成本比較模型，而非只看 token 單價。
evidence:
- claim: 依作者引用的價格，Claude Fable 5.2 與 GPT-6.3 Astra 均為每百萬輸入 token 8 美元、每百萬輸出 token
    40 美元。
  excerpt: ''
- claim: 在作者的 Intelligence Index 比較中，Fable 5.2 比 Astra 高 0.74 分，但每任務成本為後者的 4.3 倍。作者將成本差距歸因於完成任務所用的
    token 數不同；素材未提供這組比較的實際 token 用量。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-20T20:43:03.413217'
score: 70
---

📌 **別只看 token 單價：比較模型的任務成本**

TL;DR：作者主張以每任務成本比較模型，而非只看 token 單價。

🎣 兩個模型的 token 單價相同，完成任務的成本就會相同嗎？作者 lukasschwab 的分析指出，答案未必：模型完成任務所使用的 token 數，也會影響最終支出。

🤔 **從 token 單價轉向每任務成本**

作者因為自行進行基準測試時，認為 Claude API 的費用過高、按價格衡量的表現不具競爭力，最後將它從自己的分析中移除。

他的比較依據是 Artificial Analysis 的 Intelligence Index。該指數彙整多項任務導向的基準測試；原始散點圖以完成完整評估所需成本為橫軸、指數分數為縱軸。

🧩 **線性成本圖讓價格差距更容易閱讀**

原圖使用對數成本軸，優點是在同一張圖上保留低價模型之間的視覺區隔，但作者認為，這也讓決策者較難直觀判斷成本差距。

因此，他改以**每任務成本**搭配線性刻度呈現，並加入色帶，標示各價格區間內由哪家供應商提供最高的指數分數。這與只比較 token 單價不同：前者試圖把模型完成任務時實際使用的 token 數也納入成本。

📊 **同單價下，作者估算任務成本仍有差距**

依作者引用的價格，Claude Fable 5.2 與 GPT-6.3 Astra 均為每百萬輸入 token 8 美元、每百萬輸出 token 40 美元。

在作者的 Intelligence Index 比較中，Fable 5.2 比 Astra 高 0.74 分，但每任務成本為後者的 4.3 倍。作者將成本差距歸因於完成任務所用的 token 數不同；素材未提供這組比較的實際 token 用量。

💡 **選型應比較任務成果與總成本**

如果團隊的工作負載接近該指數涵蓋的任務，作者的呈現方式可作為篩選模型的起點：除了單價，也要看完成任務所消耗的 token 與達成的結果。

但若要用於採購或產品決策，仍須把自身任務的需求與費用納入比較，不能僅憑指數排名決定。

⚠️ **不同基準可能改變結論**

作者承認，基準測試可能存在品質或透明度問題，不同指數也可能得出不同結論；他提到 Vals Index 對 Claude 的排名較有競爭力。此外，模型與價格都可能變動，本文數值不應視為持續有效的報價。

🎯 **用相同任務驗證每次完成成本**

建議先選取代表性任務，讓候選模型在相同任務與評分標準下執行，再比較結果品質、輸入與輸出 token 用量，以及每次任務成本。若品質差異會影響採用，應先訂出最低可接受標準，再比較符合標準的模型成本。

🔗 **來源**
- 標題：Don't pay Claude API rates
- 作者／機構：lukasschwab
- 連結：https://lukasschwab.me/blog/gen/dont-pay-claude-api-rates.html

#AI #LLM #Claude #API #ModelSelection #InferenceCost #Benchmarking #TokenUsage #CostEfficiency #ArtificialAnalysis
