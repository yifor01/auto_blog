---
title: Finding faster quantum algorithms with agents and formal verification
source: Hacker News
url: https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:11:39.576057'
score: 95
---

📌 Google DeepMind 用代理團隊優化量子演算法

TL;DR：代理團隊搭配形式驗證，降低量子電路成本，並開源驗證資源。

🎣 量子演算法即使在理論上可行，所需資源也可能超出早期量子硬體的能力。當電路大到無法用古典電腦或現有量子處理器測試時，又該如何確認改良後的演算法正確？

Google DeepMind 與 Google Quantum AI 的研究採用多個 AI 代理團隊搜尋改良方案，再用形式驗證檢查結果。作者表示，這種方法改善了從融合能源模擬到量子演算法基礎元件的多個電路。

🧩 **獨立代理團隊提出想法，通過驗證後共享**

研究使用多個相互獨立的 Gemini 4 代理（agent）團隊，針對各個問題尋找演算法改良方案。工作流程如下：

1. 各團隊獨立提出改良想法。
2. 用形式定理證明器（formal theorem prover）Lean 驗證結果，通過後記入共用筆記。
3. 每四小時舉行一次虛擬會議，讓不同團隊交流、辯論並比較想法。

作者表示，隨著團隊逐漸產生更有效的方案，運算成本也持續下降。研究人員則負責指定問題、設定研究方向並監督進度。

📊 **融合模擬成本降低 11.8 倍，其他案例也有改善**

| 應用或元件 | 素材報告的改善 |
|---|---|
| 慣性約束融合（inertial confinement fusion）相關電路 | 運算成本降低 11.8 倍；所需記憶體從 5,650 降至 4,338 個經錯誤校正的量子位元 |
| 一種常見感光分子的模擬 | 成本降低 8 倍；簡化演算法追蹤粒子位置與電力作用的方式 |
| Cytochrome P450 酵素模擬 | 成本改善 2.5 倍；所需記憶體從 481 降至 333 個量子位元，方法是替換大型記憶體查找 |
| Grover 演算法的特定實作 | 加速 2.57 倍 |
| arcsin 運算元件 | 加速 290 倍 |

融合案例中的運算成本是結合所需量子位元與操作次數的指標；表中不同案例的成本改善與加速數字，不宜直接當成相同指標比較。

💡 **形式驗證讓難以實測的電路有數學正確性保證**

作者指出，資源需求龐大的量子電路，無法在古典電腦或現今的小型量子處理器上測試，因此必須以數學方式證明其正確性。這次研究讓代理團隊使用 Lean 證明各項結果，而不是只依賴 AI 產生的方案。

研究團隊也開源了量子演算法 Lean 函式庫、問題規格與經驗證的解答，供社群延續這項工作。

⚠️ **成本降低後，實際執行仍有硬體門檻**

作者強調，即使經過改良，在科學模擬中執行這些演算法，預計仍需要超過首批具備錯誤校正能力的量子電腦所能提供的運算資源。因此，這些成果是降低資源需求，而非表示相關模擬已能在早期量子硬體上執行。

🎯 **讓 AI 搜尋方案，也為結果設立驗證關卡**

這項工作提供的工程思路是：把問題規格交給多個代理團隊探索，並在共享成果前加入形式驗證。對量子演算法研究者而言，開源的 Lean 函式庫、問題規格與已驗證解答，可作為進一步研究的起點。

🔗 **來源**
- 標題：Finding faster quantum algorithms with agents and formal verification
- 作者／機構：Sergey Shirobokov、Ben Jaderberg、Ryan Babbush；Google DeepMind、Google Quantum AI
- 連結：https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/

#QuantumComputing #QuantumAlgorithms #QuantumCircuits #AIAgents #MultiAgentSystems #FormalVerification #Lean #QuantumSimulation #GroversAlgorithm #GoogleDeepMind
