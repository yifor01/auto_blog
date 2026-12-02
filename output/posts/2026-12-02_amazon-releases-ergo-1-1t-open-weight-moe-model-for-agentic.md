---
title: 'Amazon Releases Ergo: 1.1T Open-Weight MoE Model for Agentic Coding'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:50:08.516914'
score: 99
---

📌 Amazon Ergo 開放權重編碼模型

TL;DR：Amazon 開放 Ergo 權重，支援編碼代理與自架部署，但硬體需求高。

🎣 **開放權重，不代表部署門檻低**

Amazon 推出的 Ergo 讓開發者能下載、微調並自架大型編碼模型；但即使採用預設權重格式，素材列出的最小部署配置仍需要 4 張 GB300 GPU。

這款模型的另一個看點是長時間運行的編碼與代理工作流程（agentic workflows）。不過，評估效能時也要留意：部分比較數據由 Amazon 自行測量，公開基準測試的結果則有勝有負。

🧩 **每個 token 啟用 55B 參數，支援百萬 token 上下文**

Ergo 是 Amazon Frontier Model Research（FMR）推出的純文字模型，採用混合專家（Mixture of Experts，MoE）Transformer 架構，總參數量為 1.1 兆，每個 token 啟用 550 億參數。

每個 MoE 層包含 256 個可路由的專家，每個 token 啟用其中 8 個，另有 1 個共享專家。模型支援 100 萬 token 的上下文視窗，以及最多 128K 輸出 token。

Ergo 回答前一定會推理。在 Amazon Bedrock 上，開發者可將 `reasoning_effort` 設為 low 到 max；設為 `none` 會回傳錯誤。

📊 **廠商數據顯示優勢，公開基準結果則不一致**

Amazon 表示，Ergo 在其報告的 7 項編碼基準測試中，於**美國開放權重模型**之間排名第一。這個限定範圍很重要：若與所有開放權重模型比較，Moonshot 的 Kimi K3.1 Pro 在 DeepSWE、Terminal-Bench 4.0 和 ProgramBench 上勝過 Ergo。

Amazon 也報告，在保留未參與訓練的程式碼上，Ergo 基礎模型達到每位元組 0.1559 nats，Kimi K3.1 Pro 則為 0.1564。此外，Amazon 估計 Ergo 在該類資料上的運算效率為 Kimi K2 Base 的 19.6 倍。這兩項均為 Amazon 自行測量。

在 AI SWE 任務中，Amazon 報告 Ergo 平均耗時 14.3 分鐘、成本 1.41 美元；Kimi K3.1 Pro 分別為 21.7 分鐘、1.58 美元。報導也指出，不同供應商的模型卡所列基準分數與 Amazon 表格不同，因此比較時應留意數據來源。

⚠️ **自架至少需 4 張 GB300，權重格式會影響配置**

Ergo 提供三種權重格式：預設的 MXFP4、MXFP8 和 BF16。根據 SGLang 的部署指南：

- **MXFP4**：最小配置為 4 張 GB300。
- **MXFP8**：需要 8 張 Blackwell GPU。
- **BF16**：需要 16 張 GPU。

自架可使用 vLLM、SGLang、Transformers 或 Docker Model Runner；Amazon SageMaker AI 則支援微調與託管。模型權重發布於 Hugging Face，並採商用授權。

💡 **Bedrock 提供託管推論與不同吞吐選項**

在 Bedrock 上，Ergo 使用 Trainium3，輸出速度超過每秒 400 token。全球定價為每百萬 token：輸入 1 美元、快取輸入 0.03 美元、輸出 3 美元。Bedrock 套用零資料保留。

使用 Trainium3SR 的 Turbo 模式約可達每秒 2,200 token，目前處於有限預覽階段。Ergo 也可搭配 Claude Code、Codex、OpenCode 和 Kiro 使用。

🎯 **先比較部署成本，再評估編碼表現**

若團隊需要可微調、自行託管的編碼模型，Ergo 值得列入評估；但自架前應先確認權重格式與 GPU 配置是否符合預算。若採用 Bedrock，則可依輸入、快取輸入與輸出 token 定價估算成本，並注意無法關閉推理。

🔗 **來源**
- 標題：Amazon Releases Ergo: 1.1T Open-Weight MoE Model for Agentic Coding
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/01/amazon-ergo-open-weight-coding-model/

#AmazonErgo #OpenWeight #MoE #AgenticCoding #LLM #SelfHosting #ModelInference #FineTuning #AmazonBedrock #SoftwareEngineering
