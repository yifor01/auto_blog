---
title: Discover Reusable MIP Algorithms with Coding Agents and NVIDIA cuOpt
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/discover-reusable-mip-algorithms-with-coding-agents-and-nvidia-cuopt/
evidence_grade: A
insights:
  validation: 先固定求解資源，再讓 Agent 探索 使用前需要程式開發 Agent、可使用的 NVIDIA GPU，以及已安裝 cuOpt 的環境。安裝
    skill 的指令為： ```bash npx skills add nvidia/skills --skill cuopt-mip-algorithm-discovery
    ``` 接著需準備同一問題家族的實例，例如 MPS 或 LP 格式檔案，並保留部分實例在研究循環之外。交給 Agent 的設定包括：每個實例的求解時間上限、目標硬體與
    CPU 執行緒限制，以及總研究時間預算。也可以提供模型描述、實例產生程式碼或已知結構。 建議用相同資源比較基準與產出程式 實務上可先從涵蓋實際資料範圍的同類實例開始，將開發與保留實例分開。
  facts: 四個保留實例的平均間隙降至 0.67% NVIDIA 表示，在生產規劃案例中，Agent 使用 3 小時研究預算產生的程式，對四個保留實例的平均最佳化間隙為
    0.67%，相較預設 cuOpt 設定降低超過 100 倍。兩者使用相同的每實例 10 分鐘求解時間上限；素材未提供該基準在四個保留實例上的平均間隙原始數值。
    測試條件也影響結果的解讀： - 每次評估使用一張 NVIDIA H100 GPU、16 個 CPU 執行緒。 - 研究節點配有四張 H100 GPU、64
    個 CPU 核心，最多同時執行四次評估。 - 3 小時內理論上最多可執行 72 次各 10 分鐘的評估，但 Agent 也會花時間分析日誌、進行其他實驗或建立合成實例。
  analysis: 探索成本換取可重用策略，但評估目標要先選對 若團隊反覆求解同一問題家族，且資料會持續變動，先投入研究時間建立可重用程式，可能比每次都從預設設定開始更有價值。不過，案例使用了額外的
    GPU 與 Agent 研究時間；是否值得取決於工作負載重複出現的頻率，以及間隙改善對業務目標的重要性。 此外，案例主要比較的是固定時間內的最佳化間隙，並非宣稱求解速度提升超過
    100 倍。若應用更重視盡快找到可行解，應讓探索目標與評估指標反映這項需求。
  limitations: 四個保留實例不足以證明跨場景效果 案例展示了對四個未參與研究循環的實例有效，但不能據此保證其他問題家族、硬體配置或資料分布會得到相同改善。素材也未提供各保留實例的個別結果，因此無法判斷平均值背後的差異。
title_zh: NVIDIA 用 Agent 探索可重用 MIP 演算法
tldr: Agent 結合 cuOpt 自動試驗 MIP 策略，為重複求解工作負載建立可重用程式。
evidence:
- claim: '- 基準程式在 `large_1` 上的最佳化間隙為 91%。'
  excerpt: On large_1 , the baseline reached a 91% optimality gap in 10 minutes.
- claim: '- 第一個候選以較緊的限制式取代較鬆的 big-M 限制式，將間隙降至 11%。'
  excerpt: Its first candidate replaced a weak big-M constraint with a tighter one,
    cutting the gap from 91% to 11%.
- claim: '- 第二次實驗加入批量規劃不等式，以及建立在較小 MIP 子問題上的大型鄰域搜尋（large neighborhood search）啟發式方法，間隙降至
    2.6%。'
  excerpt: The second experiment added specialized lot-sizing inequalities from the
    academic literature and a large neighborhood search heuristic built on smaller
    MIP subproblems solved with cuOpt, reducing the gap to 2.6%.
- claim: 📊 四個保留實例的平均間隙降至 0.67%
  excerpt: During our tests, with a three-hour research budget, the agent developed
    a program that reduced the average optimality gap more than 100-fold to 0.67%
    on four held-out instances compared with default cuOpt settings, under the same
    10-minute solve-time limit.
- claim: NVIDIA 表示，在生產規劃案例中，Agent 使用 3 小時研究預算產生的程式，對四個保留實例的平均最佳化間隙為 0.67%，相較預設 cuOpt
    設定降低超過 100 倍。兩者使用相同的每實例 10 分鐘求解時間上限；素材未提供該基準在四個保留實例上的平均間隙原始數值。
  excerpt: ''
- claim: 此外，案例主要比較的是固定時間內的最佳化間隙，並非宣稱求解速度提升超過 100 倍。若應用更重視盡快找到可行解，應讓探索目標與評估指標反映這項需求。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-15T13:43:00.005482'
score: 85
---

📌 **NVIDIA 用 Agent 探索可重用 MIP 演算法**

TL;DR：Agent 結合 cuOpt 自動試驗 MIP 策略，為重複求解工作負載建立可重用程式。

🎣 同一類最佳化問題反覆出現時，工程師不只需要求解器，還需要一套能適應資料變動的求解策略。

NVIDIA 的做法是讓程式開發代理（coding agent）在限定資源內反覆提出假設、執行實驗，再把最佳策略整理成可重用程式。關鍵不只是開發實例上的結果，還包括它能否在未參與探索的實例上維持效果。

🤔 **探索的對象是問題家族，不是單一答案**

混合整數規劃（mixed-integer programming，MIP）的求解效果，可能取決於數學模型表述、求解器參數與啟發式方法。逐一嘗試這些選擇需要時間，也需要根據結果決定下一步。

NVIDIA 推出的 `cuopt-mip-algorithm-discovery` skill，讓 Agent 使用 NVIDIA cuOpt 進行結構化探索。輸入是同一問題家族的少量開發實例；產出則是可用於新實例的 Python 程式，而非僅針對單筆資料求出答案。

🧩 **Agent 以實驗回饋選擇下一步策略**

素材描述的研究循環如下：

1. 先用未修改的 cuOpt 程式建立基準。
2. 針對候選策略提出假設，例如調整模型表述、設定求解器參數、撰寫啟發式方法，或組合多次 cuOpt 求解。
3. 在開發實例上執行評估，記錄最佳化間隙（optimality gap）、原始目標值（primal objective）與對偶界限（dual bound）等指標。
4. 分析結果並進行下一輪實驗；使用者也能在過程中介入，建議或排除特定方向。
5. 結束後，Agent 選出最佳候選、移除未使用程式碼，將結果存成 `solve.py`，並在 `summary.md` 說明策略。

過程中的實驗結果、日誌與監控儀表板都會保留。預設目標是縮小開發實例的最佳化間隙，但也能指示 Agent 著重原始目標值、對偶界限，或找到最佳可行解所需的時間。

🧩 **生產規劃案例結合模型強化與鄰域搜尋**

文章使用 FrontierOR 的 `carvalho2022` 任務，這是整合批量規劃與排程的問題：製造商在 10 個期間規劃 20 種產品，並考量依順序而變的設定成本與時間。

該案例提供五個大型實例，`large_1` 用於開發，`large_2` 至 `large_5` 留待研究循環結束後驗證。NVIDIA 描述的探索過程包括：

- 基準程式在 `large_1` 上的最佳化間隙為 **91%**。
- 第一個候選以較緊的限制式取代較鬆的 big-M 限制式，將間隙降至 **11%**。
- 第二次實驗加入批量規劃不等式，以及建立在較小 MIP 子問題上的大型鄰域搜尋（large neighborhood search）啟發式方法，間隙降至 **2.6%**。
- 後續約兩小時持續改進這套策略；素材指出，進一步變更產生的間隙差異最後落在觀察到的執行間變動範圍內。

這些數字描述的是**開發實例上的探索過程**，不能直接視為保留實例的成效。

🎯 **先固定求解資源，再讓 Agent 探索**

使用前需要程式開發 Agent、可使用的 NVIDIA GPU，以及已安裝 cuOpt 的環境。安裝 skill 的指令為：

```bash
npx skills add nvidia/skills --skill cuopt-mip-algorithm-discovery
```

接著需準備同一問題家族的實例，例如 MPS 或 LP 格式檔案，並保留部分實例在研究循環之外。交給 Agent 的設定包括：每個實例的求解時間上限、目標硬體與 CPU 執行緒限制，以及總研究時間預算。也可以提供模型描述、實例產生程式碼或已知結構。

📊 **四個保留實例的平均間隙降至 0.67%**

NVIDIA 表示，在生產規劃案例中，Agent 使用 **3 小時研究預算**產生的程式，對四個保留實例的平均最佳化間隙為 **0.67%**，相較預設 cuOpt 設定降低超過 100 倍。兩者使用相同的每實例 10 分鐘求解時間上限；素材未提供該基準在四個保留實例上的平均間隙原始數值。

測試條件也影響結果的解讀：

- 每次評估使用一張 NVIDIA H100 GPU、16 個 CPU 執行緒。
- 研究節點配有四張 H100 GPU、64 個 CPU 核心，最多同時執行四次評估。
- 3 小時內理論上最多可執行 72 次各 10 分鐘的評估，但 Agent 也會花時間分析日誌、進行其他實驗或建立合成實例。

素材另指出，團隊也在學術基準與產業應用上測試，保留實例的最佳化間隙有所降低，但未提供那些測試的具體數據與條件。

💡 **探索成本換取可重用策略，但評估目標要先選對**

若團隊反覆求解同一問題家族，且資料會持續變動，先投入研究時間建立可重用程式，可能比每次都從預設設定開始更有價值。不過，案例使用了額外的 GPU 與 Agent 研究時間；是否值得取決於工作負載重複出現的頻率，以及間隙改善對業務目標的重要性。

此外，案例主要比較的是固定時間內的最佳化間隙，並非宣稱求解速度提升超過 100 倍。若應用更重視盡快找到可行解，應讓探索目標與評估指標反映這項需求。

⚠️ **四個保留實例不足以證明跨場景效果**

案例展示了對四個未參與研究循環的實例有效，但不能據此保證其他問題家族、硬體配置或資料分布會得到相同改善。素材也未提供各保留實例的個別結果，因此無法判斷平均值背後的差異。

🎯 **建議用相同資源比較基準與產出程式**

實務上可先從涵蓋實際資料範圍的同類實例開始，將開發與保留實例分開。研究結束後，在保留實例上以相同硬體、CPU 執行緒數與求解時間上限，比較 `solve.py` 和未修改的 cuOpt 基準。

決策時建議同時檢查各實例的最佳化間隙與所選業務指標，並將研究所需時間與運算資源納入評估。這是驗證建議，不代表上述比較已在讀者的工作負載上執行。

🔗 **來源**
- 標題：Discover Reusable MIP Algorithms with Coding Agents and NVIDIA cuOpt
- 作者／機構：Simon Jégou／NVIDIA Developer
- 連結：https://developer.nvidia.com/blog/discover-reusable-mip-algorithms-with-coding-agents-and-nvidia-cuopt/

#NVIDIA #cuOpt #MIP #CodingAgents #Optimization #OperationsResearch #MathematicalProgramming #Heuristics #AlgorithmDiscovery #ProductionPlanning
