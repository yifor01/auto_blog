---
title: 'Meet IBM Granite Docling V2: A Family of Open 2B and 500M Models that Converts
  Pages to DocLang'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/02/ibm-granite-docling-v2-doclang-document-conversion/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:49:36.049958'
score: 99
---

📌 IBM 文件解析模型輸出結構化頁面

TL;DR：IBM 開放兩款文件解析模型，單次處理即可輸出保留版面的 DocLang。

🎣 文件解析不只要辨識文字，還得知道標題、表格和圖片各在哪裡，以及應該按什麼順序閱讀。

IBM 的 Granite Docling V2 嘗試把這些工作交給單一模型：輸入頁面圖片，輸出包含文件結構的標記格式，讓 RAG 與 agent 開發者有機會簡化由 OCR 和版面分析工具拼接而成的流程。

🧩 **DocLang 保留元素類型、位置與閱讀順序**

Granite Docling V2 是由兩款開放權重視覺語言模型（vision-language model）組成的系列，規模分別為 2B 與 500M，均採 Apache 2.0 授權。兩款模型都能在單次推論中，將頁面圖片轉為 DocLang 結構化文件。

DocLang 是開放標記格式，可表示標題、巢狀清單、具有完整儲存格結構的表格、公式、程式碼及附有說明文字的圖片。它保留每個元素的類型、頁面位置和閱讀順序；相較之下，Markdown 與 HTML 會丟失部分版面及元素類型資訊。

報導指出，每個標籤和位置資訊各以單一 token 表示，可減少頁面所需的 token 數並加快轉換。DocLang 也能透過 `docling-core` 無損轉換為 Markdown、HTML 或 JSON。

🧩 **2B 與 500M 採取不同的視覺處理設計**

**2B 模型**結合 414M 的 SigLIP2 視覺編碼器與 1,460M 的 Granite 4.0 解碼器，兩者之間有一個 55M 的連接模組，使用 pixel shuffle 和 DeepStack。另有三個多 token 預測（multi-token prediction，MTP）頭，合計 208M 參數，僅用於推測解碼（speculative decoding）。

**500M 模型**以 Granite 4.0 350M 為基礎，加入 0.1M 參數的密度路由器（density router）。路由器會評估頁面，為每個 tile 分配 64 個視覺 token；內容密集的頁面則分配 256 個。在 OmniDocBench 的 1,649 頁中，有 428 頁、約 26% 走密集路徑。

研究團隊描述了四個訓練階段：圖文描述對齊、文件預訓練、監督式微調（supervised fine-tuning），以及使用可驗證獎勵的強化學習。

💡 **提示詞可指定整頁或特定元素轉換**

開發者可以用 `<doclang>` 要求模型轉換完整頁面，也能用任務標籤限制輸出範圍：

- `<ocr>`、`<layout>`：文字辨識與版面
- `<table>`、`<formula>`：表格與公式
- `<picture>`、`<code>`：圖片與程式碼
- `<detailed>`：詳細輸出

這些任務可以自由組合，模型只解碼指定內容；它也能處理裁切出的單一元素。

📊 **2B 的部分分項分數仍落後競爭模型**

IBM 以「1 減去正規化編輯距離」衡量內容分數，彙整範圍涵蓋 10 個基準、共 20,502 頁。報導指出，其他模型在部分測試分項仍有優勢：

| 測試分項 | Granite Docling V2 2B | 對照模型 |
|---|---:|---:|
| OmniDocBench 1.6 | 95.6 | MinerU 2.5 Pro：97.2 |
| DocLayNet v1 | 98.2 | dots.mocr：98.6 |

在單張 H100 80GB 上，2B 模型啟用 MTP 時達每秒 10.1 頁，未啟用時為 6.8 頁；500M 啟用 MTP 時達每秒 18.5 頁，高於 Granite-Docling 258M 的 12.9 頁，但低於 Nemotron 3.5 Parse 的 20.4 頁。

⚠️ **分數與吞吐量不宜直接對照公開排行榜**

上述分數與 H100 吞吐量來自 IBM 的模型卡，報導提醒這些數字不能直接與公開排行榜比較。另外，更快的「Flash」變體僅存在於 IBM watsonx 的 Docling 中，不應與一般部署選項混為一談。

🎯 **先依文件內容與部署環境選擇模型**

若工作流程需要保留表格結構、頁面位置與閱讀順序，DocLang 可作為文件解析的結構化輸出；若只需要特定元素，也可以透過任務標籤縮小輸出範圍。

報導列出的部署選項包括 `transformers>=5.23.0`、vLLM nightly 伺服器，以及 Apple silicon 上的 MLX-VLM。MLX 的 8-bit 版本約為 4 GB，bfloat16 版本約為 6 GB；選型時仍應在自己的文件與部署環境中確認效果。

🔗 **來源**
- 標題：Meet IBM Granite Docling V2: A Family of Open 2B and 500M Models that Converts Pages to DocLang
- 作者／機構：Michal Sutter
- 連結：https://www.marktechpost.com/2026/12/02/ibm-granite-docling-v2-doclang-document-conversion/

#IBM #GraniteDocling #DocLang #DocumentAI #VisionLanguageModels #OCR #DocumentParsing #RAG #OpenModels #MachineLearning
