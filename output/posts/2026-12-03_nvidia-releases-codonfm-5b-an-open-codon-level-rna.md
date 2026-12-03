---
title: NVIDIA Releases CodonFM 5B, an Open Codon-Level RNA Foundation Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/03/nvidia-codonfm-5b-rna-foundation-model/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:12:07.130032'
score: 94
---

📌 NVIDIA 開放密碼子級 RNA 模型

TL;DR：CodonFM 5B 保留同義密碼子差異，供 RNA 設計與變異評分使用。

🎣 **相同的蛋白質序列，不代表 RNA 表現相同**

GAA 和 GAG 都編碼麩胺酸，但不同密碼子的選擇可能影響轉錄本摺疊、核糖體運行速度，以及蛋白質是否正確摺疊。

蛋白質模型可能將兩者視為同一個胺基酸詞元。NVIDIA 新發布的 CodonFM 則以密碼子為單位處理編碼序列，保留這類同義變異的差異。

🧩 **兩個模型以不同方式遮罩密碼子**

CodonFM 5B 與 CodonFM 5B-CDWT 都是 Transformer 編碼器（Transformer encoder），使用遮罩密碼子目標訓練：隱藏部分密碼子，讓模型根據上下文預測。

兩者的差別在遮罩策略：

- **CodonFM 5B**：均勻隨機遮罩密碼子。NVIDIA 建議用於密碼子最佳化、表現量預測與體細胞變異分析。
- **CodonFM 5B-CDWT**：依密碼子使用偏差調整遮罩權重，更常隱藏罕見密碼子。NVIDIA 建議用於生殖系變異評分與物種特定任務。

模型採用類似 BERT 的雙向編碼器，包含 CLS 與 SEP 詞元；發布的設定檔顯示架構為 24 層、隱藏層寬度 4096。訓練資料涵蓋超過 22,000 個物種、逾 1.3 億條編碼序列；基於生物安全考量，資料排除了影響人類的病原體序列。

📊 **變異評分與表現量預測呈現潛力**

報導指出，以下數值取自模型卡圖表描述，應視為**近似值**：

- 在 129,384 個 ClinVar 同義變異上，5B-CDWT 的 AUROC 約為 0.67。
- 在 1,471 個於 COSMIC 與 gnomAD 之間配對、且於癌症中觀察到的同義變異上，5B 模型的負 log-10 p 值約為 10，PhyloP 保守性分數約為 2。
- 將凍結的 5B 嵌入向量（embedding）輸入隨機森林（random forest），翻譯效率預測的 Spearman 相關係數約為 0.72；mRFP 蛋白質表現量預測約為 0.73。這些結果未對 CodonFM 進行微調（fine-tuning）。

另外，NVIDIA 與 Arc Institute、Ansa Bio 的濕實驗顯示，在 A549 細胞中，CodonFM 引導的設計相對於野生型，GFP 表現量提高近 4 倍，螢光素酶表現量提高約 2 倍。

⚠️ **圖表近似值不等於精確效能數據**

報導指出，NVIDIA 以圖表而非表格發布結果，因此上述指標的數值精度有限。評估模型是否適合特定任務時，應注意各結果使用的資料與評估方式不同。

🎯 **從密碼子替換評分或序列嵌入開始**

CodonFM 權重已開放，程式碼採 Apache-2.0 授權，模型可供商業使用。報導提供的使用流程包括複製 GitHub 儲存庫、執行 `run_dev.sh` 建置 Docker 映像檔，再以 `hf download nvidia/CodonFM-Encodon-5B-v1` 下載權重。

`EncodonInference` 提供兩種任務：`mutation_prediction` 回傳參考與替代密碼子交換的對數概似比；`embedding_prediction` 則為每條序列回傳一個 4096 維 CLS 向量。前者適合從變異評分切入，後者可作為下游模型的輸入。

🔗 **來源**
- 標題：NVIDIA Releases CodonFM 5B, an Open Codon-Level RNA Foundation Model
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/03/nvidia-codonfm-5b-rna-foundation-model/

#NVIDIA #CodonFM #RNA #FoundationModel #CodonOptimization #Genomics #VariantScoring #Bioinformatics #Transformer #ProteinExpression
