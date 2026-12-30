---
title: AI will get cheaper to use, and pricier to build, in 2027
source: TechCrunch AI
url: https://techcrunch.com/2026/12/29/ai-will-get-cheaper-to-use-and-pricier-to-build-in-2027/
evidence_grade: B
insights:
  facts: Token 消耗增 89%，整體支出持平 TechCrunch 報導，自夏季以來，token 消耗量增加 89%，整體 token 支出卻持平；報導將此現象主要歸因於價格下降與效率提升。素材未提供更精確的統計期間、資料來源或比較基準。
    企業效益方面，報導引述 HFS 與 Rackspace 的 11 月報告：在受訪的資深決策者中，58% 表示生產力提升、42% 表示成本降低，21% 表示營收成長。素材未提供樣本數或調查方法，也未說明三項結果之間的重疊情形。
  analysis: 便宜的推理不代表便宜的基礎設施 報導指出，除了 GPU，電力、建設、網路與融資都是重要成本。因此，即使單位 token 成本下降，提供運算資源的業者仍可能面臨成本壓力。
    投資人對 2027 年 GPU 租用價格的看法並不一致：Theory Ventures 創辦人 Tomasz Tunguz 預測價格將翻倍，Vijay 則認為重新流向市場的
    GPU 可能緩解供應限制。兩者都是預測，而非已發生的結果。 若團隊考慮自行部署較便宜的模型，除了模型使用費，也應將所需的運算與基礎設施成本納入評估；最終是否划算，仍需依部署條件判斷。
  limitations: 效率改善的技術細節與實際回報仍缺證據 素材指出推理效率改善，卻未說明具體採用哪些方法，也沒有提供不同模型在相同任務下的效能、價格與部署成本比較。因此，無法據此判定哪種模型或部署方式一定更經濟。
    報導引述的投資人也預測，基礎建設業者可能整併、企業可能更重視自行掌握模型權重與部署環境；這些仍是對 2027 年的展望，並非已驗證的結果。
  validation: 用相同任務比較效能與總成本 建議企業選取一項實際任務，讓封閉式模型與候選開放權重模型處理相同測試資料，先確認輸出品質是否符合需求，再比較模型使用費與部署所需的基礎設施成本。應控制測試資料與評估標準，避免只因單價較低就認定整體成本較低。
title_zh: AI 推理降價，基礎建設卻更貴
tldr: 推理價格下降未必帶動營收，企業選型須同時計算模型與基礎建設成本。
evidence:
- claim: 📊 Token 消耗增 89%，整體支出持平
  excerpt: Since the summer, token consumption has surged 89%, but overall token spending
    has remained flat , due in large part to the very affordability and efficiencies
    that investors thought would send token spending soaring.
- claim: TechCrunch 報導，自夏季以來，token 消耗量增加 89%，整體 token 支出卻持平；報導將此現象主要歸因於價格下降與效率提升。素材未提供更精確的統計期間、資料來源或比較基準。
  excerpt: Since the summer, token consumption has surged 89%, but overall token spending
    has remained flat , due in large part to the very affordability and efficiencies
    that investors thought would send token spending soaring.
- claim: 企業效益方面，報導引述 HFS 與 Rackspace 的 11 月報告：在受訪的資深決策者中，58% 表示生產力提升、42% 表示成本降低，21%
    表示營收成長。素材未提供樣本數或調查方法，也未說明三項結果之間的重疊情形。
  excerpt: 'In a recent report, JPMorgan analysts wrote: “Despite observed productivity
    benefits for most Enterprises, the discussion around quantifying the returns remains
    largely elusive in customer conversations at this time.” They cite several studies,
    including a November report from HFS and Rackspace that found only 58% of senior
    decision-makers reported productivity gains and 42% reported cost reductions,
    with only 21% reporting revenue growth.'
model: gpt-6.1-terra
generated_at: '2026-12-30T23:03:00.020830'
score: 63
---

📌 **AI 推理降價，基礎建設卻更貴**

TL;DR：推理價格下降未必帶動營收，企業選型須同時計算模型與基礎建設成本。

🎣 AI 使用量增加，供應商的收入卻不一定跟著成長。對建置 AI 服務的企業而言，另一個矛盾也正在浮現：模型推理可能愈來愈便宜，支撐它的基礎建設卻仍然昂貴。

🤔 **使用量成長，不等於營收同步成長**

報導指出，開放權重模型（open-weight models）的能力提升，加上推理（inference）效率改善，可能讓 AI 使用成本下降。但前沿 AI 實驗室與基礎建設供應商仍投入大量資本，押注未來需求。

這也讓報導重新檢視傑文斯悖論（Jevons paradox）：當資源變便宜、使用效率提高，消耗量可能隨之增加。不過，消耗量增加是否足以轉化為相應營收，仍是另一個問題。

🧩 **模型選型從追求最高效能，轉向衡量是否夠用**

企業開始質疑，部署 AI 時取得的額外效能，是否值得支付最昂貴模型的費用。GPU 基礎建設公司 Flume Fabric 執行長兼共同創辦人 Prashanth Vijay 預測，企業將更願意採用較便宜的開放權重模型，對封閉式前沿模型的支出可能降溫。

這與持續追求前沿模型效能的做法形成對比：若較便宜的模型已能滿足任務需求，企業就有理由比較兩者的效能差距與成本差距。但「夠用」是否成立，仍取決於實際任務，不能直接套用到所有部署。

📊 **Token 消耗增 89%，整體支出持平**

TechCrunch 報導，自夏季以來，token 消耗量增加 **89%**，整體 token 支出卻持平；報導將此現象主要歸因於價格下降與效率提升。素材未提供更精確的統計期間、資料來源或比較基準。

企業效益方面，報導引述 HFS 與 Rackspace 的 11 月報告：在受訪的資深決策者中，58% 表示生產力提升、42% 表示成本降低，21% 表示營收成長。素材未提供樣本數或調查方法，也未說明三項結果之間的重疊情形。

💡 **便宜的推理不代表便宜的基礎設施**

報導指出，除了 GPU，電力、建設、網路與融資都是重要成本。因此，即使單位 token 成本下降，提供運算資源的業者仍可能面臨成本壓力。

投資人對 2027 年 GPU 租用價格的看法並不一致：Theory Ventures 創辦人 Tomasz Tunguz 預測價格將翻倍，Vijay 則認為重新流向市場的 GPU 可能緩解供應限制。兩者都是預測，而非已發生的結果。

若團隊考慮自行部署較便宜的模型，除了模型使用費，也應將所需的運算與基礎設施成本納入評估；最終是否划算，仍需依部署條件判斷。

⚠️ **效率改善的技術細節與實際回報仍缺證據**

素材指出推理效率改善，卻未說明具體採用哪些方法，也沒有提供不同模型在相同任務下的效能、價格與部署成本比較。因此，無法據此判定哪種模型或部署方式一定更經濟。

報導引述的投資人也預測，基礎建設業者可能整併、企業可能更重視自行掌握模型權重與部署環境；這些仍是對 2027 年的展望，並非已驗證的結果。

🎯 **用相同任務比較效能與總成本**

建議企業選取一項實際任務，讓封閉式模型與候選開放權重模型處理相同測試資料，先確認輸出品質是否符合需求，再比較模型使用費與部署所需的基礎設施成本。應控制測試資料與評估標準，避免只因單價較低就認定整體成本較低。

🔗 **來源**
- 標題：AI will get cheaper to use, and pricier to build, in 2027
- 作者／機構：Rebecca Bellan／TechCrunch AI
- 連結：https://techcrunch.com/2026/12/29/ai-will-get-cheaper-to-use-and-pricier-to-build-in-2027/

#AI #Inference #OpenWeightModels #GPU #AIInfrastructure #EnterpriseAI #TokenEconomics #CloudComputing #ModelDeployment #CostOptimization
