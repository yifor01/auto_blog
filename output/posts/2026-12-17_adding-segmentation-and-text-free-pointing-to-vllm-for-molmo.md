---
title: Adding segmentation and text-free pointing to vLLM for Molmo 3
source: HuggingFace Blog
url: https://huggingface.co/blog/allenai/molmo3-vllm
evidence_grade: B
insights:
  facts: 來源描述實作機制，未提供效能數據 文章表示，先前的 MolmoPoint 工作發現注意力式指向頭能改善表現與學習效率；但本次提供的素材沒有列出評估條件、比較數值，也沒有提供
    Molmo 3 在 vLLM 上的效能數據。
  analysis: 整合成本來自跨階段的資料依賴 如果團隊需要讓 VLM 輸出指向或分割結果，而不是只輸出文字座標，這種設計提供了一個整合案例。不過，從文章描述來看，工程工作不只是在模型上加入輸出頭，還包括維持影像特徵、位置對應與生成狀態的傳遞。
  limitations: 不能只憑這段素材判定部署效益 素材未提供完整的整合實作、安裝方式或效能比較，因此無法判定這些處理方式對部署速度與資源使用的影響，也無法據此比較其與其他實作的優劣。
  validation: 建議先驗證輸出一致性，再評估效能 實務上可先以相同模型與輸入影像，比較整合前後的指向座標和分割遮罩；確認結果符合需求後，再以相同測試條件量測推論時間與資源使用。這是建議的驗證流程，並非素材已完成的測試。
title_zh: Molmo 3 如何接上 vLLM
tldr: Molmo 3 的指向與分割頭，需要跨越 vLLM 推論階段傳遞額外資訊。
model: gpt-6.1-terra
generated_at: '2026-12-17T21:39:26.542869'
score: 91
---

📌 Molmo 3 如何接上 vLLM

TL;DR：Molmo 3 的指向與分割頭，需要跨越 vLLM 推論階段傳遞額外資訊。

🎣 **不輸出座標文字，也能指出影像位置**

一般視覺語言模型（VLM）可以直接產生「x=64.2, y=45.2」這類文字座標。Molmo 3 則採用另一條路：透過注意力（attention）選出影像位置，再經後處理轉成座標。

問題在於，這些位置資訊必須在推論流程的多個階段之間傳遞；vLLM 原有的分階段流程並非為這類需求設計。

🧩 **從影像特徵建立三層位置鍵**

Molmo 3 結合語言模型、視覺 Transformer（ViT）與連接器（connector）。影像先由 ViT 處理，再由連接器池化（pooling），形成送入語言模型的視覺 token。

指向機制使用三種不同粒度的影像鍵（key）：

- **Patch key**：由視覺 token 的最終隱藏狀態建立，對應 28×28 的影像區域。
- **Subpatch key**：由池化前的 ViT 特徵建立，對應 14×14 的區域。
- **Location key**：同樣由 ViT 特徵建立，將每個 subpatch 細分為 16 個區域，每個對應 3.5×3.5 像素。

模型依序產生 `<|PATCH|>`、`<|SUBPATCH|>`、`<|LOCATION|>`，逐層從粗到細選取位置。每個指向頭以 token 的最終隱藏狀態建立查詢向量（query），透過點積注意力對相應的鍵評分，選出最高分的索引，也就是 location ID。後處理再將這些 ID 轉換為影像座標。

🧩 **分割頭沿用影像鍵，產生遮罩**

分割時，模型先產生 `<|PATCH|>`，取得粗粒度的錨點，再產生 `<|MASK|>` 啟動遮罩頭（mask head）。

遮罩頭建立 patch、subpatch 與 location 三種查詢向量，分別對相同的影像鍵評分，再將分數加總產生分割遮罩。最後，後處理會將遮罩縮放至原始輸入影像大小。

🧩 **vLLM 的各階段需要交換更多狀態**

vLLM 將請求處理拆成前處理、多模態嵌入、輸入嵌入、模型前向運算、logits 計算與後處理。Molmo 3 的指向與分割頭雖然只增加少量參數，卻讓這些階段之間多出依賴：

- **前處理**要保存影像區域對應關係與原始尺寸，供後續還原座標和縮放遮罩。
- **多模態嵌入**需要傳遞 ViT 特徵，供位置嵌入及影像鍵使用。
- **前向運算與 logits 計算**需要追蹤指向狀態，確保 grounding token 依正確順序產生。
- **後處理**需要位置對應資料，才能將模型選出的結果轉回原圖座標。

文章指出，相較於在一般 PyTorch Module 中端到端處理，vLLM 較固定的流程結構使這些資訊的傳遞更複雜。

🧩 **用額外 token 將位置 ID 帶過輸入流程**

素材提供的一個整合技巧，是在 tokenizer 加入模型本身不使用的特殊 token，將位置 ID 暫存在 token 序列中。例如，`<|PATCH_591|>` 代表帶有 location ID 591 的 `<|PATCH|>`。

前處理先把查詢改寫為這種延伸格式，讓 vLLM 正常傳遞 token ID；到了輸入嵌入階段，再將它拆回一般 token ID 與 location ID。這是一種利用既有流程傳遞額外資訊的方式，而非要求 vLLM 原生支援這種位置表示。

📊 **來源描述實作機制，未提供效能數據**

文章表示，先前的 MolmoPoint 工作發現注意力式指向頭能改善表現與學習效率；但本次提供的素材沒有列出評估條件、比較數值，也沒有提供 Molmo 3 在 vLLM 上的效能數據。

💡 **整合成本來自跨階段的資料依賴**

如果團隊需要讓 VLM 輸出指向或分割結果，而不是只輸出文字座標，這種設計提供了一個整合案例。不過，從文章描述來看，工程工作不只是在模型上加入輸出頭，還包括維持影像特徵、位置對應與生成狀態的傳遞。

⚠️ **不能只憑這段素材判定部署效益**

素材未提供完整的整合實作、安裝方式或效能比較，因此無法判定這些處理方式對部署速度與資源使用的影響，也無法據此比較其與其他實作的優劣。

🎯 **建議先驗證輸出一致性，再評估效能**

實務上可先以相同模型與輸入影像，比較整合前後的指向座標和分割遮罩；確認結果符合需求後，再以相同測試條件量測推論時間與資源使用。這是建議的驗證流程，並非素材已完成的測試。

🔗 **來源**
- 標題：Adding segmentation and text-free pointing to vLLM for Molmo 3
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/allenai/molmo3-vllm

#Molmo3 #vLLM #VisionLanguageModels #VisualGrounding #Segmentation #Pointing #Attention #ModelInference #VisionTransformer #MultimodalAI
