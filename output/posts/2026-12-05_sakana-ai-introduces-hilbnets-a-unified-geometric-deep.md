---
title: Sakana AI Introduces HilbNets, a Unified Geometric Deep Learning Framework
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/05/sakana-ai-hilbnets-geometric-deep-learning-framework/
model: gpt-6.1-terra
generated_at: '2026-12-05T23:22:35.636180'
score: 91
---

📌 Sakana AI 用希爾伯特叢統一幾何網路

TL;DR：HilbNets 統一多種幾何網路，並讓模型學習如何對齊相鄰訊號。

🎣 在圖或曲面上，相鄰兩點的資料不一定能直接比較。若每個節點存放的不是單一數值，而是一整段時間序列或一個機率分布，該如何定義卷積？

Sakana AI 與賓州大學、Northeastern、Harvard、Brown 合作提出的 HilbNets，試圖用同一套幾何框架回答這個問題。

🤔 **不同幾何資料不再各自定義卷積**

傳統卷積神經網路（CNN）假設像素網格各處具有相同結構。幾何深度學習（geometric deep learning）把類似概念延伸到圖、流形與網格，但不同類型的空間往往需要各自的卷積理論。

HilbNets 使用希爾伯特叢（Hilbert bundle）提供統一描述。研究團隊指出，圖卷積網路、層網路（sheaf networks）、規範等變網路（gauge-equivariant networks）和時空圖網路，都可視為這個框架的特例。

🧩 **先搬移訊號，再比較相鄰節點**

一個 HilbNet 由三部分構成：

- **定義域（domain）**：資料所在的空間。
- **纖維（fibre）**：每個空間點所攜帶的資料，可以是無限維的函式，例如時間序列或機率分布。
- **傳輸規則（transport rule）**：決定如何將訊號搬移到相鄰點的參照系中。

當相鄰點的訊號不能直接比較時，HilbNet 會先把其中一個訊號搬移到另一點的參照系，再進行比較。微分幾何將這種搬移稱為平行傳輸（parallel transport），而 HilbNet 會學習傳輸規則。

報導以風向量為例：將向量從 Padang 沿兩條路徑搬移到 Esmeraldas，會得到不同結果，因此採用什麼傳輸規則很重要。

框架中的卷積運算子是叢的聯絡拉普拉斯算子（connection Laplacian），它推廣了流形上使用的 Laplace-Beltrami 算子。

💡 **離散取樣的網路可收斂至連續版本**

研究團隊將既有圖拉普拉斯算子收斂至 Laplace-Beltrami 算子的結果，延伸到函式值資料：隨取樣數增加，取樣得到的 Hilbert sheaf Laplacian 會收斂至 connection Laplacian。

另一個定理進一步納入截斷：當維度隨取樣數緩慢增加時，經過雙重離散化的拉普拉斯算子也會收斂。報導並指出兩個推論：

- 離散化網路的輸出，以均方意義收斂至連續網路的輸出。
- 對同一流形進行兩次獨立取樣，隨取樣數增加，兩者的網路輸出會趨於一致。

這為「在一種取樣上訓練，再部署到另一種取樣」提供理論上的依據。

📊 **學習傳輸規則降低交通預測誤差**

研究團隊在兩個交通資料集上測試，每個感測器攜帶一段車速時間序列：

- **METR-LA**：207 個洛杉磯感測器。
- **PEMS-BAY**：325 個灣區感測器。

模型使用 12 個輸入時間步，資料依時間順序按 70/10/20 分割。報導列出的結果以每小時英里數為單位，呈現 5 個隨機種子的平均絕對誤差（MAE）。

相較於固定的恆等傳輸，學習對齊規則在所有預測時間範圍都降低了誤差。對 60 分鐘預測而言，自由傳輸模型在 METR-LA 的 MAE 降低 14.5%，在 PEMS-BAY 降低 10.8%。

PEMS-BAY 上，循環結構（circulant）模型有 15,366 個參數，自由傳輸模型則有 190,268 個。前者約使用後者十分之一的參數，仍保留了大部分改善幅度。

⚠️ **Transformer 的連結仍屬推測**

報導也提出 HilbNets 與 Transformer 可能的連結：位置編碼可將 token 放到幾何定義域上，而旋轉位置編碼（rotary encoding）在點積前旋轉 query 和 key，類似「先對齊，再比較」的概念。

不過，這部分目前是概念性推測，尚未有實驗驗證。

🎯 **可留意傳輸規則的效果與參數成本**

對處理幾何或時空資料的工程師而言，HilbNets 提供一個值得關注的設計方向：不只考慮節點有哪些訊號，也考慮相鄰訊號應如何對齊。交通預測結果顯示，學習傳輸規則與降低誤差有關，而循環結構也提供了參數成本較低的選擇。

程式碼已以 MIT 授權開源；實際採用前，仍應依自己的資料與任務評估效果。

🔗 **來源**
- 標題：Sakana AI Introduces HilbNets, a Unified Geometric Deep Learning Framework
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/05/sakana-ai-hilbnets-geometric-deep-learning-framework/

#HilbNets #SakanaAI #GeometricDeepLearning #HilbertBundles #GraphNeuralNetworks #ParallelTransport #ConnectionLaplacian #SpatioTemporalNetworks #TrafficForecasting #MachineLearning
