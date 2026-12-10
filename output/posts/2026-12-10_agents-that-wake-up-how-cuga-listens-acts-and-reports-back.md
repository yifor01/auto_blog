---
title: 'Agents That Wake Up: How CUGA Listens, Acts and Reports Back'
source: HuggingFace Blog
url: https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up
model: gpt-6.1-terra
generated_at: '2026-12-10T07:10:07.669351'
score: 78
---

📌 IBM CUGA 讓 Agent 主動監控與回報

TL;DR：CUGA 以事件啟動 Agent，將監控結果送回團隊聊天工具。

🎣 **不必等人提問，Agent 也能開始工作**

多數聊天式 Agent 要等使用者輸入訊息才會回應。但團隊有些工作需要的是定期查看變化，再把值得注意的資訊送到大家正在使用的地方。

IBM 的 CUGA 以 GitHub Watcher 示範這種模式：Agent 監控儲存庫，在指定時間發布摘要，也能回應 GitHub 事件，將結果送到 Discord。

🤔 **從提示詞改為事件啟動**

CUGA 全名為 Configurable Generalist Agent，是 IBM 的開源 Agent harness，能規劃工作、執行工具與程式碼，並檢查各個步驟。文章介紹的事件與聊天通道功能，讓它不只在聊天視窗等待指令：

- **排程（CRON）**：依指定時間啟動 Agent。
- **推送（PUSH）**：由其他系統的變化觸發，支援 42 種內建觸發器或 webhook。
- **輪詢（POLL）**：定期檢查工具是否偵測到變化。
- **聊天通道（channels）**：讓 Agent 在提問所在的對話串回答，支援 Discord、Slack、WhatsApp、Telegram 和 CUGA 網頁聊天。

範例中的 GitHub Watcher 只有 GitHub 唯讀權限，不會留言、加上標籤或合併程式碼。

🧩 **排程、推送與輪詢分別處理不同訊號**

GitHub Watcher 監控 CUGA 的 GitHub 儲存庫，並在 Discord 的不同頻道提供資訊：

1. **每日摘要**：每天 09:00 由排程啟動，在 `#cuga-news` 發布報告。
2. **即時事件**：GitHub 傳送 webhook，例如有人替儲存庫加星後，Agent 約一分鐘內發布一行通知。
3. **定期檢查**：每 30 分鐘輪詢一次；沒有變化時不發訊息。文章中的一次檢查花費 1.5 秒，且不需呼叫 LLM。
4. **人工提問**：維護者可在 `#ask-cuga` 詢問儲存庫問題。Bot 先回覆「On it」，稍後在同一對話串給出答案。

文章列出的提問範例包括摘要 PR、查詢 CI 失敗原因，以及比較最近兩個版本。

💡 **事件服務決定何時執行，Agent 決定說什麼**

這套設計將事件與通道放在 CUGA 核心之外，分成各自獨立的服務：

- **事件服務（events service）**：接收事件、驗證事件真實性，找到對應的自動化；也負責排程、檢查、記錄已發布內容，並讓 GitHub token 等機密不暴露給 Agent。此服務本身不呼叫模型。
- **CUGA 核心**：由主管 Agent（supervisor）根據訊息開頭，將執行工作交給一個子 Agent。子 Agent 撰寫簡短的 Python 程式碼來呼叫工具。

在範例中，回答聊天問題的子 Agent 使用唯讀 GitHub MCP 伺服器；處理推送事件的子 Agent 直接將事件整理成一行通知；每日報告則透過工具取得以程式碼計算的活動數量。輪詢會先直接呼叫工具檢查變化，決定是否需要後續處理。

**事件服務負責何時啟動及結果送往何處，Agent 負責決定內容。** 文章指出，兩層可以分開調整；事件與通道服務也能用在非 CUGA 建構的 Agent 前方。

⚠️ **示範使用個人唯讀 Token，企業部署需調整身分**

文章的示範使用單一使用者的 GitHub 唯讀 token，因此 Agent 只能看到該使用者可見的內容，token 過期後也會停止運作。文章提出的企業做法則是使用組織擁有的 GitHub App、唯讀權限與一小時有效的 token。

兩種設定都由管理員透過 YAML 啟動自動化，並在 CUGA Studio 監看每次執行是已發布、沒有變化或失敗。使用者不能從聊天中啟動團隊自動化。

🎯 **先將監控、判斷與通知分開設計**

這個範例的實務重點，是讓檢查工具先篩選變化，再視需要啟動 Agent 產生內容。對團隊而言，可以先從唯讀監控與固定通知管道著手，再依需求調整排程、觸發條件及聊天目的地。

想動手嘗試的讀者可安裝 CUGA：

```bash
pip install cuga
```

文章也指出，GitHub Watcher 的執行說明位於 `cuga-apps` 的 `build/github_demo/README.md`，包含 Agent、工具、自動化與測試的說明。

🔗 **來源**
- 標題：Agents That Wake Up: How CUGA Listens, Acts and Reports Back
- 作者／機構：Anupama Murthi、Jim Laredo、Sami Marreed／IBM Research
- 連結：https://huggingface.co/blog/ibm-research/cuga-agents-that-wake-up

#CUGA #AIAgents #AgentAutomation #EventDriven #GitHub #Webhooks #Polling #MCP #Discord #EnterpriseAI
