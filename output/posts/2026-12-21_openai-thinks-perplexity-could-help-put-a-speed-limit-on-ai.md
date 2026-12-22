---
title: OpenAI thinks ‘perplexity’ could help put a speed limit on AI — researchers
  see some blind spots
source: TechCrunch AI
url: https://techcrunch.com/2026/12/21/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/
evidence_grade: B
insights:
  facts: OpenAI 的內部數值顯示進展，未確定下一個能力門檻 以下數值來自 OpenAI 的測試或內部衡量，並非跨公司通用的尺度： - GPT-4 的對數困惑度約為
    0.91；當時模型已具備逐步解題能力，促使研究人員訓練專門執行這類任務的模型。 - Pachocki 表示，分數低於 0.8 時，OpenAI 看到資安與數學方面的「變革性能力」。
    - 約 0.76 時，OpenAI 的一個模型在尚未解決的數學問題上產生了「突破性成果」。 - OpenAI 揭露的一個未公開模型，對數困惑度約為 0.73。Pachocki
    預期約在 0.7 可能出現另一次能力躍升，但不知道會出現哪些能力。 這些是來源描述的觀察與預期，不足以確定 0.7 一定對應特定能力或安全風險。
  analysis: 預訓練曲線有助追蹤，但不等於完整能力評估 根據 AI 評估組織 METR 的初步分析，GPT-4o 與 o1 背後的基礎模型在訓練第一階段結束時，困惑度分數相同；在
    Pachocki 的圖表上，兩者的對數困惑度約為 0.904。 如果評估團隊要追蹤基礎模型的預訓練進展，這類曲線可以提供一個持續觀察的指標；但若決策涉及推理或其他實際能力，就不能只看該曲線，因為它未涵蓋後訓練帶來的差異。
  limitations: 相同困惑度不代表相同能力 目前素材沒有提供跨公司可直接比較的共同尺度，也沒有證據能從特定困惑度精確預測會出現哪一項能力。此外，兩家公司的困惑度圖表都無法告訴外部專家，AI
    距離自行改進有多近。 困惑度因此可作為追蹤線索，但不能單獨證明模型安全，也不能涵蓋模型完成預訓練後的所有變化。
  validation: 建議同時比較預訓練指標與後訓練表現 對評估團隊而言，可先在一致的測量方式下，記錄模型完成預訓練時的困惑度，再比較後訓練前後的目標任務表現。建議控制測量方式與任務條件，並將「困惑度變化」及「任務能力變化」分別記錄，檢查兩者是否一致；這是驗證建議，不是報導已完成的測試。
title_zh: OpenAI 擬用困惑度限制 AI 發展
tldr: OpenAI 提議以困惑度協調發展速度，但指標可能漏掉後訓練能力。
evidence:
- claim: '- GPT-4 的對數困惑度約為 0.91；當時模型已具備逐步解題能力，促使研究人員訓練專門執行這類任務的模型。'
  excerpt: At a log-perplexity of roughly 0.91 on OpenAI’s test, the model had gotten
    good enough at working through problems step by step that researchers decided
    to train models specifically to do it — work that helped lead to reasoning models
    like o1.
- claim: '- Pachocki 表示，分數低於 0.8 時，OpenAI 看到資安與數學方面的「變革性能力」。'
  excerpt: Once scores fell below 0.8, OpenAI saw “transformative capabilities” emerge
    in cybersecurity and math, Pachocki wrote.
- claim: '- 約 0.76 時，OpenAI 的一個模型在尚未解決的數學問題上產生了「突破性成果」。'
  excerpt: By around 0.76, one of its models was producing “groundbreaking results”
    on open math problems.
- claim: '- OpenAI 揭露的一個未公開模型，對數困惑度約為 0.73。Pachocki 預期約在 0.7 可能出現另一次能力躍升，但不知道會出現哪些能力。'
  excerpt: OpenAI, meanwhile, revealed an unreleased model from November with a log-perplexity
    of roughly 0.73, putting it within striking distance of the 0.7 mark where Pachocki
    expects another leap in capabilities.
- claim: 這些是來源描述的觀察與預期，不足以確定 0.7 一定對應特定能力或安全風險。
  excerpt: So what happens when you get to 0.7?
- claim: 根據 AI 評估組織 METR 的初步分析，GPT-4o 與 o1 背後的基礎模型在訓練第一階段結束時，困惑度分數相同；在 Pachocki 的圖表上，兩者的對數困惑度約為
    0.904。
  excerpt: On Pachocki’s chart, GPT-4o and o1 occupy the very same dot, with a log-perplexity
    of roughly 0.904.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:55:43.426367'
score: 86
---

📌 **OpenAI 擬用困惑度限制 AI 發展**

TL;DR：OpenAI 提議以困惑度協調發展速度，但指標可能漏掉後訓練能力。

GPT-4o 與 o1 在複雜數學和程式設計問題上的表現有明顯差異，卻在 OpenAI 用來追蹤模型進展的圖表上落在同一個點。

這不是測量錯誤，而是指標範圍的限制：它反映的是基礎模型完成預訓練時的表現，並未涵蓋讓 o1 更擅長推理的許多後續工作。

🤔 **從訓練算力轉向預測能力**

OpenAI 首席科學家 Jakub Pachocki 提議，AI 公司可以根據共同的困惑度（perplexity）上限，協調限制前沿 AI 的研發速度。

困惑度衡量模型預測文字接續內容的表現。模型會對可能出現的內容分配機率；在大量文字中，模型對實際接續內容越不意外，困惑度就越低。OpenAI 追蹤的是困惑度的對數版本，也稱為預訓練損失（pretraining loss）。

這與以**訓練算力**作為監管依據不同：算力衡量投入多少資源，困惑度則追蹤訓練後的文字預測表現。報導指出，隨著 OpenAI 的分數下降，模型的程式設計與數學能力也有所提升；但這不代表單一分數能完整描述所有能力。

🧩 **共享上限之前，必須先讓數字可比較**

Pachocki 的構想是讓公司對困惑度上限達成共識，以共同限制研究進度。但目前 OpenAI 與 Anthropic 使用各自的內部程式碼與不同單位衡量損失，不能直接比較兩家公司的數值。

因此，即使業界同意某個門檻，也仍需解決它如何對應不同公司的測量方式。報導也指出，兩家公司要在何處畫線並不容易達成共識。

📊 **OpenAI 的內部數值顯示進展，未確定下一個能力門檻**

以下數值來自 OpenAI 的測試或內部衡量，並非跨公司通用的尺度：

- GPT-4 的對數困惑度約為 **0.91**；當時模型已具備逐步解題能力，促使研究人員訓練專門執行這類任務的模型。
- Pachocki 表示，分數低於 **0.8** 時，OpenAI 看到資安與數學方面的「變革性能力」。
- 約 **0.76** 時，OpenAI 的一個模型在尚未解決的數學問題上產生了「突破性成果」。
- OpenAI 揭露的一個未公開模型，對數困惑度約為 **0.73**。Pachocki 預期約在 **0.7** 可能出現另一次能力躍升，但不知道會出現哪些能力。

這些是來源描述的觀察與預期，不足以確定 0.7 一定對應特定能力或安全風險。

💡 **預訓練曲線有助追蹤，但不等於完整能力評估**

根據 AI 評估組織 METR 的初步分析，GPT-4o 與 o1 背後的基礎模型在訓練第一階段結束時，困惑度分數相同；在 Pachocki 的圖表上，兩者的對數困惑度約為 **0.904**。

如果評估團隊要追蹤基礎模型的預訓練進展，這類曲線可以提供一個持續觀察的指標；但若決策涉及推理或其他實際能力，就不能只看該曲線，因為它未涵蓋後訓練帶來的差異。

⚠️ **相同困惑度不代表相同能力**

目前素材沒有提供跨公司可直接比較的共同尺度，也沒有證據能從特定困惑度精確預測會出現哪一項能力。此外，兩家公司的困惑度圖表都無法告訴外部專家，AI 距離自行改進有多近。

困惑度因此可作為追蹤線索，但不能單獨證明模型安全，也不能涵蓋模型完成預訓練後的所有變化。

🎯 **建議同時比較預訓練指標與後訓練表現**

對評估團隊而言，可先在一致的測量方式下，記錄模型完成預訓練時的困惑度，再比較後訓練前後的目標任務表現。建議控制測量方式與任務條件，並將「困惑度變化」及「任務能力變化」分別記錄，檢查兩者是否一致；這是驗證建議，不是報導已完成的測試。

🔗 **來源**
- 標題：OpenAI thinks ‘perplexity’ could help put a speed limit on AI — researchers see some blind spots
- 作者／機構：Aditya Mehta
- 連結：https://techcrunch.com/2026/12/21/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/

#OpenAI #Perplexity #AISafety #AIEvaluation #Pretraining #PostTraining #ReasoningModels #FrontierAI #MachineLearning #AIGovernance
