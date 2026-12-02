---
title: 'Voxtral Transcribe 3: Under the hood.'
source: Mistral AI
url: https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:45:01.500194'
pinned: true
---

📌 Mistral 語音轉寫擴展至 53 種語言

TL;DR：Voxtral Transcribe 3 支援多語轉寫與說話者辨識，適合評估領域語音應用。

🎣 指定語言才能獲得較好的轉寫結果嗎？Mistral 的測試顯示，在共同支援的 45 種語言上，Voxtral Small 與 Mini 自動辨識語言的整體錯誤率，和指定語言時僅差 0.1 個百分點。

🧩 **離線與即時模型採用不同音訊編碼器**

Voxtral Transcribe 3 由三個元件組成，並以端到端方式訓練：

1. **雙向音訊編碼器**處理輸入音訊。
2. **多層感知器轉接器（MLP adapter）**將音訊表示降採樣，配合解碼器每秒 12.5 個影格的速率。
3. **語言模型解碼器**產生轉寫文字。

Mini 與 Small 的文字骨幹分別初始化自 Ministral 3B 和 Mistral Small 4。Mistral 指出，使用較大的文字骨幹，有助於辨識藥物等特定實體，以及地名、知名人物等需要廣泛知識的名稱。

即時版本 Voxtral Transcribe Realtime 3 則使用因果音訊編碼器，並以 Ada-RMS Norm 對轉寫延遲訊號進行條件化。它另有獨立輸出頭預測語意語音活動偵測（Semantic Voice Activity Detection，VAD），再映射為回合結束（End of Turn，EOT）預測，用來判斷使用者何時說完話。

💡 **特殊 token 控制說話者、語言與詞彙提示**

模型使用特殊 token 控制不同轉寫模式；這些 token 在訓練時被遮罩，在推論時預先填入，並可透過 API 設定：

- **說話者分離（diarization）**：設定 `diarize=True`，模型預測說話者 ID，以及各說話片段的開始與結束時間。
- **指定語言**：例如設定 `language="en"`；不指定時，模型可自行辨識語言。
- **情境偏置（context biasing）**：透過 `context_bias` 提供關鍵詞或自由形式文字，協助提升領域詞彙的召回率。

訓練分為四個階段：大量音訊預訓練 → 使用 YaRN 將上下文大小加倍 → 在高品質樣本上降低學習率 → 以離線 DPO 修正特定問題。

📊 **45 種共同支援語言的平均錯誤率達 4.0%**

Mistral 使用 FLEURS 資料集評估多語轉寫。資料集涵蓋模型支援的 53 種語言，每種約有 3 小時語音。下表是所有比較模型共同支援的 45 種語言之宏平均結果，數值越低越好：

| 模型 | 指定語言 | 自動辨識語言 |
|---|---:|---:|
| Voxtral Small Transcribe 3 | 4.0% | 4.1% |
| Voxtral Mini Transcribe 3 | 4.5% | 4.6% |
| Microsoft AI Transcribe 2 | 4.0% | 4.1% |

評估主要使用詞錯誤率（Word Error Rate，WER）；日文、韓文、泰文與中文則使用字元錯誤率（Character Error Rate，CER）。Mistral 也將評估使用的多語文字正規化工具開源。

🎯 **依場景選擇模型，並測試領域詞彙**

Mini 支援最長 60 分鐘的音訊，價格為每分鐘 0.003 美元；Small 在這份多語評估中的平均錯誤率較低。兩者都支援情境偏置，工程師可用實際領域詞彙測試提示是否改善轉寫。

說話者分離方面，Mistral 指出既有的時間型指標有不足，主張搭配以轉寫內容為基礎的指標評估。這份素材未提供該部分的具體分數，因此仍需依應用需求自行驗證。

🔗 **來源**
- 標題：Voxtral Transcribe 3: Under the hood.
- 作者／機構：Mistral
- 連結：https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/

#SpeechRecognition #Transcription #MultilingualASR #SpeakerDiarization #ContextBiasing #VoiceActivityDetection #EndOfTurn #AudioEncoder #LanguageModel #MistralAI
