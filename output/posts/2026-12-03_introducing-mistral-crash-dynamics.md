---
title: Introducing Mistral Crash Dynamics.
source: Mistral AI
url: https://mistral.ai/news/mistral-crash-dynamics/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:07:30.847333'
pinned: true
---

📌 【Mistral】秒級預測車輛碰撞變形

TL;DR：Crashtral 以物理基礎模型預測車輛正面碰撞，協助工程師更早探索設計。

🎣 一次完整車輛碰撞模擬，可能需要在高效能運算叢集上跑數小時，最詳細的模型甚至要 24 小時。Mistral 宣稱，新模型 Crashtral 能在數秒內給出預測，讓工程師在投入完整模擬與實體測試前，先探索更多設計方案。

🤔 **運算成本限制了能測試的車輛設計數量**

車輛開發涉及大量幾何形狀與材料性質的調整。工程師通常先用有限元素分析（finite element analysis，FEA）評估設計，再以實體碰撞測試做最終驗證。由於每次實體測試都需要一次性原型車，能測試的設計數量有限；而完整 FEA 模擬也會消耗大量運算資源。

Mistral Crash Dynamics，別名 Crashtral，是 Mistral 的物理基礎模型，目標是預測車輛在正面撞擊中的完整變形過程，並將學到的碰撞物理知識泛化到不同車輛。目前模型處於早期預覽階段，預計在 2027 年 1 月發布開放權重。

🧩 **把數百萬個網格節點壓縮成數千個 token**

Crashtral 採用 Transformer 架構，依照 FEA 的節點、元素與零件階層組織車輛資訊：

1. 將車輛網格分組為相鄰元素構成的區塊與零件，並把區塊、零件、焊點及接頭分別表示為 token。
2. 透過自注意力（self-attention），讓車輛不同部位交換資訊；連接件 token 則與其連接的區塊交換資訊。
3. 由運動解碼器預測零件與區塊的移動，再由元素與節點解碼器預測元素的應力、應變，以及節點位移。

連接件的表示尤其重要。例如引擎支架失效後，引擎可能脫落並推擠防火牆，進而改變車艙變形。模型的解碼器會重建不同尺度的碰撞反應，從零件層級的移動到節點層級的變形。

模型也支援查詢可變形殼元素在碰撞過程中的 **von Mises 應力**與**塑性應變**，時間間隔為 5 毫秒，用來觀察材料受力與永久變形的位置。

📊 **預訓練涵蓋八種車輛，較大模型表現較佳**

Mistral 表示，Crashtral 使用涵蓋八種車輛的 40,000 次完整車輛碰撞模擬進行預訓練，並觀察到更多資料與更大模型能改善準確度。最大版本有 15 億個參數，是其評估中最準確的版本。

Mistral 宣稱，模型可在數秒內預測結構變形，達到毫米級準確度。針對新車輛或更細網格的適應任務，模型所需的模擬資料也少於從頭訓練；其中，在比預訓練資料中任何網格都更細的網格上，所需資料量約為從頭訓練的十八分之一。

在規模方面，Mistral 表示架構可處理超過 2,000 萬個節點的量產車輛網格，並能透過多張 NVIDIA GPU 擴展至更大的網格。

⚠️ **快速預測仍需搭配完整驗證**

Mistral 的定位是讓工程師先用 Crashtral 探索更多設計，再對較有潛力的方案進行高擬真模擬與實體測試。現有素材未提供毫米級準確度的詳細評估指標，因此不宜將這項宣稱視為所有車型與碰撞情境都適用的誤差保證。

🎯 **在設計初期篩選更多方案**

對車輛研發團隊而言，值得關注的是模型能否在自有車輛與碰撞資料上維持預測品質。Mistral 表示，客戶與合作夥伴已開始使用自己的碰撞資料評估模型；開放權重發布後，組織可與其團隊透過 Mistral Forge 微調，同時保有對資料的控制權。

🔗 **來源**
- 標題：Introducing Mistral Crash Dynamics.
- 作者／機構：Mistral
- 連結：https://mistral.ai/news/mistral-crash-dynamics/

#MistralAI #CrashDynamics #PhysicsFoundationModel #CrashSimulation #FiniteElementAnalysis #Transformer #SelfAttention #VehicleEngineering #ScalingLaws #OpenWeights
