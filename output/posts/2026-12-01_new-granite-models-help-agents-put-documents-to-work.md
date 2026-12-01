---
title: New Granite models help agents put documents to work
source: IBM Research
url: https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work?utm_medium=rss&utm_source=rss
model: gpt-6.1-terra
generated_at: '2026-12-01T07:57:46.227564'
score: 96
---

📌 IBM 推出三款文件視覺模型

TL;DR：IBM 開放三款模型，讓 AI 代理直接處理、擷取與搜尋文件頁面。

🎣 **文件資訊不只藏在文字裡**

簡報、掃描表單與財務報表中的知識，往往依賴版面、表格與圖表才能理解。傳統處理流程可能需要串接光學字元辨識（OCR）、版面分析與文件切分；其中一個階段出錯，就可能影響後續結果。

IBM 發布三款開放 Granite 模型，分別處理文件轉換、視覺資料擷取與頁面搜尋，皆採用 Apache 2.0 授權。

🧩 **Docling V2 一次轉換整頁，保留版面與閱讀順序**

Granite Docling V2 提供 500M 與 2B 兩種模型，將頁面影像一次轉換成結構化文件紀錄。輸出格式是標記語言（markup language）DocLang，每個元素都帶有類型、頁面位置與閱讀順序。

IBM 表示，DocLang 可記錄標題、段落、巢狀清單、含完整儲存格結構的表格、公式、程式碼、圖片及圖說。每個標籤與位置只佔一個 token，因此比轉換成 Markdown 或 HTML 使用更少 token，轉換速度也更快。

DocLang 頁面可無損轉換為 Markdown、HTML 或 JSON；使用者也能透過簡短的任務提示，只要求輸出表格、文字或公式。較小的 500M 模型另有密度路由器（density router），只在處理密集頁面時投入額外運算。

📊 **IBM 測試中，Docling V2 兼顧準確度與速度**

IBM 在九個基準、超過 16,000 個頁面上的測試顯示，兩種 Docling V2 模型都比其他受測文件轉換模型更準確，包括參數量最多達其 10 倍的模型。

| 模型 | 分數 | 單張 H100 處理速度 |
|---|---:|---:|
| Granite Docling V2 2B | 96.5 | 每秒 3.8 頁 |
| Granite Docling V2 500M | 94.9 | 每秒 6 頁 |

IBM 表示，這些分數來自 Docling Benchmark Explorer，基準資料均以 DocLang 重新標註。兩個模型可搭配 Hugging Face Transformers、vLLM、mlx-vlm 與 Docling 函式庫使用。

🧩 **Vision 5.0 將圖表與表單轉成符合指定結構的 JSON**

Granite Vision 5.0 4B 著重結構化視覺擷取，例如取得圖表背後的資料、複雜表格的結構，或表單中的指定欄位，並依使用者提供的結構描述（schema）回傳 JSON。

它可與 Docling 整合：Docling 偵測頁面中的圖表後，Granite Vision 可摘要圖表或擷取其中資料。

相較於 Granite Vision 4.1 4B，IBM 表示新版在圖表、表格與鍵值擷取上更準確，並支援多面板圖表，改善圖表與表格的多語言表現。這些提升來自重新設計的訓練資料，以及使用任務專屬獎勵的強化學習（reinforcement learning）階段。

在 IBM 的測試中，Vision 5.0 在圖表與表格擷取任務上優於參數量最多達其六倍的開放模型；在圖表轉 CSV 與裁切表格擷取任務上，也優於受測的前沿模型。

🧩 **Embedding Vision 直接從頁面影像建立搜尋表示**

Granite Embedding 748M Vision R2 不需要 OCR 或文件切分，就能從頁面影像建立搜尋表示。一次前向傳遞（forward pass）同時產生用於快速搜尋的單一向量，以及用於高準確度重新排序（reranking）的多個向量。

IBM 表示，該模型在八個視覺文件檢索基準上的平均 nDCG 為 0.721；受測比較模型中，所有分數更高的模型，頁面編碼速度都較慢。

在單張 H200 GPU 上，模型每秒可編碼 35.3 頁，是 IBM 測試的 21 個視覺文件檢索模型中最快者。依此速度，編碼一百萬頁約需八小時。

🎯 **依需求組合搜尋、轉換與擷取**

三款模型可各自使用，也可搭配支援文件代理的工作流程：先從頁面影像找出相關文件，再將頁面轉為結構化資料，或針對圖表與表單擷取指定內容。

對工程師而言，關鍵是區分任務需求：若要保留頁面元素與閱讀順序，可考慮 Docling V2；若要從複雜視覺內容取得符合指定結構的資料，可考慮 Vision 5.0；若要直接從頁面影像搜尋，則可評估 Embedding Vision R2。

🔗 **來源**
- 標題：New Granite models help agents put documents to work
- 作者／機構：IBM
- 連結：https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work?utm_medium=rss&utm_source=rss

#IBM #Granite #Docling #DocumentAI #MultimodalAI #VisualRetrieval #DocumentConversion #InformationExtraction #AIAgents #OpenModels
