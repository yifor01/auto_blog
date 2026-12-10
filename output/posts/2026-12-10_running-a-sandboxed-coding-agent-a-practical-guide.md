---
title: 'Running a Sandboxed Coding Agent: A Practical Guide'
source: KDnuggets
url: https://www.kdnuggets.com/running-a-sandboxed-coding-agent-a-practical-guide
model: gpt-6.1-terra
generated_at: '2026-12-10T07:09:38.661447'
score: 79
---

📌 用 E2B 沙箱隔離程式碼代理

TL;DR：以 E2B microVM 執行代理生成的程式碼，降低對主機的風險。

🎣 讓 LLM 寫程式只是第一步。當代理還能執行程式碼、讀取結果並自行修正時，一次錯誤的刪檔指令或失控迴圈，就可能影響執行環境。

這篇實作指南的切入點不是限制代理能寫什麼，而是**隔離程式碼的執行位置**。

🤔 **子程序和暫存目錄不等於完整沙箱**

作者將風險分成三類：破壞或覆寫檔案、耗盡 CPU 或記憶體，以及透過網路洩漏環境變數或憑證。

文章指出，子程序（subprocess）、限制 Python `exec()` 的全域變數，或使用暫存目錄，都有各自的缺口。例如暫存目錄本身無法限制 CPU、記憶體或網路。

相對地，E2B 提供雲端微型虛擬機（microVM），每個沙箱都有獨立的 Linux 環境、程序樹、檔案系統和網路命名空間。作者表示，沙箱在工作階段結束後會被銷毀，且通常能在兩秒內啟動。

🧩 **一個沙箱工作階段，支援多次執行**

先安裝程式碼直譯套件並設定 API 金鑰：

```bash
pip install e2b-code-interpreter anthropic

export E2B_API_KEY=e2b_your_key_here
export ANTHROPIC_API_KEY=your_anthropic_key_here
```

接著可以用一段最小範例確認沙箱能正常執行 Python：

```python
from e2b_code_interpreter import Sandbox

with Sandbox.create() as sandbox:
    result = sandbox.run_code("print('Sandbox is live')")
    print("".join(result.logs.stdout))
```

`with` 區塊會管理沙箱生命週期。重要的是，同一個 `Sandbox` 實例在工作階段內會保留狀態：變數、匯入的模組與已安裝套件，能在後續 `run_code` 呼叫中繼續使用。

🧩 **工具呼叫把模型與沙箱接成代理迴圈**

指南使用 Anthropic 的工具呼叫（tool use）API，定義一個接收 Python 程式碼字串的 `run_python` 工具。模型決定何時呼叫工具，以及要送入什麼程式碼；應用程式則負責攔截呼叫、執行程式碼並回傳結果。

整個迴圈可拆成：

1. 將使用者請求送給模型，並提供 `run_python` 工具定義。
2. 模型產生回應；若呼叫工具，將程式碼交給 `sandbox.run_code()`。
3. 整理執行結果，作為工具結果送回模型。
4. 模型依結果繼續產生程式碼，或在不再呼叫工具時給出最終答案。

沙箱應在迴圈外建立，並在每次執行時重用。若每次工具呼叫都建立新沙箱，前一步定義的變數就無法在下一步使用。

💡 **回傳四類輸出，模型才能看見完整結果**

E2B 的執行結果不只有標準輸出。指南使用下列輔助函式，將四個通道整理成可讀字串，再送回模型：

```python
def format_result(result) -> str:
    parts = []

    if result.logs.stdout:
        parts.append("".join(result.logs.stdout))
    if result.logs.stderr:
        parts.append("Stderr: " + "".join(result.logs.stderr))
    if result.text:
        parts.append(result.text)
    if result.error:
        parts.append(
            f"Error: {result.error.name}: {result.error.value}"
            f"\n{result.error.traceback}"
        )

    return "\n".join(parts) or "No output"
```

其中，`logs.stdout` 收集 `print()` 等輸出；`logs.stderr` 收集警告等訊息；`result.text` 包含最後一個獨立運算式的值；`result.error` 則提供錯誤名稱、內容與追蹤資訊。若只回傳標準輸出，模型可能看不到運算式結果或錯誤細節。

⚠️ **隔離執行環境，不代表代理迴圈已有終止限制**

指南中的代理迴圈使用 `while True`，依模型回應結束。摘要所展示的程式碼沒有設定最大迭代次數；此外，沙箱內仍可存取網路。因此，不應把「使用沙箱」直接視為所有資源與資料風險都已處理。

🎯 **先驗證執行環境，再接入代理**

實作時可先用最小範例確認沙箱啟動及輸出讀取正常，再加入工具呼叫與代理迴圈。整合時尤其要確認：同一工作階段是否重用沙箱、四類執行結果是否都回傳模型，以及迴圈需要什麼終止條件。

🔗 **來源**
- 標題：Running a Sandboxed Coding Agent: A Practical Guide
- 作者／機構：Vinod Chugani／KDnuggets
- 連結：https://www.kdnuggets.com/running-a-sandboxed-coding-agent-a-practical-guide

#CodingAgents #Sandboxing #E2B #MicroVM #Python #LLM #ToolUse #CodeExecution #AgentLoop #Security
