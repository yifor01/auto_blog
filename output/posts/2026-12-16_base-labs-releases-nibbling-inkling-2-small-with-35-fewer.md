---
title: 'Base Labs Releases Nibbling: Inkling 2 Small With 35% Fewer Output Tokens'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/15/base-labs-nibbling-inkling-2-small-post-trained-model/
evidence_grade: B
insights:
  facts: 未見基準省下 35% token，分數略低於基礎模型 以下數字由團隊自行回報，每個任務只嘗試一次： - 在訓練環境保留的任務上，以 high 推理強度評估時，Nibbling
    得分 74.0、平均輸出 18.5K token；基礎模型得分 62.0、平均輸出 30.7K token。 - 在 15 個訓練未使用的公開基準上，Nibbling
    得分 44.5，基礎模型為 45.0；Nibbling 使用基礎模型 65% 的輸出 token。 - 上述 15 個基準以 high 強度比較時，Nibbling
    有 5 個進步、10 個下降。
  analysis: 輸出效率較能轉移，準確度增益則因任務而異 保留任務與未見公開基準的結果顯示，較短輸出可延續到新任務，但保留任務上的分數優勢沒有同樣延續。如果團隊重視輸出長度，且可接受部分任務表現下降，Nibbling
    值得納入評估；選擇時仍需同時看任務品質與 token 用量。
  limitations: 較少 token 不等於已證實延遲或成本降低 素材未提供延遲、實際服務成本或多次嘗試的變異數據；單次作答結果也不足以判定各任務表現的穩定性。此外，公開基準整體分數接近，不代表所有個別基準都接近。
  validation: 建議用自身任務同時比較品質與輸出量 導入前可選取實際任務，讓 Nibbling 與 Inkling 2 Small 在相同輸入及可比較的推理強度下作答，多次重複測試。建議至少追蹤任務成功率、輸出
    token 數與延遲，再依可接受的品質差距決定是否採用。
title_zh: Nibbling：輸出縮短，準確度呢？
tldr: Nibbling 以較少輸出 token 換取接近基礎模型的未見基準表現。
evidence:
- claim: 🎣 模型回答更精簡，不一定代表解題能力也跟著提升。Base Labs 推出的 Nibbling 試圖降低推理輸出長度：在 15 個訓練未使用的公開基準上，它只用了基礎模型
    65% 的輸出 token，分數則略低。
  excerpt: It does so with 65% of the output tokens.
- claim: Nibbling 是 Base Labs 對 Thinking Machines 的 Inkling 2 Small 進行後訓練（post-training）得到的多模態推理模型。基礎模型採用混合專家架構（mixture-of-experts,
    MoE），總參數量為 594B，每次啟用 17B 參數。
  excerpt: The base is a 594B-parameter mixture-of-experts model with 17B active parameters.
- claim: Base Labs 審查了 13,698 個軟體任務，保留 1,568 個，約佔 11.4%。審查發現包括 LLM 評審容易受到提示注入（prompt
    injection）影響，以及評分器會接受「ok」作為答案。
  excerpt: Base Labs reviewed 13,698 software tasks and kept 1,568 , or 11.4%.
- claim: 團隊也建立了六個環境，包含因果圖探索、參數化 CAD 與方塊計數，並將難度調整至基礎模型有 20% 至 50% 的成功率。訓練每次執行最多使用 400
    顆 B200 晶片。
  excerpt: Difficulty was tuned so the base model succeeds 20% to 50% of the time
    .
- claim: 📊 未見基準省下 35% token，分數略低於基礎模型
  excerpt: 'Connect with us The post Base Labs Releases Nibbling: Inkling 2 Small
    With 35% Fewer Output Tokens appeared first on MarkTechPost .'
- claim: '- 在訓練環境保留的任務上，以 high 推理強度評估時，Nibbling 得分 74.0、平均輸出 18.5K token；基礎模型得分 62.0、平均輸出
    30.7K token。'
  excerpt: It averages 18.5K output tokens against 30.7K.
- claim: '- 在 15 個訓練未使用的公開基準上，Nibbling 得分 44.5，基礎模型為 45.0；Nibbling 使用基礎模型 65% 的輸出
    token。'
  excerpt: It does so with 65% of the output tokens.
model: gpt-6.1-terra
generated_at: '2026-12-16T08:25:25.112326'
score: 92
---

📌 Nibbling：輸出縮短，準確度呢？

TL;DR：Nibbling 以較少輸出 token 換取接近基礎模型的未見基準表現。

🎣 模型回答更精簡，不一定代表解題能力也跟著提升。Base Labs 推出的 Nibbling 試圖降低推理輸出長度：在 15 個訓練未使用的公開基準上，它只用了基礎模型 65% 的輸出 token，分數則略低。

🧩 **先讓三位教師各自學習，再蒸餾成一個模型**

Nibbling 是 Base Labs 對 Thinking Machines 的 Inkling 2 Small 進行後訓練（post-training）得到的多模態推理模型。基礎模型採用混合專家架構（mixture-of-experts, MoE），總參數量為 594B，每次啟用 17B 參數。

訓練分成兩階段：

1. **訓練三位教師**：以 Inkling 2 Small 的三個副本，分別針對軟體工程、知識工作、科學與視覺推理，使用群組相對策略最佳化（GRPO）強化學習。線性長度懲罰會降低長輸出的獎勵。
2. **合併為一位學生**：使用多教師在策略蒸餾（multi-teacher on-policy distillation, MOPD）。學生先產生自己的作答，再由對應教師評估每個 token；對教師認為比學生更可能出現的 token，給予正向優勢值。教師只提供學生自行產生 token 的對數機率。

這套做法與直接使用基礎模型的差異，是在後訓練中同時引入長度懲罰與多教師蒸餾，而不是重新設計一個更小的基礎架構。開發者可在每次請求時選擇 low、medium、high 或 xhigh 推理強度。

🤔 **訓練資料與環境先經過品質篩選**

Base Labs 審查了 13,698 個軟體任務，保留 1,568 個，約佔 11.4%。審查發現包括 LLM 評審容易受到提示注入（prompt injection）影響，以及評分器會接受「ok」作為答案。

團隊也建立了六個環境，包含因果圖探索、參數化 CAD 與方塊計數，並將難度調整至基礎模型有 20% 至 50% 的成功率。訓練每次執行最多使用 400 顆 B200 晶片。

📊 **未見基準省下 35% token，分數略低於基礎模型**

以下數字由團隊自行回報，每個任務只嘗試一次：

- 在訓練環境保留的任務上，以 high 推理強度評估時，Nibbling 得分 74.0、平均輸出 18.5K token；基礎模型得分 62.0、平均輸出 30.7K token。
- 在 15 個訓練未使用的公開基準上，Nibbling 得分 44.5，基礎模型為 45.0；Nibbling 使用基礎模型 65% 的輸出 token。
- 上述 15 個基準以 high 強度比較時，Nibbling 有 5 個進步、10 個下降。

💡 **輸出效率較能轉移，準確度增益則因任務而異**

保留任務與未見公開基準的結果顯示，較短輸出可延續到新任務，但保留任務上的分數優勢沒有同樣延續。如果團隊重視輸出長度，且可接受部分任務表現下降，Nibbling 值得納入評估；選擇時仍需同時看任務品質與 token 用量。

⚠️ **較少 token 不等於已證實延遲或成本降低**

素材未提供延遲、實際服務成本或多次嘗試的變異數據；單次作答結果也不足以判定各任務表現的穩定性。此外，公開基準整體分數接近，不代表所有個別基準都接近。

🎯 **建議用自身任務同時比較品質與輸出量**

導入前可選取實際任務，讓 Nibbling 與 Inkling 2 Small 在相同輸入及可比較的推理強度下作答，多次重複測試。建議至少追蹤任務成功率、輸出 token 數與延遲，再依可接受的品質差距決定是否採用。

🔗 **來源**
- 標題：Base Labs Releases Nibbling: Inkling 2 Small With 35% Fewer Output Tokens
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/15/base-labs-nibbling-inkling-2-small-post-trained-model/

#Nibbling #BaseLabs #Inkling2Small #MultimodalAI #ReasoningModels #PostTraining #GRPO #KnowledgeDistillation #MixtureOfExperts #TokenEfficiency
