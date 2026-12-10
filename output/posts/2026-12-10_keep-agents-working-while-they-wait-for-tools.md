---
title: Keep agents working while they wait for tools
source: Claude Blog
url: https://claude.com/resources/articles/async-tools
model: gpt-6.1-terra
generated_at: '2026-12-10T07:07:21.001759'
score: 86
---

📌 Anthropic 非同步工具讓代理不再空等

TL;DR：Anthropic 推出非同步工具，讓 Claude 等待工具結果時繼續處理其他工作。

🎣 **測試還在跑，代理不必停下來**

執行一組 20 分鐘的測試時，Claude 不一定得等結果出來，才能開始寫另一份不相關的發布說明。

Anthropic 推出的非同步工具（async tools）讓應用程式可以稍後再回傳工具結果，讓 Claude 在等待期間繼續處理其他任務。

🧩 **工具結果延後回傳，Claude 先處理其他工作**

沒有非同步工具時，Claude 會等待每次工具呼叫的結果，然後才繼續。啟用後，流程可以改為：

1. Claude 呼叫工具，例如執行測試。
2. 應用程式告知 Claude，工具仍在執行，結果稍後提供。
3. Claude 繼續處理其他工作，例如撰寫與測試無關的發布說明。
4. 測試完成後，應用程式傳回結果，Claude 再查看是否有失敗項目。

開發者可以保留既有的工具定義，並針對每次呼叫決定是否延後傳送結果。

🤔 **有其他工作可做時，非同步工具較有價值**

Anthropic 列出的適用情境包括執行測試、分析大型資料集，以及搜尋大量文件。這些工作都可能需要等待工具完成；若 Claude 同時還有其他可處理的任務，就能利用等待時間繼續工作。

在 Claude Managed Agents 中，開發者可於建立工作階段時啟用非同步工具。之後 Claude 與其子代理（subagents）在工具執行期間仍可繼續工作，Claude 也能在這段時間回應使用者訊息。

💡 **支援範圍取決於平臺與介面**

非同步工具已在 Messages API 正式推出，也可用於公開測試中的 Claude Managed Agents；支援 Claude Opus 4.8 及更新的模型。

- **Messages API 與 Claude Managed Agents 均支援**：Claude Platform、Claude Platform on AWS、Claude Models on Google Cloud（Anthropic 託管）。
- **僅 Messages API 支援**：Amazon Bedrock、Claude Models on Google Cloud（Google 託管）、Microsoft Foundry。

🎯 **先找出等待期間可獨立處理的工作**

導入時，可以先盤點耗時的工具呼叫，以及代理在等待時能否處理其他不依賴結果的任務。既有工具定義不必更換，是否延後回傳則可逐次決定。

🔗 **來源**
- 標題：Keep agents working while they wait for tools
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/async-tools

#Anthropic #Claude #AIAgents #AsyncTools #ToolCalling #MessagesAPI #ClaudeManagedAgents #Subagents #SoftwareTesting #AgentWorkflows
