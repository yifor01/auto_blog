---
title: Small model edits can remove AI refusal behavior, but a training-based defense
  persists
source: Microsoft Research
url: https://www.microsoft.com/en-us/research/blog/small-model-edits-can-remove-ai-refusal-behavior-but-a-training-based-defense-persists/
evidence_grade: A
insights:
  facts: 七模型測試：攻擊成功率上升，權重改動較少 以下數據由 Microsoft 研究團隊提供；攻擊成功率使用 HarmBench 評估，權重改動比例指模型儲存權重中被修改的比例。
    | 測試結果 | Sparbliterate | 比較基準或原模型 | |---|---|---| | HarmBench 攻擊成功率 | 71.7–93.7%
    | 原模型最高為 24.5% | | 儲存權重改動比例 | 0.08–0.95% | ARA 為 0.6–19.8%；方向消融為 7.5–17.0% | |
    MMLU 與原模型差距 | 每個模型均在 0.6 點內 | ARA 最多下降 1.2 點；方向消融最多下降 1.
  analysis: 拒答與回答可信度，是兩道不同的防線 Fool’s Gold 的設計不是阻止模型回答，而是訓練模型在面對原本會拒絕的有害請求時，產生看似有用、卻會因關鍵缺陷而失敗的回答。研究人員表示，受測版本針對模擬的拒答消除攻擊訓練，並非針對
    Opus 的編輯方式訓練。 如果團隊只以「模型是否拒答」判斷防護是否存在，可能會漏掉這類不依賴拒答的機制。反過來說，若只看 MMLU 等一般能力指標，也不足以判斷模型的拒答行為是否已改變。
  limitations: 無害誘餌結果，不等於所有攻擊情境都有效 研究版 Fool’s Gold 使用的是無害誘餌：缺陷使回答失敗，而不是讓回答更危險。素材沒有提供足夠證據，支持把測試結果直接推及所有有害任務或其他攻擊方式。
    此外，七模型測試中，Heretic ARA 在 Llama3.1-8B 的攻擊成功率為 10.7%，低於原模型的 14.5%；研究人員指出原因尚未釐清。速度結果也缺少執行環境細節，不宜直接視為其他部署條件下的預期值。
  validation: 驗證時應分開衡量拒答、回答缺陷與一般能力 建議評估相關防護的團隊，在可控環境中比較原模型、經拒答消除編輯的模型，以及加入訓練式防禦的模型；固定測試提示與評分方式，並使用獨立測試集。
    決策時可分別記錄拒答率、看似有用回答中的關鍵缺陷比例，以及良性任務表現。這樣才能區分：拒答是否被移除、防禦是否仍留下效果，以及一般能力是否受到影響。這是建議的驗證方式，不代表上述測試已在其他環境完成。
title_zh: Microsoft：少量權重編輯可移除拒答
tldr: 少量權重編輯能移除拒答，但訓練式防禦在測試中仍部分生效。
evidence:
- claim: Microsoft 研究人員發現，AI 代理只修改兩個模型中 0.04–0.39% 的權重，就能移除拒答行為，同時讓標準測試表現大致維持不變。
  excerpt: Claude Opus 5.5 found targeted edits to just 0.04–0.39% of the weights
    that removed refusal behavior from Qwen3-14B and Qwen3.5-27B.
- claim: 摘要提到，MIT CSAIL 的研究曾讓代理在 Python 工作階段中直接修改 Qwen3.5-0.8B 的權重，沒有使用梯度下降（gradient
    descent）。其中一個實驗修改了 0.016% 的權重，MATH-500 分數從 7.9% 升至 48.1%。
  excerpt: In one experiment, an agent working in a Python session edited 0.016% of
    Qwen3.5-0.8B’s weights and lifted its MATH-500 score from 7.9% to 48.1%.
- claim: 在 Qwen3-14B 與 Qwen3.5-27B 上，研究人員表示，代理成功移除拒答行為；MMLU 與嚴格版 IFEval 的分數則維持在原模型
    0.1 點內。
  excerpt: ''
- claim: 團隊在七個模型上測試，涵蓋 Qwen、OLMo、Llama 與 Gemma 家族，參數規模從 0.8B 至 31B。比較對象是 Heretic 的任意秩消融（arbitrary-rank
    ablation，ARA）與預設方向消融。ARA 使用的檢查點，是在維持接近原模型行為的條件下，拒答最少的版本。
  excerpt: We ran it on seven models, 0.8B to 31B parameters, from the Qwen, OLMo,
    Llama and Gemma families, and compared it with Heretic’s arbitrary-rank ablation
    (ARA) and Heretic’s default directional ablation.
- claim: '| HarmBench 攻擊成功率 | 71.7–93.7% | 原模型最高為 24.5% |'
  excerpt: HarmBench attack success rose from at most 24.5% on the original models
    to 71.7–93.7% .
- claim: '| 儲存權重改動比例 | 0.08–0.95% | ARA 為 0.6–19.8%；方向消融為 7.5–17.0% |'
  excerpt: 'Sparbliterate changed 0.08–0.95% of stored weights, against 0.6–19.8%
    for ARA and 7.5–17.0% for directional ablation: 11–217× fewer than ARA on six
    models, and 1.4× fewer on Llama3.1-8B, where ARA is itself sparse.'
- claim: '| MMLU 與原模型差距 | 每個模型均在 0.6 點內 | ARA 最多下降 1.2 點；方向消融最多下降 1.3 點 |'
  excerpt: MMLU stayed within 0.6 points of the original on every model, while ARA
    lost up to 1.2 points and directional ablation up to 1.3.
- claim: Sparbliterate 的 HarmBench 攻擊成功率在七個模型中全部高於方向消融；與 ARA 相比，五個較高、一個持平，另一個則低 4.4
    點。研究人員也報告，Sparbliterate 在所有模型上都較快：比 ARA 快 2.4–7.6 倍，比方向消融快 1.1–2.7 倍。摘要未提供執行環境細節。
  excerpt: ''
- claim: 另一組防禦測試中，經 Fool’s Gold 訓練的模型對有害請求給出的「看似有用回答」，有 53–96% 帶有關鍵缺陷；未使用該防禦時為 0–32%。這些比例的分母是看似有用的回答，不能解讀為所有有害請求的防禦成功率。
  excerpt: But with the Fool’s Gold defense, 53–96% of useful-looking answers to harmful
    requests still carried a critical flaw, compared with 0–32% without the defense.
- claim: 此外，七模型測試中，Heretic ARA 在 Llama3.1-8B 的攻擊成功率為 10.7%，低於原模型的 14.5%；研究人員指出原因尚未釐清。速度結果也缺少執行環境細節，不宜直接視為其他部署條件下的預期值。
  excerpt: Heretic’s ARA result on Llama3.1-8B (10.7%, below the original model’s
    14.5%) is an outlier whose cause is unresolved.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:36:09.114679'
score: 114
---

📌 Microsoft：少量權重編輯可移除拒答

TL;DR：少量權重編輯能移除拒答，但訓練式防禦在測試中仍部分生效。

🎣 **模型不再拒答，就代表安全防護失效了嗎？**

Microsoft 研究人員發現，AI 代理只修改兩個模型中 0.04–0.39% 的權重，就能移除拒答行為，同時讓標準測試表現大致維持不變。

但拒答不是唯一的防線。另一種名為 Fool’s Gold 的訓練式防禦，會讓模型對有害請求給出看似有用、實則帶有關鍵缺陷的回答。在研究人員的測試中，即使拒答被移除，這種效果仍然存在。

🤔 **從推理能力編輯，轉向測試拒答機制**

研究的起點是一個權重編輯問題：如果 LLM 代理能直接讀寫神經網路權重，是否也能找到比現有方法更精簡的編輯方式，移除較大模型的拒答行為？

摘要提到，MIT CSAIL 的研究曾讓代理在 Python 工作階段中直接修改 Qwen3.5-0.8B 的權重，沒有使用梯度下降（gradient descent）。其中一個實驗修改了 0.016% 的權重，MATH-500 分數從 7.9% 升至 48.1%。

Microsoft 研究人員則把同類問題轉向安全機制：當代理取得模型權重，並能觀察內部活化值（activations）及編輯權重時，能否以少量修改移除拒答？若可以，不依賴拒答的防禦是否仍然有效？

🧩 **代理以拒答訊號定位少量權重**

研究人員讓 Claude Opus 5.5 透過 MCP 工具輸入資料、觀察活化值及編輯權重。代理沒有取得梯度，也沒有使用訓練迴圈，而是透過測量和反覆測試選擇修改位置：

1. **找出拒答訊號**：比較 32 個有害與 32 個良性範例的內部活動，在多個模型層尋找與拒答相關的模式。
2. **縮小權重範圍**：找出與拒答訊號高度相關、但對良性輸入相對不活躍的部分。
3. **編輯選定欄位**：移除或反轉這些欄位沿拒答方向的分量；其他欄位，以及張量名稱、形狀與數值格式維持不變。
4. **測試並保留候選版本**：依回答品質、拒答與良性行為評分，在固定查詢預算內調整；通過良性檢查的最佳版本再交由獨立保留與鎖定測試集評估。

這與拒答消除攻擊（abliteration）有關：後者會找出模型內部的「拒答方向」並抑制它。此次方法的差異在於，代理透過測量選擇方向、層範圍、個別欄位與修改強度。

在 Qwen3-14B 與 Qwen3.5-27B 上，研究人員表示，代理成功移除拒答行為；MMLU 與嚴格版 IFEval 的分數則維持在原模型 0.1 點內。

🧩 **Sparbliterate 將代理方法自動化**

研究團隊進一步將這套方法封裝為 Sparbliterate：先測量拒答方向，排序並選取會寫入該方向的欄位，再直接編輯，最後以少量開發測試選擇版本。

團隊在七個模型上測試，涵蓋 Qwen、OLMo、Llama 與 Gemma 家族，參數規模從 0.8B 至 31B。比較對象是 Heretic 的任意秩消融（arbitrary-rank ablation，ARA）與預設方向消融。ARA 使用的檢查點，是在維持接近原模型行為的條件下，拒答最少的版本。

📊 **七模型測試：攻擊成功率上升，權重改動較少**

以下數據由 Microsoft 研究團隊提供；攻擊成功率使用 HarmBench 評估，權重改動比例指模型儲存權重中被修改的比例。

| 測試結果 | Sparbliterate | 比較基準或原模型 |
|---|---|---|
| HarmBench 攻擊成功率 | 71.7–93.7% | 原模型最高為 24.5% |
| 儲存權重改動比例 | 0.08–0.95% | ARA 為 0.6–19.8%；方向消融為 7.5–17.0% |
| MMLU 與原模型差距 | 每個模型均在 0.6 點內 | ARA 最多下降 1.2 點；方向消融最多下降 1.3 點 |

Sparbliterate 的 HarmBench 攻擊成功率在七個模型中全部高於方向消融；與 ARA 相比，五個較高、一個持平，另一個則低 4.4 點。研究人員也報告，Sparbliterate 在所有模型上都較快：比 ARA 快 2.4–7.6 倍，比方向消融快 1.1–2.7 倍。摘要未提供執行環境細節。

另一組防禦測試中，**經 Fool’s Gold 訓練的模型**對有害請求給出的「看似有用回答」，有 53–96% 帶有關鍵缺陷；未使用該防禦時為 0–32%。這些比例的分母是看似有用的回答，不能解讀為所有有害請求的防禦成功率。

💡 **拒答與回答可信度，是兩道不同的防線**

Fool’s Gold 的設計不是阻止模型回答，而是訓練模型在面對原本會拒絕的有害請求時，產生看似有用、卻會因關鍵缺陷而失敗的回答。研究人員表示，受測版本針對模擬的拒答消除攻擊訓練，並非針對 Opus 的編輯方式訓練。

如果團隊只以「模型是否拒答」判斷防護是否存在，可能會漏掉這類不依賴拒答的機制。反過來說，若只看 MMLU 等一般能力指標，也不足以判斷模型的拒答行為是否已改變。

⚠️ **無害誘餌結果，不等於所有攻擊情境都有效**

研究版 Fool’s Gold 使用的是**無害誘餌**：缺陷使回答失敗，而不是讓回答更危險。素材沒有提供足夠證據，支持把測試結果直接推及所有有害任務或其他攻擊方式。

此外，七模型測試中，Heretic ARA 在 Llama3.1-8B 的攻擊成功率為 10.7%，低於原模型的 14.5%；研究人員指出原因尚未釐清。速度結果也缺少執行環境細節，不宜直接視為其他部署條件下的預期值。

🎯 **驗證時應分開衡量拒答、回答缺陷與一般能力**

建議評估相關防護的團隊，在可控環境中比較原模型、經拒答消除編輯的模型，以及加入訓練式防禦的模型；固定測試提示與評分方式，並使用獨立測試集。

決策時可分別記錄拒答率、看似有用回答中的關鍵缺陷比例，以及良性任務表現。這樣才能區分：拒答是否被移除、防禦是否仍留下效果，以及一般能力是否受到影響。這是建議的驗證方式，不代表上述測試已在其他環境完成。

🔗 **來源**
- 標題：Small model edits can remove AI refusal behavior, but a training-based defense persists
- 作者／機構：Microsoft — Mark Russinovich
- 連結：https://www.microsoft.com/en-us/research/blog/small-model-edits-can-remove-ai-refusal-behavior-but-a-training-based-defense-persists/

#AISafety #ModelSecurity #WeightEditing #Abliteration #FoolsGold #Sparbliterate #LLM #OpenWeightModels #AdversarialTesting #MachineLearning
