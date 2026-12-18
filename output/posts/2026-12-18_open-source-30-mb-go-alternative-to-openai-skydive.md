---
title: Open-source ~30 MB Go alternative to OpenAI Skydive
source: Hacker News
url: https://github.com/web-casa/divemakeup
evidence_grade: A
insights:
  facts: 約 30 MB 是專案宣稱的記憶體佔用 README 將 Dive Makeup 描述為使用原生 GPU、不使用 Electron 或 WebView
    的應用，並標示約 30 MB 的常駐記憶體佔用（RSS）。素材未提供該數字的測試條件、比較基準或獨立驗證結果，因此不能據此判斷它相對其他工具的資源效率。 跨平臺支援、模型配置與安全機制的比較同樣來自專案
    README，並非素材所附的第三方評測。
  analysis: 模型與權限可配置，但需要自行評估組合 如果團隊需要在不同桌面平臺使用同一套助手，或希望依任務選擇本機與雲端模型，Dive Makeup 的平臺支援與角色路由值得評估。不過，更多配置選項也意味著團隊需要自行確認各模型與任務的搭配是否符合需求；唯讀與寫入模式則應依工作流程分開評估。
  limitations: 定位品質與安全效果仍缺比較證據 素材沒有提供視覺定位準確率、任務完成率、延遲測試條件，或與 Skydive 的實測對照。它也未說明不同模型和作業系統組合下的品質差異，因此無法判定哪種配置較適合特定生產環境。
  validation: 建議先從唯讀任務做最小比較 可先選取固定的一組桌面任務，在相同作業系統、畫面與模型設定下，比較離線沙盒及目標模型配置的標註、定位結果。建議記錄任務完成情況、定位錯誤與資源佔用；若需要寫入能力，再另外測試核准流程及操作失敗時的處理。這是導入前的驗證建議，並非已完成的測試。
title_zh: 開源桌面助手以 Go 跨平臺操作
tldr: Dive Makeup 結合螢幕標註、語音與模型路由，並預設以唯讀模式運作。
evidence:
- claim: 📊 約 30 MB 是專案宣稱的記憶體佔用
  excerpt: 'If you like the live screen-annotation and voice-guided desktop workflow
    pioneered by OpenAI Skydive , but need Windows 10/11 & Linux support , macOS 14+
    compatibility , open-source auditability , or bring-your-own models (BYOK) & local
    $0 tutoring , Dive Makeup is built cleanly from scratch for that exact role: Dimension
    OpenAI Skydive (Proprietary) Dive Makeup v0.5.1 (Open-Source Alternative) OS Support
    macOS 26+ only at launch macOS 14+ ( arm64 / amd64 ) , Windows 10/11 ( amd64 /
    arm64 ) , Linux Wayland & X11 ( amd64 / arm64 ) License & Runtime Closed-source
    companion inside ChatGPT 100% Clean-Room Apache-2.0 pure Go + MyGo v1.0.0-beta.14
    Native GPU (~30 MB RSS, zero Electron / WebView) Models & Pricing Locked to ChatGPT
    Pro / Business Premium 4-Tier BYOK Model Studio + Capability Catalog — Realtime
    (Qwen Omni, Gemini Live, OpenAI gpt-realtime-2.1 , Custom), L1 Decision (L0 Local
    / Gemini Decision 2 / Cloudflare Clef / OpenAI Decisions gpt-6-luna / TypeSafe
    Jev / Flash), L2 Grounding ( ParentTitle > Name AX/UIA + SoM + VLM), L3 Planner
    + Independent STT/TTS & CLI Bridges Default Permissions High-privilege desktop
    automation M1 Read-Only by Default (zero OS write packages linked; explicit opt-in
    for M1.5 writes; S01–S32 security matrix incl.'
- claim: README 將 Dive Makeup 描述為使用原生 GPU、不使用 Electron 或 WebView 的應用，並標示約 30 MB 的常駐記憶體佔用（RSS）。素材未提供該數字的測試條件、比較基準或獨立驗證結果，因此不能據此判斷它相對其他工具的資源效率。
  excerpt: 'If you like the live screen-annotation and voice-guided desktop workflow
    pioneered by OpenAI Skydive , but need Windows 10/11 & Linux support , macOS 14+
    compatibility , open-source auditability , or bring-your-own models (BYOK) & local
    $0 tutoring , Dive Makeup is built cleanly from scratch for that exact role: Dimension
    OpenAI Skydive (Proprietary) Dive Makeup v0.5.1 (Open-Source Alternative) OS Support
    macOS 26+ only at launch macOS 14+ ( arm64 / amd64 ) , Windows 10/11 ( amd64 /
    arm64 ) , Linux Wayland & X11 ( amd64 / arm64 ) License & Runtime Closed-source
    companion inside ChatGPT 100% Clean-Room Apache-2.0 pure Go + MyGo v1.0.0-beta.14
    Native GPU (~30 MB RSS, zero Electron / WebView) Models & Pricing Locked to ChatGPT
    Pro / Business Premium 4-Tier BYOK Model Studio + Capability Catalog — Realtime
    (Qwen Omni, Gemini Live, OpenAI gpt-realtime-2.1 , Custom), L1 Decision (L0 Local
    / Gemini Decision 2 / Cloudflare Clef / OpenAI Decisions gpt-6-luna / TypeSafe
    Jev / Flash), L2 Grounding ( ParentTitle > Name AX/UIA + SoM + VLM), L3 Planner
    + Independent STT/TTS & CLI Bridges Default Permissions High-privilege desktop
    automation M1 Read-Only by Default (zero OS write packages linked; explicit opt-in
    for M1.5 writes; S01–S32 security matrix incl.'
model: gpt-6.1-terra
generated_at: '2026-12-18T21:28:51.155366'
score: 92
---

📌 **開源桌面助手以 Go 跨平臺操作**

TL;DR：Dive Makeup 結合螢幕標註、語音與模型路由，並預設以唯讀模式運作。

🎣 桌面 AI 助手不一定只能綁定單一作業系統或模型。當工具開始具備操作桌面的能力，另一個問題也隨之出現：如何在提供協助的同時，控制它能做什麼？

Dive Makeup 是以 Go 與 MyGo 打造的開源桌面助手。專案將自己定位為 OpenAI Skydive 的替代方案，提供即時螢幕標註、語音引導與可控制的電腦操作能力。

🤔 **跨平臺與自備模型是主要差異**

根據專案 README 的比較，Skydive 為封閉原始碼方案，推出時僅支援 macOS 26 以上版本；Dive Makeup 則以 Apache-2.0 授權開源，支援 macOS 14 以上、Windows 10/11，以及使用 Wayland 或 X11 的 Linux。

另一個差異是模型選擇。README 稱 Skydive 綁定特定 ChatGPT 方案，而 Dive Makeup 提供自備金鑰（bring your own key，BYOK）與本機模型選項。這些是專案提出的產品比較，不等同於獨立測試結果。

🧩 **決策、畫面定位與規劃可分別配置**

Dive Makeup 的 Model Studio 將不同職責拆開，提供決策、視覺定位、規劃及語音等角色的獨立路由。README 也列出本機、混合與雲端等預設配置，並支援獨立設定語音轉文字（STT）與文字轉語音（TTS）。

在畫面理解方面，README 描述的混合流程包括：

1. 使用 AX/UIA 等系統介面資訊辨識介面元素。
2. 結合 Set-of-Mark（SoM）標記與編號導覽。
3. 使用視覺語言模型（VLM）處理視覺定位。

專案也提供內建的離線沙盒，可在不使用 API 金鑰的情況下體驗畫面圈選與驗證。若要使用本機模型，README 列出受管理的 llama-server，以及自動偵測 Ollama、LM Studio 的能力；素材未提供安裝或啟動指令。

🧩 **預設唯讀，寫入操作需要明確同意**

README 稱 Dive Makeup 的 M1 模式預設唯讀，未連結作業系統寫入套件；M1.5 寫入能力則需要明確選擇啟用，並設有獨立程序的核準視窗。

專案也列出多項防護設計，包括密碼管理器自動暫停、私人模式、花費上限，以及不可繞過的視窗關閉限制。此外，回放時間軸提供經淨化的逐步稽核畫面。這些設計說明了專案如何嘗試限制操作風險，但素材本身不足以證明它們在所有情境下都有效。

📊 **約 30 MB 是專案宣稱的記憶體佔用**

README 將 Dive Makeup 描述為使用原生 GPU、不使用 Electron 或 WebView 的應用，並標示約 30 MB 的常駐記憶體佔用（RSS）。素材未提供該數字的測試條件、比較基準或獨立驗證結果，因此不能據此判斷它相對其他工具的資源效率。

跨平臺支援、模型配置與安全機制的比較同樣來自專案 README，並非素材所附的第三方評測。

💡 **模型與權限可配置，但需要自行評估組合**

如果團隊需要在不同桌面平臺使用同一套助手，或希望依任務選擇本機與雲端模型，Dive Makeup 的平臺支援與角色路由值得評估。不過，更多配置選項也意味著團隊需要自行確認各模型與任務的搭配是否符合需求；唯讀與寫入模式則應依工作流程分開評估。

⚠️ **定位品質與安全效果仍缺比較證據**

素材沒有提供視覺定位準確率、任務完成率、延遲測試條件，或與 Skydive 的實測對照。它也未說明不同模型和作業系統組合下的品質差異，因此無法判定哪種配置較適合特定生產環境。

🎯 **建議先從唯讀任務做最小比較**

可先選取固定的一組桌面任務，在相同作業系統、畫面與模型設定下，比較離線沙盒及目標模型配置的標註、定位結果。建議記錄任務完成情況、定位錯誤與資源佔用；若需要寫入能力，再另外測試核准流程及操作失敗時的處理。這是導入前的驗證建議，並非已完成的測試。

🔗 **來源**
- 標題：Open-source ~30 MB Go alternative to OpenAI Skydive
- 作者／機構：bigwhite
- 連結：https://github.com/web-casa/divemakeup

#DiveMakeup #OpenSource #GoLang #ComputerUse #DesktopAutomation #VisualGrounding #MultimodalAI #LocalLLM #AIAgents #CrossPlatform
