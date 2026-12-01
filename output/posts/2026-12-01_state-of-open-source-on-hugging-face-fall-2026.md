---
title: 'State of Open Source on Hugging Face: Fall 2026'
source: HuggingFace Blog
url: https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026
model: gpt-6.1-terra
generated_at: '2026-12-01T07:59:27.763531'
score: 86
---

📌 開放模型逼近前沿，科學任務仍落後

TL;DR：Hugging Face 報告顯示，開放模型在程式開發上具競爭力，但科學研究任務仍有明顯差距。

🎣 **追上封閉模型，不代表所有任務都追上了**

Hugging Face 的 2026 年秋季報告指出，部分開放模型在程式開發評測中已接近領先的專有模型，成本也更低。

但換到科學研究工作流程，差距仍然顯著。對工程師而言，選型的關鍵不只是模型是否開放，還包括任務類型、評測方式與實際成本。

📊 **程式開發任務接近前沿，成本也有差距**

報告引用 AI World 的 Composite Leaderboard 指出，依評測項目而異，領先開放模型達到可比較分數的時間，約落後專有模型兩至五個月。

在使用相同 mini-swe-agent 執行框架（harness）的 DeepSWE 九月排行榜中：

- GLM-5.3 與 Kimi K3 各解決 69% 的任務，Fable 5 為 70%，領先模型為 74%。
- GLM-5.3 平均每項任務成本為 3.99 美元，Fable 5 為 13.41 美元；前者成本約低 70%，任務解決率差一個百分點。

報告也引用其他程式與代理式任務評測，但提醒部分開發者公布的終端機測試使用不同執行框架，不能忽略測試環境差異。

⚠️ **科學研究評測仍有明顯落差**

開放模型的追趕並不平均。在涵蓋 70 項科學研究工作流程的 Terminal-Bench-Science 評測中，可下載權重的模型以 DeepSeek V4.1 Flash 1017 領先，得分為 13%；GPT-6 Astra 為 63%，多數受測開放模型低於 10%。

Hugging Face 同時指出，在部分領域專屬評測中差距較小。例如 BioMysteryBench 上，Kimi K3.1 得分為 80.6%，Claude Opus 5.5 為 89.3%。報告預期，使用科學資料進行中期訓練（midtraining）及領域專屬執行框架等做法，有助縮小差距；這仍是報告的預期，並非所有科學任務都已追上。

🤔 **開放模型受歡迎，資料集也向機器人擴張**

Hugging Face Hub 已有超過 300 萬個公開模型、100 萬個資料集與 150 萬個 Spaces。報告估計，該年前十個月新增約 200 萬個儲存庫。

模型方面，Qwen3.8-27B 發布首月獲得超過 13,000 個讚，三個月內超過 18,000 個讚。報告指出，2026 年最受喜愛的模型多數來自中國團隊；Qwen 系列也累積超過 17 萬個衍生模型。

資料方面，81% 的資料集由個人使用者上傳，19% 來自組織。機器人資料集一年成長 15 倍；按任務類別計算，其數量從 2022 年約 50 個類別中的第 40 名，升至 2026 年第 2 名，僅次於文字生成。

🎯 **選型時同時檢查任務、框架與成本**

報告顯示，開放模型已值得納入程式開發與工具使用的候選方案，但排行榜的接近程度不等於所有場景都適用。工程團隊評估時，可優先比較：

- **目標任務的完成率**，而非只看模型整體排名。
- **評測執行框架是否一致**，避免將不同環境下的分數直接視為等價。
- **每項任務成本**，而不只比較單一 token 價格。

若應用涉及科學研究，尤其需要留意領域專屬評測與完整研究工作流程之間的差異。

🔗 **來源**
- 標題：State of Open Source on Hugging Face: Fall 2026
- 作者／機構：Hugging Face
- 連結：https://huggingface.co/blog/huggingface/state-of-os-hf-fall-2026

#OpenSource #OpenModels #HuggingFace #LLM #AIModels #Benchmarks #CodingAgents #Robotics #Datasets #ScientificAI
