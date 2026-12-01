---
title: Introducing Mistral Multimodal Embed
source: Mistral AI
url: https://mistral.ai/news/mistral-multimodal-embed/
model: gpt-6.1-terra
generated_at: '2026-12-01T07:55:45.693784'
pinned: true
---

📌 Mistral 多模態嵌入：看懂評估指標

TL;DR：Mistral 介紹多模態嵌入，評估時須區分檢索與分類指標。

🎣 多模態系統能找到相關內容，不代表它也能正確分類。Mistral 的評估圖表分別使用兩種指標，閱讀時不能混為一談。

📊 **檢索看第一筆結果是否正確**

檢索分數使用 recall@1（R@1），衡量第一筆結果是正確答案的頻率。分數取雙向搜尋的平均：從文字搜尋圖片或影片，以及從圖片或影片搜尋文字。

因此，這個指標關注的不只是能否找到正確內容，而是正確答案是否排在第一位。

📊 **分類看預測類別是否正確**

分類分數使用 top-1 accuracy，表示預測類別正確的圖片或影片所佔百分比。

Mistral 指出，每個分數都是多個基準測試（benchmarks）的平均。平均分數有助於概覽表現，但僅憑這份摘要，無法得知各個基準測試的結果或差異。

🎯 **比較模型時先確認任務與指標**

檢視多模態模型的評估圖表時，應先區分分數來自檢索還是分類，再確認其搜尋方向與平均方式。這份素材未提供具體分數、模型架構或基準測試名稱，因此不足以判斷模型的實際效能。

🔗 **來源**
- 標題：Introducing Mistral Multimodal Embed
- 作者／機構：Mistral
- 連結：https://mistral.ai/news/mistral-multimodal-embed/

#MistralAI #MultimodalAI #Embeddings #Retrieval #Classification #RecallAt1 #Top1Accuracy #Benchmarking #ImageSearch #VideoSearch
