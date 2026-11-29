---
title: 'Ant Group Releases LingSante-3.1-flash: An Open-Weight MoE Model with 560B
  Total Parameters and 25B Activations per Token'
source: MarkTechPost
url: https://www.marktechpost.com/2026/11/28/ant-group-lingsante-3-1-flash-open-source-medical-ai/
model: gpt-6.1-terra
generated_at: '2026-11-29T23:11:56.275253'
score: 92
---

📌 螞蟻集團開放醫療模型權重

TL;DR：LingSante 開放醫療 MoE 權重，讓工程師可自行部署與評估。

一個有 5600 億參數的醫療模型，每個 token 實際啟用的參數卻是 250 億。螞蟻集團新釋出的 LingSante-3.1-flash 採用混合專家架構，並支援 100 萬 token 的上下文。

對工程師來說，重點不只是模型規模：它以開放權重與 MIT 授權提供，也針對醫療推理、搜尋與工具使用進行訓練。

🧩 **混合線性 MoE 支援長上下文**

LingSante-3.1-flash 建立在 Ling-3.1-flash 基礎模型之上，定位為醫療深度推理模型，目標包括複雜病例分析與專業醫療代理（agent）。

模型卡描述其架構為混合線性混合專家模型（hybrid-linear mixture of experts，MoE）：總參數量為 5600 億，每個 token 啟用 250 億參數。報導指出，以線性注意力為主的注意力架構，讓模型在這個規模下能實際支援 100 萬 token 上下文。

訓練過程則涵蓋：

- **預訓練、中期訓練與監督式微調（SFT）**：混合使用醫療與通用資料。
- **後訓練**：透過強化學習（RL）訓練醫療推理、工具使用、搜尋與專業行為。
- **最後階段**：採用多教師、同策略蒸餾（multi-teacher on-policy distillation）。

📊 **InclusionMed 排名開放模型第一，但非全場第一**

模型卡報告 LingSante-3.1-flash 在 InclusionMed Index 的整體分數為 45.064，在 23 個配置中排名第五；前四名均為閉源模型。因此，報導將它稱為該評估中表現最佳的開放模型。

這些分數由螞蟻集團測量並發布於模型卡。排名可作為比較依據，但素材未提供評估細節，也未說明臨床實際成效。

💡 **LingSante 也涵蓋風險預測與即時諮詢**

LingSante 是健康應用程式 Afu 背後的模型家族。根據螞蟻集團官方發布，Afu 有 1.5 億名使用者，每日處理近 2000 萬次健康諮詢。

報導指出，團隊先開放兩個模型，並承諾分階段釋出更多權重；另外提及三個尚未開放的模型：用於疾病風險預測的 LingSante-Pulse、篩查醫療安全與合規風險的 LingSante-MedGuard，以及已用於 Afu 即時影片諮詢的 LingSante-Live。

🎯 **可自行部署，但仍需評估醫療場景**

工程師可從開放權重著手評估醫療推理、搜尋與工具使用能力。報導也提到 MXFP4 檢查點可降低記憶體需求，但未提供具體部署規格。

InclusionMed 排名不等同於已證實的臨床成效；若要用於醫療場景，仍須針對實際任務評估模型表現與安全性。

🔗 **來源**
- 標題：Ant Group Releases LingSante-3.1-flash: An Open-Weight MoE Model with 560B Total Parameters and 25B Activations per Token
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/11/28/ant-group-lingsante-3-1-flash-open-source-medical-ai/

原文為贊助文章。

#MedicalAI #LingSante #AntGroup #OpenWeights #MoE #ClinicalReasoning #LongContext #AIModels #ModelDeployment #InclusionMed
