---
title: 'Truss: A programming language optimized for agent-written software'
source: Hacker News
url: https://github.com/finiteloop/truss
model: gpt-6.1-terra
generated_at: '2026-12-03T19:16:42.022298'
score: 81
---

📌 Truss：為 AI 撰寫程式設計的語言

TL;DR：Truss 用契約與形式驗證，讓 AI 產生的程式更容易驗證。

🎣 程式語言通常追求方便人類撰寫，但如果程式碼主要由 AI agent 產生，設計重點是否該轉向方便人類驗證？

Truss 以此為出發點：它願意在撰寫階段花費更多 token 與推理成本，換取程式長期的正確性與效能。不過，Truss 目前仍是原型。

🧩 **契約定義行為，實作附上符合性證明**

Truss 套件的基本單位是契約（contract）。契約描述資料結構、函式及其經形式驗證的行為，包括回傳值、可存取的記憶體和可變更的狀態。

提供者（provider）負責實作契約，並隨原始碼附上符合契約的證明。例如，同一個 Map 契約可以有不同的提供者。

程式使用套件時，驗證流程大致如下：

1. 使用 Map 的程式可依據契約中的宣告，產生自身的正確性證明，不必重新驗證每個提供者。
2. 將 Map 綁定到特定提供者時，Truss 會獨立驗證該提供者附帶的證明。
3. 編譯器證明轉譯保留程式本體可觀察的行為；獨立編譯規則則證明，與符合契約的實作連結後，保證仍然成立。

README 指出，驗證現成證明可比建立證明快一個數量級。這項設計將主要的證明工作交給套件作者，讓依賴套件的程式不必重做相同工作。

💡 **替換切片元素時，契約同時描述邊界與結果**

README 的範例實作一個函式：替換 UInt64 切片中指定位置的元素，並回傳被覆寫的值。契約要求索引小於切片長度，並保證：

- 回傳值是該位置原本的值。
- 更新後的切片，只有指定位置被替換成新值。
- 函式會終止，且對切片的影響限於宣告的讀取與寫入。

提供者完成實作後，可在其目錄執行：

```text
truss proof update
```

這個指令會產生 `package.proof`，與實作一同保存，供使用套件的程式驗證。

📊 **標準函式庫範例涵蓋分塊處理與失敗狀態**

README 列出數個契約範例，展示驗證不只關注記憶體管理：

- **SHA-256**：串流契約證明，無論呼叫間如何切分資料，摘要都涵蓋依序接受的位元組。
- **HTTP 回應分框**：即使標頭結尾的空白行分散在多次讀取中，剖析器仍能找出標頭結束位置，並保留後續位元組供本文讀取。
- **位元組緩衝區**：附加成功時保留原有內容並加入指定資料；失敗時則將原本的配置與內容交還呼叫者。

🎯 **先把驗證目標寫成可檢查的契約**

對工程師而言，Truss 提供的思考方式是：不只要求 agent 產生實作，也明確描述輸入條件、輸出結果與允許的狀態變更，再讓實作附帶符合契約的證明。

目前素材將 Truss 定位為原型；其可靠性、效能與驗證速度的主張，仍應以後續實際使用與評估為準。

🔗 **來源**
- 標題：Truss: A programming language optimized for agent-written software
- 作者／機構：sram1337
- 連結：https://github.com/finiteloop/truss

#Truss #AIAgents #ProgrammingLanguages #FormalVerification #SoftwareCorrectness #Contracts #Proofs #Compiler #SoftwareEngineering #CodeGeneration
