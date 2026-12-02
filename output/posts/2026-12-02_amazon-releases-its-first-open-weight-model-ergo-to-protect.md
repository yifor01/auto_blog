---
title: Amazon releases its first open-weight model, Ergo, to protect enterprise ‘exhaust’
source: TechCrunch AI
url: https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:52:25.640300'
score: 91
---

📌 Amazon 開放權重模型瞄準代理任務

TL;DR：Ergo 主打代理任務與自主部署，但速度宣稱依賴 AWS 硬體。

🎣 AI 代理執行任務時，企業在意的不只是模型答得快不快，還有提示詞與資料會流向哪裡。Amazon 推出首個自行研發的開放權重模型 Ergo，試圖同時回應部署控制與任務成本的需求。

🧩 **1.1 兆參數模型，針對長時間跨度任務設計**

Amazon 表示，Ergo 是一個 1.1 兆參數的開放權重（open-weight）模型，專為長時間跨度任務設計，適合 AI 代理（AI agents）使用。

Ergo 已針對程式撰寫任務設計；由於權重開放，企業也可針對自行選擇的其他長時間跨度任務訓練模型。報導未提供模型架構、訓練資料或評測方法等細節。

📊 **速度宣稱來自 AWS 自家硬體環境**

Ergo 針對 Amazon 自研晶片與 AI 系統進行最佳化。Amazon 的效能宣稱包括：

- 透過 Amazon Bedrock 服務、使用 AWS Trainium3 晶片執行時，每秒生成超過 400 個輸出 token。
- AWS 晶片副總裁 Ron Diamant 表示，「turbo mode」可達每秒 2,200 個輸出 token，約為五倍速度。

Amazon 希望 Ergo 依選用模式，為代理任務提供更快的選擇，或降低每項任務成本。但報導未提供足以驗證跨模型比較的測試方法與成本數據。

🔒 **開放權重提供部署選擇，不等於自動保障隱私**

Amazon 表示，企業可下載 Ergo，在自己的基礎設施上執行，也可透過 SGLang 和 vLLM 提供模型服務。不過，報導指出，初期實際部署的容易程度仍不明確。

Amazon 將這種部署選擇與企業對提示詞、資料隱私的需求連結起來。報導將這類使用過程中產生的提示詞與資料稱為「context exhaust」，並指出企業目前尚無法充分監控專有模型供應商如何處理這些資料。

對工程團隊而言，開放權重提供了自行掌控部署環境的選項；但資料保護仍取決於實際採用的基礎設施與安全配置，不能只憑「開放權重」判定。

💡 **模型與晶片團隊共同設計**

Diamant 表示，Ergo 約開發了半年。Amazon 讓晶片團隊與 AI 模型團隊密切合作，並在過程中發現模型形狀並不適合硬體。Amazon 希望透過模型與自家硬體的共同設計，降低自身成本，再將節省的成本轉給客戶。

🎯 **評估 Ergo 時，先區分部署需求與速度宣稱**

如果團隊正在評估長時間跨度的代理或程式撰寫任務，Ergo 值得納入候選模型：它提供自行部署與訓練的選擇，也有針對 AWS 硬體的速度宣稱。

評估時應留意，報導中的效能數字不能直接推論為其他部署環境的表現；而實際部署難度、任務成本與隱私保障，仍需依企業選用的環境確認。

🔗 **來源**
- 標題：Amazon releases its first open-weight model, Ergo, to protect enterprise ‘exhaust’
- 作者／機構：Julie Bort，TechCrunch AI
- 連結：https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/

#Amazon #Ergo #OpenWeight #AIAgents #LLM #EnterpriseAI #DataPrivacy #Trainium3 #SGLang #vLLM
