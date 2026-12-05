---
title: 12 Python Libraries You Need to Try by Year End
source: KDnuggets
url: https://www.kdnuggets.com/12-python-libraries-you-need-to-try-by-year-end
model: gpt-6.1-terra
generated_at: '2026-12-05T23:24:50.935463'
score: 73
---

📌 年底前認識這 12 個 Python 工具

TL;DR：從資料處理到 AI agent，整理 12 個工具及部分可直接運用的做法。

🎣 **同一份資料，可能需要不同工具處理**

DataFrame 轉換、SQL 查詢、跨函式庫相容性和 notebook 互動，各有不同需求。KDnuggets 的這份清單涵蓋資料、AI agent 與開發工具；本文根據提供的內容，聚焦其中已有使用細節的部分。

🤔 **清單以人氣、實際使用量與用途篩選**

作者以 GitHub stars、PyPI 下載量與調查資料衡量人氣和使用情況，也考量工具是否能解決近期的實際工作需求。這些指標會隨時間變動，因此原文替數字標註了日期。

清單涵蓋的 12 個工具如下：

- **資料處理**：Polars、DuckDB、Narwhals、marimo
- **AI agent**：Pydantic AI、OpenAI Agents SDK、Google Agent Development Kit（ADK）、FastMCP
- **開發工具**：uv、Ruff、ty、Pyrefly

🧩 **Polars 先規劃查詢，再讀取所需資料**

Polars 是以 Rust 撰寫的 DataFrame 函式庫。它的核心做法是延遲執行（lazy execution）：先描述完整查詢，由 Polars 最佳化計畫，再讀取需要的列與欄位。

以下是原文的 Parquet 查詢流程：

```python
import polars as pl

result = (
    pl.scan_parquet("sales.parquet")
    .filter(pl.col("amount") > 20)
    .group_by("region")
    .agg(pl.col("amount").sum().alias("total"))
    .sort("total", descending=True)
    .collect()
)

print(result)
```

`scan_parquet` 建立延遲查詢，後續操作加入計畫，直到呼叫 `collect()` 才執行。這段程式碼需要既有的 `sales.parquet`；原文也指出，CSV 可使用 `scan_csv` 採取相同模式。

作者建議，若資料能放入記憶體，而分組彙總操作感覺緩慢，可以試用 Polars。

🧩 **DuckDB 讓 Python 程序直接執行分析 SQL**

DuckDB 是可在 Python 程序內執行的分析型 SQL 資料庫，使用時不需要先設定伺服器。原文範例直接以 SQL 查詢 Python 作用域中的 Polars DataFrame，再用 `.pl()` 將結果轉回 Polars；也示範直接查詢磁碟上的 Parquet 檔案。

文章指出，DuckDB 2.0 引入 Quack 協定，讓 DuckDB 程序能提供資料庫服務，不再只作為嵌入式引擎。從 1.4 升至 2.0 涉及破壞性變更，部署到正式環境前應先閱讀遷移指南。

🧩 **Narwhals 與 marimo 分別處理相容性和互動性**

**Narwhals** 是 DataFrame 相容層，適合需要同時支援多種 DataFrame 的函式庫維護者，或混用 pandas 與 Polars 的團隊。原文範例的流程是：

1. 用 `nw.from_native()` 包裝傳入的 DataFrame。
2. 透過共同介面新增欄位。
3. 用 `to_native()` 轉回原本傳入的類型。

**marimo** 則是反應式（reactive）Python notebook。變更一個 cell 時，依賴它的 cell 會自動重新執行；notebook 儲存為純 `.py` 檔案，可在 Git 中比較差異，也能以 Python 執行。

原文的最小範例以滑桿控制數值，依賴滑桿的 cell 會隨之更新，無須另外撰寫 callback 程式碼。

📊 **AI agent 工具各有側重，安裝量也有差距**

Pydantic AI 來自 Pydantic 團隊，著重具型別、可驗證的輸出。FastMCP 則處理工具端，原文指出其第 4 版已在 Model Context Protocol（MCP）上達到穩定版。

依原文引用、截至 2026 年 11 月 2 日的比較：

| 工具 | GitHub stars | 每月下載量 |
|---|---:|---:|
| OpenAI Agents SDK | 30K | 12.4M |
| Google ADK | 22K | 10.1M |
| Pydantic AI | 21K | 5.4M |

這些數字可作為觀察使用情況的參考，但不直接代表工具是否適合特定需求。

⚠️ **提供的內容未涵蓋全部工具的使用細節**

原文列出 12 個工具，但目前提供的內容只完整展開前四個資料工具，並以 Pydantic AI 的簡介結尾。uv、Ruff、ty 與 Pyrefly 等工具雖出現在測試版本清單中，這段素材並未提供足夠的功能或使用方式細節。

作者表示，所有程式碼都在 Python 3.12 上執行；其中兩個呼叫託管模型的範例需要 API key，因此只測試了 agent 與工具定義。

🎯 **先從現有工作中的摩擦點試用**

- 若分組彙總是瓶頸，可用 Polars 的延遲查詢模式測試現有資料。
- 若需要在 Python 中以 SQL 分析 DataFrame 或 Parquet，可評估 DuckDB。
- 若同一套輔助函式需要支援 pandas 與 Polars，可試用 Narwhals 的共同介面。
- 若 notebook 需要自動更新相依 cell，且希望以 `.py` 檔案管理，可試用 marimo。
- 若 agent 需要具型別、可驗證的輸出，可從 Pydantic AI 著手了解。

🔗 **來源**
- 標題：12 Python Libraries You Need to Try by Year End
- 作者／機構：Shittu Olumide／KDnuggets
- 連結：https://www.kdnuggets.com/12-python-libraries-you-need-to-try-by-year-end

#Python #DataEngineering #Polars #DuckDB #Narwhals #Marimo #AIAgents #PydanticAI #FastMCP #DeveloperTools
