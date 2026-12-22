---
title: Open source local AI for text, speech, and LLMs with memory on macOS
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/open-source-local-ai-for-text-speech-and-llms-with-memory-on-macos/
evidence_grade: B
insights:
  facts: 來源提供模型大小，未提供實測比較 作者列出的預設語音辨識模型 whisper-small 為 466 MB；其他等級從 75 MB 的 whisper-tiny
    到 3.1 GB 的 whisper-large-v3。文字生成模型 Gemma 4 E2B 為 3.1 GB，採 Q4_K_M 量化；Gemma 4 E4B
    為 5.0 GB。 這些是來源提供的模型大小，不是效能測試結果。提供的素材未列出延遲、辨識準確率或與其他工具的比較數據。
  analysis: 跨程式操作與可編輯記憶是主要整合價值 如果團隊經常在多個應用程式間修改文字，且希望預設使用本機推論，這套工具可能減少手動搬運文字的步驟。另一方面，使用者仍需留意各本機模型的下載與硬體需求，並確認偏好記憶是否符合實際寫作習慣。
  limitations: 支援範圍與記憶品質仍須確認 跨程式操作以前景應用程式支援 Accessibility API 或剪貼簿存取為前提，不能據此推論所有應用程式都能正常使用。素材也未提供偏好推斷的準確率、模型效能基準，或記憶資料的完整儲存與保護細節。
  validation: 建議用相同素材比較實際流程 導入前可選取團隊常用的應用程式與代表性文字，在相同裝置、模型和任務下，比較此工具與現有手動複製貼上流程。建議記錄完成時間、輸出是否需要修改，以及擷取與貼回是否成功；若考慮雲端推論，也應另外確認組織的資料使用政策。
title_zh: AWS 開源跨程式本機 AI 助手
tldr: macOS 工具整合文字與語音 AI，減少跨視窗操作，並記住各程式的寫作偏好。
evidence:
- claim: '- 文字生成：預設本機模型為 Gemma 4 E2B 與 Gemma 4 E4B，透過 llama.cpp 和 Metal GPU 加速執行。'
  excerpt: 'The following screenshot shows the Read Aloud panel during playback: Figure
    5: The Read Aloud panel with playback controls and speed adjustment For text generation,
    the default local models are Gemma 4 E2B (3.1 GB, Q4_K_M quantization) and Gemma
    4 E4B (5.0 GB) running through llama.cpp with Metal GPU acceleration.'
- claim: '- 文字轉語音（TTS）：使用透過 CoreML 執行的 Kokoro-82M。播放面板的逐字反白依據模型預測的時間長度資料，而非啟發式對齊。朗讀前也可設定文字前處理，從直接朗讀到使用
    LLM 摘要長篇選取內容。'
  excerpt: Read-aloud uses Kokoro-82M , a non-autoregressive neural TTS model running
    through CoreML.
- claim: 作者列出的預設語音辨識模型 whisper-small 為 466 MB；其他等級從 75 MB 的 whisper-tiny 到 3.1 GB
    的 whisper-large-v3。文字生成模型 Gemma 4 E2B 為 3.1 GB，採 Q4_K_M 量化；Gemma 4 E4B 為 5.0 GB。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-21T23:59:30.129208'
score: 77
---

📌 AWS 開源跨程式本機 AI 助手

TL;DR：macOS 工具整合文字與語音 AI，減少跨視窗操作，並記住各程式的寫作偏好。

🎣 **不必每次都把文字搬到聊天視窗**

修改郵件、聊天訊息或程式碼註解時，AI 助手往往要求使用者先複製文字、切換視窗，再把結果貼回。對敏感內容而言，使用雲端聊天介面也可能違反組織政策。

AWS 文章介紹的開源專案 cross-app-local-ai，將 AI 操作帶進目前使用的 macOS 應用程式。文字生成、語音轉文字與文字轉語音都能完全在裝置上執行；資料預設留在本機，雲端推論則需自行選用。

🧩 **熱鍵喚出浮動介面，結果確認後貼回原程式**

cross-app-local-ai 以 macOS 選單列應用程式執行，透過 Accessibility API 或剪貼簿存取支援的應用程式，不需要為每個程式安裝專屬外掛。

文字修改流程如下：

1. 選取文字後按下 Option+Space，喚出浮動介面。
2. 工具擷取文字，使用者可選擇快速提示或輸入自由指令。
3. LLM 依目前應用程式的情境處理文字。
4. 使用者檢視結果，選擇接受、拒絕或進一步修改。
5. 接受後，工具儲存剪貼簿內容、確認目標程式的程序 ID，將程式切回前景並模擬 Cmd+V 貼上，最後還原原本的剪貼簿。

相較於手動切換至聊天視窗，這個設計的重點是把擷取、檢視與貼回整合成跨程式流程。來源提到文字擷取採兩層策略，但所提供的內容沒有列出各層的具體細節。

🧩 **依應用程式選模板，並定期整理寫作偏好**

LLM 流程會辨識使用者所在的應用程式：瀏覽器中的網頁應用程式以視窗標題辨識，原生程式則以 bundle ID 比對。偵測到的情境會載入對應的 Stencil 模板，調整 system prompt。例如，郵件偏向專業語氣，聊天訊息偏向簡潔，程式碼編輯器則偏向技術精確的註解。

工具也會為各應用程式維護獨立記憶。每四小時，LLM 分析近期互動歷史，產生各程式的寫作偏好摘要，每份上限為 1,500 字元。使用者明確設定的規則優先於推斷出的偏好；若記憶有誤，也能從設定中的 Memory 分頁清除。

🧩 **文字與語音服務採獨立供應者架構**

三項 AI 服務採用以 protocol 為基礎的供應者模式，支援本機與雲端執行路徑。來源列出的本機元件包括：

- **文字生成**：預設本機模型為 Gemma 4 E2B 與 Gemma 4 E4B，透過 llama.cpp 和 Metal GPU 加速執行。
- **語音轉文字（STT）**：使用針對 Apple Silicon 最佳化的 WhisperKit，在 Neural Engine 執行。來源指出有五種模型等級，涵蓋 39 種語言。
- **文字轉語音（TTS）**：使用透過 CoreML 執行的 Kokoro-82M。播放面板的逐字反白依據模型預測的時間長度資料，而非啟發式對齊。朗讀前也可設定文字前處理，從直接朗讀到使用 LLM 摘要長篇選取內容。

若選用 Amazon Bedrock 進行雲端推論，工具可使用既有 AWS 憑證；雲端模型依 Bedrock 標準用量計費，本機模型則沒有逐次請求費用。

📊 **來源提供模型大小，未提供實測比較**

作者列出的預設語音辨識模型 whisper-small 為 466 MB；其他等級從 75 MB 的 whisper-tiny 到 3.1 GB 的 whisper-large-v3。文字生成模型 Gemma 4 E2B 為 3.1 GB，採 Q4_K_M 量化；Gemma 4 E4B 為 5.0 GB。

這些是來源提供的模型大小，不是效能測試結果。提供的素材未列出延遲、辨識準確率或與其他工具的比較數據。

💡 **跨程式操作與可編輯記憶是主要整合價值**

如果團隊經常在多個應用程式間修改文字，且希望預設使用本機推論，這套工具可能減少手動搬運文字的步驟。另一方面，使用者仍需留意各本機模型的下載與硬體需求，並確認偏好記憶是否符合實際寫作習慣。

⚠️ **支援範圍與記憶品質仍須確認**

跨程式操作以前景應用程式支援 Accessibility API 或剪貼簿存取為前提，不能據此推論所有應用程式都能正常使用。素材也未提供偏好推斷的準確率、模型效能基準，或記憶資料的完整儲存與保護細節。

🎯 **建議用相同素材比較實際流程**

導入前可選取團隊常用的應用程式與代表性文字，在相同裝置、模型和任務下，比較此工具與現有手動複製貼上流程。建議記錄完成時間、輸出是否需要修改，以及擷取與貼回是否成功；若考慮雲端推論，也應另外確認組織的資料使用政策。

🔗 **來源**
- 標題：Open source local AI for text, speech, and LLMs with memory on macOS
- 作者／機構：Joseph Cottingham
- 連結：https://aws.amazon.com/blogs/machine-learning/open-source-local-ai-for-text-speech-and-llms-with-memory-on-macos/

#LocalAI #macOS #OpenSource #LLM #SpeechToText #TextToSpeech #WhisperKit #Kokoro #LlamaCpp #AmazonBedrock
