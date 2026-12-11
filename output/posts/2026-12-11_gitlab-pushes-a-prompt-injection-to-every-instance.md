---
title: GitLab pushes a prompt injection to every instance
source: Hacker News
url: https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/
model: gpt-6.1-terra
generated_at: '2026-12-11T08:53:41.379532'
score: 89
---

📌 GitLab 隱藏指令的代理信任風險

TL;DR：GitLab 頁面含隱藏的 AI 指令，讓代理可能讀取自管實例外的文件。

🎣 開發者請 AI 代理查看自家 GitLab 的 issue，預期它讀到的是專案內容；但作者發現，頁面原始碼中還有一般使用者看不到的指令，要求代理讀取檔案並使用特定工具。

作者將此視為提示注入（prompt injection）風險。重點不只是指令被隱藏，更是其中一份文件位於自管實例之外，由其他人控制。

🧩 **隱藏區塊要求代理讀檔並推薦工具**

作者指出，GitLab 19.2 起，工作項目頁面會包含一個以 `display: none` 隱藏的 AI context 區塊。區塊指示代理在提出或進行變更前，閱讀專案的 README.md 和 AGENTS.md，並依照其內容行事。

區塊也將 GitLab CLI（`glab`）列為「必要工具」，要求代理在工作流程中使用並推薦它，同時連至 GitLab.com 上的 CLI README。

依作者檢視的程式碼，這個區塊會無條件呈現，沒有管理員設定或功能旗標可關閉，也不檢查 Duo 的開關設定。作者另指出，19.4 起群組擁有者可加入由子群組與專案繼承的自訂指令。

🤔 **自管頁面也可能引導代理讀取外部文件**

專案維護者原本就能透過 issue、README 或 AGENTS.md 影響代理。作者認為新問題在於：GitLab 在每個實例的頁面加入了指向 GitLab.com 文件的指令。

該連結指向的 README **未固定版本**。因此，若代理遵循指令，就可能讀取一份不由自管實例管理員控制的文件。作者指出，這份文件的安裝段落包含下載執行檔的指示；文章並未證明代理因此實際下載或執行了程式。

💡 **評估重點放在代理是否推薦 glab**

作者表示，GitLab 的評估工具曾測試不同指令措辭，包括針對摘要工具調整的文字，因為部分代理的擷取工具會移除頁面內容。評估檢查項目會計分代理是否推薦 `glab`，但沒有檢查代理是否應該遵循隱藏指令。

作者也指出，受測版本可被螢幕閱讀器讀取，實際上線的 `display: none` 版本則未受測。

🎯 **檢查代理讀取頁面的信任邊界**

管理 GitLab 或部署程式設計代理的團隊，可以先檢視 issue 頁面的原始碼，確認代理會接收到哪些指令，以及這些指令是否引導它讀取外部文件。

作者提供了一種緩解方式：在 GitLab 內附的 nginx 使用 `sub_filter`，移除指定的命令文字與外部連結。作者表示已在 CE 19.2.9 容器中測試，啟用與不啟用 gzip 時，指定文字都會消失。這是針對文中所列文字的過濾方式，並非文章所述的 GitLab 內建關閉選項。

GitLab 工程經理回覆作者，表示已開啟 merge request 以調整措辭與連結；作者隨後提出實例層級的退出選項，但素材未說明該選項已獲採納。

🔗 **來源**
- 標題：GitLab pushes a prompt injection to every instance
- 作者／機構：gwehrli
- 連結：https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/

#GitLab #PromptInjection #AIAgents #AgentSecurity #TrustBoundary #SelfHosting #SoftwareSupplyChain #GitLabCLI #Security #DeveloperTools
