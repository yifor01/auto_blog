---
title: Grok 5 and River-1-Base
source: Simon Willison
url: https://simonwillison.net/2026/Dec/31/grok-5-river-1/
evidence_grade: B
insights:
  facts: 已揭露訓練資源，但效能證據有限 - Grok 5 訓練規模：SpaceX Super Intelligence 稱使用 22 萬張 NVIDIA
    GPU 訓練 11 天。訓練期間，機櫃用電中位數為額定功率的 86%；每座 GB300 NVL72 機櫃的額定功率為 136 千瓦。這不是整體訓練耗電量。
    - Grok 5 評分：Artificial Analysis 給予 60 分，比其先前最強的 Grok 4.7 高 25 分，並與 Gemini 4 Neon
    同分。素材未提供該評分的測試細節。 - River-1-Base 訓練成本：River 稱由 4 人團隊在約 60 天內完成，使用約 138 萬 GB300
    GPU 小時；以每小時 5.45 美元的示例市場價格估算，總成本約 750 萬美元。
  analysis: 訓練規模與開放權重，分別回答不同問題 如果團隊關心模型取得與後續調整，River 公布的權重和授權條件較具參考價值；如果關心大型訓練的硬體運用，Grok
    5 公布的機櫃用電數字則提供了一個觀察角度。兩者揭露的資料不同，不能直接作為孰優孰劣的比較。
  limitations: 架構細節與可重現證據仍不足 素材沒有提供足以重現兩款模型訓練的完整方法，也沒有兩者在相同條件下的直接效能比較。Grok 5 的內部工程基準表現屬於發布方宣稱；River-1-Base
    的實際任務表現則未在素材中提供。
  validation: 建議先以自身任務比較，再評估使用門檻 若團隊有機會取得兩款模型，建議先選定相同任務與測試資料，比較輸出品質及使用成本；同時記錄模型版本與使用條件。由於素材中的
    River 是基礎模型，Grok 5 則是作者取得的測試版，解讀結果時也應保留這項差異。
title_zh: Grok 5 與 River 的訓練規模對照
tldr: 兩款模型揭露訓練資源，供工程師比較規模與使用門檻。
evidence:
- claim: River-1-Base 則標示總參數量為 2.66 兆、啟用參數量為 528 億，上下文長度為 1M。素材未說明其參數啟用機制，因此不能僅憑這些數字判斷其架構或推論成本。
  excerpt: 'River-1-Base is a “2.66T-parameter open-weight model (52.8B active, 1M
    context)”: Built end-to-end by a team of 4 in ~60 days on NVIDIA GB300 GPUs [...]
    the entire run consumed roughly 1.38M GB300 GPU-hours, or ~$7.5M all-in at an
    example $5.45/hr market rate (~$6M at steady-state speed) 2.66T parameters works
    out as 5.32 TB on Hugging Face, where it’s released under an open weight license
    that requires that any downstream model clearly carry “River” in its name.'
- claim: '- Grok 5 訓練規模：SpaceX Super Intelligence 稱使用 22 萬張 NVIDIA GPU 訓練 11 天。訓練期間，機櫃用電中位數為額定功率的
    86%；每座 GB300 NVL72 機櫃的額定功率為 136 千瓦。這不是整體訓練耗電量。'
  excerpt: During Grok 5’s training, the median rack ran at 86% of its rated power
    and our next model is already running at 91%.
- claim: '- River-1-Base 訓練成本：River 稱由 4 人團隊在約 60 天內完成，使用約 138 萬 GB300 GPU 小時；以每小時
    5.45 美元的示例市場價格估算，總成本約 750 萬美元。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2027-01-01T22:50:03.447219'
score: 74
---

📌 Grok 5 與 River 的訓練規模對照

TL;DR：兩款模型揭露訓練資源，供工程師比較規模與使用門檻。

🎣 **同一天發布，兩種不同的資訊透明度**

Grok 5 公布了訓練硬體與機櫃用電情況；River-1-Base 則提供開放權重，以及訓練所需的 GPU 時數與估計成本。

兩者都談到了訓練規模，但能從這些數字推斷多少實際效能，仍需要小心區分。

🧩 **Grok 5 採用循環式 Transformer，River 公布啟用參數量**

SpaceX Super Intelligence 表示，Grok 5 是一個 1.8 兆參數的循環式 Transformer（looped Transformer），以 100 兆個 token 訓練，並首次使用該團隊的新 C++ 技術堆疊。素材沒有進一步說明循環機制或訓練方法的細節。

River-1-Base 則標示總參數量為 2.66 兆、啟用參數量為 528 億，上下文長度為 1M。素材未說明其參數啟用機制，因此不能僅憑這些數字判斷其架構或推論成本。

🤔 **開放權重提供取得方式，但授權有命名條件**

River-1-Base 以開放權重授權發布，權重大小為 5.32 TB；授權要求任何下游模型的名稱明確包含「River」。相較之下，素材將 Grok 5 描述為封閉前沿模型團隊發布的模型，作者取得的是測試版存取權。

對考慮使用 River-1-Base 的團隊而言，權重容量與下游模型命名條件都是事前需要確認的事項。原文作者尚未試用該模型，並表示希望取得指令微調（instruct-tuned）版本。

📊 **已揭露訓練資源，但效能證據有限**

- **Grok 5 訓練規模**：SpaceX Super Intelligence 稱使用 22 萬張 NVIDIA GPU 訓練 11 天。訓練期間，機櫃用電中位數為額定功率的 86%；每座 GB300 NVL72 機櫃的額定功率為 136 千瓦。這不是整體訓練耗電量。
- **Grok 5 評分**：Artificial Analysis 給予 60 分，比其先前最強的 Grok 4.7 高 25 分，並與 Gemini 4 Neon 同分。素材未提供該評分的測試細節。
- **River-1-Base 訓練成本**：River 稱由 4 人團隊在約 60 天內完成，使用約 138 萬 GB300 GPU 小時；以每小時 5.45 美元的示例市場價格估算，總成本約 750 萬美元。

💡 **訓練規模與開放權重，分別回答不同問題**

如果團隊關心模型取得與後續調整，River 公布的權重和授權條件較具參考價值；如果關心大型訓練的硬體運用，Grok 5 公布的機櫃用電數字則提供了一個觀察角度。兩者揭露的資料不同，不能直接作為孰優孰劣的比較。

⚠️ **架構細節與可重現證據仍不足**

素材沒有提供足以重現兩款模型訓練的完整方法，也沒有兩者在相同條件下的直接效能比較。Grok 5 的內部工程基準表現屬於發布方宣稱；River-1-Base 的實際任務表現則未在素材中提供。

🎯 **建議先以自身任務比較，再評估使用門檻**

若團隊有機會取得兩款模型，建議先選定相同任務與測試資料，比較輸出品質及使用成本；同時記錄模型版本與使用條件。由於素材中的 River 是基礎模型，Grok 5 則是作者取得的測試版，解讀結果時也應保留這項差異。

🔗 **來源**
- 標題：Grok 5 and River-1-Base
- 作者／機構：Simon Willison
- 連結：https://simonwillison.net/2026/Dec/31/grok-5-river-1/

#Grok5 #River1Base #LLM #Transformer #OpenWeights #ModelTraining #GPU #AIBenchmarks #TrainingCompute #Inference
