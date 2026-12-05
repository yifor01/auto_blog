---
title: Mistral AI Releases Crashtral, a 1.5B Crash Simulation Foundation Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/04/mistral-crashtral-crash-simulation-foundation-model/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:15:52.418609'
score: 88
---

📌 Mistral Crashtral 跨車型預測碰撞變形

TL;DR：Crashtral 用單一模型預測車輛碰撞狀態，微調所需的模擬資料更少。

🎣 車輛碰撞模擬不一定要為每個車型各自訓練模型。Mistral AI 的結果顯示，當模型規模夠大時，跨車型訓練的模型可以超越單一車型專用模型。

對電腦輔助工程（CAE）團隊而言，重點還包括資料成本：Crashtral 微調所需的模擬求解器運算次數，比從頭訓練少。

🧩 **從有限元素網格直接預測指定時間的碰撞狀態**

Crashtral 又稱 Mistral Crash Dynamics，是 Mistral AI 首個物理基礎模型，屬於 Forged 系列。它以 Transformer 為基礎，預測完整車輛在正面撞擊下的變形。

模型的輸入與輸出包括：

- **輸入**：車輛有限元素（finite element，FE）網格、零件與連接件、撞擊速度，以及要查詢的時間。
- **輸出**：節點位移，以及每個可變形殼元素的 von Mises 應力和塑性應變。

一次前向傳遞（forward pass）即可預測指定時間的碰撞狀態，不必透過自回歸（autoregressive）方式逐步推算。

Crashtral 建立在多尺度 Transformer「Armadillo」之上，遵循節點、元素、零件到整車的 FE 層級。其訓練記憶體用量隨網格大小線性成長，並透過上下文平行化（context parallelism）分配至多張 GPU；報導指出，4 張 H200 可處理 6,000 萬節點網格。

📊 **較大模型的跨車型表現超過專用模型**

資料集包含來自 CCSA 與 NHTSA、10 款公開車輛的 55,049 次完整車輛模擬，其中 39,824 次、涵蓋 8 款車輛的模擬用於預訓練。資料由開源求解器 OpenRadioss 產生，約耗費 1,200 萬 CPU 核心小時。

在單一車型 Pickup 1 上，Armadillo 各規模的位移誤差如下：

| 模型規模 | Armadillo | SMART |
|---|---:|---:|
| S | 7.80 mm | 9.22 mm |
| M | 7.33 mm | 8.81 mm |
| L | 7.11 mm | 8.48 mm |

相較於最強基準模型 SMART，Armadillo 的位移誤差降低約 15% 至 17%。

跨車型結果則顯示規模的重要性：在相同運算量下，S 規模的通用模型位移表現落後 8 個單車型專用模型 8.0%；到了 L 規模，通用模型的位移、塑性應變與應力表現分別高出 2.7%、4.8% 與 0.5%。

💡 **預訓練車型越多，遷移表現越好**

報導指出，以 3 款車輛預訓練的模型，表現低於以 8 款車輛預訓練的 Crashtral。Mistral 也用相對於從頭訓練所節省的模擬次數，衡量資料效率。

推論時間方面，論文數據顯示，2,000 萬節點網格的一個時間影格，在 1 張 H200 上需 9 秒；完整 200 毫秒碰撞過程的 40 個影格約需 6 分鐘。

⚠️ **素材中的模擬條件限於固定撞擊場景**

資料集所有模擬都是以 56.3 km/h 正面撞擊剛性牆。這些結果有助於評估 Crashtral 在該場景下的表現，但素材未提供其他撞擊條件的驗證結果。

🎯 **評估時同時考量資料量與運算資源**

CAE 團隊可關注跨車型預訓練是否能減少目標車型的微調模擬次數，同時把模型規模與 GPU 資源納入評估：報導中的跨車型優勢出現在較大的 L 規模模型，而大型網格的處理也仰賴多 GPU 配置。

🔗 **來源**
- 標題：Mistral AI Releases Crashtral, a 1.5B Crash Simulation Foundation Model
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/04/mistral-crashtral-crash-simulation-foundation-model/

#Crashtral #MistralAI #CrashSimulation #FoundationModels #FiniteElementAnalysis #Transformer #CAE #VehicleSafety #PhysicsAI #SimulationAI
