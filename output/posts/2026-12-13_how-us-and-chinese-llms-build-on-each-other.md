---
title: How US and Chinese LLMs Build on Each Other
source: Sebastian Raschka
url: https://magazine.sebastianraschka.com/p/how-us-and-chinese-llms-build-on
evidence_grade: B
insights:
  facts: 架構整理顯示採用關係，但未提供效能數據 Raschka 表示，幾乎所有基於 Transformer 的 LLM 都使用 RoPE，並以其架構資料集作為觀察依據。提供的摘要沒有列出採用比例，也沒有提供
    RoPE 與其他位置設計的效能數據。
  analysis: 選擇架構元件時，來源與適用性要分開判斷 如果團隊需要評估位置設計，引用紀錄有助於追溯設計來源；但是否適合自己的模型，仍需比較實際任務表現，不能只憑其他模型採用便下結論。
  limitations: 架構相似不證明直接傳承，也不代表效能相同 作者說明，圖中的連線並不完整，文章也未納入訓練技術：原因之一是多數團隊不公開訓練細節，難以確認技術歸屬與使用情況。因此，這份整理不能視為模型能力來源的完整清單。
  validation: 建議在固定條件下比較位置設計 若團隊正考慮採用 RoPE，建議在可行的前提下固定其他模型架構與訓練條件，比較 RoPE 和替代位置設計，並以目標任務表現作為決策指標。這是建議的驗證方式，並非來源已完成的測試。
title_zh: 中美模型架構如何互相借鏡
tldr: 從 RoPE 看模型架構如何跨團隊傳承，以及引用證據的邊界。
evidence:
- claim: RoFormer 論文提出 RoPE，LLaMA 論文則明確將此設計歸功於 RoFormer，因此作者將其列為中國團隊的設計被美國團隊採用的例子。作者也補充，GPT-NeoX-20B
    在 LLaMA 出現之前就已使用 RoPE，提醒讀者不要把這條連線誤讀為完整的採用歷程。
  excerpt: (For completeness, EleutherAI’s GPT-NeoX-20B already used RoPE in 2022,
    before LLaMA came out.) Today, almost every transformer-based LLM uses RoPE (see
    my LLM Architecture Gallery if you want to inspect them).
model: gpt-6.1-terra
generated_at: '2026-12-12T19:07:18.155526'
score: 68
---

📌 中美模型架構如何互相借鏡

TL;DR：從 RoPE 看模型架構如何跨團隊傳承，以及引用證據的邊界。

模型架構中的相同設計，不一定代表兩個團隊之間有直接傳承。要釐清技術從哪裡來，引用紀錄與「看起來很像」的設計，不能畫上等號。

Sebastian Raschka 在文章中整理美國與中國模型團隊的架構元件，並區分有文件佐證的採用關係，以及尚無法確認直接關聯的相似設計。

🧩 **RoPE 讓相對位置進入注意力分數**

旋轉位置編碼（rotary positional embedding，RoPE）的作用，是在注意力機制（attention）中加入位置資訊。RoFormer 的做法是對查詢（query）與鍵（key）中的特徵兩兩旋轉：旋轉幅度取決於 token 的位置，而每組特徵有自己的旋轉速率。

例如，位置 5 的 token 回看位置 2，兩者相距 3；若在前面加入 3 個 token，位置變成 8 與 5，距離仍是 3。文章指出，這個相對距離會透過 RoPE 進入注意力分數。

RoPE 並非唯一的位置處理方式。作者提到，Inkling 2 Small 使用的是可學習的相對位置偏置，而非 RoPE；摘要未提供兩者的效能比較。

🤔 **引用紀錄與設計相似，是不同層次的證據**

RoFormer 論文提出 RoPE，LLaMA 論文則明確將此設計歸功於 RoFormer，因此作者將其列為中國團隊的設計被美國團隊採用的例子。作者也補充，GPT-NeoX-20B 在 LLaMA 出現之前就已使用 RoPE，提醒讀者不要把這條連線誤讀為完整的採用歷程。

文章使用兩種連線標示證據強度：

- **實線**：後續團隊引用先前工作，或在技術報告中明確記載使用該元件。
- **虛線**：兩個模型有相同概念，但作者無法建立直接關聯。

例如，Primer 與 Kimi Linear 都對 query、key 和 value 使用短卷積，但作者指出，Kimi Linear 的作者在此引用的是 Gated DeltaNet，不能僅憑設計相似就認定兩者有直接傳承。

📊 **架構整理顯示採用關係，但未提供效能數據**

Raschka 表示，幾乎所有基於 Transformer 的 LLM 都使用 RoPE，並以其架構資料集作為觀察依據。提供的摘要沒有列出採用比例，也沒有提供 RoPE 與其他位置設計的效能數據。

💡 **選擇架構元件時，來源與適用性要分開判斷**

如果團隊需要評估位置設計，引用紀錄有助於追溯設計來源；但是否適合自己的模型，仍需比較實際任務表現，不能只憑其他模型採用便下結論。

⚠️ **架構相似不證明直接傳承，也不代表效能相同**

作者說明，圖中的連線並不完整，文章也未納入訓練技術：原因之一是多數團隊不公開訓練細節，難以確認技術歸屬與使用情況。因此，這份整理不能視為模型能力來源的完整清單。

🎯 **建議在固定條件下比較位置設計**

若團隊正考慮採用 RoPE，建議在可行的前提下固定其他模型架構與訓練條件，比較 RoPE 和替代位置設計，並以目標任務表現作為決策指標。這是建議的驗證方式，並非來源已完成的測試。

🔗 **來源**
- 標題：How US and Chinese LLMs Build on Each Other
- 作者／機構：Sebastian Raschka
- 連結：https://magazine.sebastianraschka.com/p/how-us-and-chinese-llms-build-on

#LLM #ModelArchitecture #OpenWeights #RoPE #PositionalEmbedding #Attention #Transformer #RoFormer #LLaMA #MachineLearning
