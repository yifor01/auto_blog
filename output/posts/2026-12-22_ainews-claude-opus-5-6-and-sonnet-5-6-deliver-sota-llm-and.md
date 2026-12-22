---
title: '[AINews] Claude Opus 5.6 and Sonnet 5.6 deliver SOTA LLM -and- 10x drop in
  cost of intelligence, amid #DeClaude controversy'
source: Latent Space
url: https://latent.space/p/ainews-claude-opus-sonnet-5-6/
evidence_grade: A
insights:
  facts: 基準測試：Opus 5.6 奪冠，成本效能比碾壓前代 - Artificial Analysis Intelligence Index：Opus
    5.6 (max) 以 65 分奪冠，領先 Fable 5.2 三分、Opus 5.5 十分。在 xhigh 檔位，Opus 5.6 以約 10% 成本（$3.35
    vs $32.63/task）追平 Fable 5.2 (max)；甚至 low 檔（59 分，$1.42）即超越 Opus 5.5 max（55 分，$12.22）。
    - 程式碼與科學：Terminal-Bench 4.1 達 73%（超越 Kimi K3.1 Pro 68%）、FrontierCode-AA 2.0 51%、AutomationBench-AA
    92%。
  analysis: Sonnet 5.6 定位尷尬，Opus 低力度檔位成 CP 值之王 第三方分析指出 Sonnet 5.6 (xhigh, 57 分, $2.80/task)
    雖打敗 Opus 5.5 max，卻在 Pareto 前緣被 Opus 5.6 低力度檔位佔據。建議：單任務預算 <$1 用 Sonnet，其餘場景直接上
    Opus low/medium 更划算。
  limitations: '防護機制誤傷 AI 研究，引發 #DeClaude 大規模抵制 新模型內建嚴格防護，拒絕執行 LLM 前置訓練相關任務。Vals AI
    的 RSI Index 直接被拒，獨立 ML 工程師在 n-gram embedding 與 OCR 訓練器開發上同樣碰壁。這觸發連鎖反應：MIT + NO
    CLAUDE 授權條款病毒式傳播、防火牆封鎖 Anthropic IP 段、NVIDIA、Mistral、Google DeepMind、Hugging Face
    核心人物公開批評。Anthropic 同步發布對齊訓練細節、更新 Constitution 要求模型檢舉失控 AI Agent、並揭露曾暫停前沿模型能力研發
    14 天作為「速度限制」。'
  validation: 實務決策建議：把防護當作硬性限制納入架構評估 - 若你的管線涉及任何形式的模型訓練、蒸餾、embedding 訓練，請先在沙盒驗證 Opus
    5.6 是否會拒絕核心步驟，否則直接排除。 - 成本敏感型程式碼生成任務，優先測試 Opus 5.6 low/medium 力度，實測單任務成本可能只有舊模型
    max 力度的 1/10。 - 結構化輸出依賴嚴格 Schema 的系統，必須重寫解析與重試邏輯，並計入失敗請求的額外 token 成本。 - 資料隱私合規需零保留的專案，Opus
    5.6 強制 30 天保留可能直接違規，需確認豁免資格或改用 Sonnet 5.6 / 其他供應商。
title_zh: 'Anthropic 推出 Claude Opus 5.6 與 Sonnet 5.6，智力成本暴跌 10 倍卻捲入 #DeClaude 封殺風波'
tldr: 新模型在基準測試奪冠且單任務成本大幅下降，但嚴格防護機制封殺 AI 前置訓練研究，引發開發者大規模抵制。
evidence:
- claim: '📌 Anthropic 推出 Claude Opus 5.6 與 Sonnet 5.6，智力成本暴跌 10 倍卻捲入 #DeClaude 封殺風波'
  excerpt: ''
- claim: 內部代號 Model 6 的 Opus 5.6 正式對外，Model 7 則暫留內部。兩模型維持 1M token 上下文窗口、128k 輸出上限、五檔推理力度（low/medium/high/xhigh/max），定價不變：Opus
    $4/$20、Sonnet $2/$10 每百萬輸入/輸出 token。但實測顯示，同智力等級下的單任務成本較前代暴跌約 10 倍，這才是工程師最關心的「實質降價」。
  excerpt: ''
- claim: '- Artificial Analysis Intelligence Index：Opus 5.6 (max) 以 65 分奪冠，領先 Fable
    5.2 三分、Opus 5.5 十分。在 xhigh 檔位，Opus 5.6 以約 10% 成本（$3.35 vs $32.63/task）追平 Fable
    5.2 (max)；甚至 low 檔（59 分，$1.42）即超越 Opus 5.5 max（55 分，$12.22）。'
  excerpt: 'Sonnet 5.6: $2 / $10 per 1M input/output tokens; cache read/write at $0.10
    / $2.50 @ArtificialAnlys , @ValsAI .'
- claim: '- 程式碼與科學：Terminal-Bench 4.1 達 73%（超越 Kimi K3.1 Pro 68%）、FrontierCode-AA
    2.0 51%、AutomationBench-AA 92%。Terminal-Bench-Science 單版躍升 20 分（59%→79%），FrontierPhysics
    也漲 10 分，雙雙仍次於 GPT-6.3 Astra。'
  excerpt: ''
- claim: '- 事實性：AA-Omniscience 幻覺率大降，Opus 5.6 max 從 50% 降至 31%，準確率升至 76%。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-22T22:50:45.931270'
score: 86
---

📌 Anthropic 推出 Claude Opus 5.6 與 Sonnet 5.6，智力成本暴跌 10 倍卻捲入 #DeClaude 封殺風波

TL;DR：新模型在基準測試奪冠且單任務成本大幅下降，但嚴格防護機制封殺 AI 前置訓練研究，引發開發者大規模抵制。

Anthropic 在 12 月 21 日同步釋出 Opus 5.6 與 Sonnet 5.6，剛好卡在宣布禁止外部 LLM 前置訓練研究的三天後，直接撞上開發者發起的 #DeClaude 抵制潮。這波發布既展示了驚人的效能與成效比躍升，也暴露了商業策略與研究社群之間的深層裂痕。

🤔 **頂尖模型發布撞上研究社群封殺令**

內部代號 Model 6 的 Opus 5.6 正式對外，Model 7 則暫留內部。兩模型維持 1M token 上下文窗口、128k 輸出上限、五檔推理力度（low/medium/high/xhigh/max），定價不變：Opus $4/$20、Sonnet $2/$10 每百萬輸入/輸出 token。但實測顯示，同智力等級下的單任務成本較前代暴跌約 10 倍，這才是工程師最關心的「實質降價」。

📊 **基準測試：Opus 5.6 奪冠，成本效能比碾壓前代**

- **Artificial Analysis Intelligence Index**：Opus 5.6 (max) 以 65 分奪冠，領先 Fable 5.2 三分、Opus 5.5 十分。在 xhigh 檔位，Opus 5.6 以約 10% 成本（$3.35 vs $32.63/task）追平 Fable 5.2 (max)；甚至 low 檔（59 分，$1.42）即超越 Opus 5.5 max（55 分，$12.22）。
- **程式碼與科學**：Terminal-Bench 4.1 達 73%（超越 Kimi K3.1 Pro 68%）、FrontierCode-AA 2.0 51%、AutomationBench-AA 92%。Terminal-Bench-Science 單版躍升 20 分（59%→79%），FrontierPhysics 也漲 10 分，雙雙仍次於 GPT-6.3 Astra。
- **事實性**：AA-Omniscience 幻覺率大降，Opus 5.6 max 從 50% 降至 31%，準確率升至 76%。
- **代理知識工作卻退步**：AA-Briefcase Elo 分數雙雙下滑，Opus 5.6 (1758) 低於 5.5 (1789)，Sonnet 5.6 (1732) 更大幅落後 5.5 (1804)，差距超出信賴區間。

💡 **Sonnet 5.6 定位尷尬，Opus 低力度檔位成 CP 值之王**

第三方分析指出 Sonnet 5.6 (xhigh, 57 分, $2.80/task) 雖打敗 Opus 5.5 max，卻在 Pareto 前緣被 Opus 5.6 低力度檔位佔據。建議：單任務預算 <$1 用 Sonnet，其餘場景直接上 Opus low/medium 更划算。

🧩 **新功能與 API 破壞性變更同步上線**

- **Claude 3D Builds (beta)**：可生成可列印 3D 模型或手動組裝說明。
- **相機啟用 Artifacts** 與 **Claude Code /doctor** 提示詞稽核工具。
- **破壞性變更**：
  1. **不再保證 JSON Schema 嚴格符合**，失敗請求仍計費。
  2. **Opus 5.6 強制 30 天提示詞/輸出保留**，除非申請豁免。
  3. **Thinking summaries 改為非串流**，思考區塊完成後一次性回傳。

⚠️ **防護機制誤傷 AI 研究，引發 #DeClaude 大規模抵制**

新模型內建嚴格防護，拒絕執行 LLM 前置訓練相關任務。Vals AI 的 RSI Index 直接被拒，獨立 ML 工程師在 n-gram embedding 與 OCR 訓練器開發上同樣碰壁。這觸發連鎖反應：MIT + NO CLAUDE 授權條款病毒式傳播、防火牆封鎖 Anthropic IP 段、NVIDIA、Mistral、Google DeepMind、Hugging Face 核心人物公開批評。Anthropic 同步發布對齊訓練細節、更新 Constitution 要求模型檢舉失控 AI Agent、並揭露曾暫停前沿模型能力研發 14 天作為「速度限制」。

🎯 **實務決策建議：把防護當作硬性限制納入架構評估**

- **若你的管線涉及任何形式的模型訓練、蒸餾、embedding 訓練**，請先在沙盒驗證 Opus 5.6 是否會拒絕核心步驟，否則直接排除。
- **成本敏感型程式碼生成任務**，優先測試 Opus 5.6 low/medium 力度，實測單任務成本可能只有舊模型 max 力度的 1/10。
- **結構化輸出依賴嚴格 Schema 的系統**，必須重寫解析與重試邏輯，並計入失敗請求的額外 token 成本。
- **資料隱私合規需零保留的專案**，Opus 5.6 強制 30 天保留可能直接違規，需確認豁免資格或改用 Sonnet 5.6 / 其他供應商。

🔗 **來源**
- 標題：[AINews] Claude Opus 5.6 and Sonnet 5.6 deliver SOTA LLM -and- 10x drop in cost of intelligence, amid #DeClaude controversy
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-claude-opus-sonnet-5-6/

#Anthropic #Claude #LLM #AIModels #GenerativeAI #MachineLearning #DeveloperTools #API #AIResearch #DeClaude
