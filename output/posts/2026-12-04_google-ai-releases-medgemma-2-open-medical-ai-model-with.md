---
title: 'Google AI Releases MedGemma 2: Open Medical AI Model With Tool Calling'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/04/google-medgemma-2-open-medical-model/
model: gpt-6.1-terra
generated_at: '2026-12-05T00:12:21.336809'
score: 99
---

📌 Google MedGemma 2 支援醫療工具呼叫

TL;DR：Google 開放醫療模型家族，讓開發者探索多模態與工具呼叫工作流程。

🎣 醫療 AI 不一定只要回答問題：查詢病歷、執行評分程式碼，以及提供有來源依據的答案，都可能成為同一個工作流程的一部分。

Google 推出的 MedGemma 2 正朝這個方向發展。這個建立在 Gemma 4 之上的開放醫療模型家族，可讀取臨床文字、影像與紀錄，也能呼叫工具。

🧩 **伺服器與裝置端採用不同模型設計**

MedGemma 2 提供兩種規模，分別面向伺服器及手機、筆記型電腦：

- **26B 模型**：沿用 Gemma 4 26B A4B 的混合專家（Mixture-of-Experts，MoE）設計。模型卡列出總參數 25.2B、每個 token 啟用 3.8B；共有 30 層、128 個路由專家，每次啟用 8 個，另有 1 個共享專家。
- **E4B 模型**：採用密集式模型設計，包含各層嵌入（embedding）時約有 8B 參數，有效參數為 4.5B，並加入約 300M 參數的音訊編碼器。

26B 模型使用約 550M 參數的視覺編碼器處理影像、3D 體積資料與影片。涵蓋的醫療影像類型包括放射影像、組織病理、皮膚科與眼科影像。

只有 E4B 接受醫療口述音訊，取樣率為 16 kHz，長度最長 30 秒；兩種模型的輸出都僅限文字。

🤔 **從醫療問答延伸到工具工作流程**

MedGemma 2 的重點不只是回答醫療問題，還包括代理式工具使用（agentic tool use）。報導列出的應用方向包括查詢 FHIR 病歷紀錄、使用依照臨床指引撰寫的評分程式碼，以及產生附有來源依據的答案。

這讓開發者能探索把模型放進需要查詢與計算的流程，而不只把它當作文字問答介面。

📊 **工具使用與病歷問答指標由 Google 自行回報**

以下數值來自模型卡評估，由 Google 自行回報，且均啟用思考模式（thinking mode）：

| 評估項目 | MedGemma 2 26B | MedGemma 2 E4B | 比較結果 |
|---|---:|---:|---|
| MedAgentBench | 86.3 | 53.3 | Gemma 4 26B：81.3；Gemma 4 E4B：48.7 |
| MedCalc-Bench Verified | 72.8 | 59.1 | Gemma 4 26B：66.2；Gemma 4 E4B：37.9 |
| MedQA，四選一 | 未列出 | 82.3 | MedGemma 1.5 4B：69.1；Gemma 4 E4B：74.0 |
| EHRQA over FHIR | 未列出 | 95.6 | MedGemma 1.5 4B：38.0 |

影像評估方面，26B 在 MIMIC-CXR 的 macro F1 為 89.8；在 Chest ImaGenome 解剖部位框選的 IoU 為 54.2，對照的 Gemma 4 26B 為 34.1。Google 內部的 Grounded Clinical QA 資料集則列出 26B 分數為 95.6。

⚠️ **開放權重不代表沿用 Gemma 4 授權**

模型權重放在 Hugging Face，但使用的是 HAI-DEF 使用條款，而非 Gemma 4 的 Apache 2.0 授權。評估結果則是模型卡中的自行回報數據，閱讀時應留意其評估條件。

🎯 **部署前先選模型規模，再確認授權**

若要評估整合，開發者可先依部署位置與輸入需求選擇模型：伺服器端可考慮 26B，手機或筆記型電腦則可評估 E4B；需要處理醫療口述音訊時，素材中只有 E4B 支援。

報導列出的執行環境包括 Transformers、vLLM、LiteRT-LM、llama.cpp、Ollama、Unsloth 與 MLX。26B 模型的 ggml-org Q4_K_M GGUF 檔案大小為 17.5 GB；Google Cloud 使用者也可透過 Model Garden 部署。

🔗 **來源**
- 標題：Google AI Releases MedGemma 2: Open Medical AI Model With Tool Calling
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/04/google-medgemma-2-open-medical-model/

#MedGemma #GoogleAI #MedicalAI #MultimodalAI #ToolCalling #FHIR #MachineLearning #OpenModels #MedicalImaging #AgenticAI
