---
title: Google Releases Gemini 4 Live and Live Translate With 0.39s Voice Latency
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/09/google-gemini-4-live-and-live-translate-release/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:11:17.734004'
score: 74
---

📌 Google 語音模型縮短首音延遲

TL;DR：Gemini 4 Live 加快語音回應，翻譯模型則支援 70 多種語言。

🎣 語音翻譯更快開始，不代表每個字都更快送達。Google 的數據顯示，新模型縮短了翻譯的起始等待時間，但逐字延遲反而增加。

🧩 **即時語音與翻譯分成兩個模型**

Google DeepMind 推出 Gemini 4 Live 與 Gemini 4 Live Translate，兩者都透過 Gemini Live API 提供，token 價格維持不變，並共用 128K 上下文視窗。

- **Gemini 4 Live** 可在同一個串流工作階段中接收音訊、影像、影片與文字，輸出音訊和文字。Google 表示，其首段音訊延遲為 0.39 秒，比 Gemini 3.8 Live 快超過 3 倍。
- **Gemini 4 Live Translate** 僅接收音訊，提供語音對語音翻譯，支援 70 多種語言、超過 4,900 個語言配對。

Gemini 4 Live 的模型卡指出，它基於 Gemini 3 Pro，並擴充了 Gemini 4 Hydrogen 的能力；它將取代 Gemini 3.8 Live 與 Gemini 3.8 Live Extended Thinking。

📊 **翻譯開始得更快，逐字延遲卻增加**

Google 的圖表涵蓋 12 組語言配對、1,500 個語音片段。依圖表讀值，翻譯的起始偏移從 3.20 秒降至 1.83 秒，S2S AutoMQM 品質分數從 0.54 升至 0.64；但逐字延遲指標 S2S YAAL 從 4.00 秒增加至 4.81 秒。

因此，評估即時翻譯時，首段輸出的等待時間與後續逐字延遲需要分開看。Live Translate 也加入自動回音抑制，避免模型把揚聲器播放的自身輸出再次翻譯。

🧩 **工具呼叫可在背景執行，對話不必停下**

版本說明指出，較深層級需要使用 `NON_BLOCKING` 函式宣告。工具在背景執行時，模型可先回應使用者並繼續對話。

Live API 文件列出的音訊輸入格式為 16-bit、16kHz PCM，輸出取樣率為 24kHz；每個輸出串流都帶有 SynthID 浮水印。

📊 **語音評測結果因來源而異**

Google 回報 Gemini 4 Live 在高思考設定下的 Tau Voice v2 成績為 79.6%，高於 Gemini 3.8 Live 的 65.1%。獨立評測機構 Artificial Analysis 則在其 τ-Voice 測試環境中，測得 High 設定為 75.0%。兩者的測試環境不同，解讀分數時應保留這個差異。

🎯 **串接前先確認延遲、音訊格式與資料政策**

開發者可透過 Gemini Live API 使用這兩個模型；Gemini 4 Live 也提供於 AI Studio 與 Antigravity。規劃語音應用時，可分別檢查首段音訊、翻譯起始與逐字延遲是否符合需求。

費用方面，Google 列出的 Live Translate 音訊 token 價格為每百萬輸入 token 3.50 美元、每百萬輸出 token 21 美元。免費額度不收費，但 Google 可能使用該資料改善產品，處理敏感資料前應留意此政策。

🔗 **來源**
- 標題：Google Releases Gemini 4 Live and Live Translate With 0.39s Voice Latency
- 作者／機構：Michal Sutter／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/09/google-gemini-4-live-and-live-translate-release/

#GoogleDeepMind #Gemini #VoiceAI #SpeechTranslation #RealTimeAI #LiveAPI #AudioLatency #MultimodalAI #SpeechToSpeech #SynthID
