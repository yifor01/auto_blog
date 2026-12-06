---
title: 🗞️DeepSeek Pulls Safety Report, MiniMax’s M4, and Chinese Companies Pivot to
  Domestic Chips
source: Recode China AI
url: https://www.recodechinaai.com/p/deepseek-draws-safety-red-lines-minimaxs
model: gpt-6.1-terra
generated_at: '2026-12-06T23:25:57.347937'
score: 66
---

📌 DeepSeek 撤安全政策，國產晶片受關注

TL;DR：開放權重安全門檻與國產晶片推論數據，成為部署決策的新焦點。

🎣 模型發布後，權重能否下載，不只取決於技術成熟度。DeepSeek 一度提出開放權重的安全門檻，卻在發布約 26 小時後撤下政策，原因不明。

同時，MiniMax 推出新模型，DeepSeek 公布華為晶片的正式環境推論數據，讓模型部署與硬體選擇有了更多具體資訊。

🤔 **DeepSeek 提出四類風險門檻後撤下政策**

DeepSeek 於 12 月 3 日發布《系統性風險管理政策》，列出可能不公開模型權重的條件，涵蓋四類風險：

- 網路攻擊
- 化學與生物威脅
- 有害操縱
- 自主失控

依該政策，在指定風險領域達到或超越前沿能力的模型，公開權重前須接受額外安全評估。DeepSeek 也區分可下載權重與託管服務，對兩種發布管道採用不同的風險管理流程。

該公司表示，仍致力於在這些防護措施下發布開放權重模型。不過，政策發布約 26 小時後即從官網撤下，原因未知。

🧩 **MiniMax M4 以稀疏注意力降低 HBM 依賴**

MiniMax 於 12 月 3 日推出旗艦模型 M4，總參數量為 2.74 兆，每個 token 啟用 660 億參數，支援原生多模態與 100 萬 token 上下文視窗。

其架構結合稀疏注意力（sparse attention）與推論系統，將鍵值快取（key-value cache）卸載到 SSD，以降低對高頻寬記憶體（HBM）的依賴。

MiniMax 宣稱，M4 在涵蓋程式開發、科學研究、工程與代理能力的 30 項評估中，有 27 項領先國內開放權重競品。API 起價為每百萬輸入 token 人民幣 5 元、每百萬輸出 token 人民幣 20 元；可下載權重宣布將於之後釋出。

📊 **其他模型採用大總參數、較小啟用參數設計**

本週多款模型使用混合專家架構（Mixture of Experts，MoE），總參數與每個 token 啟用的參數量差距明顯：

- **Qwen4-35B-A3B**：阿里巴巴於 12 月 4 日以 Apache 2.0 授權發布可下載權重。模型約有 350 億主要參數，每個 token 啟用 38 億，另有 205 億逐層 n-gram 嵌入參數；支援文字、圖片、影片與 100 萬 token 上下文。
- **Step 5**：StepFun 的旗艦模型有 6,000 億總參數、270 億啟用參數，支援 100 萬 token 上下文，為長時間代理任務設計。可下載權重尚未提供。
- **Xing4.1-Preview**：中國電信的模型有 2,850 億總參數，每個 token 啟用 170 億；訓練使用 8,192 顆華為 Ascend 910C 加速器與 MindSpore 框架，支援 100 萬 token 上下文。

💡 **DeepSeek 公布華為晶片正式環境推論數據**

DeepSeek 透過 DeepInfer 框架，以 Apache 2.0 授權發布適用華為 Ascend 晶片的正式環境推論程式碼。該公司回報，在 Ascend 950DT 上執行 DeepSeek-V4.1-Flash 時：

- 首個 token 延遲中位數為 277 毫秒。
- 解碼速度為每秒 138 個 token。
- 依離峰定價計算，每顆加速器每小時營收約為人民幣 118 元。

這些數字為評估國產運算硬體提供了具體參考，但**營收不等於獲利**。

⚠️ **晶片預算轉向國內，替代供應仍受限制**

據路透報導，受到美國限制遠端存取先進美國加速器的措施影響，騰訊、阿里巴巴與字節跳動正重新分配部分 2027 年 Nvidia 晶片與運算服務預算，轉向國產晶片。

報導也指出，限制影響中國晶片設計商取得海外製造服務，使替代加速器的供應擴張更加複雜。

🎯 **部署評估要同時看權重、硬體與成本**

對工程團隊而言，模型參數量與上下文長度只是選型的一部分。若需要自行部署，應先確認權重是否已可下載，以及其授權條款；若評估特定硬體，則可參考已公布的延遲與解碼速度，但不宜把單卡營收直接視為獲利能力。

🔗 **來源**
- 標題：🗞️DeepSeek Pulls Safety Report, MiniMax’s M4, and Chinese Companies Pivot to Domestic Chips
- 作者／機構：Tony Peng／Recode China AI
- 連結：https://www.recodechinaai.com/p/deepseek-draws-safety-red-lines-minimaxs

#DeepSeek #MiniMax #OpenWeights #AISafety #MixtureOfExperts #MultimodalAI #Inference #AIAccelerators #ModelDeployment #Semiconductors
