---
title: OpenAI Shares Perplexity As Measure of Intelligence
source: Don't Worry About the Vase
url: https://thezvi.wordpress.com/2026/11/30/openai-shares-perplexity-as-measure-of-intelligence/
model: gpt-6.1-terra
generated_at: '2026-12-01T08:03:08.174271'
score: 79
---

📌 OpenAI 公布困惑度，尋求安全比較基準

TL;DR：OpenAI 提議用預訓練損失追蹤模型進展，供業界討論安全標準。

🎣 **模型變強了，該用什麼衡量？**

運算量增加不一定能完整反映 AI 進展：運算效率的提升，也可能推動能力成長。OpenAI 現在提出另一個候選指標，並公開自身的預訓練進度，希望促進業界建立共同的安全衡量基礎。

🧩 **用基礎模型的預訓練損失比較進展**

OpenAI 首席科學家 Jakub Pachocki 提議，以困惑度（perplexity）作為模型開發者之間的比較指標，並作為制定共同安全標準的參考。

報導聚焦的數值是基礎模型的對數困惑度（log-perplexity），也就是交叉熵損失（cross-entropy loss），可視為預訓練損失的衡量方式。Pachocki 表示，公開內部測量結果會讓競爭對手更清楚 OpenAI 的進度，但他認為建立業界共同安全措施更為迫切。

📊 **Microsoft 已用相同條件公布一筆數值**

Microsoft 表示，經 OpenAI 同意後，以 OpenAI 的保留評估集測量 **MAI-2 Base**，得到的對數困惑度為 **0.819**，與 GPT-5.6 Sol 的基礎模型處於相近範圍。

由於這次比較使用相同評估集與詞元化工具（tokenizer），Microsoft 表示兩者的數值可直接比較。它也指出，未來若要跨使用不同詞元化工具的實驗室比較，可能需要改用每位元組位元數（bits-per-byte，BPB），並使用不同的評估資料集。

⚠️ **困惑度有參考價值，但不足以完整衡量能力**

報導作者 TheZvi 認為，圖表顯示困惑度可以反映某一類進展，但不能單獨作為完整指標。他指出，部分模型的預訓練數值相近，進展也可能來自後訓練（post-training）與轉向推理模型。

跨模型比較還有幾個待確認的問題：

- 報導提到，有人擔心圖表未修正不同詞元化工具帶來的差異。
- OpenAI 承認，此處使用的保留資料量較小；另有觀點擔心圖表形狀可能是測量產物。
- METR 的 Tenobrus 認為困惑度比單看運算量更有方向性，但不確定它是否就是協調模型發展步調的正確指標。

🎯 **評估模型時，先確認比較條件**

對工程師而言，這項提議提供了一個追蹤預訓練進度的候選指標；但在解讀跨模型數值前，應先確認評估集與詞元化工具是否一致。困惑度也應搭配其他能力評估解讀，避免把單一預訓練指標當成模型整體能力的完整答案。

🔗 **來源**
- 標題：OpenAI Shares Perplexity As Measure of Intelligence
- 作者／機構：TheZvi
- 連結：https://thezvi.wordpress.com/2026/11/30/openai-shares-perplexity-as-measure-of-intelligence/

#OpenAI #Perplexity #CrossEntropy #Pretraining #BaseModel #ModelEvaluation #AISafety #AITransparency #Tokenization #BitsPerByte
