---
title: 'Ai2 Releases MolmoWeb 2: Open Visual Web Agents Trained With Reinforcement
  Learning RL'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/02/ai2-molmoweb-2-open-visual-web-agent/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:10:05.469957'
score: 103
---

📌 Ai2 開放視覺網頁代理 MolmoWeb 2

TL;DR：MolmoWeb 2 開放模型與訓練資源，讓工程師能自架並檢視視覺網頁代理。

🎣 **操作網頁，不一定要讀取 DOM**

網頁代理如何判斷下一步該點哪裡？Ai2 的 MolmoWeb 2 選擇只看瀏覽器畫面：模型接收截圖與過去的動作紀錄，再輸出下一個操作。

這次釋出的不只是模型權重，還包括訓練資料、訓練程式碼與評測工具，讓開發者能檢視、重新訓練及自行部署代理。

🧩 **截圖與動作紀錄決定下一步**

MolmoWeb 2 是一系列視覺網頁代理，以 Qwen3.5 為基底，提供 4B、9B 和 27B 三種規模。相較於需要讀取網頁文件物件模型（DOM）或無障礙樹（accessibility tree）的方式，它只依賴畫面像素：

1. 接收一張瀏覽器截圖，視窗大小為 1280×720。
2. 同時讀取最近 30 個動作的文字紀錄。
3. 以標準 Qwen 工具呼叫（tool-call）格式輸出下一步動作；點擊座標使用 0 到 1000 的尺度。

📊 **強化學習後，27B 在兩項評測都有提升**

以下數據來自 Ai2 自行執行的評測。27B 模型經強化學習（reinforcement learning，RL）後，相較監督式微調（supervised fine-tuning，SFT）：

| 評測 | SFT | RL |
|---|---:|---:|
| Online-Mind2Web | 64.8% | 75.3% |
| Odysseys 完美完成率 | 37.8% | 46.0% |

報導也引述 Ai2 的同項 Odysseys 數據：Claude Opus 4.6 的完美完成率為 44.5%。

較小模型方面，9B 在 WebVoyager 與 Online-Mind2Web 分別取得 88.5% 和 66.8%；4B 分別取得 89.1% 和 60.3%。

🧩 **三階段訓練，單次軌跡判定提供 RL 獎勵**

訓練分為三個階段，使用 32 張 NVIDIA GB300 GPU。RL 的獎勵來自對每條完整操作軌跡呼叫一次 GPT-6 Luna；Ai2 測得其判定與人類標籤的一致率為 76%，每 1,000 次判定約花費 1.2 美元。

報導指出，非同步訓練設定相較同步基準，將單步時間縮短約 3 倍。

資料方面，MolmoWebMix2 新增 33K 條軌跡和 589K 個步驟，涵蓋長尾網站、較困難的任務、跨網站工作流程及安全拒絕。釋出的資料集共有 62,271 條軌跡，其中包括原始 MolmoWebMix 經篩選的部分。

🎯 **可自行部署，也能用開放資源重新訓練**

MolmoWeb 2 採 Apache 2.0 授權，適合想檢視模型行為、重新訓練或自架網頁代理的團隊。Ai2 已測試以 vLLM 0.19.1 提供服務；報導也指出 SGLang 和 Docker Model Runner 可用。

部署規劃時需留意，27B 模型的 BF16 權重佔用 54.7 GB；這是權重大小，不代表完整服務所需的記憶體總量。評測工具位於 MolmoWeb GitHub 專案中，可作為進一步驗證的起點。

🔗 **來源**
- 標題：Ai2 Releases MolmoWeb 2: Open Visual Web Agents Trained With Reinforcement Learning RL
- 作者／機構：Michal Sutter／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/02/ai2-molmoweb-2-open-visual-web-agent/

#MolmoWeb2 #Ai2 #WebAgents #VisualAgents #ReinforcementLearning #OpenWeights #BrowserAutomation #Qwen #MachineLearning #ModelDeployment
