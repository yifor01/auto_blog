---
title: Alibaba Qwen Releases Qwen-Audio-4 Live, ASR and TTS Voice Models
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/31/qwen-audio-4-live-asr-tts/
evidence_grade: B
insights:
  analysis: 待命模式降低閒置費率，但音訊仍須串流 Live 的待命模式（Standby mode）可將閒置期間的工作階段費率減半。不過，只有語音能喚醒工作階段，音訊必須持續串流；待命設定也必須在第一次
    `session.update` 時確定。 如果團隊需要長時間維持語音工作階段，待命費率值得納入成本規劃；但音訊持續串流的要求，也應列入整合評估。
  facts: 評測結果來自不同來源，成本另計背景推理 - Live：阿里巴巴表示，在六項 FDB 指標中有五項排名第一，領先 GPT-Live-1.2 與 SeedDuplex；報導未說明第六項指標。
    - ASR：阿里巴巴表示，相較自家前一代模型，跨 16 種主要語言的平均錯誤率降低 42.2%。這是相對降幅，基準不是競爭對手。 - TTS：阿里巴巴公布的
    DRAMA-Eval 結果為中文字符錯誤率 2.16%、英文詞錯誤率 3.69%。報導另指出，Artificial Analysis 透過聽眾盲投評比語音模型，但素材未提供
    Qwen 的具體排名或票數。 - 價格：截至 2026 年 12 月 30 日的定價資料，Live 活躍工作階段為每秒 0.00065 美元，換算每分鐘 0.039
    美元；背景推理模型另行計費。
  limitations: 前後景設計的優勢仍缺完整比較證據 報導描述了 Live 的分工方式，但未提供架構細節、各委派模式的差異，或足以判斷相對其他做法有多少效益的完整測試條件。Live
    與 ASR 的主要數據也由阿里巴巴提供，不能直接視為獨立驗證。
  validation: 建議用實際語音任務比較品質與總成本 評估導入時，可使用相同語音任務與輸入，測試 Live 的任務處理和中途修改請求能力，並分別記錄活躍、待命及背景推理費用。ASR
    與 TTS 則可針對實際使用的語言，檢查轉錄錯誤與生成語音品質；這些是建議的驗證方式，並非報導已完成的測試。
title_zh: Qwen 語音模型以前後景分工
tldr: Qwen 推出三款語音 API，Live 將對話與複雜推理分開處理。
evidence:
- claim: '- ASR：阿里巴巴表示，相較自家前一代模型，跨 16 種主要語言的平均錯誤率降低 42.2%。這是相對降幅，基準不是競爭對手。'
  excerpt: Alibaba reports a 42.2% lower average error rate across 16 major languages.
- claim: '- TTS：阿里巴巴公布的 DRAMA-Eval 結果為中文字符錯誤率 2.16%、英文詞錯誤率 3.69%。報導另指出，Artificial
    Analysis 透過聽眾盲投評比語音模型，但素材未提供 Qwen 的具體排名或票數。'
  excerpt: 'Alibaba also reports DRAMA-Eval results for TTS: 2.16% character error
    (Chinese) and 3.69% word error (English).'
- claim: '- 價格：截至 2026 年 12 月 30 日的定價資料，Live 活躍工作階段為每秒 0.00065 美元，換算每分鐘 0.039 美元；背景推理模型另行計費。中國大陸的
    Live 定價起價為每分鐘人民幣 0.18 元。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-31T22:46:09.607474'
score: 93
---

📌 Qwen 語音模型以前後景分工

TL;DR：Qwen 推出三款語音 API，Live 將對話與複雜推理分開處理。

🎣 語音助理遇到複雜任務時，對話一定要停下來等結果嗎？Qwen-Audio-4-Live 的設計是讓背景模型處理較難的請求，同時維持對話。

🧩 **Live 分工處理對話，ASR 與 TTS 各司其職**

阿里巴巴 Qwen 團隊於 2026 年 12 月 30 日推出 Qwen-Audio-4，包含三款託管式 API 模型：

- **Qwen-Audio-4-Live**：處理即時語音對話。
- **Qwen-Audio-4-ASR**：將語音轉錄成文字。
- **Qwen-Audio-4-TTS**：產生語音。

Live 將前景語音模型與背景推理模型配對：前景回應簡單請求，較困難的任務則交給背景處理。任務進行期間，使用者仍可補充細節、修改請求或取消任務。

開發者須選擇三種任務委派模式之一，但素材未列出各模式的細節，因此無法比較其行為或設定差異。

💡 **待命模式降低閒置費率，但音訊仍須串流**

Live 的待命模式（Standby mode）可將閒置期間的工作階段費率減半。不過，只有語音能喚醒工作階段，音訊必須持續串流；待命設定也必須在第一次 `session.update` 時確定。

如果團隊需要長時間維持語音工作階段，待命費率值得納入成本規劃；但音訊持續串流的要求，也應列入整合評估。

📊 **評測結果來自不同來源，成本另計背景推理**

- **Live**：阿里巴巴表示，在六項 FDB 指標中有五項排名第一，領先 GPT-Live-1.2 與 SeedDuplex；報導未說明第六項指標。
- **ASR**：阿里巴巴表示，相較自家前一代模型，跨 16 種主要語言的平均錯誤率降低 42.2%。這是相對降幅，基準不是競爭對手。
- **TTS**：阿里巴巴公布的 DRAMA-Eval 結果為中文字符錯誤率 2.16%、英文詞錯誤率 3.69%。報導另指出，Artificial Analysis 透過聽眾盲投評比語音模型，但素材未提供 Qwen 的具體排名或票數。
- **價格**：截至 2026 年 12 月 30 日的定價資料，Live 活躍工作階段為每秒 0.00065 美元，換算每分鐘 0.039 美元；背景推理模型另行計費。中國大陸的 Live 定價起價為每分鐘人民幣 0.18 元。

⚠️ **前後景設計的優勢仍缺完整比較證據**

報導描述了 Live 的分工方式，但未提供架構細節、各委派模式的差異，或足以判斷相對其他做法有多少效益的完整測試條件。Live 與 ASR 的主要數據也由阿里巴巴提供，不能直接視為獨立驗證。

🎯 **建議用實際語音任務比較品質與總成本**

評估導入時，可使用相同語音任務與輸入，測試 Live 的任務處理和中途修改請求能力，並分別記錄活躍、待命及背景推理費用。ASR 與 TTS 則可針對實際使用的語言，檢查轉錄錯誤與生成語音品質；這些是建議的驗證方式，並非報導已完成的測試。

🔗 **來源**
- 標題：Alibaba Qwen Releases Qwen-Audio-4 Live, ASR and TTS Voice Models
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/31/qwen-audio-4-live-asr-tts/

#Qwen #SpeechAI #VoiceModels #RealTimeConversation #ASR #TTS #SpeechRecognition #SpeechSynthesis #API #AIEngineering
