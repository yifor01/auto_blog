---
title: 🗞️DeepSeek Eyes $250B IPO, OpenAI’s Chinese Subsidiary, and Alibaba Doubles
  Down on Enterprise AI
source: Recode China AI
url: https://www.recodechinaai.com/p/deepseek-eyes-250b-ipo-openais-chinese
evidence_grade: B
insights:
  facts: 基準分數與 API 價格各有適用條件 - Ling-3.2-flash：相較 Ling-3.1-flash-1019，DeepSWE 分數從 59.7%
    升至 72.1%，Terminal-Bench-Science 通過率從 4.3% 升至 19.1%。素材未提供完整測試設定。 - LongCat-AudioDiT2：蒸餾後的
    35 億參數模型，在英文評估的詞錯誤率為 1.31%；在具挑戰性的中文評估中，字元錯誤率為 4.72%。兩者使用不同語言與指標，不宜直接比較。 - HappyWan：標準
    API 輸出價格為 480p 每秒人民幣 0.30 元、720p 每秒 0.60 元、1080p 每秒 1.20 元。45 秒 1080p 輸出為人民幣 54
    元，不含輸入費用。
  analysis: 選型取決於任務，而非單一模型規格 如果團隊需要自行部署多模態模型，Ling-3.2-flash 的權重授權與 MoE 設計值得評估；若需求是影片或語音生成，則應分別檢查長度、輸入形式與生成品質。HappyWan
    的 API 計價可用來初估輸出成本，但實際支出仍取決於輸入費用。
  limitations: 缺少跨模型比較與實際部署證據 上述分數來自不同任務，不能用來排列模型整體能力。素材也未提供完整基準設定、實際硬體需求，以及各模型在目標工作負載下的延遲或成本，因此尚不足以判定哪種方案更適合特定團隊。
  validation: 建議用相同任務資料測試品質與成本 選型時可先挑選少量具代表性的內部任務，讓候選方案處理相同輸入，固定輸出長度與品質要求。再依任務比較正確率或生成品質，並記錄延遲、硬體資源或完整
    API 費用；這是建議的驗證方式，並非素材已完成的測試。
title_zh: 中國多模態模型更新與取捨
tldr: 多家廠商發布多模態模型，選型需分開評估能力、成本與部署條件。
evidence:
- claim: '- Ling-3.2-flash：相較 Ling-3.1-flash-1019，DeepSWE 分數從 59.7% 升至 72.1%，Terminal-Bench-Science
    通過率從 4.3% 升至 19.1%。素材未提供完整測試設定。'
  excerpt: Compared with Ling-3.1-flash-1019, its DeepSWE score increased from 59.7%
    to 72.1%, while its Terminal-Bench-Science pass rate rose from 4.3% to 19.1%.
- claim: '- LongCat-AudioDiT2：蒸餾後的 35 億參數模型，在英文評估的詞錯誤率為 1.31%；在具挑戰性的中文評估中，字元錯誤率為 4.72%。兩者使用不同語言與指標，不宜直接比較。'
  excerpt: Its distilled 3.5B model achieved a 1.31% English word error rate and a
    4.72% character error rate on a challenging Chinese-language evaluation.
- claim: '- HappyWan：標準 API 輸出價格為 480p 每秒人民幣 0.30 元、720p 每秒 0.60 元、1080p 每秒 1.20 元。45
    秒 1080p 輸出為人民幣 54 元，不含輸入費用。'
  excerpt: Standard API output pricing is RMB0.30, RMB0.60 and RMB1.20 per second
    for 480p, 720p and 1080p, respectively.
model: gpt-6.1-terra
generated_at: '2026-12-14T07:15:22.070586'
score: 60
---

📌 中國多模態模型更新與取捨

TL;DR：多家廠商發布多模態模型，選型需分開評估能力、成本與部署條件。

🎣 **參數規模之外，模型如何處理與生成資料更值得關注**

同樣是多模態 AI，文字與文件理解、影片生成、語音合成所需的能力並不相同。近期發布的模型分別提供了不同設計，但公開摘要中的基準與價格，也各自有解讀邊界。

🧩 **Ling-3.2-flash 以 MoE 區分總參數與啟用參數**

螞蟻集團旗下 inclusionAI 以 MIT 授權發布 Ling-3.2-flash 權重。這是混合專家模型（Mixture of Experts，MoE），總參數為 5,600 億，每次啟用 250 億參數，上下文視窗為 100 萬 token。

這項設計讓「總參數」與「啟用參數」成為兩個不同的規模指標。評估部署需求時，不能只看其中一個數字；素材未提供記憶體需求、硬體配置或推論速度。

🧩 **影片與語音模型分別處理生成長度和推論步數**

阿里巴巴的 HappyWan 支援生成最長 45 秒的影片，最多可使用 70 個參考輸入，包括 50 張圖片、10 支影片與 10 個音訊檔。素材列出不同解析度的 API 輸出價格，但未提供與其他影片模型的品質或成本比較。

美團的 LongCat-AudioDiT2 則包含兩種語音合成模型：25 億參數的區塊自迴歸模型（block-autoregressive）與 35 億參數的非自迴歸模型（non-autoregressive），兩者都支援中英文。團隊結合強化學習（reinforcement learning）與蒸餾（distillation），將推論減至兩個擴散步驟。素材沒有說明與蒸餾前相比的延遲或品質變化。

📊 **基準分數與 API 價格各有適用條件**

- **Ling-3.2-flash**：相較 Ling-3.1-flash-1019，DeepSWE 分數從 59.7% 升至 72.1%，Terminal-Bench-Science 通過率從 4.3% 升至 19.1%。素材未提供完整測試設定。
- **LongCat-AudioDiT2**：蒸餾後的 35 億參數模型，在英文評估的詞錯誤率為 1.31%；在具挑戰性的中文評估中，字元錯誤率為 4.72%。兩者使用不同語言與指標，不宜直接比較。
- **HappyWan**：標準 API 輸出價格為 480p 每秒人民幣 0.30 元、720p 每秒 0.60 元、1080p 每秒 1.20 元。45 秒 1080p 輸出為人民幣 54 元，**不含輸入費用**。

💡 **選型取決於任務，而非單一模型規格**

如果團隊需要自行部署多模態模型，Ling-3.2-flash 的權重授權與 MoE 設計值得評估；若需求是影片或語音生成，則應分別檢查長度、輸入形式與生成品質。HappyWan 的 API 計價可用來初估輸出成本，但實際支出仍取決於輸入費用。

⚠️ **缺少跨模型比較與實際部署證據**

上述分數來自不同任務，不能用來排列模型整體能力。素材也未提供完整基準設定、實際硬體需求，以及各模型在目標工作負載下的延遲或成本，因此尚不足以判定哪種方案更適合特定團隊。

🎯 **建議用相同任務資料測試品質與成本**

選型時可先挑選少量具代表性的內部任務，讓候選方案處理相同輸入，固定輸出長度與品質要求。再依任務比較正確率或生成品質，並記錄延遲、硬體資源或完整 API 費用；這是建議的驗證方式，並非素材已完成的測試。

🔗 **來源**
- 標題：🗞️DeepSeek Eyes $250B IPO, OpenAI’s Chinese Subsidiary, and Alibaba Doubles Down on Enterprise AI
- 作者／機構：Tony Peng／Recode China AI
- 連結：https://www.recodechinaai.com/p/deepseek-eyes-250b-ipo-openais-chinese

#AI #MultimodalAI #MoE #OpenWeights #VideoGeneration #SpeechSynthesis #ModelDistillation #Inference #AIBenchmarks #EnterpriseAI
