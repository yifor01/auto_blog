---
title: OpenAI Best Practices for Persistent Mode, Skydive and Dots
source: Latent Space
url: https://latent.space/p/openai-agentic-modes/
evidence_grade: A
insights:
  validation: 重構前先定義可衡量的好結果 Srivastav 認為，視覺任務可以用預期外觀描述結果，但程式碼重構需要更多前置工作。例如，若目標是縮短網路服務的冷啟動時間，就要先說清楚測量的是什麼，以及什麼結果算好或不好。
    素材也提到兩項實務做法： - 在專案的 `AGENTS.md` 放入指引與限制。 - 讓代理取得相關討論，例如 Slack、GitHub 或 Linear
    中的資訊。 這些做法提供任務脈絡，但素材未說明具體設定方式，也未證實它們能避免哪些錯誤。 建議用相同任務驗證品質、時間與成本 導入前，可選一項範圍明確的工作，以相同輸入和驗收標準，比較現行流程與代理流程。對重構任務，建議事先定義要檢查的結果與量測方式，再記錄完成時間、人工介入及成本；對桌面操作，另行確認哪些畫面資訊可供串流。
  facts: 現有數字缺少完整對照條件 素材稱 Skydive 比先前的 Computer Use 快 10 倍，但沒有提供具體比較版本、測試任務或衡量方式。Srivastav
    也回憶，過去的模型對任務最多工作約半小時至 45 分鐘就可能停止；這是他的觀察，並非素材中呈現的受控比較。 至於文件程式碼減少 20,000 至 30,000
    行的案例，素材未提供基準、測試條件或後續品質指標，因此不能只憑刪減行數判斷重構是否成功。
  analysis: 選擇代理模式時，先看任務與人工介入需求 如果團隊需要處理可明確定義驗收條件的長時間工作，persistent mode 值得評估；代價是必須先投入時間描述目標與好壞結果。如果工作依賴即時桌面互動，Skydive
    的串流操作可能更貼近需求，但需同時考量桌面資訊暴露與 token 成本。若主要需求是彙整與追蹤，dots 的案例則顯示了一種由代理起草、人工決定是否送出的分工方式。
  limitations: 長時間執行與速度宣稱，不等於可靠性已獲證實 素材沒有提供三種產品的系統性準確率、失敗率或成本數據，也未說明 persistent mode
    與 goal mode 在相同任務下的實測差異。長時間運作、單一回合或較快操作，都不能單獨證明最終結果正確。
title_zh: OpenAI 長任務代理實務與取捨
tldr: Persistent mode、Skydive 與 dots 分別延伸長任務、桌面操作及個人代理工作流程。
evidence:
- claim: 素材稱 Skydive 比先前的 Computer Use 快 10 倍，但沒有提供具體比較版本、測試任務或衡量方式。Srivastav 也回憶，過去的模型對任務最多工作約半小時至
    45 分鐘就可能停止；這是他的觀察，並非素材中呈現的受控比較。
  excerpt: Skydive , also launched this month, is a 10x faster version of Computer
    Use and is available for some paid plans in the ChatGPT desktop apps for Mac and
    Windows (availability is more limited in the UK and Europe).
model: gpt-6.1-terra
generated_at: '2026-12-23T22:09:58.044669'
score: 75
---

📌 **OpenAI 長任務代理實務與取捨**

TL;DR：Persistent mode、Skydive 與 dots 分別延伸長任務、桌面操作及個人代理工作流程。

🎣 **代理能工作更久，驗收標準就更重要**

讓代理持續工作數小時，不代表任務會自動完成得更好。對工程師來說，關鍵是先定義「什麼結果才算成功」，再決定哪些操作可以交給代理。

Latent Space 訪談 OpenAI 的開發者體驗與社群負責人 Vaibhav “VB” Srivastav，討論長時程代理、桌面操作及個人代理的使用方式。

🧩 **Persistent mode 把長任務放進單一回合**

GPT-6.3 Astra 的 persistent mode 可透過 Codex 和 Responses API 使用。素材指出，開發者能啟動單一任務，讓代理獨立工作數小時，有時甚至超過一天，並在執行時推理任務進度。

Srivastav 將它與過去的 goal mode 比較：後者透過多個回合朝預先定義的目標前進，但他認為回合之間會流失上下文；persistent mode 則試圖把整個任務延伸為一個大型回合，減少定期切換小回合的需要。

他提到的用途包括程式碼遷移、升級程式碼庫及安全稽核。他也表示，曾用此模式處理 OpenAI 開發者文件中的元件抽象與程式碼重用，移除了約 20,000 至 30,000 行程式碼。這是他的個人使用案例，素材沒有提供變更前後的品質或效能比較。

🎯 **重構前先定義可衡量的好結果**

Srivastav 認為，視覺任務可以用預期外觀描述結果，但程式碼重構需要更多前置工作。例如，若目標是縮短網路服務的冷啟動時間，就要先說清楚測量的是什麼，以及什麼結果算好或不好。

素材也提到兩項實務做法：

- 在專案的 `AGENTS.md` 放入指引與限制。
- 讓代理取得相關討論，例如 Slack、GitHub 或 Linear 中的資訊。

這些做法提供任務脈絡，但素材未說明具體設定方式，也未證實它們能避免哪些錯誤。

🧩 **Skydive 以影音串流操作桌面**

Skydive 是針對語音指令設計的 Computer Use 產品，也支援文字輸入。素材指出，它使用為快速電腦操作打造的 GPT-6.1 Terra，透過影音串流而非截圖取得桌面資訊，並可在部分付費方案的 Mac 與 Windows 版 ChatGPT 桌面應用程式使用；英國與歐洲的供應範圍較受限制。

Srivastav 分享過讓 Skydive 尋找並刪除近期下載的大型檔案，也提到工程師用它探索及協調工作流程，例如跨應用程式版本進行品質保證（QA）。他認為同步工作流程是其強項，舉例包括建立設計後，從不同使用者視角檢視。

報導同時指出兩項取捨：使用時需要串流桌面即時畫面，涉及隱私；此外，操作會消耗大量 token。素材未提供具體費用或隱私控制設定。

🤔 **Dots 把資訊彙整與日常追蹤交給個人代理**

Srivastav 分享，他會透過通話請自己的 dot 摘要近期合併的 PR、待處理事項、Slack 優先訊息與電子郵件。他讓代理起草回覆，但會等到辦公室後再送出。

他也讓 dot 追蹤 Slack、整理待審查的 PR 與後續事項，並在行事曆安排處理時間。在程式開發方面，他表示會讓代理持續關注 PR 的持續整合（CI）狀態，並依常設指令修正 PR 中的 CI 錯誤。

這些是受訪者的個人用法，不代表素材已驗證其他團隊能得到相同結果。

📊 **現有數字缺少完整對照條件**

素材稱 Skydive 比先前的 Computer Use 快 10 倍，但沒有提供具體比較版本、測試任務或衡量方式。Srivastav 也回憶，過去的模型對任務最多工作約半小時至 45 分鐘就可能停止；這是他的觀察，並非素材中呈現的受控比較。

至於文件程式碼減少 20,000 至 30,000 行的案例，素材未提供基準、測試條件或後續品質指標，因此不能只憑刪減行數判斷重構是否成功。

💡 **選擇代理模式時，先看任務與人工介入需求**

如果團隊需要處理可明確定義驗收條件的長時間工作，persistent mode 值得評估；代價是必須先投入時間描述目標與好壞結果。如果工作依賴即時桌面互動，Skydive 的串流操作可能更貼近需求，但需同時考量桌面資訊暴露與 token 成本。若主要需求是彙整與追蹤，dots 的案例則顯示了一種由代理起草、人工決定是否送出的分工方式。

⚠️ **長時間執行與速度宣稱，不等於可靠性已獲證實**

素材沒有提供三種產品的系統性準確率、失敗率或成本數據，也未說明 persistent mode 與 goal mode 在相同任務下的實測差異。長時間運作、單一回合或較快操作，都不能單獨證明最終結果正確。

🎯 **建議用相同任務驗證品質、時間與成本**

導入前，可選一項範圍明確的工作，以相同輸入和驗收標準，比較現行流程與代理流程。對重構任務，建議事先定義要檢查的結果與量測方式，再記錄完成時間、人工介入及成本；對桌面操作，另行確認哪些畫面資訊可供串流。上述均為驗證建議，並非素材已完成的測試。

🔗 **來源**
- 標題：OpenAI Best Practices for Persistent Mode, Skydive and Dots
- 作者／機構：Latent Space
- 連結：https://latent.space/p/openai-agentic-modes/

#OpenAI #AIAgents #PersistentMode #AgenticCoding #ComputerUse #Skydive #PersonalAgents #DeveloperWorkflow #CodeRefactoring #ContinuousIntegration
