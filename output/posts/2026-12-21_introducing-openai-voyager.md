---
title: Introducing OpenAI Voyager
source: OpenAI Blog
url: https://openai.com/index/voyager
evidence_grade: B
insights:
  facts: 模擬吞吐量達參考核心 5.0 倍，但只統計通過設計 OpenAI 表示，在最高推理投入設定下，GPT-Ada 的設計有 90% 滿足指定的三項條件，並在每個保留工作負載上超越參考核心。
    吞吐量估計方式是將模擬中的每時脈週期指令數，乘上估計最高時脈。以下平均值都以通過條件的設計計算，基準為參考核心： - GPT-Ada：5.0 倍 - GPT-6.3
    Astra：2.1 倍 - GPT-6.2 Astra：1.6 倍 另一項晶片設計評測 GDPx 中，GPT-Ada 得分 37.1，Claude Fable
    5.2 得分 15.6；但兩者使用的評測模式不同。OpenAI 未在提供的素材中列出上述測試的設計樣本數。
  analysis: 模型可探索設計，工程團隊仍需提供驗證流程 OpenAI 另表示，一組使用 GPT-Ada 的代理程式讓 Codex 中 GPT-6.3 Astra
    的吞吐量提升超過 30%，且延遲相近。這是特定內部工作負載的結果，不能直接視為其他模型或硬體也會有相同收益。 如果團隊已有明確規格、模擬與檢查工具，這類合作可能適合用來探索設計方案；相對地，準備規格及驗證結果仍是導入時需要考量的工作。
  limitations: 模擬結果與公開評測不能直接代表實體晶片表現 RISC-V 的吞吐量是估計值，素材未提供實體晶片測試結果，也未交代各模型設計的樣本數。GDPx
    分數比較則採用了不同模式，解讀差距時應保留這項條件。 素材也描述了對其他模型與硬體進行核心程式（kernel）最佳化的測試方式，但未提供該測試的結果。
  validation: 建議先用固定規格比較通過率與吞吐量 若要評估是否適用，建議先選一個已有參考實作的設計任務，固定規格、面積限制與驗證流程，比較通過率及通過設計的估計吞吐量。同時記錄驗證所需工作，再決定是否擴大使用；這是建議的驗證方式，並非素材中已完成的測試。
title_zh: OpenAI Voyager 挑戰晶片設計
tldr: OpenAI 以 Voyager 提供前沿模型合作，展示晶片設計與程式最佳化能力。
evidence:
- claim: 📊 模擬吞吐量達參考核心 5.0 倍，但只統計通過設計
  excerpt: ''
- claim: OpenAI 表示，在最高推理投入設定下，GPT-Ada 的設計有 90% 滿足指定的三項條件，並在每個保留工作負載上超越參考核心。
  excerpt: At maximum reasoning effort, 90% of designs from our model met all three
    criteria, outperforming the reference core on every held-out workload.
- claim: '- GPT-Ada：5.0 倍'
  excerpt: ''
- claim: '- GPT-6.3 Astra：2.1 倍'
  excerpt: ''
- claim: '- GPT-6.2 Astra：1.6 倍'
  excerpt: ''
- claim: OpenAI 另表示，一組使用 GPT-Ada 的代理程式讓 Codex 中 GPT-6.3 Astra 的吞吐量提升超過 30%，且延遲相近。這是特定內部工作負載的結果，不能直接視為其他模型或硬體也會有相同收益。
  excerpt: For example, a team of agents using GPT-Ada increased throughput for GPT-6.3
    Astra in Codex by more than 30% at comparable latency.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:47:34.563781'
pinned: true
---

📌 OpenAI Voyager 挑戰晶片設計

TL;DR：OpenAI 以 Voyager 提供前沿模型合作，展示晶片設計與程式最佳化能力。

🎣 一份文字規格，能讓 AI 從零設計出高效能 CPU 嗎？OpenAI 公布的早期結果顯示，GPT-Ada 產生的部分設計在模擬中超越參考核心。但這些數字仍需要放回測試條件中解讀。

🤔 **Voyager 是合作計畫，而非單一模型**

OpenAI Voyager 讓企業與研究機構取得新興 AI 能力，並與 OpenAI 合作開發新能力；部分能力可能依合作關係量身打造。

OpenAI 表示，計畫建立在迭代部署（iterative deployment）原則上，會將合作中學到的成果用於改進向大眾提供的模型。GPT-Ada 是首個透過 Voyager 提供的模型；有意參與的組織需與 OpenAI 聯繫。

🧩 **從較簡單的核心評估，轉向模型自選微架構**

OpenAI 過去評估模型設計相對簡單的 32 位元 RISC-V 核心；這次則提供文字規格，要求 GPT-Ada 從零設計更複雜的高效能 64 位元核心，並在固定晶片面積限制內超越一個亂序執行的參考核心。

流程中的工作分工是：

1. 人員提供規格，包括支援 RISC-V RV64GC 指令集及遵守系統資料共享規則。
2. GPT-Ada 自行決定微架構，撰寫暫存器轉移層級（RTL）程式碼。
3. 團隊使用電子設計自動化（EDA）工具檢查設計並估算效能，再於模擬中與 RISC-V 參考模擬器 Spike 比對行為。

這與先前評估的差異不只在位元數，也包括任務複雜度與由模型決定微架構；不過，驗證仍需仰賴工具與參考模擬器。

📊 **模擬吞吐量達參考核心 5.0 倍，但只統計通過設計**

OpenAI 表示，在最高推理投入設定下，GPT-Ada 的設計有 90% 滿足指定的三項條件，並在每個保留工作負載上超越參考核心。

吞吐量估計方式是將模擬中的每時脈週期指令數，乘上估計最高時脈。以下平均值都以**通過條件的設計**計算，基準為參考核心：

- GPT-Ada：5.0 倍
- GPT-6.3 Astra：2.1 倍
- GPT-6.2 Astra：1.6 倍

另一項晶片設計評測 GDPx 中，GPT-Ada 得分 37.1，Claude Fable 5.2 得分 15.6；但兩者使用的評測模式不同。OpenAI 未在提供的素材中列出上述測試的設計樣本數。

💡 **模型可探索設計，工程團隊仍需提供驗證流程**

OpenAI 另表示，一組使用 GPT-Ada 的代理程式讓 Codex 中 GPT-6.3 Astra 的吞吐量提升超過 30%，且延遲相近。這是特定內部工作負載的結果，不能直接視為其他模型或硬體也會有相同收益。

如果團隊已有明確規格、模擬與檢查工具，這類合作可能適合用來探索設計方案；相對地，準備規格及驗證結果仍是導入時需要考量的工作。

⚠️ **模擬結果與公開評測不能直接代表實體晶片表現**

RISC-V 的吞吐量是估計值，素材未提供實體晶片測試結果，也未交代各模型設計的樣本數。GDPx 分數比較則採用了不同模式，解讀差距時應保留這項條件。

素材也描述了對其他模型與硬體進行核心程式（kernel）最佳化的測試方式，但未提供該測試的結果。

🎯 **建議先用固定規格比較通過率與吞吐量**

若要評估是否適用，建議先選一個已有參考實作的設計任務，固定規格、面積限制與驗證流程，比較通過率及通過設計的估計吞吐量。同時記錄驗證所需工作，再決定是否擴大使用；這是建議的驗證方式，並非素材中已完成的測試。

🔗 **來源**
- 標題：Introducing OpenAI Voyager
- 作者／機構：OpenAI
- 連結：https://openai.com/index/voyager

#OpenAI #Voyager #GPTAda #ChipDesign #RISCV #RTL #EDA #KernelOptimization #AIEngineering #Benchmarking
