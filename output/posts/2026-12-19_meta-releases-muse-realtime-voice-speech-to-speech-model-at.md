---
title: 'Meta Releases Muse Realtime Voice: Speech-to-Speech Model at $0.02 per Minute'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/18/meta-muse-realtime-voice-speech-to-speech/
evidence_grade: B
insights:
  facts: 語音按工作階段計費，委派推理另計 Meta 的語音模型價格為每分鐘工作階段時間 0.02 美元，換算每小時為 0.02 × 60 = 1.20 美元；委派推理使用的
    token 另行計費。 素材引述 Artificial Analysis 的估算：每小時輸入音訊總成本為 1.41 美元，其中包含 0.21 美元的 Ember
    token 費用。這項估算與上述按工作階段時間計價的單位不同，不能直接視為所有使用情境的總價。 效能方面，Meta 引用的 Artificial Analysis
    Speech-to-Speech Index 平均了 Big Bench Audio、τ-Voice 2.0、Arena 偏好與任務成功率四項評估；Meta
    的結果使用 Muse Ember 1.0 (Max) 後端。
  analysis: 非同步架構的價值取決於委派策略 如果語音代理經常遇到帳戶查詢或多條件規劃，非同步委派可能讓團隊在後端處理時維持對話；代價是需要規劃哪些查詢交給後端，並計入額外推理
    token 費用。這是根據架構與計費方式的推論，不代表已證實能改善使用者體驗或降低成本。
  limitations: 尚無數據證明延遲、品質或成本優勢 素材未提供與其他做法的延遲、語音品質或任務成功率比較數據，也未詳述模型內部架構。雖然訓練涵蓋 70
    多種語言，已驗證範圍仍只有 11 種，因此不宜把訓練語言數當成可用語言數。
  validation: 建議用代表性任務比較委派策略 導入前可選取團隊實際需要的簡單問答與查詢任務，在相同語言、任務和後端條件下，比較不同委派策略。建議記錄任務是否完成、使用者等待時間、工作階段時間與後端
    token 費用，再依結果決定適合的設定。 部署時，Meta 建議將 API 金鑰保留在伺服器端，並透過 LiveKit 或 Pipecat 轉送網頁或行動裝置流量。
title_zh: Meta 語音模型以非同步委派處理複雜任務
tldr: Muse 讓語音互動與後端推理並行，建置語音代理時仍須評估額外費用與延遲。
evidence:
- claim: Meta 的語音模型價格為每分鐘工作階段時間 0.02 美元，換算每小時為 0.02 × 60 = 1.20 美元；委派推理使用的 token 另行計費。
  excerpt: ''
- claim: 素材引述 Artificial Analysis 的估算：每小時輸入音訊總成本為 1.41 美元，其中包含 0.21 美元的 Ember token
    費用。這項估算與上述按工作階段時間計價的單位不同，不能直接視為所有使用情境的總價。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-19T20:26:39.086175'
score: 89
---

📌 Meta 語音模型以非同步委派處理複雜任務

TL;DR：Muse 讓語音互動與後端推理並行，建置語音代理時仍須評估額外費用與延遲。

🎣 語音代理遇到需要查詢或推理的問題時，對話是否一定得停下來等待？Meta 的 Muse Realtime Voice 採取另一種設計：讓語音模型繼續互動，同時把較複雜的工作交給背景文字代理。

🧩 **簡單回合自行回答，複雜任務交給文字後端**

Muse Realtime Voice 是 Meta Superintelligence Labs 推出的語音轉語音（speech-to-speech）模型，供開發者透過 Meta Model API 建立語音代理。素材指出，它也用於 Muse app 的語音功能。

模型會自行回答簡單的對話回合；遇到較深入的推理或工具使用需求，則可委派給文字後端。流程如下：

1. 使用者與語音模型對話。
2. 遇到適合委派的查詢時，語音模型將任務送往後端。
3. 後端在背景執行，語音互動可以繼續。
4. 結果在下一個對話回合送入模型，避免模型蓋過使用者的發言。

委派採非同步（asynchronous）方式，可同時執行多個工具呼叫，並接收不會打斷對話的進度訊息。開發者決定哪些查詢要委派，例如帳戶查詢或多條件規劃。

與等待後端完成後才繼續回應的**序列式流程**相比，這種設計的差異是讓語音互動與後端工作並行；素材並未提供兩種流程的實測比較。

🧩 **每個連線固定一組設定，語言先限於已驗證範圍**

開發者使用的模型 ID 為 `muse-realtime-voice-1.0`，提供超過 200 種預設語音。每個 WebSocket 連線是一個工作階段，第一則訊息會設定指令、語音、回合處理與委派方式。

模型的發話結束判定延遲（endpointing delay）可調整為 200 至 1,000 毫秒。這是可設定的判定延遲，不能直接視為整體回應延遲。

Meta 表示模型訓練涵蓋 70 多種語言，但目前只驗證 11 種，並建議暫時只使用這些語言：英文、西班牙文、法文、德文、義大利文、葡萄牙文、華語、日文、韓文、印地文與馬來文。

📊 **語音按工作階段計費，委派推理另計**

Meta 的語音模型價格為每分鐘工作階段時間 0.02 美元，換算每小時為 0.02 × 60 = 1.20 美元；委派推理使用的 token 另行計費。

素材引述 Artificial Analysis 的估算：每小時輸入音訊總成本為 1.41 美元，其中包含 0.21 美元的 Ember token 費用。這項估算與上述按工作階段時間計價的單位不同，不能直接視為所有使用情境的總價。

效能方面，Meta 引用的 Artificial Analysis Speech-to-Speech Index 平均了 Big Bench Audio、τ-Voice 2.0、Arena 偏好與任務成功率四項評估；Meta 的結果使用 Muse Ember 1.0 (Max) 後端。素材未提供該指標或 EVA-Bench、τ-Voice 2.0 圖表的具體分數。

💡 **非同步架構的價值取決於委派策略**

如果語音代理經常遇到帳戶查詢或多條件規劃，非同步委派可能讓團隊在後端處理時維持對話；代價是需要規劃哪些查詢交給後端，並計入額外推理 token 費用。這是根據架構與計費方式的推論，不代表已證實能改善使用者體驗或降低成本。

⚠️ **尚無數據證明延遲、品質或成本優勢**

素材未提供與其他做法的延遲、語音品質或任務成功率比較數據，也未詳述模型內部架構。雖然訓練涵蓋 70 多種語言，已驗證範圍仍只有 11 種，因此不宜把訓練語言數當成可用語言數。

🎯 **建議用代表性任務比較委派策略**

導入前可選取團隊實際需要的簡單問答與查詢任務，在相同語言、任務和後端條件下，比較不同委派策略。建議記錄任務是否完成、使用者等待時間、工作階段時間與後端 token 費用，再依結果決定適合的設定。

部署時，Meta 建議將 API 金鑰保留在伺服器端，並透過 LiveKit 或 Pipecat 轉送網頁或行動裝置流量。

🔗 **來源**
- 標題：Meta Releases Muse Realtime Voice: Speech-to-Speech Model at $0.02 per Minute
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/18/meta-muse-realtime-voice-speech-to-speech/

#Meta #MuseRealtimeVoice #SpeechToSpeech #VoiceAgents #AsynchronousDelegation #ToolCalling #RealtimeAI #SpeechModels #WebSocket #AIEngineering
