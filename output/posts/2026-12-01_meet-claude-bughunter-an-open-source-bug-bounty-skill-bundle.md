---
title: 'Meet Claude-BugHunter: An Open-Source Bug Bounty Skill Bundle for Claude Code'
source: MarkTechPost
url: https://www.marktechpost.com/2026/11/30/elementalsoul-claude-bughunter-bug-bounty-skills-claude-code/
model: gpt-6.1-terra
generated_at: '2026-12-01T08:01:20.206443'
score: 85
---

📌 Claude-BugHunter：漏洞狩獵技能包

TL;DR：開源技能包將漏洞狩獵流程接入 Claude Code，並以程式碼執行範圍檢查。

🎣 一個大型安全提示詞，未必能照顧漏洞狩獵從範圍確認到提交流程的每個環節。Claude-BugHunter 的做法是把工作拆成依主題觸發的技能，再加入範圍檢查與驗證關卡。

這個由資安工程師 Sachin Sharma（ElementalSoul）開源的專案，面向漏洞懸賞（bug bounty）與外部紅隊工作。

🧩 **85 個技能對應六階段狩獵流程**

Claude-BugHunter 是 Claude Code 的技能包。使用者以英文描述目標後，相關技能會依主題自動載入。2.1.0 版包含 85 個技能與 16 個斜線指令；核心的 `hunt-*` 技能整理自 681 個已揭露報告的模式，涵蓋 24 類漏洞。

架構文件將技能對應至六個階段：

1. **Scope**：確認範圍
2. **Recon**：偵察
3. **Hunt**：狩獵
4. **Validate**：驗證
5. **Capture**：擷取資訊
6. **Report**：報告

流程不是線性的，也可以從執行中的階段進入。

🧩 **範圍檢查由程式碼執行，提交前另設驗證關卡**

專案以確定性引擎協調流程，範圍檢查由程式碼執行，而不是交由模型判斷；遇到模糊情況時採取拒絕的保守策略。

提交前，`triage-validation` 會執行七問關卡（7-Question Gate）。第一個問題要求確認攻擊者是否能依照步驟立即利用漏洞；關卡也會檢查範圍與已知無效的漏洞類別。任一答案不符要求，該發現就會被淘汰。

專案另從 `claude-bug-bounty` 納入 8 個技能，兩者共用這套七問關卡。

💡 **CLI 可在 Claude Code 外執行部分步驟**

`cbh` CLI 可在 Claude Code 外執行 recon、classify、triage 與 report 步驟，適合 CI 與排程執行。整合項目包括 Burp Suite MCP server，以及用於重複案例搜尋和確認計畫範圍的 HackerOne MCP；HackerOne 憑證為選填。

新增的 `regression-hunting` 技能會比較新的偵察清單與上次快照，標示新資產、技術變動，以及 HTTP 狀態碼變化，例如從 403 變成 200。

🧩 **可透過外掛市集或腳本安裝**

專案建議透過 Claude Code 外掛市集安裝。也可用以下指令進行複製安裝，並加入 hunt 互動架構建立工具：

```bash
bash scripts/install.sh
```

或使用 PowerShell：

```powershell
pwsh ./scripts/install.ps1
```

`--all` 旗標可將技能複製到所有偵測到的執行環境；斜線指令與 `/hunt` 引擎則僅限 Claude Code。

📊 **現有評測顯示技能可能增加開銷**

專案提供啟用與停用技能的評測基準，固定使用 Claude Opus 4.8，在 OWASP Juice Shop 的 3 個挑戰上比較。開發者將結果稱為「天花板效應」：模型已熟悉 Juice Shop，因此技能增加的是開銷，而非價值。

評測框架也設定了較困難的 PortSwigger Academy 測試層級，包含 9 個標準實驗與 6 個困難實驗，但結果尚未公布。

🎯 **先用範圍與驗證機制檢視工作流程**

對漏洞狩獵團隊而言，這個專案提供的不只是提示詞集合：範圍檢查、提交前驗證與 CLI 流程，都可作為評估工具是否符合既有工作方式的切入點。不過，較困難測試的結果尚未公布，不宜僅憑現有評測推論其在其他目標上的效果。

專案程式碼採 MIT 授權，技能內容則採 CC BY 4.0。

🔗 **來源**
- 標題：Meet Claude-BugHunter: An Open-Source Bug Bounty Skill Bundle for Claude Code
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/11/30/elementalsoul-claude-bughunter-bug-bounty-skills-claude-code/

#ClaudeCode #ClaudeBugHunter #BugBounty #Cybersecurity #RedTeam #AgentSkills #VulnerabilityResearch #SecurityAutomation #ScopeValidation #RegressionHunting
