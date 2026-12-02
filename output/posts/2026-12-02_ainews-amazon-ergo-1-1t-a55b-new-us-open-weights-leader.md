---
title: '[AINews] Amazon Ergo 1.1T-A55B: new US Open Weights Leader... beating Thinky?'
source: Latent Space
url: https://latent.space/p/ainews-amazon-ergo-1-1t-a55b-new-us-open-weights-leader-beating-thinky/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:51:17.525088'
score: 93
---

📌 Amazon Ergo：開放權重與推論取捨

TL;DR：Amazon 推出 Ergo，開放權重但部署時仍需考量推論成本與授權限制。

🎣 **分數相近，生成的 token 數卻差了十多倍**

Amazon 的 Ergo 在 Artificial Analysis Intelligence Index 上，整體分數與中等推理設定的 GPT-6.1 Terra 相同。但報導指出，Ergo 每項任務平均產生約 13.9 萬個輸出 token，Terra 則約 1.1 萬個；兩者都包含推理 token。

這讓評估不只關乎分數：生成量、推論速度與計價方式，也值得一起看。

🧩 **1.1T 總參數，每個 token 啟用 55B**

Ergo 是 Amazon 推出的首個開放權重模型，採用混合專家架構（Mixture of Experts，MoE），總參數量為 1.1T，每個 token 啟用 55B 參數，上下文長度最高達 100 萬 token。

報導指出，Ergo 以軟體工程和 AI agent 為目標場景。權重提供 BF16、MXFP8 和 MXFP4 格式，並附有 DSpark draft model；素材未提供更細的架構或訓練方式。

📊 **評測分數領先美國開放權重模型，輸出量也較高**

Artificial Analysis 給 Ergo 的 Intelligence Index 分數為 38 分，比 Inkling 2 Small 高 7 分。在該機構的比較中，Ergo 是美國開放權重模型裡分數最高的模型，排名僅次於 Kimi K3.1 Pro。

報導另引述 Ergo 在 DeepSWE 上達到 **74.2%**，高於 Opus 5.5 的 71.3% 與 GPT-6 Astra 的 71.2%，僅次於 Kimi K3.1 Pro。這是報導轉述的成績；素材未提供完整評測設定。

⚠️ **開放權重可商用，但模型服務有營收門檻**

Ergo 授權允許商業使用、微調與再散布，也限制規避安全機制。若以模型即服務（model-as-a-service）方式提供 Ergo，且營運者及其關係企業在 12 個月內的合計總營收超過 2,000 萬美元，則需要另行簽訂協議。

開放權重因此不等於所有託管方式都適用相同條件；規劃對外提供模型服務前，應先確認授權要求。

🎯 **評估部署時，同時看 token 用量、速度與價格**

AWS 宣稱，Ergo 在 Bedrock 上使用 Trainium3 可達每秒超過 400 個輸出 token，價格為每百萬輸入 token 1 美元、每百萬輸出 token 3 美元。限量 Turbo 預覽則宣稱，在採用 SRAM 的 Trainium3SR 上可達每秒 2,200 個輸出 token。

對工程師而言，評估 Ergo 時可將任務分數與實際 token 用量一起納入測試，再依部署方式檢查速度、費用和授權條件。報導中的平均輸出量顯示，即使整體分數相近，不同模型的生成量也可能差異很大。

🔗 **來源**
- 標題：[AINews] Amazon Ergo 1.1T-A55B: new US Open Weights Leader... beating Thinky?
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-amazon-ergo-1-1t-a55b-new-us-open-weights-leader-beating-thinky/

#AmazonErgo #OpenWeights #MoE #LLM #Inference #Trainium #Bedrock #SoftwareEngineering #AIAgents #ModelLicensing
