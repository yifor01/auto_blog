---
title: Post-Training NVIDIA Nemotron to Increase Accuracy in Your Scientific Domain
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/post-training-nvidia-nemotron-to-increase-accuracy-in-your-scientific-domain/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:15:51.752364'
score: 82
---

📌 NVIDIA Nemotron 科學後訓練實作

TL;DR：NVIDIA 示範以實驗資料建立獎勵訊號，後訓練模型預測藥物代謝產物。

🎣 科學代理不只要回答問題，還可能連續規劃任務、執行模擬並評估結果。一旦中間步驟出錯，誤差可能隨工作流程累積。

NVIDIA 的做法是把既有實驗結果變成自動驗證機制，讓模型在特定科學任務中，透過回饋逐步調整輸出。

🤔 **以母化合物和酵素預測代謝產物**

文章以藥物代謝預測為例：模型接收母化合物與代謝酵素，預測反應後的代謝產物。範例使用 MetxBioDB 的實驗紀錄；該資料庫收錄經實驗確認的生物轉化反應。

這項工作使用 Nemotron 3.5 Super VL，一個可自訂的開放多模態模型。NVIDIA 表示，Nemotron for Science 除模型外，也包含用於加速代理式科學工作負載的資料集、工具與流程配方。

🧩 **將實驗紀錄轉成可驗證的獎勵**

流程從 CSV 實驗資料開始，將輸入與實驗結果整理成問答或 user/assistant 提示配對，再用實驗真值評分模型回答。NVIDIA NeMo Gym 提供環境基礎設施，NVIDIA NeMo RL 則提供後訓練框架。

在藥物代謝範例中，資料與評分流程如下：

1. 以 SMILES（Simplified Molecular Input Line Entry System）字串表示分子結構，將母化合物與酵素提供給模型。
2. 模型推理後，透過工具呼叫提交預測的代謝產物。
3. 驗證器比較預測與參考答案的分子指紋，以 Tanimoto 相似度給分。

分子指紋是結構特徵的數值表示；此處使用的位元指紋，相似度介於 0 到 1，分數越高代表指紋越相似。這種**可驗證獎勵的強化學習**（RLVR）設計直接從實驗資料取得獎勵訊號，不需要額外的人類偏好標註。

文章也指出，評分層可依任務調整：從簡單的序列相似度，到化學資訊學函式庫、分子模擬器，甚至實際運作的自主實驗室，都可作為工具呼叫接入。

🧩 **用 GRPO 與 LoRA 進行領域後訓練**

環境建立後，文章使用群組相對策略最佳化（GRPO）與低秩轉接器（LoRA）微調模型。訓練時，模型對實驗輸入進行逐步推理並提交答案，驗證器再自動評分，作為強化學習的回饋。

NVIDIA 表示，訓練迴圈、獎勵伺服器、執行框架與 rollout worker 均包含在流程中；只要領域任務能回傳單一數值獎勵，同一管線就可用於其他領域。

📊 **NVIDIA 表示後訓練帶來進一步提升**

在藥物代謝 RLVR 環境、輸出預算為 32,768 個 token 的設定下，NVIDIA 表示：

- 監督式微調（SFT）讓準確度提升 7%。
- 再經強化學習後訓練，進一步提升 22%。

文章同時以平均分子相似度呈現後訓練前後的結果。提供的摘要未列出各階段的原始分數，也未說明上述百分比的計算基準，因此不宜將其解讀為百分點變化。

💡 **教師模型可在強化學習前提供起點**

如果基礎模型需要先提升能力，或強化學習收斂較慢，文章提出一個可選的蒸餾步驟：讓較強的教師模型在相同環境中產生推理軌跡，再用驗證結果篩選資料，透過 SFT 或直接 on-policy 蒸餾訓練學生模型，之後再進行強化學習。

範例中，流程使用 Reflection AI 的 Beam 1.0 產生推理結果，並以預測代謝產物與真值的 Tanimoto 相似度篩選。從 1,934 個訓練提示中，取得 968 筆達到相似度門檻 0.7 的推理軌跡。**達到該門檻不等於每筆都與真值完全一致。**

⚠️ **結果應放在特定任務與評分方式下解讀**

這份範例的回饋來自分子指紋相似度；更換領域時，獎勵訊號是否能反映有意義的結果，取決於所選的驗證方式。摘要也未提供完整訓練設定或原始結果數值，無法據此重現或比較所有階段的表現。

🎯 **先確認實驗資料能否支撐自動驗證**

對工程團隊而言，可先盤點是否有配對的實驗輸入與結果，再評估能否設計與任務相關的數值評分。若有合適的驗證器，就能參考本文流程建立 RLVR 環境；若模型需要更好的訓練起點，再考慮以教師模型產生並篩選推理資料。

🔗 **來源**
- 標題：Post-Training NVIDIA Nemotron to Increase Accuracy in Your Scientific Domain
- 作者／機構：Gautham Dharuman／NVIDIA
- 連結：https://developer.nvidia.com/blog/post-training-nvidia-nemotron-to-increase-accuracy-in-your-scientific-domain/

#NVIDIA #Nemotron #ScientificAI #PostTraining #ReinforcementLearning #RLVR #GRPO #LoRA #MolecularSimilarity #DrugMetabolism
