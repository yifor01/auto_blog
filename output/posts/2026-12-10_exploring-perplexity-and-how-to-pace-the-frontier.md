---
title: Exploring Perplexity and How to Pace the Frontier
source: Don't Worry About the Vase
url: https://thezvi.wordpress.com/2026/12/09/exploring-perplexity-and-how-to-pace-the-frontier/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:11:43.151972'
score: 72
---

📌 困惑度能否為前沿模型設限？

TL;DR：困惑度可追蹤預訓練進展，但管控模型風險仍需搭配其他指標。

🎣 **模型的訓練損失下降，不代表風險全都看得見**

如果要替前沿 AI 模型的發展設下停止點，該用什麼指標判斷？OpenAI 首席科學家 Jakub Pachocki 主張關注基礎模型的對數困惑度；Anthropic 隨後分享了自己的預訓練損失曲線，也指出這項指標不適合單獨用來設限。

🤔 **困惑度提供一條觀察預訓練進展的曲線**

Pachocki 擔憂 AI 軍備競賽可能催生人類無法控制的系統，主張不應訓練無法控制的模型。他也提醒，AI 即使尚未主導完整研究計畫，已能在發展研究想法時提供人類研究者未察覺的建議，可能加速預訓練的進展。

OpenAI 提議以基礎模型的對數困惑度（log-perplexity），也就是預訓練損失，作為觀察前沿模型能力的一項指標。Anthropic 共同創辦人暨首席科學官 Jared Kaplan 認為，損失可用於預測模型完成預訓練後的能力；此外，它能在後訓練之前測量，讓開發者較早掌握模型的潛在風險。

📊 **兩家實驗室的曲線可觀察趨勢，數值卻不能直接比較**

OpenAI 與 Anthropic 都分享了各自的困惑度或預訓練損失資料。Kaplan 提醒，由於資料集與詞元化（tokenization）等選擇可能不同，在各方使用保留資料集（held-out dataset）進行標準化之前，不能直接比較不同實驗室或模型家族的數值；目前較有意義的是觀察曲線形狀。

文章作者 TheZvi 根據兩家曲線判讀，認為兩者近期在困惑度上的進展都加快，且內部模型比各自已發布的最佳模型更強。這是作者對圖表的解讀，不代表兩家實驗室的數值可以直接排序。

⚠️ **只限制預訓練損失，可能留下三個缺口**

Kaplan 提出，若把損失作為唯一限制依據，至少有三項問題：

- **看不到所有能力變化。**大規模強化學習（reinforcement learning，RL）可能帶來顯著能力提升，預訓練損失卻幾乎不變。
- **指標容易被操弄。**實驗室可能讓損失數值看起來更差，而不使最終模型變弱。
- **可能把開發推向更多 RL。**若只限制預訓練損失，實驗室可能轉而擴大 RL；Kaplan 與 TheZvi 都對這種誘因表示擔憂。

Kaplan 也指出，損失仍比總訓練運算量更能反映模型能力，但完整的發展節奏管控機制需要其他指標配合。例如，除了預訓練損失，也可追蹤訓練完成後的整體能力，使用類似 Epoch Capabilities Index（ECI）的指標。

💡 **政策討論也在尋找其他約束方式**

文章提到，加州提出 AB 1 與 SB 27，TheZvi 支持兩項措施，但認為兩者仍有待完善，尤其是 SB 27。素材未提供法案條文細節。

Dwarkesh Patel 另提議，模型必須先公開，才能用於內部 AI 研發。TheZvi 表示理解這項提案的動機，但擔心它會產生不良誘因。

🎯 **追蹤能力時，別把單一數值當成完整風險評估**

對模型開發與評估團隊而言，預訓練損失可作為早期觀察訊號，但解讀時應留意資料集與詞元化設定，避免直接比較未標準化的跨實驗室數值。若目的是評估能力與風險，也應同時關注後訓練結果，而非只依賴預訓練曲線。

🔗 **來源**
- 標題：Exploring Perplexity and How to Pace the Frontier
- 作者／機構：TheZvi
- 連結：https://thezvi.wordpress.com/2026/12/09/exploring-perplexity-and-how-to-pace-the-frontier/

#AI #Perplexity #Pretraining #FrontierModels #AIEvaluation #AIGovernance #AISafety #ReinforcementLearning #ModelCapabilities #MachineLearning
