---
title: Google DeepMind Releases EmbeddingGemma for Biomedicine Embedding Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/18/google-deepmind-embeddinggemma-for-biomedicine-open-medical-embedding-model/
evidence_grade: B
insights:
  validation: '部署可離線，但記憶體與精度設定要先確認 模型可部署於醫院伺服器、工作站，或完全離線執行；採用本地離線部署時，敏感紀錄可留在本地。素材列出的執行環境包括
    Transformers、Sentence Transformers、vLLM、SGLang、MLX、llama.cpp GGUF 與 Ollama；裝置端建置使用
    LiteRT-LM。 以 bfloat16 執行時，素材提供的記憶體需求約為： - 僅文字：550 MB。 - 文字加影像：880 MB。 - 完整模型：1.5
    GB。 素材建議使用 bfloat16 或 float32，因為 float16 可能產生 NaN。使用 Sentence Transformers 時，可傳入
    `audio_config: None` 跳過音訊編碼器。'
  facts: Google 自評：27 項影像與臨床文字任務中勝出 26 項 以下結果由 Google 執行，並列於模型卡，屬於來源轉述的自評數據： - 與 MedSigLIP
    比較時，新模型在 27 項影像與臨床文字任務中的 26 項勝出。例外是 VinDr-Mammo 乳房密度線性探測（linear probe），新模型為 86.00，MedSigLIP
    為 87.10。 - 在以 MedGemma 2 作為生成模型的 RAG 評測中，縱向 FHIR 健康紀錄問答的準確率，從不使用檢索資料的 10.76% 提升至使用前
    5 筆檢索紀錄的 95.00%；提供所有相關紀錄時為 97.40%，作為上限參考。 - 在 PubMedQA 上，加入檢索後準確率從 54.80% 提升至
    71.
  analysis: 統一模型可簡化組合，但未必在每項任務領先 如果團隊需要同時處理素材所列的多種醫療資料，單一 checkpoint 加上離線部署選項，可能有助於減少管理多個單模態模型的負擔。不過，完整模型的記憶體需求高於僅文字配置，而
    PubMedQA 結果也顯示，醫療微調模型並非在每項檢索任務都優於基礎模型。
  limitations: 自評結果不能直接代表實際醫院表現 目前素材未提供完整評測資料切分、檢索設定及獨立第三方驗證結果，也不足以判斷模型在特定醫院資料上的效果。另外，音訊編碼器未經醫療領域調整，不能僅因
    checkpoint 包含音訊編碼器，就推定其適合醫療音訊任務。
title_zh: Google DeepMind 推出醫療多模態嵌入模型
tldr: 單一模型支援醫療多模態嵌入與離線部署，供搜尋和 RAG 使用。
evidence:
- claim: 素材指出，訓練資料涵蓋病理組織學、放射影像、乳房攝影、眼科、皮膚科、文獻、電子健康紀錄文字及單細胞轉錄體資料。依模型卡所述，約 5% 為通用領域資料，來自
    29 個經稽核的語料庫。
  excerpt: About 5% is general-domain data, drawn from 29 audited corpora per the
    model card .
- claim: '- 僅文字：550 MB。'
  excerpt: In bfloat16, memory is about 550 MB text-only, 880 MB with vision and 1.5
    GB in full.
- claim: '- 文字加影像：880 MB。'
  excerpt: In bfloat16, memory is about 550 MB text-only, 880 MB with vision and 1.5
    GB in full.
- claim: '- 完整模型：1.5 GB。'
  excerpt: In bfloat16, memory is about 550 MB text-only, 880 MB with vision and 1.5
    GB in full.
- claim: '- 在以 MedGemma 2 作為生成模型的 RAG 評測中，縱向 FHIR 健康紀錄問答的準確率，從不使用檢索資料的 10.76% 提升至使用前
    5 筆檢索紀錄的 95.00%；提供所有相關紀錄時為 97.40%，作為上限參考。'
  excerpt: ''
- claim: '- 在 PubMedQA 上，加入檢索後準確率從 54.80% 提升至 71.60%；但使用基礎模型 EmbeddingGemma 2 作為檢索器時，分數略高，為
    72.00%。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-18T21:27:11.199948'
score: 96
---

📌 Google DeepMind 推出醫療多模態嵌入模型

TL;DR：單一模型支援醫療多模態嵌入與離線部署，供搜尋和 RAG 使用。

🎣 **影像、病歷與基因資料，不一定要各用一套嵌入模型**

醫療 AI 的資料可能同時包含影像、臨床文字與單細胞基因表現。Google DeepMind 的 EmbeddingGemma for Biomedicine 嘗試將它們映射到同一個向量空間，讓開發團隊以單一 checkpoint 處理多種模態。

🧩 **一個 checkpoint，涵蓋三種編碼器**

EmbeddingGemma for Biomedicine 是開放的多模態嵌入（multimodal embedding）模型，從 EmbeddingGemma 2 微調而來，收錄於 Health AI Developer Foundations（HAI-DEF）。

模型將醫療影像、臨床文字及單細胞基因表現轉成共享向量空間中的表示，可供醫療搜尋、分類或檢索增強生成（RAG）使用。相較於分別使用多個單模態編碼器，這種設計以單一 checkpoint 提供多模態能力。

該 checkpoint 包含三個編碼器：

- **文字編碼器**：2.7 億參數，其中包含 1.3 億參數的骨幹模型與 1.4 億參數的嵌入器。
- **影像編碼器**：1.7 億參數。
- **音訊編碼器**：3 億參數，直接沿用 EmbeddingGemma 2，未針對醫療領域調整。

骨幹模型採用 24 層雙向編碼器，搭配平均池化（mean pooling）及 512 至 768 維的投影。輸出為經 L2 正規化的 768 維向量。

🤔 **醫療資料涵蓋多個領域，也保留通用資料**

素材指出，訓練資料涵蓋病理組織學、放射影像、乳房攝影、眼科、皮膚科、文獻、電子健康紀錄文字及單細胞轉錄體資料。依模型卡所述，約 5% 為通用領域資料，來自 29 個經稽核的語料庫。

素材未提供更詳細的資料切分、前處理或訓練設定，因此無法據此判斷各類資料對模型表現的影響。

🎯 **部署可離線，但記憶體與精度設定要先確認**

模型可部署於醫院伺服器、工作站，或完全離線執行；採用本地離線部署時，敏感紀錄可留在本地。素材列出的執行環境包括 Transformers、Sentence Transformers、vLLM、SGLang、MLX、llama.cpp GGUF 與 Ollama；裝置端建置使用 LiteRT-LM。

以 bfloat16 執行時，素材提供的記憶體需求約為：

- 僅文字：550 MB。
- 文字加影像：880 MB。
- 完整模型：1.5 GB。

素材建議使用 bfloat16 或 float32，因為 float16 可能產生 NaN。使用 Sentence Transformers 時，可傳入 `audio_config: None` 跳過音訊編碼器。模型權重提供於 Hugging Face、Kaggle 及 Gemini 平臺的 Model Garden，其中 Hugging Face 權重設有存取限制；快速入門與微調 notebook 則提供於 GitHub。

📊 **Google 自評：27 項影像與臨床文字任務中勝出 26 項**

以下結果由 Google 執行，並列於模型卡，屬於來源轉述的自評數據：

- 與 MedSigLIP 比較時，新模型在 27 項影像與臨床文字任務中的 26 項勝出。例外是 VinDr-Mammo 乳房密度線性探測（linear probe），新模型為 86.00，MedSigLIP 為 87.10。
- 在以 MedGemma 2 作為生成模型的 RAG 評測中，縱向 FHIR 健康紀錄問答的準確率，從不使用檢索資料的 10.76% 提升至使用前 5 筆檢索紀錄的 95.00%；提供所有相關紀錄時為 97.40%，作為上限參考。
- 在 PubMedQA 上，加入檢索後準確率從 54.80% 提升至 71.60%；但使用基礎模型 EmbeddingGemma 2 作為檢索器時，分數略高，為 72.00%。

💡 **統一模型可簡化組合，但未必在每項任務領先**

如果團隊需要同時處理素材所列的多種醫療資料，單一 checkpoint 加上離線部署選項，可能有助於減少管理多個單模態模型的負擔。不過，完整模型的記憶體需求高於僅文字配置，而 PubMedQA 結果也顯示，醫療微調模型並非在每項檢索任務都優於基礎模型。

⚠️ **自評結果不能直接代表實際醫院表現**

目前素材未提供完整評測資料切分、檢索設定及獨立第三方驗證結果，也不足以判斷模型在特定醫院資料上的效果。另外，音訊編碼器未經醫療領域調整，不能僅因 checkpoint 包含音訊編碼器，就推定其適合醫療音訊任務。

🎯 **建議以既有檢索流程做最小比較**

導入前可在目標資料與任務上，比較新模型和團隊現有的編碼器；控制相同的資料集、檢索筆數與生成模型，再依任務衡量檢索及最終回答表現，同時記錄記憶體需求。這是建議的驗證方式，不代表上述測試已經執行。

🔗 **來源**
- 標題：Google DeepMind Releases EmbeddingGemma for Biomedicine Embedding Model
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/18/google-deepmind-embeddinggemma-for-biomedicine-open-medical-embedding-model/

#GoogleDeepMind #EmbeddingGemma #MedicalAI #MultimodalAI #Embeddings #RAG #ClinicalNLP #MedicalImaging #SingleCell #OfflineAI
