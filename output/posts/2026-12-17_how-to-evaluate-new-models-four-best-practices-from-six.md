---
title: 'How to evaluate new models: four best practices from six teams'
source: Claude Blog
url: https://claude.com/resources/articles/how-teams-evaluate-new-models
evidence_grade: A
insights:
  facts: Optiver 考試中，較低投入達到相近分數 Optiver 的內部測試於 2026 年 9 月進行。考試包含 88 題，涵蓋市場機制、衍生性商品定價、風險與避險；每個模型在各投入程度下都不使用工具，完整應試五次。
    | 推理投入程度 | Claude Opus 5.5 | Claude Opus 5 | |---|---:|---:| | Low | 74.3% | 68.4%
    | | Medium | 75.7% | 72.0% | | High | 75.9% | 73.4% | | Extra-high | 76.8% | 75.0%
    | 在另一套代理式程式開發評測中，兩個模型都使用 high 設定。Optiver 表示，Opus 5.
  analysis: 品質達標不等於總成本最低 Box 使用專家建立的測試案例，而非實際客戶內容，評估 AI 代理程式產出的交付物。每個任務都有加權評分標準，其中包含對「文件不支持、模型卻自信陳述」的內容給予扣分。Box
    同時追蹤 token、成本、完成時間、工具呼叫，以及重複執行的一致性。 Deloitte 也將人員審查與修正的時間納入考量。若團隊需要反覆處理類似文件，除了比較單次答案品質，也應考慮重跑與人工修正的代價；較低的單次輸出成本未必代表較低的整體工作成本。
  limitations: 個別團隊的結果不能直接推廣到所有任務 上述數字來自不同團隊、任務與評分標準，不能直接視為跨場景的模型排名。素材也未提供各案例完整的評測細節或所有任務的結果，例如
    Box 的重複執行數據。因此，較低投入程度能否穩定達標，仍需在各自工作環境驗證。
  validation: 建議用同一批工作任務比較模型與設定 實務上可先挑選一小批具代表性的真實任務，由熟悉工作的人員訂出品質標準，再以相同任務比較候選模型的不同投入程度。建議重複執行，並記錄錯誤類型、完成時間、token
    用量及人工修正時間；最後選擇能穩定達到品質門檻、且整體成本可接受的設定。
title_zh: Anthropic：新模型評測四個重點
tldr: 六團隊的評測經驗顯示，選模型不能只看公開跑分。
evidence:
- claim: 在 SWE-bench Pro 的一個子集上，Claude Opus 5.5 解決了 89.9% 的任務，Claude Fable 5.2 則為
    93%。這是特定子集的結果，不足以單獨判定模型在其他工作上的表現。
  excerpt: On a subset of SWE-bench Pro, for example, Claude Opus 5.5 solved 89.9%
    of tasks and Claude Fable 5.2 solved 93%.
- claim: '- Optiver：在交易實習生考試中，Opus 5.5 的 medium 設定略高於 Opus 5 的 extra-high 設定，輸出 token
    少 53%。'
  excerpt: Effort Claude Opus 5.5 Claude Opus 5 Low 74.3% 68.4% Medium 75.7% 72.0%
    High 75.9% 73.4% Extra-high 76.8% 75.0% Results from Optiver’s internal testing
    on Opus models, September 2026 When comparing Opus models, Optiver found that
    Opus 5.5 at medium effort scored 75.7%, against 75.0% for Opus 5 at extra-high
    effort, and Opus 5.5 used 53% fewer output tokens.
- claim: '- Deloitte：程式碼審查中，Opus 5.5 在最低投入程度抓出 72% 的已知錯誤；Opus 5 在 high 設定抓出 56%。在商業分析的許多測試任務中，Opus
    5.5 的 low 設定達到 Deloitte 訂定的品質標準。'
  excerpt: In code review, Opus 5.5 caught 72% of known bugs at its lowest effort
    setting, compared with 56% for Opus 5 at high effort.
- claim: '- Factory：內部評測顯示，Opus 5.5 的 medium 設定達到 Opus 5 在 high 設定的表現，輸出 token 少 20%
    至 25%。Factory 因而決定將 medium 作為該模型的預設設定。'
  excerpt: ''
- claim: '| Low | 74.3% | 68.4% |'
  excerpt: Effort Claude Opus 5.5 Claude Opus 5 Low 74.3% 68.4% Medium 75.7% 72.0%
    High 75.9% 73.4% Extra-high 76.8% 75.0% Results from Optiver’s internal testing
    on Opus models, September 2026 When comparing Opus models, Optiver found that
    Opus 5.5 at medium effort scored 75.7%, against 75.0% for Opus 5 at extra-high
    effort, and Opus 5.5 used 53% fewer output tokens.
- claim: '| Medium | 75.7% | 72.0% |'
  excerpt: Effort Claude Opus 5.5 Claude Opus 5 Low 74.3% 68.4% Medium 75.7% 72.0%
    High 75.9% 73.4% Extra-high 76.8% 75.0% Results from Optiver’s internal testing
    on Opus models, September 2026 When comparing Opus models, Optiver found that
    Opus 5.5 at medium effort scored 75.7%, against 75.0% for Opus 5 at extra-high
    effort, and Opus 5.5 used 53% fewer output tokens.
- claim: '| High | 75.9% | 73.4% |'
  excerpt: Effort Claude Opus 5.5 Claude Opus 5 Low 74.3% 68.4% Medium 75.7% 72.0%
    High 75.9% 73.4% Extra-high 76.8% 75.0% Results from Optiver’s internal testing
    on Opus models, September 2026 When comparing Opus models, Optiver found that
    Opus 5.5 at medium effort scored 75.7%, against 75.0% for Opus 5 at extra-high
    effort, and Opus 5.5 used 53% fewer output tokens.
- claim: '| Extra-high | 76.8% | 75.0% |'
  excerpt: Effort Claude Opus 5.5 Claude Opus 5 Low 74.3% 68.4% Medium 75.7% 72.0%
    High 75.9% 73.4% Extra-high 76.8% 75.0% Results from Optiver’s internal testing
    on Opus models, September 2026 When comparing Opus models, Optiver found that
    Opus 5.5 at medium effort scored 75.7%, against 75.0% for Opus 5 at extra-high
    effort, and Opus 5.5 used 53% fewer output tokens.
- claim: 在另一套代理式程式開發評測中，兩個模型都使用 high 設定。Optiver 表示，Opus 5.5 達到與 Opus 5 相當的評定品質，同時代理回合數少
    31%、輸出 token 少 21%；該團隊也指出，這套評測的執行結果波動較大。
  excerpt: Both models ran at high effort, and Opus 5.5 matched Opus 5’s judged quality
    with 31% fewer agent turns and 21% fewer output tokens.
model: gpt-6.1-terra
generated_at: '2026-12-17T21:30:04.958857'
score: 104
---

📌 Anthropic：新模型評測四個重點

TL;DR：六團隊的評測經驗顯示，選模型不能只看公開跑分。

🎣 公開基準上的分數很接近，就代表兩個模型在你的工作流程中表現相當嗎？

Anthropic 指出，部分進階模型在許多基準上的表現已接近飽和，細小差距有時可能來自基礎設施雜訊。要判斷模型能否投入實際工作，還得測試任務品質、成本與結果穩定性。

🤔 **公開基準提供起點，卻未必涵蓋真實工作**

在 SWE-bench Pro 的一個子集上，Claude Opus 5.5 解決了 89.9% 的任務，Claude Fable 5.2 則為 93%。這是特定子集的結果，不足以單獨判定模型在其他工作上的表現。

Anthropic 彙整六個團隊的做法，歸納出四個方向：**從真實工作建立評測、重新測試各種推理投入程度、衡量正確率以外的指標，以及持續檢查評測本身**。以下案例呈現前三項的具體做法；提供的內容未詳述第四項如何執行。

🧩 **用專家標準評估工作過程，而非只看答案**

金融 AI 平臺 Rogo 建立的 BigFinance Bench 包含 928 道由金融專業人士撰寫的開放式研究任務，涵蓋估值、可比公司分析、併購、盈餘品質與篩選。

模型可開卷並使用工具。評分不只看最終答案，也檢查研究品質、金融概念的運用及分析嚴謹度。整套基準有 15,656 項評分標準，由 52 位金融專業人士撰寫、12 位資深審查者獨立稽核；每道任務平均有 17 項加權標準。

避險基金 Walleye Capital 則讓代理程式在實際的程式碼工作副本中執行任務，並存取真實市場資料。任務從例行資料分析到 alpha 建模、投資組合最佳化都有涵蓋。這讓團隊評估工作流程中哪些環節可依賴模型，哪些仍需人員密切參與，也協助改善模型周邊的指示、工具與執行框架（harness）。

🧩 **換模型時，重新尋找足夠的推理投入程度**

推理投入程度（effort setting）影響模型回答前推理、檢查與探索的程度；更高投入通常也意味著更多 token。新模型不一定要沿用舊模型的設定。

Optiver、Deloitte 與 Factory 的內部評測都發現，在各自測試中，新模型以較低投入程度達到或超過舊模型較高投入程度的表現：

- **Optiver**：在交易實習生考試中，Opus 5.5 的 medium 設定略高於 Opus 5 的 extra-high 設定，輸出 token 少 53%。
- **Deloitte**：程式碼審查中，Opus 5.5 在最低投入程度抓出 72% 的已知錯誤；Opus 5 在 high 設定抓出 56%。在商業分析的許多測試任務中，Opus 5.5 的 low 設定達到 Deloitte 訂定的品質標準。
- **Factory**：內部評測顯示，Opus 5.5 的 medium 設定達到 Opus 5 在 high 設定的表現，輸出 token 少 20% 至 25%。Factory 因而決定將 medium 作為該模型的預設設定。

📊 **Optiver 考試中，較低投入達到相近分數**

Optiver 的內部測試於 2026 年 9 月進行。考試包含 88 題，涵蓋市場機制、衍生性商品定價、風險與避險；每個模型在各投入程度下都不使用工具，完整應試五次。

| 推理投入程度 | Claude Opus 5.5 | Claude Opus 5 |
|---|---:|---:|
| Low | 74.3% | 68.4% |
| Medium | 75.7% | 72.0% |
| High | 75.9% | 73.4% |
| Extra-high | 76.8% | 75.0% |

在另一套代理式程式開發評測中，兩個模型都使用 high 設定。Optiver 表示，Opus 5.5 達到與 Opus 5 相當的評定品質，同時代理回合數少 31%、輸出 token 少 21%；該團隊也指出，這套評測的執行結果波動較大。

💡 **品質達標不等於總成本最低**

Box 使用專家建立的測試案例，而非實際客戶內容，評估 AI 代理程式產出的交付物。每個任務都有加權評分標準，其中包含對「文件不支持、模型卻自信陳述」的內容給予扣分。Box 同時追蹤 token、成本、完成時間、工具呼叫，以及重複執行的一致性。

Deloitte 也將人員審查與修正的時間納入考量。若團隊需要反覆處理類似文件，除了比較單次答案品質，也應考慮重跑與人工修正的代價；較低的單次輸出成本未必代表較低的整體工作成本。

⚠️ **個別團隊的結果不能直接推廣到所有任務**

上述數字來自不同團隊、任務與評分標準，不能直接視為跨場景的模型排名。素材也未提供各案例完整的評測細節或所有任務的結果，例如 Box 的重複執行數據。因此，較低投入程度能否穩定達標，仍需在各自工作環境驗證。

🎯 **建議用同一批工作任務比較模型與設定**

實務上可先挑選一小批具代表性的真實任務，由熟悉工作的人員訂出品質標準，再以相同任務比較候選模型的不同投入程度。建議重複執行，並記錄錯誤類型、完成時間、token 用量及人工修正時間；最後選擇能穩定達到品質門檻、且整體成本可接受的設定。

🔗 **來源**
- 標題：How to evaluate new models: four best practices from six teams
- 作者／機構：Anthropic
- 連結：https://claude.com/resources/articles/how-teams-evaluate-new-models

#AI #LLM #ModelEvaluation #AIAgents #Benchmarks #Reasoning #TokenUsage #CodingAgents #Reliability #Anthropic
