---
title: 'CellGemma: Predicting cell responses to help accelerate cancer research'
source: Google DeepMind
url: https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:45:33.212740'
pinned: true
---

📌 Google DeepMind 用 CellGemma 預測細胞反應

TL;DR：開放模型 CellGemma 可在單張 GPU 上篩選候選治療，協助研究者決定實驗優先順序。

🎣 **藥物能命中目標，不代表細胞就會照預期反應**

一種藥物可能牽動多條相互連結的生物途徑，不同細胞的反應也可能不同。Google DeepMind 推出 CellGemma，試圖在進入實驗室之前，先預測哪些治療策略值得測試。

🧩 **用細胞狀態與介入方式預測基因活動變化**

CellGemma 是基於 Gemma 4 E4B 架構的開放基礎模型，訓練資料涵蓋超過 5.64 億個細胞狀態。它預測細胞對四類介入的反應：小分子藥物、細胞激素（cytokines）、CRISPR 基因擾動，以及來自病人腫瘤資料集的實際治療。模型也能預測多個基因變化同時發生時的交互作用。

預測流程可概括為：

1. 輸入細胞的基線狀態，以及藥物、免疫訊號或基因變化。
2. 模型結合細胞與介入的生物背景，例如化合物的分子結構或相關蛋白質網路。
3. 輸出相對於預期平均反應，基因活動上升或下降的精簡清單。

💡 **將完整基因視為 token，聚焦治療特有的變化**

一般語言模型可能把不熟悉的基因名稱拆成多個 token。CellGemma 則使用近 2 萬個專用 token，將每個人類基因視為完整單位，並以活躍基因的有序序列表示細胞。

Google DeepMind 表示，模型不著重預測大量未改變的背景基因，而是聚焦於相對平均反應的變化。在該團隊的研究中，CellGemma 是唯一在全部 32 項基因活動變化基準評估中，表現優於群體平均基準的模型；官方也稱它擷取的真實生物訊號比簡單統計平均高出近 50%。

📊 **虛擬篩選找到候選藥物，實驗中提升 CAR T 細胞殺傷效果**

團隊與學術夥伴研究的問題是：能否讓表面抗原表現偏低或無法偵測的腫瘤細胞，對標靶該抗原的 CAR T 免疫療法產生反應？

研究者針對抗原 GPNMB 進行超過 100 萬次虛擬模擬，篩選近 2 萬個人類基因及 1.5 萬種藥物，再結合基因與化合物篩選結果，選出預測能提高 GPNMB 表現的候選藥物。

在低或無法偵測 GPNMB 的甲狀腺癌細胞株實驗中，數種候選藥物成功提高了腫瘤細胞的 GPNMB 蛋白表現。藥物預處理後，再將腫瘤細胞與人類 GPNMB CAR T 細胞共同培養，腫瘤細胞被清除；單獨使用 CAR T 細胞則未能清除。

⚠️ **實驗室概念驗證不等同臨床療效**

上述結果來自細胞株與 CAR T 細胞的實驗室共同培養，顯示模型可協助尋找候選策略，但素材未提供病人臨床試驗結果。

🎯 **先用虛擬篩選縮小實驗範圍**

對計算生物學與癌症研究團隊而言，CellGemma 可用來探索已知化合物在不同細胞環境中的反應、尋找候選組合，並排列實驗目標的優先順序。官方表示，模型可在單張現代工作站 GPU 上執行，並以 Apache 2.0 授權釋出；模型權重可透過 Hugging Face 取得。

🔗 **來源**
- 標題：CellGemma: Predicting cell responses to help accelerate cancer research
- 作者／機構：Shekoofeh Azizi、Joelle Barral／Google DeepMind
- 連結：https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/

#CellGemma #GoogleDeepMind #FoundationModel #ComputationalBiology #CancerResearch #CART #DrugScreening #GeneExpression #CRISPR #SingleCellAnalysis
