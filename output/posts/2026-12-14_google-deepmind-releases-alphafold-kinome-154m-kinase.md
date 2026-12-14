---
title: 'Google DeepMind Releases AlphaFold Kinome: 154M Kinase Predictions Across
  6 Species'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/13/google-deepmind-alphafold-kinome-kinase-signaling-predictions/
evidence_grade: B
insights:
  facts: 人類測試與酵母驗證顯示排序能力 以下結果由研究論文自行報告。真實激酶排名中位數（MTKR）越低越好： - 人類位點測試：針對 617 個保留的人類位點，與全部
    372 個活性人類絲胺酸／蘇胺酸激酶比較。限於胜肽篩檢涵蓋的 310 個激酶時，MTKR 為 12，另一比較結果為 31；素材未明確說明後者對應的方法。 -
    信心分數：最低信心層級的排名中位數為 51，最高層級為 5。若不對最低信心層級給出判斷，仍保留 89.8% 的位點。 - 分裂酵母測試：在 109 個激酶中，模型的
    MTKR 為 4，人類位置特異性評分矩陣（PSSM）為 17；另有 42 條已註記的途徑關聯中，33 條排進前 5 名。
  analysis: 優先用排序縮小候選範圍 如果團隊需要從大量候選激酶中決定實驗優先順序，這類排名與信心分數可作為篩選依據。代價是仍需安排後續實驗，確認高排名候選是否真的作用於目標位點。
  limitations: 跨物種與低信心預測仍需謹慎 模型的訓練資料僅來自人類與小鼠；分裂酵母結果提供了跨物種測試證據，但不足以證明所有物種或位點都能得到相同表現。低信心層級的排名中位數也明顯較差，不宜把所有預測視為同等可靠。
  validation: 建議以既有位點測試排序是否有用 導入前，可選擇已有實驗驗證的位點，在相同候選激酶集合下比較模型與團隊現有方法，記錄真實激酶是否進入前幾名，並依信心層級分開評估。這是建議的驗證方式，不代表上述測試已經執行。
title_zh: Google DeepMind 預測磷酸化激酶
tldr: AlphaFold Kinome 為蛋白質位點排序候選激酶，協助縮小實驗搜尋範圍。
evidence:
- claim: 🎣 找到蛋白質上的磷酸化位點，並不代表知道是哪個激酶作用。根據報導，超過 95% 的已知磷酸化位點，其負責的激酶仍未明。
  excerpt: But for over 95% of known phosphosites , the responsible kinase is unknown.
- claim: 論文報告，移除自訓練後，auCDF@25 的相對表現下降約 15%；素材未進一步說明該指標的定義。
  excerpt: Removing self-training cost about 15% relative auCDF@25.
- claim: '- 信心分數：最低信心層級的排名中位數為 51，最高層級為 5。若不對最低信心層級給出判斷，仍保留 89.8% 的位點。'
  excerpt: Abstaining on the lowest tier keeps 89.8% of sites.
model: gpt-6.1-terra
generated_at: '2026-12-14T07:10:23.084785'
score: 86
---

📌 Google DeepMind 預測磷酸化激酶

TL;DR：AlphaFold Kinome 為蛋白質位點排序候選激酶，協助縮小實驗搜尋範圍。

🎣 找到蛋白質上的磷酸化位點，並不代表知道是哪個激酶作用。根據報導，超過 95% 的已知磷酸化位點，其負責的激酶仍未明。

Google DeepMind 的 AlphaFold Kinome 試圖將這個搜尋問題轉成排序問題：給定一個位點，列出最可能作用的激酶，並提供經校準的信心分數。

🤔 **質譜能找到位點，卻未必能找出激酶**

激酶會在蛋白質上加上磷酸基團，藉此開啟或關閉蛋白質的作用。質譜分析（mass spectrometry）能大規模找出磷酸化位點，但逐一在實驗室確認位點與激酶的關聯相當耗時。

胜肽篩檢（peptide screening）可以協助搜尋，測試的卻是短片段而非完整蛋白質。相較之下，AlphaFold Kinome 基於 AlphaFold 3，在三維結構中為激酶與受質配對評分；它的用途是產生候選清單，而非直接取代實驗確認。

🧩 **凍結 AlphaFold 3 主幹，再用 LoRA 調整**

報導引述研究論文指出，模型保留凍結的 AlphaFold 3 主幹（trunk），並在每個主幹層加入低秩適配器（LoRA）。訓練資料包括：

- 約 15,000 組來自 GPS 6.0、經整理的人類與小鼠配對。
- 透過自訓練（self-training）加入約 4,400 組來自細胞萃取液質譜篩檢的配對。

論文報告，移除自訓練後，auCDF@25 的相對表現下降約 15%；素材未進一步說明該指標的定義。

📊 **人類測試與酵母驗證顯示排序能力**

以下結果由研究論文自行報告。真實激酶排名中位數（MTKR）越低越好：

- **人類位點測試**：針對 617 個保留的人類位點，與全部 372 個活性人類絲胺酸／蘇胺酸激酶比較。限於胜肽篩檢涵蓋的 310 個激酶時，MTKR 為 12，另一比較結果為 31；素材未明確說明後者對應的方法。
- **信心分數**：最低信心層級的排名中位數為 51，最高層級為 5。若不對最低信心層級給出判斷，仍保留 89.8% 的位點。
- **分裂酵母測試**：在 109 個激酶中，模型的 MTKR 為 4，人類位置特異性評分矩陣（PSSM）為 17；另有 42 條已註記的途徑關聯中，33 條排進前 5 名。

研究團隊也與 Francis Crick Institute 的 Sir Paul Nurse 實驗室合作，關閉活酵母中的激酶 Ark1。磷酸化蛋白質體分析找到 14 個蛋白質上的 16 個 Ark1 依賴性位點，其中 11 個先前沒有註記。模型在這 16 個位點中，有 8 個將 Ark1 排名第一，中位排名為 1.5。

團隊並在 AlphaFold Database 公開跨 6 個物種、共 **154,683,151 筆預測**。素材未提供這批預測的整體準確率。

💡 **優先用排序縮小候選範圍**

如果團隊需要從大量候選激酶中決定實驗優先順序，這類排名與信心分數可作為篩選依據。代價是仍需安排後續實驗，確認高排名候選是否真的作用於目標位點。

⚠️ **跨物種與低信心預測仍需謹慎**

模型的訓練資料僅來自人類與小鼠；分裂酵母結果提供了跨物種測試證據，但不足以證明所有物種或位點都能得到相同表現。低信心層級的排名中位數也明顯較差，不宜把所有預測視為同等可靠。

🎯 **建議以既有位點測試排序是否有用**

導入前，可選擇已有實驗驗證的位點，在相同候選激酶集合下比較模型與團隊現有方法，記錄真實激酶是否進入前幾名，並依信心層級分開評估。這是建議的驗證方式，不代表上述測試已經執行。

🔗 **來源**
- 標題：Google DeepMind Releases AlphaFold Kinome: 154M Kinase Predictions Across 6 Species
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/13/google-deepmind-alphafold-kinome-kinase-signaling-predictions/

#AlphaFoldKinome #AlphaFold3 #GoogleDeepMind #Kinase #Phosphorylation #ProteinStructure #ComputationalBiology #LoRA #SelfTraining #Proteomics
