---
title: Introducing EmbeddingGemma for Biomedicine
source: Google AI Blog
url: https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/
evidence_grade: B
insights:
  validation: 本地部署可保留資料，但仍須選擇合適的執行方式 Google 表示，模型可在本地工作站、醫院伺服器、完全離線的環境或雲端執行；透過 LiteRT-LM
    壓縮的裝置端版本，模型大小可從低於 200 MB 起。 模型以 HAI-DEF 使用條款提供，並支援 Hugging Face Transformers、Sentence
    Transformers、LiteRT-LM、vLLM 等工具。素材也提到提供文件、程式碼範例與微調教學，但未列出安裝指令或最小程式範例。 建議用本地資料比較檢索品質與資源需求
    導入前，建議先選定一項實際任務，例如以臨床文字搜尋相關影像或指引段落，固定查詢、資料集與評估方式，比較不同嵌入維度下的檢索品質、索引大小與部署資源需求。
  facts: Google 宣稱在多數生醫基準領先，RAG 測試也有提升 以下數據均由 Google 提供；摘要未列出各項基準的完整指標與評估流程： - 生醫基準：模型在模型卡列出的
    33 項主要生醫基準中，有 32 項優於比較基準。 - 影像與臨床文字：在 27 項任務中，有 26 項超過 MedSigLIP；Google 表示後者的啟用影像與文字參數規模接近本模型的兩倍。
    - 單細胞資料：在 6 項單細胞線性探針基準中，均領先 scFoundation、Geneformer 等專用模型。 - RAG：模型卡中的 10 項臨床與多模態
    RAG 基準，搭配 EmbeddingGemma for Biomedicine 檢索時，MedGemma 2 26B A4B 的表現均優於不使用檢索。
  analysis: 共同嵌入空間適合跨模態檢索，本地部署則取決於工作負載 若團隊需要在同一套檢索流程中處理臨床文字與醫療影像，這個模型的共同嵌入空間值得評估；若資料必須留在組織環境內，本地或離線執行也是其設計重點。
    不過，部署時仍需在模型載入範圍、向量維度與檢索品質之間做選擇。縮短向量可節省索引空間，但是否能接受品質變化，仍取決於實際任務。
  limitations: 基準結果與示範不等於臨床適用證據 摘要未提供完整評估流程、各基準的逐項數值，或向量截短後的具體品質損失。95.0% 的問答結果也來自
    Google 的合成縱向健康紀錄基準，不能直接推論為真實臨床環境中的表現。 Google 另表示，展示用途的應用程式不代表已完成或獲核准的產品。
title_zh: Google 推出生醫多模態嵌入模型
tldr: Google 推出生醫嵌入模型，讓工程師可在本地整合醫療影像、文字與單細胞資料。
evidence:
- claim: '- 僅文字：2.7 億參數，模型權重約佔 550 MB 記憶體。'
  excerpt: 'Built for local and private deployments: With roughly 550 MB of model
    weight memory for text only and 880 MB for text and images, and compressed on-device
    versions starting under 200 MB via LiteRT-LM , the model is compact enough to
    embed, index, and search inside a hospital network, workstation, or smartphone
    without sending patient data to external servers.'
- claim: '- 文字與影像：4.4 億參數，模型權重約佔 880 MB 記憶體。'
  excerpt: 'Built for local and private deployments: With roughly 550 MB of model
    weight memory for text only and 880 MB for text and images, and compressed on-device
    versions starting under 200 MB via LiteRT-LM , the model is compact enough to
    embed, index, and search inside a hospital network, workstation, or smartphone
    without sending patient data to external servers.'
- claim: 此外，模型使用 Matryoshka Representation Learning，讓開發者可將嵌入向量從 768 維截短至 512 或 256
    維。Google 表示，這最多可將向量索引儲存量降低 3 倍，且品質損失很小；素材未提供截短後各任務的具體品質數據。
  excerpt: Using Matryoshka Representation Learning , developers can also truncate
    embeddings from 768 down to 512 or 256 dimensions, cutting vector index storage
    by up to 3x with minimal quality loss.
- claim: Google 表示，模型可在本地工作站、醫院伺服器、完全離線的環境或雲端執行；透過 LiteRT-LM 壓縮的裝置端版本，模型大小可從低於 200
    MB 起。
  excerpt: 'Built for local and private deployments: With roughly 550 MB of model
    weight memory for text only and 880 MB for text and images, and compressed on-device
    versions starting under 200 MB via LiteRT-LM , the model is compact enough to
    embed, index, and search inside a hospital network, workstation, or smartphone
    without sending patient data to external servers.'
- claim: '- RAG：模型卡中的 10 項臨床與多模態 RAG 基準，搭配 EmbeddingGemma for Biomedicine 檢索時，MedGemma
    2 26B A4B 的表現均優於不使用檢索。'
  excerpt: Across all 10 clinical and multimodal RAG benchmarks in the model card,
    retrieving with EmbeddingGemma for Biomedicine improved MedGemma 2 26B A4B over
    no retrieval.
- claim: '- 合成病歷問答：使用模型檢索出的前 5 筆紀錄時，MedGemma 2 準確率為 95.0%；直接提供所有相關紀錄時為 97.4%。'
  excerpt: On our synthetic longitudinal health-record question-answering benchmark,
    MedGemma 2 reached 95.0% accuracy using only the top five records retrieved by
    EmbeddingGemma for Biomedicine, approaching the 97.4% upper bound achieved when
    providing all relevant records directly.
- claim: 摘要未提供完整評估流程、各基準的逐項數值，或向量截短後的具體品質損失。95.0% 的問答結果也來自 Google 的合成縱向健康紀錄基準，不能直接推論為真實臨床環境中的表現。
  excerpt: On our synthetic longitudinal health-record question-answering benchmark,
    MedGemma 2 reached 95.0% accuracy using only the top five records retrieved by
    EmbeddingGemma for Biomedicine, approaching the 97.4% upper bound achieved when
    providing all relevant records directly.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:26:22.941268'
pinned: true
---

📌 Google 推出生醫多模態嵌入模型

TL;DR：Google 推出生醫嵌入模型，讓工程師可在本地整合醫療影像、文字與單細胞資料。

🎣 醫療資料可能同時存在於影像、臨床紀錄和基因表現資料中；要搜尋它們，還得考慮敏感資料能否離開院內環境。

Google 的做法是將這些不同模態映射到共同的嵌入空間，讓開發者在自己的基礎設施上建立搜尋與檢索應用。

🧩 **三種生醫資料共用一個嵌入空間**

EmbeddingGemma for Biomedicine 是 Google 推出的開放、輕量多模態嵌入模型，針對健康 AI 開發者與研究者設計。它基於 Gemma 4 架構，將 EmbeddingGemma 2 的精簡裝置端多模態架構帶入生物醫學領域。

模型可將醫療影像、臨床文字及單細胞基因表現資料映射到共同的 768 維嵌入空間，支援搜尋、檢索、分類與分群。相較於主要以網路文字和日常照片訓練的通用嵌入模型，Google 的切入點是讓模型處理醫學影像、醫學術語與臨床縮寫等生醫資料。

開發者也可搭配 MedGemma 2 建立本地端檢索增強生成（retrieval-augmented generation，RAG）流程：先從本地多模態資料中檢索相關內容，再提供給模型作為後續推論的依據。

🧩 **依工作負載載入編碼器，並縮減向量維度**

Google 表示，模型採模組化設計，可依需求載入編碼器：

- **僅文字**：2.7 億參數，模型權重約佔 550 MB 記憶體。
- **文字與影像**：4.4 億參數，模型權重約佔 880 MB 記憶體。
- **統一檢查點**：共 7.4 億參數，保留 EmbeddingGemma 2 的 3 億參數音訊編碼器，以維持工具相容性。

模型的脈絡視窗為 8,192 tokens。Google 表示，它能單次嵌入一份完整放射科報告、多資源 FHIR 病患摘要、一個臨床指引章節，或四視角篩檢乳房攝影資料。

此外，模型使用 Matryoshka Representation Learning，讓開發者可將嵌入向量從 768 維截短至 512 或 256 維。Google 表示，這最多可將向量索引儲存量降低 3 倍，且品質損失很小；素材未提供截短後各任務的具體品質數據。

🎯 **本地部署可保留資料，但仍須選擇合適的執行方式**

Google 表示，模型可在本地工作站、醫院伺服器、完全離線的環境或雲端執行；透過 LiteRT-LM 壓縮的裝置端版本，模型大小可從低於 200 MB 起。

模型以 HAI-DEF 使用條款提供，並支援 Hugging Face Transformers、Sentence Transformers、LiteRT-LM、vLLM 等工具。素材也提到提供文件、程式碼範例與微調教學，但未列出安裝指令或最小程式範例。

📊 **Google 宣稱在多數生醫基準領先，RAG 測試也有提升**

以下數據均由 Google 提供；摘要未列出各項基準的完整指標與評估流程：

- **生醫基準**：模型在模型卡列出的 33 項主要生醫基準中，有 32 項優於比較基準。
- **影像與臨床文字**：在 27 項任務中，有 26 項超過 MedSigLIP；Google 表示後者的啟用影像與文字參數規模接近本模型的兩倍。
- **單細胞資料**：在 6 項單細胞線性探針基準中，均領先 scFoundation、Geneformer 等專用模型。
- **RAG**：模型卡中的 10 項臨床與多模態 RAG 基準，搭配 EmbeddingGemma for Biomedicine 檢索時，MedGemma 2 26B A4B 的表現均優於不使用檢索。
- **合成病歷問答**：使用模型檢索出的前 5 筆紀錄時，MedGemma 2 準確率為 95.0%；直接提供所有相關紀錄時為 97.4%。

💡 **共同嵌入空間適合跨模態檢索，本地部署則取決於工作負載**

若團隊需要在同一套檢索流程中處理臨床文字與醫療影像，這個模型的共同嵌入空間值得評估；若資料必須留在組織環境內，本地或離線執行也是其設計重點。

不過，部署時仍需在模型載入範圍、向量維度與檢索品質之間做選擇。縮短向量可節省索引空間，但是否能接受品質變化，仍取決於實際任務。

⚠️ **基準結果與示範不等於臨床適用證據**

摘要未提供完整評估流程、各基準的逐項數值，或向量截短後的具體品質損失。95.0% 的問答結果也來自 Google 的合成縱向健康紀錄基準，不能直接推論為真實臨床環境中的表現。

Google 另表示，展示用途的應用程式不代表已完成或獲核准的產品。

🎯 **建議用本地資料比較檢索品質與資源需求**

導入前，建議先選定一項實際任務，例如以臨床文字搜尋相關影像或指引段落，固定查詢、資料集與評估方式，比較不同嵌入維度下的檢索品質、索引大小與部署資源需求。若要評估 RAG，可另比較有無檢索時的回答表現，並檢查檢索結果能否追溯至來源文件。

🔗 **來源**
- 標題：Introducing EmbeddingGemma for Biomedicine
- 作者／機構：Pranav Palleti、Shanfeng Zhang／Google
- 連結：https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/

#EmbeddingGemma #BiomedicalAI #MultimodalAI #MedicalImaging #ClinicalNLP #SingleCell #Embeddings #SemanticSearch #RAG #OnDeviceAI
