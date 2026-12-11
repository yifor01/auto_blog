---
title: Accurate, robust transcription for real-world audio
source: Google DeepMind
url: https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/
model: gpt-6.1-terra
generated_at: '2026-12-11T08:48:05.707880'
score: 112
---

📌 Google DeepMind 推出即時與長音訊轉錄模型

TL;DR：兩款語音轉錄模型支援即時串流與最長 8 小時錄音，可透過 API 整合。

🎣 電話裡的背景雜音、簡短回答與英數帳號，都是語音轉錄容易出錯的地方；會議錄音則可能長達數小時，還有多位發言者。

Google DeepMind 針對這兩類工作流程推出 Gemini Transcribe Live 1 與 Gemini Transcribe 1，分別處理即時串流和預先錄製的音訊。

🧩 **即時模型處理電話語音，批次模型支援長錄音**

- **Gemini Transcribe Live 1**：支援 88 種語言，適用於即時串流語音代理與電話通話，包括 8kHz 電話音訊。Google 表示，模型加強了短句、雜訊環境與英數字元的辨識。
- **Gemini Transcribe 1**：支援 93 種語言，可批次轉錄最長 8 小時的預錄音訊，並提供詞級時間戳記。對於短於 15 分鐘的錄音，單次請求最多可區分 8 位說話者。

兩款模型都能自動辨識並回傳音訊的語言標籤，讓下游應用可用於通話分流或選擇地區格式。

💡 **單次請求可加入最多 1,000 個自訂詞彙**

兩款模型都支援自訂詞彙偏置（custom vocabulary biasing）。開發者可在請求中提供最多 1,000 個領域詞彙，協助辨識藥名、股票代號或法律引用等專有名詞。

Google 表示，模型的設計目標是在詞彙被說出時正確轉錄，未被說出時則不加入內容。

📊 **基準測試顯示轉錄錯誤率下降**

Google 引述外部基準測試，指出新模型比先前的轉錄模型更準確：

- 在 **Artificial Analysis**，Gemini Transcribe Live 1 的即時串流詞錯誤率（word error rate，WER）為 2.6%，整體排名第三；Gemini Transcribe 1 的非串流 WER 為 2.2%，低於前代的 2.6%。
- 在 **Voice Arena**，Gemini Transcribe Live 1 的串流 WER 與實體準確率均排名第一，預錄音訊排名第三。
- Google 表示，Gemini Transcribe 1 處理預錄音訊的速度比 Gemini 3.5 Transcribe 快約 30%。

這些數字來自特定基準或前代比較，實際表現仍應以目標音訊評估。

🎯 **依工作流程選模型，並以領域音訊驗證**

建立即時語音代理或電話轉錄流程時，可評估 Live 1 對雜訊、短回答與英數代碼的辨識；處理會議或長篇錄音時，則可評估 Transcribe 1 的長音訊、時間戳記與說話者區分功能。

若逐字稿包含專有名詞，可在請求中提供自訂詞彙，並檢查辨識結果。開發者目前可透過 Gemini API 與 Google AI Studio 使用兩款模型；企業客戶也可透過 Gemini for business 的 API 與主控臺使用。

🔗 **來源**
- 標題：Accurate, robust transcription for real-world audio
- 作者／機構：Parisa Haghani、Anton Beckerman／Google DeepMind
- 連結：https://deepmind.google/blog/accurate-robust-transcription-for-real-world-audio/

#SpeechToText #AudioTranscription #Gemini #GoogleDeepMind #VoiceAgents #StreamingAudio #LongFormAudio #SpeakerDiarization #CustomVocabulary #MultilingualAI
