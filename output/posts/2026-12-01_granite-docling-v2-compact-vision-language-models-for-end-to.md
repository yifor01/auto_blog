---
title: 'Granite Docling V2: Compact Vision-Language Models for End-to-End Document
  Conversion'
source: HuggingFace Blog
url: https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models
model: gpt-6.1-terra
generated_at: '2026-12-01T07:58:38.272012'
score: 90
---

📌 IBM 文件轉換模型兼顧速度與版面

TL;DR：Granite Docling V2 用開放模型將頁面轉為結構化文件，支援搜尋與 RAG。

🎣 文件轉換不只是辨識文字。表格、公式、圖片與閱讀順序同樣承載資訊，一旦攤平成純文字，這些結構就可能流失。

IBM Docling 團隊推出的 Granite Docling V2，試圖用單一模型讀取整頁，並一步產生保留結構的文件。

🧩 **兩個模型分別側重精確度與速度**

Granite Docling V2 包含兩個開放的視覺語言模型（vision-language model）：

- **2B**：作者表示，這是系列中精確度最高的模型，在十項文件轉換基準測試中表現最佳。它可處理密集頁面、小字、複雜表格與公式，涵蓋科學論文、財務報告、表單、報紙和簡報等文件。
- **500M**：作者表示其精確度接近 2B，並在單張 GPU 上達到每秒 18.49 頁。它只針對密集頁面、小字等需要的情況進行更仔細的處理，以維持其他頁面的速度。

作者也指出，500M 的速度快於前一代 Granite Docling 258M。不過，提供的內容沒有列出各項基準的分數或詳細測試設定。

🧩 **DocLang 保留元素類型、位置與閱讀順序**

兩個模型都輸出 DocLang，一種開放文件格式。標題、段落、表格、公式和圖片會保留各自的類型、頁面位置與閱讀順序，而非被攤平成純文字。

搭配 Docling，輸出可轉換成 Markdown、HTML 或 JSON，供搜尋、RAG 與代理系統使用。使用者也可要求只擷取頁面的特定部分，例如表格、公式或文字。

💡 **開放模型可搭配多種執行工具**

兩個模型採 Apache 2.0 授權，可使用 Hugging Face Transformers、vLLM、Apple 晶片上的 MLX-VLM，以及 Docling 執行。

此外，文章提到 2B Flash 與 500M Flash 版本，並宣稱它們在 Docling for IBM watsonx 和 Docling for IBM watsonx Software 中，能以相同精確度提供更快的速度。

🎯 **選型時先確認文件複雜度與處理需求**

如果文件包含密集版面、複雜表格或公式，可先評估偏重精確度的 2B；若重點是大量文件的處理速度，則可考慮 500M。每秒 18.49 頁是作者提供的單張 GPU 數據，實際選型仍需留意素材未說明測試所用的 GPU 與詳細條件。

🔗 **來源**
- 標題：Granite Docling V2: Compact Vision-Language Models for End-to-End Document Conversion
- 作者／機構：Ahmed Nassar、Peter Staar、Madison Lee／HuggingFace
- 連結：https://huggingface.co/blog/ibm-granite/granite-docling-v2-compact-vision-language-models

#GraniteDocling #Docling #VisionLanguageModel #DocumentConversion #DocumentAI #DocLang #RAG #OpenSource #DocumentParsing #MachineLearning
