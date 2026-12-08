---
title: 'Agentic OS: How AWS Quick runs and coordinates agents'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/agentic-os-how-aws-quick-runs-and-coordinates-agents/
model: gpt-6.1-terra
generated_at: '2026-12-08T05:55:22.665290'
score: 93
---

📌 AWS Quick 如何協調長時間運行的 Agent

TL;DR：AWS 用確定性的協調層管理 Agent 執行，支援背景任務與故障復原。

🎣 **關閉視窗後，Agent 的工作仍須繼續**

有些 Agent 任務需要執行數十分鐘，也可能在途中等待使用者授權。若把執行狀態綁在視窗或單一程序上，工作該如何繼續？

AWS Quick 的做法是借鑑作業系統：讓等待輸入的工作暫停，同時讓其他工作繼續執行。AWS 將這個執行層稱為 **agentic OS**，並作為 Strands Agents 與 AI Functions 的一部分開源。

🧩 **協調器負責確定性的控制流程**

Quick 的基本組件包括執行工作的 Agent、啟動它的觸發器，以及提供所需能力的 capabilities。Agentic OS 則負責這些工作的執行與協調。

協調器管理的是執行緒（thread），也就是執行中的 Agent 及其狀態，包含對話、工作區、執行狀態和操作紀錄。執行緒有兩種用途：

- **聊天執行緒**：在整段對話期間持續存在，每收到新訊息就喚醒。
- **任務執行緒**：針對單一目標執行一次，完成後結束。

協調器以一般程式碼實作，不含模型，因此調度決策具有確定性。它決定哪個工作程序（worker）執行哪個執行緒，也負責傳遞執行緒間的訊息。當執行緒競爭 worker 時，聊天回覆優先於背景研究，排程例行工作則排在最後。

🧩 **子任務可在背景執行，等待授權不會卡住其他工作**

Agent 可以透過協調層啟動、查詢、停止任務並收取結果。當工作需要拆分時，父執行緒可啟動子任務，決定它繼承哪些對話內容、工具和共用工作區，以及使用哪個模型。

父執行緒可以等待子任務，也可以繼續工作。背景子任務完成後，協調器會把結果加入父執行緒的對話，並啟動新一輪處理。多個任務也能組成任務群組，全部完成時只通知父執行緒一次。

授權流程則呈現了暫停與恢復機制：工具需要使用者同意時，該執行緒會停在呼叫處，並將授權卡片送到聊天介面；其他執行緒仍可運作。使用者回覆後，協調器會傳回答覆，讓執行緒從中斷處繼續。

💡 **事件紀錄讓工作不依賴單一 Worker 或視窗**

協調器在監督程序中運作；Agent 則在 worker 程序中執行模型呼叫、工具呼叫和串流。依文章描述，模型呼叫卡住或工具當機只會影響一個 worker。

為了讓長時間工作能跨越機器或程序的生命週期，重要狀態不只存在 worker 記憶體中。每段對話、任務和例行工作的單次執行都是一個 session，以只能附加的事件清單記錄。系統可從紀錄重建使用者與模型看到的內容。

這份紀錄支援背景任務在應用程式關閉後繼續、重新連線時追上進度，也讓失去 worker 的執行緒能移至替代 worker 後重新啟動。

同一套執行環境服務桌面、網頁、行動裝置、瀏覽器擴充功能等介面。各介面提供不同的工具、能力與技能設定，而不是各自擁有獨立 Agent；因此使用者可以在桌面啟動工作，再用手機查看結果。

📊 **深度研究改為按需載入的技能**

AWS 將深度研究作為這套架構的應用案例。使用者提出需求後，流程如下：

1. 聊天 Agent 提出研究計畫與研究分支，等待使用者核准或修改。
2. 每個核准的分支各自作為任務平行執行；聊天 Agent 結束當前回合，使用者仍可繼續聊天。
3. 分支完成後，聊天 Agent 收到新一輪處理機會，根據結果撰寫附引用的報告，可產出文件、簡報或試算表。

文章指出，先前獨立開發深度研究系統花了 6 個月；在 agentic OS 就緒後，團隊將其重建為技能，第一版在協調器完成後 2 週推出，品質與前版相當。AWS 也表示，目前版本在公開深度研究基準 DRACO 中，與另外四個領先 Agent 比較時取得最高的 82.2 分。

🎯 **把調度控制與 Agent 判斷分開**

這個案例提供的工程思路是：由確定性的協調器處理調度、訊息傳遞和任務恢復，再讓 Agent 負責需要判斷的工作。深度研究也能重用既有規劃工具、搜尋工具和技能，而不必全部另建。

文章未提供 DRACO 的詳細評估設定；若要評估套用效果，仍需依自己的任務與執行需求驗證。

🔗 **來源**
- 標題：Agentic OS: How AWS Quick runs and coordinates agents
- 作者／機構：Edouard Belval / AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/agentic-os-how-aws-quick-runs-and-coordinates-agents/

#AgenticOS #AIAgents #AWS #AgentOrchestration #MultiAgent #AIWorkflows #StrandsAgents #AIFunctions #DeepResearch #FaultTolerance
