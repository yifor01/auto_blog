---
title: 'AlphaFold Kinome: Mapping the internal wiring of the cell'
source: Google DeepMind
url: https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/
model: gpt-6.1-terra
generated_at: '2026-12-11T08:47:42.788409'
score: 120
---

📌 Google DeepMind 繪製細胞激酶訊號圖

TL;DR：AlphaFold Kinome 預測激酶與蛋白質的作用，協助研究者篩選實驗對象。

🎣 蛋白質的立體結構可以預測，但這不代表我們已經知道細胞裡的訊號如何傳遞。跨物種已知的蛋白質磷酸化位點中，超過 95% 仍不知道由哪個激酶作用。

Google DeepMind 的 AlphaFold Kinome 試圖補上這張「細胞線路圖」：不只預測哪些激酶可能作用於特定蛋白質位點，也提供信心分數，協助研究者判斷哪些結果值得進一步驗證。

🤔 **短片段篩選難以捕捉完整蛋白質的互動**

激酶（kinase）會在目標蛋白質的特定位點加上磷酸基團，參與調控細胞對生長、DNA 損傷等訊號的反應。

確認特定激酶作用於哪個蛋白質，需要複雜且耗時的濕實驗。另一種近似方法是用短蛋白質片段，也就是胜肽（peptide），逐一篩選激酶；但這種方法仍耗時、成本高，也無法完整呈現全長蛋白質在三維空間中的折疊與接觸。

🧩 **把激酶與全長目標放在同一個三維模型**

AlphaFold Kinome 建立在 AlphaFold 3 之上，將激酶、全長目標蛋白質及必要的化學輔因子一起建模。這讓模型能考慮胜肽篩選可能漏掉的物理作用，包括激酶與蛋白質受質之間距離較遠的對接互動。

對每個目標位點，模型會依可能性排序候選激酶，並提供兩類分數：

- **成對互動機率**：評估個別激酶與目標位點的匹配程度。
- **位點信任分數**：估計排名前 10 的候選激酶中有多少真正的作用對象，並將位點分成從 Very Low 到 Very High 的五個信任等級。

📊 **人類測試位點的已知激酶通常排進前 12 名**

Google DeepMind 在未見過的人類位點上，讓模型從 372 種活躍的人類絲胺酸與蘇胺酸激酶中排序候選對象。結果顯示，已知激酶通常出現在前 12 名；相較之下，濕實驗胜肽篩選為前 33 名。

模型並非對所有位點都同樣可靠。在人類 Very High 信任等級中，正確激酶的排名中位數為第 5；對 Very Low 等級，模型則提示研究者不要依賴低信心預測。

📊 **從未訓練過酵母資料，仍找出訊號路徑**

AlphaFold Kinome 僅使用人類與小鼠資料訓練，但在未使用酵母訓練範例的情況下，對分裂酵母 109 種活躍激酶進行預測時，正確激酶的排名中位數為第 4。模型也重建了既有的酵母訊號路徑，並指出細胞分裂路徑中可能缺少的連結。

研究團隊與 Francis Crick Institute 的實驗室合作，在活細胞中關閉細胞分裂激酶 Ark1。數分鐘內，新預測的目標蛋白質便失去磷酸標記；其中包含先前未與 Ark1 建立連結、涉及染色體分離與細胞核 RNA 處理的目標。

🎯 **用信任分數安排驗證優先順序**

對研究者而言，這項工具的價值在於縮小候選激酶清單，而非取代實驗確認。可優先檢視排名與信任分數較高的預測，並對低信任位點保留判斷。

Google DeepMind 與 EMBL 歐洲生物資訊研究所（EMBL-EBI）也在 AlphaFold Database 釋出超過 1.5 億筆激酶訊號預測，涵蓋人類及五種模式生物。

🔗 **來源**
- 標題：AlphaFold Kinome: Mapping the internal wiring of the cell
- 作者／機構：Google DeepMind
- 連結：https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/

#AlphaFoldKinome #AlphaFold3 #GoogleDeepMind #Kinase #ProteinStructure #CellSignaling #Phosphorylation #ComputationalBiology #MolecularBiology #StructuralBiology
