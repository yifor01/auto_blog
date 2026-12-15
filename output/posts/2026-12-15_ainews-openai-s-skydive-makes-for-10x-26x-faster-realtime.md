---
title: '[AINews] OpenAI’s Skydive makes for 10x-26x faster Realtime Computer Use'
source: Latent Space
url: https://latent.space/p/ainews-template-substack-style-6ccd999f58f86e89/
evidence_grade: B
insights:
  facts: 畫面變化後的反應速度提升 17 至 26 倍 根據報導轉述的 OpenAI 數據，測試衡量的是 Terra 看到畫面變化後，點擊回應所需的時間，並與同一模型使用既有
    ChatGPT 電腦操作方式相比： - Default 模式：反應速度提升 17 倍。 - Fastest 模式：反應速度提升 26 倍。 - OSWorld
    2.1：同一模型的每項任務時間從 11 分鐘降至約 2 分鐘，準確度相近。 上述數據由廠商提供；素材未給出反應時間的實際毫秒數，也未提供 OSWorld 2.1
    的準確度數值與完整測試設定。應用程式本身的處理時間仍可能影響整體任務耗時。
  analysis: 即時互動適合需要邊看邊修正的工作 如果任務需要頻繁觀察畫面並調整方向，持續視訊與中途打斷能力可能讓人機協作更流暢。不過，團隊仍需衡量使用者介入所花的時間，不能只看代理程式的點擊反應速度。
  limitations: 速度提升尚不足以證明可靠性 報導也收錄了操作失誤：例如在要求辨識影片通話中的口頭禪時，Skydive 起初選錯對象。素材沒有提供系統性失敗率，因此不能據此判定整體可靠性。
    使用範圍同樣有限：目前支援 Mac，開放給歐洲經濟區、英國及瑞士以外的 ChatGPT Pro 使用者，以及各地的 Business Premium 使用者；Windows
    和排除地區承諾稍後開放。
  validation: 以相同任務比較速度與正確性 建議團隊挑選需要多次觀察與操作的桌面任務，在相同模型與任務條件下，比較 Skydive 和既有電腦操作方式。除了記錄完成時間，也應檢查任務是否正確完成、使用者需要介入幾次，再決定是否適合導入工作流程。
title_zh: OpenAI Skydive 即時操控 Mac
tldr: Skydive 以持續視訊與語音操作桌面，縮短電腦操作的反應時間。
evidence:
- claim: 📊 畫面變化後的反應速度提升 17 至 26 倍
  excerpt: 17x faster on Default, 26x on Fastest.
- claim: '- Default 模式：反應速度提升 17 倍。'
  excerpt: 17x faster on Default, 26x on Fastest.
- claim: '- Fastest 模式：反應速度提升 26 倍。'
  excerpt: 17x faster on Default, 26x on Fastest.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:36:37.111792'
score: 105
---

📌 OpenAI Skydive 即時操控 Mac

TL;DR：Skydive 以持續視訊與語音操作桌面，縮短電腦操作的反應時間。

🎣 電腦操作代理程式過去的瓶頸，不只是能不能找到按鈕，還包括每次操作後都得等下一張截圖。OpenAI 的 Skydive 改用持續觀看桌面的方式，讓模型在動手時繼續感知畫面。

但反應變快，不等於整個工作流程都會等比例加速，可靠性也仍需驗證。

🧩 **從逐張截圖改成持續觀看桌面**

傳統的電腦操作迴圈，需要模型取得截圖、決定並執行動作，再要求新的截圖確認結果。Skydive 則持續接收桌面即時視訊，語音直接以音訊 token 輸入模型，因此可以在使用者尚未說完時開始操作。

報導指出，視訊傳輸採用 WebRTC；根據發表直播，Skydive 使用基於 6.1 Terra 的快速連續串流模型。素材未提供更細的模型架構或訓練方式。

🤔 **語音與文字都能隨時介入**

Skydive 可在 Mac 上透過 ChatGPT 與 Codex 桌面應用程式使用。使用者可以說話或輸入文字交代任務，隨時切換輸入方式，也能在執行途中用語音或文字打斷操作。

報導列出的開發者範例包括探索雲端主控臺、測試本機建置，以及操作不熟悉的工具。使用方式是更新桌面應用程式，點選左下角、個人資料旁的新圖示。

📊 **畫面變化後的反應速度提升 17 至 26 倍**

根據報導轉述的 OpenAI 數據，測試衡量的是 Terra 看到畫面變化後，點擊回應所需的時間，並與同一模型使用既有 ChatGPT 電腦操作方式相比：

- **Default 模式**：反應速度提升 17 倍。
- **Fastest 模式**：反應速度提升 26 倍。
- **OSWorld 2.1**：同一模型的每項任務時間從 11 分鐘降至約 2 分鐘，準確度相近。

上述數據由廠商提供；素材未給出反應時間的實際毫秒數，也未提供 OSWorld 2.1 的準確度數值與完整測試設定。應用程式本身的處理時間仍可能影響整體任務耗時。

💡 **即時互動適合需要邊看邊修正的工作**

如果任務需要頻繁觀察畫面並調整方向，持續視訊與中途打斷能力可能讓人機協作更流暢。不過，團隊仍需衡量使用者介入所花的時間，不能只看代理程式的點擊反應速度。

⚠️ **速度提升尚不足以證明可靠性**

報導也收錄了操作失誤：例如在要求辨識影片通話中的口頭禪時，Skydive 起初選錯對象。素材沒有提供系統性失敗率，因此不能據此判定整體可靠性。

使用範圍同樣有限：目前支援 Mac，開放給歐洲經濟區、英國及瑞士以外的 ChatGPT Pro 使用者，以及各地的 Business Premium 使用者；Windows 和排除地區承諾稍後開放。

🎯 **以相同任務比較速度與正確性**

建議團隊挑選需要多次觀察與操作的桌面任務，在相同模型與任務條件下，比較 Skydive 和既有電腦操作方式。除了記錄完成時間，也應檢查任務是否正確完成、使用者需要介入幾次，再決定是否適合導入工作流程。

🔗 **來源**
- 標題：[AINews] OpenAI’s Skydive makes for 10x-26x faster Realtime Computer Use
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-template-substack-style-6ccd999f58f86e89/

#OpenAI #Skydive #ComputerUse #AIAgents #RealTimeAI #MultimodalAI #VoiceInterface #VideoStreaming #WebRTC #Codex
