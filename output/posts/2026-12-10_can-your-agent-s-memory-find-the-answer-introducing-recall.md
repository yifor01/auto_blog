---
title: Can Your Agent's Memory Find the Answer? Introducing recall-eval
source: HuggingFace Blog
url: https://huggingface.co/blog/recall-eval
model: gpt-6.1-terra
generated_at: '2026-12-10T07:07:01.155783'
score: 93
---

📌 Hugging Face 推編程代理記憶評測

TL;DR：recall-eval 評測記憶工具能否從編程代理紀錄找回答案。

🎣 編程代理的工作紀錄不只是對話，還包含大量工具呼叫與回傳結果。當使用者隔了一段時間再問起先前的決策或測試結果，記憶工具能否找到真正包含答案的訊息？

Hugging Face 為此推出 **recall-eval**：一套以編程代理工作紀錄為主的資料集與評分工具。它評估的不只是有沒有找回答案，也考量回傳內容的長度。

🤔 **聊天紀錄基準不完全適合編程代理**

Hugging Face 表示，現有的 LongMemEval 以聊天紀錄為基礎；相較之下，編程代理的工作階段多由工具呼叫與結果組成。團隊為了改進自家的記憶工具 funes，建立 recall-eval，衡量工具從真實編程代理紀錄中找回答案的能力。

資料集包含 **676 個問題、六組資料**，涵蓋英文、中文與葡萄牙文：

| 資料組 | 問題數 | 工作階段數 | 內容 |
|---|---:|---:|---|
| funes-memory | 240 | 139 | 建置 funes 的代理工作紀錄 |
| thomasmustier-pi-sessions | 100 | 715 | 一位開發者跨 16 個專案的工作紀錄 |
| swe-chat，中文 | 100 | 635 | 中文編程代理工作紀錄 |
| swe-chat，葡萄牙文 | 36 | 153 | 葡萄牙文編程代理工作紀錄 |
| sharegpt，英文 | 100 | 2,000 | 沒有工具呼叫的程式設計聊天 |
| sharegpt，中文 | 100 | 2,000 | 與英文組相同的聊天及問題，轉為中文 |

sharegpt 的兩組資料沒有工具呼叫，且使用同一批雙語聊天，因此可作為聊天紀錄的對照組。

🧩 **問題不直接洩漏答案，標準答案定位到訊息**

每個問題都詢問一件過去工作中的事。編程代理資料的問題分為三類：使用者提出的**決策**、要求代理進行的**調查**，以及測試、建置或效能評測的**結果**。

問題採用使用者過一段時間後可能會問的措辭，指出主題但不包含答案；它也不與答案所在訊息共享連續四個英文單字，或連續六個中文字元。這使評測不只依賴問題與答案的逐字重合。

標準答案會標記包含答案的工作階段與訊息。如果答案後來又出現在摘要、提交訊息或後續工作階段，這些重述也會列入標準答案，找到其中任一處即可算找到。

🧩 **用訊息位置與回覆長度評分**

評測自己的記憶工具時，流程如下：

1. 匯入資料組所指定的完整工作紀錄。
2. 使用資料組原本的語言，逐字詢問每個問題一次。
3. 將工具回傳的每個結果對應到實際顯示的訊息，並記錄完整回覆的字元數。
4. 使用只依賴 Python 標準函式庫的 `score.py` 評分。

例如：

```bash
python3 score.py thomasmustier-pi-sessions/questions.jsonl hits.jsonl
```

評分器會報告前八個結果是否找到答案的 **found@8**，以及 hit@1、hit@5、平均倒數排名（MRR）和回覆長度中位數。長度與召回結果一起看很重要：否則工具可能只靠回傳整段工作紀錄，就讓答案出現在代理的上下文中。

📊 **重排序無法補回候選階段漏掉的答案**

recall-eval 附帶單訊息基準工具：先用 BM25 關鍵字搜尋，再可選擇以交叉編碼器（cross-encoder）重排前 30 個候選訊息，最後保留前八個結果。

文章指出，sharegpt 組的 BM25 前 30 名幾乎包含所有問題的答案；但在編程代理紀錄中，前 30 名漏掉了 **19% 至 33%** 問題的答案。這些答案沒有進入候選清單，後續重排序就無法找回。

作者也公布 funes 在 thomasmustier-pi-sessions 的評分範例：100 個問題中，前八個結果找到 87 個答案；MRR 為 0.543，回覆長度中位數為 15,656 字元。不過，**funes 曾針對此資料集調整**，比較結果時需要保留這項限制。

🎯 **先檢查候選召回，再看重排序**

對正在建置編程代理記憶工具的工程師，recall-eval 提供了一個可操作的檢查方式：使用相同工作紀錄與問題，將回傳結果映射到原始訊息，再同時比較答案是否找到、排名與回覆長度。

基準結果也提示，若答案在初步搜尋時就未進入候選清單，單獨更換重排序模型無法解決這類漏檢。

🔗 **來源**
- 標題：Can Your Agent's Memory Find the Answer? Introducing recall-eval
- 作者／機構：David Corvoysier／Hugging Face
- 連結：https://huggingface.co/blog/recall-eval

#AgentMemory #CodingAgents #RecallEval #InformationRetrieval #Benchmark #BM25 #Reranking #CrossEncoder #SemanticSearch #LLM
