---
title: Mistral AI Releases Mistral Multimodal Embed, a 1.2B Open Embedder
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/01/mistral-ai-releases-mistral-multimodal-embed-clipstral/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:49:03.009417'
score: 101
---

📌 Mistral 開放跨模態嵌入模型

TL;DR：Clipstral 將文字、圖片與影片映射到同一向量空間，方便建構跨模態搜尋。

🎣 **搜尋影片，不一定要另建一套嵌入模型**

Mistral AI 推出的 Mistral Multimodal Embed，代號 Clipstral，讓文字、圖片和影片進入同一個向量空間。開發者可以用同一套模型處理跨模態搜尋，也能應用在零樣本分類與去重。

🧩 **三種輸入都轉成 1,024 維向量**

Clipstral 是一個 12.4 億參數的開放權重雙編碼器（dual-encoder）嵌入模型，支援圖片、影片與多語言文字。每筆輸入都會被轉成經 L2 正規化的 1,024 維向量。

由於向量已正規化，兩個向量的內積等同於餘弦相似度（cosine similarity）。因此，文字找圖片、文字找影片等任務，可透過向量相似度與最近鄰搜尋處理。

圖片與文字說明不會被聯合編碼；若要結合兩者，則可將各自的嵌入向量取平均，進行後期融合（late fusion）。

💡 **先對齊圖文，再加入影片訓練**

模型訓練分為兩個對比學習（contrastive learning）階段：

1. 以圖文配對資料訓練視覺與文字編碼器。
2. 在影片階段對齊時空編碼器，接著使用混合圖片與影片資料進行微調。

Mistral 團隊表示，加入影片訓練後，圖片分數不降反升。在計算量相同的消融比較中，聯合處理影像區塊 token 的設計，在影片檢索得到 62.9 分；逐影格版本則為 60.7 分。

📊 **多語言檢索有明顯差距，8B 參考模型仍領先檢索**

Mistral 測試了 37 個零樣本基準，涵蓋圖片與影片的檢索、分類，並比較 13 個最多 40 億參數的開放權重編碼器，另以 Qwen3-VL-Embedding-8B 作為參考。每個模型取四種解析度與三種轉換設定中的最佳分數。

以下數據皆由 Mistral 回報：

- 在涵蓋 36 種語言的 XM3600 檢索測試中，Clipstral 的 R@1 為 59.7，報告列出的 PE-Core-G 為 14.8；Clipstral 的英文分數為 57.8。
- Qwen 的 8B 參考模型仍領先檢索，圖片與影片分數分別為 82.7、66.2。
- 在測試解析度範圍內，Clipstral 的影片 R@1 介於 62.9 至 63.8。

⚠️ **部署規格已公開，價格與顯示記憶體需求尚未公布**

模型權重採 Apache 2.0 授權，並提供推論程式碼與技術報告。Mistral 表示，Clipstral 可在單張 NVIDIA H100 或 H200 GPU 上執行，也可部署於本地或虛擬私有雲（VPC）。

模型曾以 CPU 的 float32 及 NVIDIA GPU 的 bfloat16 測試，支援 transformers 4.57 至 5.23，載入時需設定 `trust_remote_code=True`。目前素材未提供價格、API 模型 ID 或 GPU 記憶體需求。

🎯 **從文字找圖或影片的流程開始評估**

模型提供 `get_text_features`、`get_image_features` 和 `get_video_features`，可分別產生各模態的嵌入向量，作為搜尋與去重流程的基礎。

預設圖片前處理會將長邊縮放至 448 像素並維持長寬比；影片則使用 16 個影格、224 像素。若要評估特定領域的檢索效果，Mistral 也提供透過 Mistral Forge 進行微調的方式。

🔗 **來源**
- 標題：Mistral AI Releases Mistral Multimodal Embed, a 1.2B Open Embedder
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/01/mistral-ai-releases-mistral-multimodal-embed-clipstral/

#MistralAI #Clipstral #MultimodalAI #Embeddings #SemanticSearch #VideoRetrieval #ImageRetrieval #ContrastiveLearning #OpenWeights #ZeroShotLearning
