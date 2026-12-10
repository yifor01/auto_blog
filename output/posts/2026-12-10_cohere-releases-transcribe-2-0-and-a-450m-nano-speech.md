---
title: Cohere Releases Transcribe 2.0 and a 450M Nano Speech Recognition Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/09/cohere-transcribe-2-0-open-speech-recognition-model/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:12:08.175744'
score: 72
---

📌 Cohere 推出雙尺寸語音辨識模型

TL;DR：Cohere 推出開放權重的多語 ASR，提供兩種尺寸與逐字時間戳記。

🎣 語音轉寫不只要聽得懂，還得處理雜音、停頓，以及沒有語音的片段。Cohere 的 Transcribe 2.0 同時針對這些需求提供功能與評測結果，但實際部署仍需留意時間戳記與吞吐量的取捨。

🤔 **兩種模型尺寸均支援 14 種語言**

Cohere Transcribe 2.0 是 20 億參數的開放權重語音辨識（ASR）模型；同時推出的 Nano 版本有 4.5 億參數。兩者均採 Apache 2.0 授權，支援英語、法語、德語、義大利語、西班牙語、葡萄牙語、希臘語、荷蘭語、波蘭語、中文普通話、日語、韓語、越南語與阿拉伯語。

相較於 2026 年 3 月的前代模型，Transcribe 2.0 新增逐字時間戳記與自動語言偵測，可用於批次轉寫、聽寫及會議處理流程。

🧩 **逐字稿與清理後文字可依需求切換**

Transcribe 2.0 採用以 Conformer 為基礎的編碼器－解碼器架構，從頭訓練，提供兩種輸出模式：

- **Verbatim 模式**：預設保留語助詞與重複內容。
- **Clean 模式**：移除這些內容，適合聽寫用途。

逐字時間戳記的解析度依執行路徑而異：Transformers 路徑為 10 毫秒，vLLM 路徑為 80 毫秒。逐字時間定位的評估僅涵蓋英語、法語與荷蘭語。

📊 **雜音與非語音測試呈現改善，但比較來自 Cohere 評估**

詞錯誤率（WER）越低，代表轉寫錯誤越少。根據 Cohere 的評估：

- 在 Open ASR Leaderboard 的 7 個公開英語資料集上，Transcribe 2.0 的 WER 為 4.39%，比前代低 1.87 個百分點。
- 在 9 個資料集上的 WER 為 4.97%，前代為 6.72%；Nano 分別在 7 個與 9 個資料集上得到 5.22% 與 5.77%。
- 在涵蓋 14 種語言的 FLEURS 評估中，Transcribe 2.0 的平均 WER 為 2.99%。在 6 種歐洲語言的比較中，它的平均 WER 為 2.55%，略高於閉源 ElevenLabs Scribe v3 的 2.45%。
- 在雜音資料集 CHiME-6 上，Transcribe 2.0 的 WER 為 13.26%；Scribe v3 與 Whisper large-v3 分別為 21.50% 與 20.29%。

針對非語音片段，Transcribe 2.0 在 HushBench 測試中產生輸出的比例為 0.00%；Nano 為 0.61%，前代則為 48.71%。這是特定測試集的結果，不能直接代表所有非語音情境。

上述 WER 數據來自 Cohere 的評估，其他競爭模型的提供者尚未發布相同條件的測試結果。

💡 **啟用逐字時間戳記會降低吞吐量**

在單張 H100、使用 vLLM 處理長音訊的測試中，Transcribe 2.0 的吞吐量達即時速度的 4,310 倍，Nano 為 8,120 倍。啟用逐字時間戳記後，兩者吞吐量分別下降 8% 與 20%。

🎯 **選型時同時確認輸出格式與執行條件**

若應用需要保留原話，可考慮 Verbatim 模式；若重點是聽寫文字的整潔度，則可評估 Clean 模式。需要逐字時間定位的流程，則應同時考量所選執行路徑的時間解析度、支援語言的評估範圍，以及吞吐量下降幅度。

🔗 **來源**
- 標題：Cohere Releases Transcribe 2.0 and a 450M Nano Speech Recognition Model
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/09/cohere-transcribe-2-0-open-speech-recognition-model/

#Cohere #SpeechRecognition #ASR #Transcription #OpenWeights #Conformer #MultilingualAI #WordTimestamps #Inference #MachineLearning
