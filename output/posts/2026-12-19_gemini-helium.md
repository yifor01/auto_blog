---
title: Gemini Helium
source: Hacker News
url: https://docs.cloud.google.com/gemini/platform/models/gemini/helium
evidence_grade: B
insights:
  facts: 來源宣稱省超過 40% 輸出 token，未列評測細節 Google 文件以 Helium 預設的 HIGH 思考等級，與 Gemini Hydrogen
    的最高智慧評分比較，宣稱 Helium 達到相同分數，且輸出 token 少超過 40%。素材未提供評測名稱、任務內容、測試次數或實際 token 數，因此目前只能將其視為文件中的比較宣稱。
  analysis: 重複前綴與多模態工作值得優先評估 如果團隊的請求經常共用較長提示前綴，可評估自動快取是否有助於降低讀取成本；如果工作負載包含長短不一的影片，也可比較
    AUTO 與指定處理模式的結果。這些是依功能提出的適用情境，並非素材已證實的效益。
  limitations: 模型品質、總成本與遷移效果仍待驗證 素材沒有說明模型架構、訓練資料，也沒有提供足以檢驗上述效能宣稱的完整數據。輸出 token 較少不必然代表任務品質相同或總成本較低。
    整合時另須注意：自訂 `temperature`、`topP` 與 `topK` 值會被忽略；模型不支援 tuning 或明確情境快取。GenerateContent
    API 與 Interactions API 的輸入大小限制也不同。
  validation: 建議用代表性任務比較品質與資源消耗 建議先挑選團隊實際使用的程式碼、文件或影片任務，固定輸入與評分方式，比較不同思考等級的結果品質、延遲及
    token 用量。若要評估快取，則分別測試有無共用前綴的請求，並依實際帳務確認成本差異；上述皆為建議，並非已完成的測試。
title_zh: Google Gemini Helium 主打長上下文與省 Token
tldr: Gemini Helium 提供可調思考等級與長輸出，適合評估高量多模態工作負載。
evidence:
- claim: 🎣 同樣追求模型推理能力，輸出 token 數量也可能影響大量呼叫的成本。Google 文件宣稱，Gemini Helium 在預設思考等級下達到
    Gemini Hydrogen 的相同最高智慧評分，輸出 token 卻少超過 40%；但素材沒有提供足夠的評測細節，無法獨立判斷差異來自哪些任務。
  excerpt: Gemini Hydrogen's top intelligence score while using over 40% fewer
- claim: 在快取方面，文件指出，長度至少 4,096 token 的共用提示前綴可享自動 95% 的讀取折扣，且預設啟用持久快取；不支援明確指定的情境快取（explicit
    context caching）。使用前應區分快取讀取折扣與整體請求成本，素材未提供完整價格資訊。
  excerpt: 'Implicit context caching : Receive an automatic 95% read discount on'
- claim: 📊 來源宣稱省超過 40% 輸出 token，未列評測細節
  excerpt: Gemini Hydrogen's top intelligence score while using over 40% fewer
- claim: Google 文件以 Helium 預設的 HIGH 思考等級，與 Gemini Hydrogen 的最高智慧評分比較，宣稱 Helium 達到相同分數，且輸出
    token 少超過 40%。素材未提供評測名稱、任務內容、測試次數或實際 token 數，因此目前只能將其視為文件中的比較宣稱。
  excerpt: Gemini Hydrogen's top intelligence score while using over 40% fewer
model: gpt-6.1-terra
generated_at: '2026-12-19T20:30:01.392988'
score: 67
---

📌 Google Gemini Helium 主打長上下文與省 Token

TL;DR：Gemini Helium 提供可調思考等級與長輸出，適合評估高量多模態工作負載。

🎣 同樣追求模型推理能力，輸出 token 數量也可能影響大量呼叫的成本。Google 文件宣稱，Gemini Helium 在預設思考等級下達到 Gemini Hydrogen 的相同最高智慧評分，輸出 token 卻少超過 40%；但素材沒有提供足夠的評測細節，無法獨立判斷差異來自哪些任務。

🤔 **從程式碼到影片，定位是高量與子代理工作**

Gemini Helium 的模型 ID 為 `gemini-helium`，文件列出的用途包括大量程式碼處理、文件分析、不同長度的影片處理，以及平行子代理（subagent）工作流程。

對於較長或複雜的任務，文件也提出讓 Helium 在 Gemini Neon 或 Gemini Carbon 之下擔任工作子代理。素材沒有進一步說明任務如何分派，或不同模型之間的協作成本。

🧩 **思考等級取代 thinking_budget，影片預設自動選模式**

Helium 提供 MINIMAL、LOW、MEDIUM、HIGH 與 XHIGH 五種思考等級，預設為 HIGH。文件將 MINIMAL 定位於低延遲、大量呼叫；設定 `thinking_budget` 則會回傳 HTTP 400 `INVALID_ARGUMENT` 錯誤。因此，沿用該參數的整合方式需要調整。

影片處理預設使用 AUTO：短片採單次處理的 STATIC 模式，長影片採多輪取樣的 AGENTIC 模式；開發者也可針對個別影片部分指定模式。這與固定使用單一影片處理模式不同，但素材未說明自動切換的具體門檻。

模型支援文字輸入與輸出，也接受圖片、音訊及影片輸入。文件另列出 Microsoft Office 與 OpenDocument 檔案輸入，可直接傳入、使用 Cloud Storage URI，或放在多模態 FunctionResponse 中。

🧩 **長輸出與快取有明確前提**

Helium 的輸入、思考與輸出共用 1,048,576 token 的視窗，並非各自擁有獨立額度。單一輸出區段上限為 65,536 token；透過長解碼（long decodes）可延伸輸出，但仍受共用視窗限制。

在快取方面，文件指出，長度至少 4,096 token 的共用提示前綴可享自動 95% 的讀取折扣，且預設啟用持久快取；不支援明確指定的情境快取（explicit context caching）。使用前應區分**快取讀取折扣**與整體請求成本，素材未提供完整價格資訊。

📊 **來源宣稱省超過 40% 輸出 token，未列評測細節**

Google 文件以 Helium 預設的 HIGH 思考等級，與 Gemini Hydrogen 的最高智慧評分比較，宣稱 Helium 達到相同分數，且輸出 token 少超過 40%。素材未提供評測名稱、任務內容、測試次數或實際 token 數，因此目前只能將其視為文件中的比較宣稱。

💡 **重複前綴與多模態工作值得優先評估**

如果團隊的請求經常共用較長提示前綴，可評估自動快取是否有助於降低讀取成本；如果工作負載包含長短不一的影片，也可比較 AUTO 與指定處理模式的結果。這些是依功能提出的適用情境，並非素材已證實的效益。

⚠️ **模型品質、總成本與遷移效果仍待驗證**

素材沒有說明模型架構、訓練資料，也沒有提供足以檢驗上述效能宣稱的完整數據。輸出 token 較少不必然代表任務品質相同或總成本較低。

整合時另須注意：自訂 `temperature`、`topP` 與 `topK` 值會被忽略；模型不支援 tuning 或明確情境快取。GenerateContent API 與 Interactions API 的輸入大小限制也不同。

🎯 **建議用代表性任務比較品質與資源消耗**

建議先挑選團隊實際使用的程式碼、文件或影片任務，固定輸入與評分方式，比較不同思考等級的結果品質、延遲及 token 用量。若要評估快取，則分別測試有無共用前綴的請求，並依實際帳務確認成本差異；上述皆為建議，並非已完成的測試。

🔗 **來源**
- 標題：Gemini Helium
- 作者／機構：elsewhen
- 連結：https://docs.cloud.google.com/gemini/platform/models/gemini/helium

#Gemini #GeminiHelium #LLM #MultimodalAI #LongContext #ThinkingLevels #ContextCaching #VideoProcessing #Subagents #TokenEfficiency
