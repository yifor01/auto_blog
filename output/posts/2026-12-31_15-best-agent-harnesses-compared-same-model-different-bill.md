---
title: '15 Best Agent Harnesses Compared: Same Model, Different Bill'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/30/best-agent-harnesses-compared/
evidence_grade: B
insights:
  facts: 平均成本低，不代表每種模型搭配都划算 「每次成功解題成本」是平均每個任務的成本除以通過率，因此失敗嘗試的成本也會計入。以下均為報導提供、跨 5 個測試模型的平均值：
    | Harness | 每次成功解題成本 | 報導指出的取捨 | |---|---:|---| | Codex CLI | $0.94 | 預設啟用沙箱，但僅支援
    Responses API | | OpenCode v2 | $0.98 | 平均執行時間最短；預設允許幾乎所有動作，且沒有沙箱 | | Pi | $0.98
    | 起始提示詞為 1,456 tokens、提供 4 個工具，但沒有核準步驟 | | mini-SWE-agent | $1.
  analysis: 短提示詞不保證低成本，權限也影響排名 Runta 在相同任務與模型下測量首次請求：mini-SWE-agent 傳送 882 tokens，Kimi
    Code 傳送 21,365 tokens，相差約 24 倍。但在 15 套工具的成本排名中，Kimi Code 是第六便宜，mini-SWE-agent
    則排第十二。比較整體成本時，也需要看完成任務所需的步驟。 百分制排名則不只反映成本。MarkTechPost 表示權重是編輯判斷，且權限項目的影響最大；Pi
    雖然成本排名第二，卻因該項得分為零而落到總排名第九。如果團隊的權限需求不同，套用相同排名未必合適。
  limitations: 評測設定不能直接當成上線預設 評測未衡量權限與沙箱表現，且公布的執行設定對部分 harness 關閉了核准機制。報導指出，這適用於拋棄式機器上的無人值守測試，不應直接照搬到個人電腦。
    此外，素材未提供這些結果在其他任務或模型上的完整比較；跨模型平均成本與綜合排名，都不足以保證特定團隊能得到相同結果。
  validation: 用自己的模型與任務做小規模比較 建議固定模型與一組具代表性的任務，分別測試候選 harness，記錄通過率、每次成功解題成本與執行步數。同時檢查預設核准流程、沙箱及模型介面支援，再依團隊可接受的成本與權限條件決策。
title_zh: 同模型比較：Agent 工具的成本差異
tldr: 比較 Agent harness 時，應同時檢查解題成本、模型搭配與權限預設。
evidence:
- claim: '| Codex CLI | $0.94 | 預設啟用沙箱，但僅支援 Responses API |'
  excerpt: Instructions and tool definitions made up 94% of the extra cost .
- claim: '| OpenCode v2 | $0.98 | 平均執行時間最短；預設允許幾乎所有動作，且沒有沙箱 |'
  excerpt: $0.98 per solved task.
- claim: '| Pi | $0.98 | 起始提示詞為 1,456 tokens、提供 4 個工具，但沒有核準步驟 |'
  excerpt: $0.98 per solved task.
- claim: 平均值仍會掩蓋模型搭配差異。例如，Codex CLI 搭配 GLM-5.3 時，每次成功解題成本為 $0.803；Pi 在兩個 Flash 模型上領先。報導亦指出，模型可解釋每個任務成本差異的
    92.8%，因此建議先選模型，再比較適合它的 harness。
  excerpt: ''
- claim: Runta 在相同任務與模型下測量首次請求：mini-SWE-agent 傳送 882 tokens，Kimi Code 傳送 21,365 tokens，相差約
    24 倍。但在 15 套工具的成本排名中，Kimi Code 是第六便宜，mini-SWE-agent 則排第十二。比較整體成本時，也需要看完成任務所需的步驟。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-31T22:48:52.194638'
score: 72
---

📌 **同模型比較：Agent 工具的成本差異**

TL;DR：比較 Agent harness 時，應同時檢查解題成本、模型搭配與權限預設。

🎣 相同的模型，換一套 Agent 工具，帳單就可能不同。但開場提示詞越短，未必代表整個任務越便宜；花更多錢，也不一定能提高通過率。

🧩 **Harness 控制模型如何使用工具**

Agent harness 是模型周圍的軟體，負責執行迴圈、提供工具、檢查動作並決定何時停止。這次比較的重點不是替換模型，而是觀察相同模型搭配不同 harness 時的成本差異。

MarkTechPost 引用 FrontierHarness Eval v1.1 的成本、通過率與提示詞長度，再加入自行設定權重的百分制評分。這與只看模型表現的比較不同：它也把每次成功解題的成本及權限等條件納入選擇。

🤔 **評測涵蓋 18 套 harness 與 5 個開放模型**

評測由銷售 Agent 執行環境的 Runta 與提供模型服務的 Baseten 發布，使用 62 個終端機任務；兩家公司都不製作榜單中的 harness。報導指出，各 harness 與模型的組合對每個任務嘗試 4 次，並稱總共有 27,280 次執行。

不過，依報導列出的 18 套 harness、5 個模型、62 個任務與 4 次嘗試直接相乘，得到 22,320 次。素材未說明差異，因此總執行次數仍待釐清。

報導也提醒，各工具的通過率相近，小幅差距應視為平手。

📊 **平均成本低，不代表每種模型搭配都划算**

「每次成功解題成本」是平均每個任務的成本除以通過率，因此失敗嘗試的成本也會計入。以下均為報導提供、跨 5 個測試模型的平均值：

| Harness | 每次成功解題成本 | 報導指出的取捨 |
|---|---:|---|
| Codex CLI | $0.94 | 預設啟用沙箱，但僅支援 Responses API |
| OpenCode v2 | $0.98 | 平均執行時間最短；預設允許幾乎所有動作，且沒有沙箱 |
| Pi | $0.98 | 起始提示詞為 1,456 tokens、提供 4 個工具，但沒有核準步驟 |
| mini-SWE-agent | $1.29 | 僅提供 1 個工具，預設逐項確認動作；每次成功解題約需 38 步 |

平均值仍會掩蓋模型搭配差異。例如，Codex CLI 搭配 GLM-5.3 時，每次成功解題成本為 $0.803；Pi 在兩個 Flash 模型上領先。報導亦指出，模型可解釋每個任務成本差異的 92.8%，因此建議先選模型，再比較適合它的 harness。

💡 **短提示詞不保證低成本，權限也影響排名**

Runta 在相同任務與模型下測量首次請求：mini-SWE-agent 傳送 882 tokens，Kimi Code 傳送 21,365 tokens，相差約 24 倍。但在 15 套工具的成本排名中，Kimi Code 是第六便宜，mini-SWE-agent 則排第十二。比較整體成本時，也需要看完成任務所需的步驟。

百分制排名則不只反映成本。MarkTechPost 表示權重是編輯判斷，且權限項目的影響最大；Pi 雖然成本排名第二，卻因該項得分為零而落到總排名第九。如果團隊的權限需求不同，套用相同排名未必合適。

⚠️ **評測設定不能直接當成上線預設**

評測未衡量權限與沙箱表現，且公布的執行設定對部分 harness 關閉了核准機制。報導指出，這適用於拋棄式機器上的無人值守測試，不應直接照搬到個人電腦。

此外，素材未提供這些結果在其他任務或模型上的完整比較；跨模型平均成本與綜合排名，都不足以保證特定團隊能得到相同結果。

🎯 **用自己的模型與任務做小規模比較**

建議固定模型與一組具代表性的任務，分別測試候選 harness，記錄通過率、每次成功解題成本與執行步數。同時檢查預設核准流程、沙箱及模型介面支援，再依團隊可接受的成本與權限條件決策。

🔗 **來源**
- 標題：15 Best Agent Harnesses Compared: Same Model, Different Bill
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/30/best-agent-harnesses-compared/

#AIAgents #AgentHarness #LLM #AgentEvaluation #CostOptimization #ToolUse #Sandbox #DeveloperTools #OpenModels #ModelServing
