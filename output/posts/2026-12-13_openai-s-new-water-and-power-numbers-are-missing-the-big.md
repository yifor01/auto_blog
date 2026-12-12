---
title: OpenAI’s new water and power numbers are missing the big picture
source: The Verge AI
url: https://www.theverge.com/report/1055225/openai-chatgpt-water-electricity-disclosures
evidence_grade: B
insights:
  facts: 中位數與平均數呈現不同的查詢尺度 以下為 OpenAI 自報數據。用電與排放數據依據 2026 年 7 月在美國取得的樣本；排放數據限美國據點。
    | 每次查詢指標 | 中位數 | 平均數 | 第 90 百分位數 | |---|---:|---:|---:| | 用電量 | 0.33 瓦時 | 2.9
    瓦時 | 2.7 瓦時 | | 碳排放 | 0.15 克二氧化碳當量 | 1.5 克二氧化碳當量 | 1.5 克二氧化碳當量 | | 用水量 | 0.002
    毫升 | 0.97 毫升 | 1.0 毫升 | | 美國資料中心發電所消耗的水 | 0.91 毫升 | 11 毫升 | 11 毫升 | 這些數據不是不同公司的對照結果，也未提供整體環境足跡。
  analysis: 用電量之外，地點與需求波動也重要 如果團隊只需要理解單次查詢的資源使用尺度，這些統計量可以作為參考；但若要評估資料中心對社區的影響，還需要當地供水與電網資訊。
    報導指出，模型訓練的用電需求可能快速波動，而資料中心在氣溫上升時也可能需要更多冷卻用水。因此，即使知道平均用量，仍不足以判斷特定地點何時承受壓力。
  limitations: 缺少社區資料，不能推論當地衝擊 OpenAI 表示，目前缺少社區層級資料的原因是公司租用運算資源，而非自行建置資料中心。它承諾未來會分享自有及營運資料中心的用水、用電資訊，並表示會支付專案所需的電網升級與供電服務費用。
    現有揭露仍無法用來判定特定社區的供水壓力、電網影響，或完整的模型生命週期足跡。
  validation: 比較環境成本時，先對齊統計範圍 建議工程團隊進行最小可行比較時，先固定查詢工作負載，分別記錄查詢用電與預訓練分攤方式，並註明分攤所用的查詢總數。若要進一步評估部署地點，還應另行蒐集當地用水與電網資料；不要把單次查詢中位數當成社區影響的替代指標。
title_zh: OpenAI 單次查詢數據的盲點
tldr: 單次查詢耗能有參考價值，但不足以判斷資料中心的整體環境影響。
evidence:
- claim: 🎣 一次 ChatGPT 查詢用多少電？OpenAI 給出的中位數是 0.33 瓦時。但當數字被濃縮成單次查詢，模型訓練的耗能，以及資料中心所在社區承受的壓力，就可能留在畫面之外。
  excerpt: In a new technical report and blog post published this week, OpenAI revealed
    that a single ChatGPT query uses a median 0.33 watt-hours of energy — or roughly
    15 seconds of television — and 0.002 milliliters of water, a drop the size of
    a sesame seed.
- claim: '| 用電量 | 0.33 瓦時 | 2.9 瓦時 | 2.7 瓦時 |'
  excerpt: In a new technical report and blog post published this week, OpenAI revealed
    that a single ChatGPT query uses a median 0.33 watt-hours of energy — or roughly
    15 seconds of television — and 0.002 milliliters of water, a drop the size of
    a sesame seed.
- claim: '| 碳排放 | 0.15 克二氧化碳當量 | 1.5 克二氧化碳當量 | 1.5 克二氧化碳當量 |'
  excerpt: 'sites only): Median: 0.15 grams of CO₂ equivalent, about what a gas-powered
    car emits driving two feet.'
- claim: '| 用水量 | 0.002 毫升 | 0.97 毫升 | 1.0 毫升 |'
  excerpt: ''
- claim: '| 美國資料中心發電所消耗的水 | 0.91 毫升 | 11 毫升 | 11 毫升 |'
  excerpt: 'Water consumed to generate electricity [for data centers in the US]: Median:
    0.91 milliliters, about a fifth of a teaspoon.'
model: gpt-6.1-terra
generated_at: '2026-12-12T19:09:34.580570'
score: 57
---

📌 OpenAI 單次查詢數據的盲點

TL;DR：單次查詢耗能有參考價值，但不足以判斷資料中心的整體環境影響。

🎣 一次 ChatGPT 查詢用多少電？OpenAI 給出的中位數是 0.33 瓦時。但當數字被濃縮成單次查詢，模型訓練的耗能，以及資料中心所在社區承受的壓力，就可能留在畫面之外。

🤔 **單次查詢指標看不到整座資料中心**

OpenAI 在技術報告與部落格文章中揭露了每次查詢的用電、排放與用水數據。這些自報數字提供了可參考的查詢尺度資訊，但 OpenAI 也指出，研究沒有呈現公司的總環境足跡，或特定資料中心對當地供水與電網的影響。

報導特別關注的是統計範圍：主要的單次查詢數字不包含 AI 模型訓練用電，也不包含晶片製造與資料中心建置的影響。

🧩 **預訓練分攤值與查詢用電分開呈現**

OpenAI 另行分析一個近期旗艦模型的預訓練用電，將耗電量除以該模型截至 10 月 7 日回答的查詢數，得到每次查詢分攤 2.43 瓦時。這項分析涵蓋預訓練，但不包含微調（fine-tuning）。

這個數字沒有計入主要揭露的單次查詢用電量。OpenAI 發言人表示，隨著模型回答更多查詢，分攤值會下降，因此不建議直接將它加到主要數字上。

用水統計則有另一個值得注意的範圍差異：OpenAI 也揭露了美國資料中心發電所消耗的水。報導指出，其他公司在自身報告中可能省略這部分。

📊 **中位數與平均數呈現不同的查詢尺度**

以下為 OpenAI 自報數據。用電與排放數據依據 2026 年 7 月在美國取得的樣本；排放數據限美國據點。

| 每次查詢指標 | 中位數 | 平均數 | 第 90 百分位數 |
|---|---:|---:|---:|
| 用電量 | 0.33 瓦時 | 2.9 瓦時 | 2.7 瓦時 |
| 碳排放 | 0.15 克二氧化碳當量 | 1.5 克二氧化碳當量 | 1.5 克二氧化碳當量 |
| 用水量 | 0.002 毫升 | 0.97 毫升 | 1.0 毫升 |
| 美國資料中心發電所消耗的水 | 0.91 毫升 | 11 毫升 | 11 毫升 |

這些數據不是不同公司的對照結果，也未提供整體環境足跡。

💡 **用電量之外，地點與需求波動也重要**

如果團隊只需要理解單次查詢的資源使用尺度，這些統計量可以作為參考；但若要評估資料中心對社區的影響，還需要當地供水與電網資訊。

報導指出，模型訓練的用電需求可能快速波動，而資料中心在氣溫上升時也可能需要更多冷卻用水。因此，即使知道平均用量，仍不足以判斷特定地點何時承受壓力。

⚠️ **缺少社區資料，不能推論當地衝擊**

OpenAI 表示，目前缺少社區層級資料的原因是公司租用運算資源，而非自行建置資料中心。它承諾未來會分享自有及營運資料中心的用水、用電資訊，並表示會支付專案所需的電網升級與供電服務費用。

現有揭露仍無法用來判定特定社區的供水壓力、電網影響，或完整的模型生命週期足跡。

🎯 **比較環境成本時，先對齊統計範圍**

建議工程團隊進行最小可行比較時，先固定查詢工作負載，分別記錄查詢用電與預訓練分攤方式，並註明分攤所用的查詢總數。若要進一步評估部署地點，還應另行蒐集當地用水與電網資料；不要把單次查詢中位數當成社區影響的替代指標。

🔗 **來源**
- 標題：OpenAI’s new water and power numbers are missing the big picture
- 作者／機構：Justine Calma
- 連結：https://www.theverge.com/report/1055225/openai-chatgpt-water-electricity-disclosures

#OpenAI #ChatGPT #AI #DataCenters #EnergyConsumption #WaterConsumption #CarbonEmissions #ModelTraining #Inference #EnvironmentalImpact
