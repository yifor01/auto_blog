---
title: Accurate scientific data curation and citation verification with Google Antigravity
source: Google DeepMind
url: https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:46:42.765607'
score: 108
---

📌 Google DeepMind：科學文獻整理與引用查核

TL;DR：Antigravity 新增文獻整理與引用查核工具，協助研究者追蹤資料來源。

🎣 科學論文裡最有價值的測量數據，不一定出現在摘要中：它可能藏在圖表、跨頁表格或補充試算表裡。

Google DeepMind 為代理式科學工作平臺 Antigravity 推出兩項 Scientific Literature 擴充功能，嘗試把資料整理與引用查核納入可追溯的工作流程。

🤔 **文獻資料分散，人工查核耗時**

訓練與評估 ML 模型、進行統合分析或更新生物資料庫，都可能需要整合大量研究中的資料。但測量值散落在正文、圖表、PDF 表格和補充檔案中，單位與術語也不一定一致。

Google DeepMind 指出，直接使用 LLM 或臨時腳本可能只讀摘要、遺漏補充檔案，或在處理跨頁表格時漏掉資料列。逐一確認引用是否支持文中主張，也需要回頭檢查原始來源。

🧩 **Dataset Curator 將資料值連回原文位置**

Dataset Curator 用來從 PDF、圖表與補充材料中擷取並整合定量及定性資料。以分析森林人工林碳封存的文獻為例，流程如下：

1. 研究者與代理共同設計 JSON 結構，確認要擷取的測量值、單位、實驗條件及本體對應。
2. 協調代理取得開放取用全文與補充資料，或使用研究者上傳的檔案。
3. 多個子代理平行處理不同批次的論文。
4. 每筆資料同時記錄正規化後的值、原文精確字串、頁碼，以及表格、圖表或試算表儲存格座標。

整理結果會顯示在 Curated Dataset Viewer。研究者可查看持續加入的資料列與整理進度，透過對話進一步調整，或匯出 CSV、Excel 檔案。

檢視器內建確定性驗證，檢查整理項目是否與指定的來源文字或圖表相符。使用者也能點擊儲存格，直接跳到論文中以框線標示的來源位置，查看數據的上下文。

🧩 **Citation Checker 檢查書目與主張的對應**

Citation Checker 將引用查核分成兩個層次：比對書目條目與權威資料庫，以及檢查被引用文獻的文字是否在邏輯上支持文中的主張。

這項功能旨在協助作者、審稿者與讀者找出可能是幻覺產生的引用，或缺乏來源支持的歸因。摘要沒有提供這項功能的評估數據。

支援上述流程的 Paper Finder 則透過程式化的擷取流程，從開放儲存庫取得 PDF、XML、圖表與補充資料，同時遵守請求速率限制。

📊 **12 組基準中，最高平均 F1 為 0.65**

Google DeepMind 使用 12 組人工整理的基準，共 1,036 篇論文，評估代理系統重現專家整理資料集的能力。基準涵蓋自然、物理與社會科學，對定量與類別欄位計算 precision、recall 和 F1。

| 模型 | 平均 F1 | 平均每篇 API 成本 |
|---|---:|---:|
| Gemini 4 Carbon | 0.65 | 約 1.05 美元 |
| Gemini 4 Neon | 0.63 | 約 0.38 美元 |

上述成本依 2026 年 12 月 1 日公開標價計算，包含提示快取與思考 token，不包含 Antigravity 等代理執行框架的費用。這些結果顯示兩個模型在該基準上的準確度與成本取捨，不能直接視為所有文獻整理任務的表現。

🎯 **把來源查核納入資料整理流程**

對需要建立文獻資料集的團隊，這項更新的重點不只是加速擷取，而是讓每個資料值保留可回查的位置。實務上可先與代理確認目標欄位、單位與實驗條件，再利用檢視器回到原文核對，最後匯出資料。

來源比對能協助檢查擷取內容，但研究者仍可透過原文上下文判斷資料是否符合自己的研究需求。若工作重點是論文審閱，也可使用 Citation Checker 檢查書目與文中主張的對應。

🔗 **來源**
- 標題：Accurate scientific data curation and citation verification with Google Antigravity
- 作者／機構：Anoushka Mazumdar、Lindsay Willmore、Taylan Cemgil、Johannes Welbl／Google DeepMind
- 連結：https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/

#GoogleDeepMind #GoogleAntigravity #ScientificLiterature #DataCuration #CitationVerification #Provenance #AIAgents #LLM #ScientificResearch #MachineLearning
