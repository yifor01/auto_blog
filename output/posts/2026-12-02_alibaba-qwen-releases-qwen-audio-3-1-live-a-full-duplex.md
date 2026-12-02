---
title: Alibaba Qwen Releases Qwen-Audio-3.1-Live, a Full-Duplex Voice Model That Talks
  While Agents Work
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/02/alibaba-qwen-audio-3-1-live-full-duplex-speech-model/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:47:15.922588'
score: 102
---

📌 阿里 Qwen 語音對話與代理同步運作

TL;DR：Qwen 語音服務分工處理對話與背景任務，讓代理工作時仍能互動。

🎣 當語音助理把任務交給後端處理，使用者通常只能等結果嗎？Qwen-Audio-3.1-Live 的設計選擇是讓前臺繼續對話，同時在背景執行推理與工具呼叫。

🤔 **語音互動與任務執行分成兩層**

Alibaba 的 Qwen 團隊推出 Qwen-Audio-3.1-Live，這是一項支援即時通話與任務處理的全雙工（full-duplex）託管語音服務，可接收並回傳文字與音訊。

服務將工作拆成兩層：

- **前臺語音模型**：處理意圖、回覆與對話輪替。
- **可設定的背景模型**：處理複雜推理、任務規劃與工具呼叫。

背景任務執行期間，助理可繼續對話，並在取得進度或結果後納入回覆。根據發布資訊，背景端也支援自訂模型與既有的企業代理系統。

🧩 **雙串流讓模型同時學習說什麼、何時說**

Qwen 將這項設計稱為交錯雙串流架構（interleaved dual-stream architecture）：

1. **串流 A** 編碼使用者音訊。
2. **串流 S** 記錄模型自身狀態，例如正在說話、繼續或保持安靜。
3. 兩條串流在共同時間軸上交錯推進，順序為 A1 → S1 → A2 → S2。
4. 每個新音訊片段都會搭配先前的 A、S 歷史一起處理。

Qwen 團隊表示，隨著新音訊進入，模型可修正使用者插話與誤判停止說話的情況，也能追問使用者剛提到的細節。

💡 **背景任務執行期間，使用者仍可修改需求**

這套服務的整合機制（harness）串接語音、後端模型或自訂代理、工具、上下文與任務管理，並處理非同步任務管理、上下文銜接與音訊連線最佳化。

根據報導，使用者可在任務進行中增加條件、修改需求或取消任務；口譯、跟讀與語音調整則可與輸入中的語音同時進行。

⚠️ **目前素材未提供新服務的延遲數據**

報導指出，現有來源都沒有提供 Qwen-Audio-3.1-Live 的延遲數據，因此無法據此判斷這項新服務的實際回應速度。

🎯 **整合時先釐清語音前臺與代理後端的分工**

對開發語音代理的工程師而言，這項服務提供了一種整合方向：讓前臺持續處理對話，將複雜任務交給可設定的背景模型或既有代理。服務位於 QwenCloud 與 Alibaba Cloud Model Studio，API ID 為 `qwen-audio-3.1-live`。

🔗 **來源**
- 標題：Alibaba Qwen Releases Qwen-Audio-3.1-Live, a Full-Duplex Voice Model That Talks While Agents Work
- 作者／機構：Michal Sutter／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/02/alibaba-qwen-audio-3-1-live-full-duplex-speech-model/

#Qwen #VoiceAI #FullDuplex #SpeechModel #AIAgents #RealTimeAudio #ToolCalling #DualStream #ConversationalAI #AlibabaCloud
