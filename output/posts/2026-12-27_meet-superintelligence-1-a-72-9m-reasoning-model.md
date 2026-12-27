---
title: 'Meet Superintelligence 1: A 72.9M Reasoning Model'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/27/cybertofue-superintelligence-1-release/
evidence_grade: B
insights:
  facts: GSM8K 成績上升，其他測試則有下降 以下成績由專案自行回報： - GSM8K：v1.1.0 為 18.95%，高於 v1.0.0 的 17.51%。零樣本（0-shot）、單次作答的測試中，1,319
    題答對 250 題。 - GSM8K：對 8 次取樣結果進行多數決（majority voting），成績為 23.58%；這與單次作答不是相同測試條件。
    - SciQ：從 80.60% 降至 79.40%；報導指出，降幅在回報的 1.28 個百分點標準誤範圍內。 - MATH-500：從 5.00% 降至 4.00%。
    SciQ 的標準評測模板會在題目前提供輔助文章，因此成績同時涉及閱讀理解，不能直接視為科學知識記憶能力。
  analysis: 開放權重有助檢視，但比較應找相近規模 模型權重公開，並採用 Apache-2.0 授權。對想研究小模型訓練流程的團隊而言，這提供了檢視架構、資料配比與後訓練階段的起點。
    README 在單次作答的 GSM8K 比較中，列出較早期的大型模型 GPT-3 175B 與 LLaMA-1 13B。報導也提到規模較接近的 Monad，但不同模型使用的樣本數與測試工具不同，分數差距只能作為方向性參考，不能直接判定誰更強。
  limitations: 訓練目標貼近評測，部署也有額外前提 GSM8K 不僅佔微調資料的一部分，也是第一輪 RL 的主要提示來源；SciQ 訓練資料也出現在微調混合中。因此，這些成績不足以單獨證明模型能在其他任務上維持同等表現。素材也未提供完整訓練成本或獨立重現結果。
    部署方面，vLLM 路線需要作者的外掛與 `--trust-remote-code` 旗標；該旗標會執行模型儲存庫中的程式碼，使用前應先審查。GGUF 檔案則需要作者的
    llama.cpp 分支。
  validation: 建議以相同評測條件驗證小模型取捨 若團隊考慮採用，建議先選定自身任務，將 Superintelligence 1 與規模相近的候選模型放在相同測試流程下比較，控制提示方式、樣本數與評分方式，再依任務正確率及實際部署需求決策。這是建議的驗證方式，而非素材已完成的測試。
title_zh: 7290 萬參數模型的推理配方
tldr: Superintelligence 1 開放權重，提供小模型訓練與推理設計供工程師檢視。
evidence:
- claim: 2. 監督式微調（supervised fine-tuning）：微調資料混合中，GSM8K 訓練資料權重為 15%，SciQ 訓練資料權重為 8%。
  excerpt: The fine-tuning mix gives GSM8K training data a 15% weight and SciQ training
    data 8%.
- claim: 3. 第一輪強化學習（reinforcement learning，RL）：80% 的提示來自 GSM8K。
  excerpt: The 1st RL round draws 80% of its prompts from GSM8K.
- claim: 📊 GSM8K 成績上升，其他測試則有下降
  excerpt: Version 1.1.0 reports 18.95% on GSM8K , up from 17.51% in v1.0.0.
- claim: '- GSM8K：v1.1.0 為 18.95%，高於 v1.0.0 的 17.51%。零樣本（0-shot）、單次作答的測試中，1,319 題答對
    250 題。'
  excerpt: Version 1.1.0 reports 18.95% on GSM8K , up from 17.51% in v1.0.0.
- claim: '- GSM8K：對 8 次取樣結果進行多數決（majority voting），成績為 23.58%；這與單次作答不是相同測試條件。'
  excerpt: ''
- claim: '- SciQ：從 80.60% 降至 79.40%；報導指出，降幅在回報的 1.28 個百分點標準誤範圍內。'
  excerpt: SciQ slipped from 80.60% to 79.40%, and MATH-500 fell from 5.00% to 4.00%.
- claim: '- MATH-500：從 5.00% 降至 4.00%。'
  excerpt: SciQ slipped from 80.60% to 79.40%, and MATH-500 fell from 5.00% to 4.00%.
- claim: README 在單次作答的 GSM8K 比較中，列出較早期的大型模型 GPT-3 175B 與 LLaMA-1 13B。報導也提到規模較接近的 Monad，但不同模型使用的樣本數與測試工具不同，分數差距只能作為方向性參考，不能直接判定誰更強。
  excerpt: ''
- claim: GSM8K 不僅佔微調資料的一部分，也是第一輪 RL 的主要提示來源；SciQ 訓練資料也出現在微調混合中。因此，這些成績不足以單獨證明模型能在其他任務上維持同等表現。素材也未提供完整訓練成本或獨立重現結果。
  excerpt: Version 1.1.0 reports 18.95% on GSM8K , up from 17.51% in v1.0.0.
model: gpt-6.1-terra
generated_at: '2026-12-27T21:31:49.784275'
score: 79
---

📌 7290 萬參數模型的推理配方

TL;DR：Superintelligence 1 開放權重，提供小模型訓練與推理設計供工程師檢視。

🎣 名稱叫「Superintelligence」，模型卻只有 7290 萬個參數。它展示了一條從預訓練到多階段後訓練的小模型路線，但評測成績與訓練目標相當接近，解讀時需要留意。

🧩 **20 層窄型解碼器，加上四階段後訓練**

Superintelligence 1 是 CyberTofue 推出的純文字語言模型，採用 20 層、模型寬度為 512 的深窄型解碼器（decoder）。模型會在回答前寫出推理步驟，並透過系統提示詞設定四種推理強度：none、low、medium、high。

訓練流程可概括為：

1. **預訓練**：使用 200 億個 token；這個數字只涵蓋預訓練。
2. **監督式微調**（supervised fine-tuning）：微調資料混合中，GSM8K 訓練資料權重為 15%，SciQ 訓練資料權重為 8%。
3. **第一輪強化學習**（reinforcement learning，RL）：80% 的提示來自 GSM8K。
4. **對話品質調整**，之後再進行第二輪強化學習。

這套流程與只看預訓練模型的做法不同：它在預訓練後加入多階段調整，而且部分訓練資料直接針對評測主題。因此，評測結果應連同資料配比一起看，而不宜只歸因於模型架構。

📊 **GSM8K 成績上升，其他測試則有下降**

以下成績由專案自行回報：

- GSM8K：v1.1.0 為 18.95%，高於 v1.0.0 的 17.51%。零樣本（0-shot）、單次作答的測試中，1,319 題答對 250 題。
- GSM8K：對 8 次取樣結果進行多數決（majority voting），成績為 23.58%；這與單次作答不是相同測試條件。
- SciQ：從 80.60% 降至 79.40%；報導指出，降幅在回報的 1.28 個百分點標準誤範圍內。
- MATH-500：從 5.00% 降至 4.00%。

SciQ 的標準評測模板會在題目前提供輔助文章，因此成績同時涉及閱讀理解，不能直接視為科學知識記憶能力。

💡 **開放權重有助檢視，但比較應找相近規模**

模型權重公開，並採用 Apache-2.0 授權。對想研究小模型訓練流程的團隊而言，這提供了檢視架構、資料配比與後訓練階段的起點。

README 在單次作答的 GSM8K 比較中，列出較早期的大型模型 GPT-3 175B 與 LLaMA-1 13B。報導也提到規模較接近的 Monad，但不同模型使用的樣本數與測試工具不同，分數差距只能作為方向性參考，不能直接判定誰更強。

⚠️ **訓練目標貼近評測，部署也有額外前提**

GSM8K 不僅佔微調資料的一部分，也是第一輪 RL 的主要提示來源；SciQ 訓練資料也出現在微調混合中。因此，這些成績不足以單獨證明模型能在其他任務上維持同等表現。素材也未提供完整訓練成本或獨立重現結果。

部署方面，vLLM 路線需要作者的外掛與 `--trust-remote-code` 旗標；該旗標會執行模型儲存庫中的程式碼，使用前應先審查。GGUF 檔案則需要作者的 llama.cpp 分支。

🎯 **建議以相同評測條件驗證小模型取捨**

若團隊考慮採用，建議先選定自身任務，將 Superintelligence 1 與規模相近的候選模型放在相同測試流程下比較，控制提示方式、樣本數與評分方式，再依任務正確率及實際部署需求決策。這是建議的驗證方式，而非素材已完成的測試。

🔗 **來源**
- 標題：Meet Superintelligence 1: A 72.9M Reasoning Model
- 作者／機構：Michal Sutter
- 連結：https://www.marktechpost.com/2026/12/27/cybertofue-superintelligence-1-release/

#Superintelligence1 #SmallLanguageModels #ReasoningModels #OpenWeights #MachineLearning #Pretraining #FineTuning #ReinforcementLearning #GSM8K #ModelEvaluation
