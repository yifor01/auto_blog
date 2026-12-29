---
title: Can a word-guessing game keep AI under control?
source: TechCrunch AI
url: https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/
evidence_grade: B
insights:
  facts: OpenAI 的分數與能力里程碑來自內部測試 依報導引述 OpenAI 的資料，以下數值是該公司測試中的對數困惑度，不能直接套用到其他公司的量測：
    - 約 0.91：GPT-4 已能較好地逐步解題，研究人員因而決定針對這種能力訓練模型。 - 低於 0.8：Pachocki 表示，OpenAI 觀察到資安與數學領域出現「變革性能力」。
    - 約 0.76：Pachocki 表示，某個模型在未解數學問題上產生了「突破性成果」。 - 約 0.73：OpenAI 揭露的一個 11 月未發布模型所達到的數值。
    Pachocki 預期約 0.7 時可能再次出現能力躍進，但不知道具體會出現哪些能力。報導未提供這些里程碑的完整測試資料或比較基準。
  analysis: 同樣的預訓練分數，可能對應不同推理能力 AI 評估組織 METR 的初步分析指出，GPT-4o 與 o1 背後的基礎模型在第一階段訓練結束時，困惑度分數完全相同。OpenAI
    圖表將兩者標在約 0.904，但 o1 在複雜數學與程式問題上的表現明顯更好。 關鍵在於，圖表記錄的是預訓練結束時的表現，沒有涵蓋讓 o1 推理能力提升的許多後續工作。如果團隊只用這個分數判斷能力，可能會漏看後訓練（post-training）帶來的變化。
  limitations: 單一門檻無法說明模型具備哪些能力 即使實驗室同意採用 0.7 作為界線，不同測量方式與單位仍使跨公司比較不明確。另一方面，困惑度圖表也無法告訴外界，AI
    距離自行改進還有多遠。 因此，現有資料支持將困惑度視為值得追蹤的訊號，尚不足以證明它能單獨代表完整能力或作為通用安全門檻。
  validation: 建議並行比較預訓練指標與實際任務 若團隊想評估這項指標的用途，可先在相同測試文字、測量方式及訓練階段下，比較模型的困惑度；再另行比較其數學與程式任務表現，觀察分數相近的模型是否仍有能力差距。這是建議的驗證方式，素材未提供此比較的完整結果。
title_zh: OpenAI 困惑度能替 AI 限速嗎？
tldr: OpenAI 提議用困惑度管控 AI 發展，但指標看不到部分推理能力。
evidence:
- claim: '- 約 0.91：GPT-4 已能較好地逐步解題，研究人員因而決定針對這種能力訓練模型。'
  excerpt: At a log-perplexity of roughly 0.91 on OpenAI’s test, the model had gotten
    good enough at working through problems step by step that researchers decided
    to train models specifically to do it — work that helped lead to reasoning models
    like o1.
- claim: '- 低於 0.8：Pachocki 表示，OpenAI 觀察到資安與數學領域出現「變革性能力」。'
  excerpt: Once scores fell below 0.8, OpenAI saw “transformative capabilities” emerge
    in cybersecurity and math, Pachocki wrote.
- claim: '- 約 0.76：Pachocki 表示，某個模型在未解數學問題上產生了「突破性成果」。'
  excerpt: By around 0.76, one of its models was producing “groundbreaking results”
    on open math problems.
- claim: '- 約 0.73：OpenAI 揭露的一個 11 月未發布模型所達到的數值。'
  excerpt: OpenAI, meanwhile, revealed an unreleased model from November with a log-perplexity
    of roughly 0.73, putting it within striking distance of the 0.7 mark where Pachocki
    expects another leap in capabilities.
- claim: Pachocki 預期約 0.7 時可能再次出現能力躍進，但不知道具體會出現哪些能力。報導未提供這些里程碑的完整測試資料或比較基準。
  excerpt: So what happens when you get to 0.7?
- claim: AI 評估組織 METR 的初步分析指出，GPT-4o 與 o1 背後的基礎模型在第一階段訓練結束時，困惑度分數完全相同。OpenAI 圖表將兩者標在約
    0.904，但 o1 在複雜數學與程式問題上的表現明顯更好。
  excerpt: On Pachocki’s chart, GPT-4o and o1 occupy the very same dot, with a log-perplexity
    of roughly 0.904.
- claim: 即使實驗室同意採用 0.7 作為界線，不同測量方式與單位仍使跨公司比較不明確。另一方面，困惑度圖表也無法告訴外界，AI 距離自行改進還有多遠。
  excerpt: So what happens when you get to 0.7?
model: gpt-6.1-terra
generated_at: '2026-12-29T01:14:41.198387'
score: 81
---

📌 OpenAI 困惑度能替 AI 限速嗎？

TL;DR：OpenAI 提議用困惑度管控 AI 發展，但指標看不到部分推理能力。

🎣 GPT-4o 與 o1 解複雜數學及程式問題的能力有明顯差異，卻在 OpenAI 的圖表上落在同一個點。若要用這個數字替 AI 研究設定速度上限，這個盲點就不能忽略。

🤔 **從預測下一個詞，衡量模型的進展**

困惑度（perplexity）衡量模型在大量文字中，對實際出現的後續內容平均有多「意外」。模型給出的機率越符合實際內容，困惑度就越低。

這與 LLM 的預訓練（pretraining）有關：模型透過預測接下來的內容學習語言。OpenAI 追蹤的是困惑度的對數形式，也稱為預訓練損失（pretraining loss）。報導指出，隨著這項分數下降，OpenAI 模型的程式撰寫與數學能力也有所提升。

OpenAI 首席科學家 Jakub Pachocki 因此提議，AI 公司可以根據困惑度共同設定限制，藉此約束前沿 AI 研究的發展速度。

🧩 **與訓練算力門檻相比，它追蹤的是訓練結果**

美國拜登政府 2023 年的 AI 行政命令，曾以訓練模型所用的算力決定哪些開發者必須向政府通報。報導指出，訓練算力愈來愈難作為模型最終能力的替代指標。

困惑度的切入點不同：它不只看投入多少算力，而是觀察訓練後的模型有多擅長預測文字。Pachocki 認為，即使模型很快就超越許多既有測試，這項指標仍有助於追蹤進展。

但要用它制定共同上限，首先需要讓不同實驗室的測量結果能夠比較。報導指出，OpenAI 與 Anthropic 使用各自的內部程式碼和不同單位，因此目前不能直接比較兩家公司公布的數字。

📊 **OpenAI 的分數與能力里程碑來自內部測試**

依報導引述 OpenAI 的資料，以下數值是該公司測試中的對數困惑度，不能直接套用到其他公司的量測：

- **約 0.91**：GPT-4 已能較好地逐步解題，研究人員因而決定針對這種能力訓練模型。
- **低於 0.8**：Pachocki 表示，OpenAI 觀察到資安與數學領域出現「變革性能力」。
- **約 0.76**：Pachocki 表示，某個模型在未解數學問題上產生了「突破性成果」。
- **約 0.73**：OpenAI 揭露的一個 11 月未發布模型所達到的數值。

Pachocki 預期約 0.7 時可能再次出現能力躍進，但不知道具體會出現哪些能力。報導未提供這些里程碑的完整測試資料或比較基準。

💡 **同樣的預訓練分數，可能對應不同推理能力**

AI 評估組織 METR 的初步分析指出，GPT-4o 與 o1 背後的基礎模型在第一階段訓練結束時，困惑度分數完全相同。OpenAI 圖表將兩者標在約 0.904，但 o1 在複雜數學與程式問題上的表現明顯更好。

關鍵在於，圖表記錄的是預訓練結束時的表現，沒有涵蓋讓 o1 推理能力提升的許多後續工作。如果團隊只用這個分數判斷能力，可能會漏看後訓練（post-training）帶來的變化。

⚠️ **單一門檻無法說明模型具備哪些能力**

即使實驗室同意採用 0.7 作為界線，不同測量方式與單位仍使跨公司比較不明確。另一方面，困惑度圖表也無法告訴外界，AI 距離自行改進還有多遠。

因此，現有資料支持將困惑度視為值得追蹤的訊號，尚不足以證明它能單獨代表完整能力或作為通用安全門檻。

🎯 **建議並行比較預訓練指標與實際任務**

若團隊想評估這項指標的用途，可先在相同測試文字、測量方式及訓練階段下，比較模型的困惑度；再另行比較其數學與程式任務表現，觀察分數相近的模型是否仍有能力差距。這是建議的驗證方式，素材未提供此比較的完整結果。

🔗 **來源**
- 標題：Can a word-guessing game keep AI under control?
- 作者／機構：Aditya Mehta
- 連結：https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/

#AI #AISafety #Perplexity #Pretraining #PostTraining #LLM #Reasoning #ModelEvaluation #AIGovernance #OpenAI
