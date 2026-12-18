---
title: 'Progress on FlashProve: New features and improved efficiency'
source: Anthropic Research
url: https://www.anthropic.com/research/progress-on-flashprove
evidence_grade: A
insights:
  facts: 1k token 請求的證明吞吐最高達 3,680 tokens/sec 以下數據均由 Anthropic 提供；效能比較的範圍與條件不完全相同：
    - 證明吞吐：新版在 1k token 請求下，每張 H100 最高達 3,680 tokens/sec；啟用架構隱藏時為 2,900 tokens/sec。前一版為
    110 tokens/sec，Anthropic 稱吞吐最高提升 30 倍。 - 數值精度：上述新版使用 10 位元與 12 位元整數模型，前一版使用 4
    位元整數模型。因此這不是相同精度設定下的單純版本比較。 - 成本估計：相較 vLLM 的預填成本，Anthropic 估計證明開銷為 3–5 倍；啟用架構隱藏後為
    4–7 倍。這是預填層級的比較，不是完整服務端到端成本。
  analysis: 架構隱藏提高保密性，也增加證明成本 如果團隊需要向用戶證明所提供的模型，同時不公開權重與具體架構，FlashProve 的架構隱藏提供了一種值得評估的方向。代價是額外的證明開銷：Anthropic
    的 1k token 數據顯示，啟用架構隱藏時的吞吐低於未啟用時。 重新運算伺服器則把證明移出回覆路徑；若服務需要即時取得證明，這種安排是否符合需求，仍須依實際流程評估。
  limitations: 證明的是差異界限，不是逐 token 完全相同 FlashProve 的證明顯示回覆整體上與誠實伺服器可能產生的結果一致，並不保證每個
    token 都相同。系統以 Divergence-From-Reference（DiFR）分數衡量合理性；密碼學證明保證的是該分數界限正確，但分數本身並不完美：誠實回覆可能得分不佳，遭操弄的回覆也可能得分良好。
    Anthropic 引述先前實驗指出，在相同模型與固定取樣種子的情況下，伺服器與驗證方在超過 98% 的位置選出相同 token；素材未提供足以判斷不同模型與工作負載下表現的完整測試條件。此外，限制資料外洩是設計目的之一，不應解讀成證明能消除所有外洩風險。
  validation: 建議先比較同工作負載的成本與驗證結果 若要評估導入，可先選固定模型、請求長度與取樣種子的工作負載，比較啟用及停用架構隱藏時的證明吞吐、驗證時間與運算成本。再分別測試短、長上下文，觀察
    DiFR 界限及驗證結果是否符合應用需求。 若要評估 bf16 路徑，也應另外比較其捨入規則與既有 GPU 推理結果的差異，避免把概念驗證直接視為原生運算的完全重現。
title_zh: Anthropic：FlashProve 隱藏模型架構
tldr: FlashProve 更新推理證明功能與效率，但仍是未經獨立稽核的研究原型。
evidence:
- claim: 密碼學設計依賴 BLAKE2b 雜湊函式，並將其模型化為隨機預言機（random oracle）。設計以黑箱方式使用雜湊函式，因此替換函式不需要重新設計協定。Anthropic
    認為此設計可能具備後量子特性，但協定仍是研究原型，尚未經過獨立安全稽核。
  excerpt: 'A note on the cryptography: This release of FlashProve, like the previous
    one, relies only on a widely used hash function (BLAKE2b), modeled as a random
    oracle .'
- claim: 📊 1k token 請求的證明吞吐最高達 3,680 tokens/sec
  excerpt: 'Proving throughput is up to 30x higher than in our previous release: up
    to 3,680 tokens/sec per H100 on 1k-token requests (2,900 tokens/sec with architecture
    hiding), up from 110 tokens/sec.'
- claim: '- 證明吞吐：新版在 1k token 請求下，每張 H100 最高達 3,680 tokens/sec；啟用架構隱藏時為 2,900 tokens/sec。前一版為
    110 tokens/sec，Anthropic 稱吞吐最高提升 30 倍。'
  excerpt: 'Proving throughput is up to 30x higher than in our previous release: up
    to 3,680 tokens/sec per H100 on 1k-token requests (2,900 tokens/sec with architecture
    hiding), up from 110 tokens/sec.'
- claim: '- 成本估計：相較 vLLM 的預填成本，Anthropic 估計證明開銷為 3–5 倍；啟用架構隱藏後為 4–7 倍。這是預填層級的比較，不是完整服務端到端成本。'
  excerpt: We estimate the overhead to be 3–5x the cost of vLLM’s prefill (4–7x with
    architecture hiding).
- claim: '- 驗證時間：1k token 情境下，單一 CPU 核心驗證需 0.3–0.6 秒。'
  excerpt: Verifying takes 0.3–0.6 seconds on one CPU core at 1k tokens.
- claim: '- 上下文長度：前一版可證明約 1k token 請求；新版短上下文模式最高 8k token，長上下文模式最高 256k token。素材未提供這些長度下的吞吐量。'
  excerpt: ''
- claim: 如果團隊需要向用戶證明所提供的模型，同時不公開權重與具體架構，FlashProve 的架構隱藏提供了一種值得評估的方向。代價是額外的證明開銷：Anthropic
    的 1k token 數據顯示，啟用架構隱藏時的吞吐低於未啟用時。
  excerpt: 'Proving throughput is up to 30x higher than in our previous release: up
    to 3,680 tokens/sec per H100 on 1k-token requests (2,900 tokens/sec with architecture
    hiding), up from 110 tokens/sec.'
- claim: Anthropic 引述先前實驗指出，在相同模型與固定取樣種子的情況下，伺服器與驗證方在超過 98% 的位置選出相同 token；素材未提供足以判斷不同模型與工作負載下表現的完整測試條件。此外，限制資料外洩是設計目的之一，不應解讀成證明能消除所有外洩風險。
  excerpt: In earlier experiments , a server and a verifier running the same model
    picked the same token at over 98% of positions.
model: gpt-6.1-terra
generated_at: '2026-12-18T21:24:12.942141'
score: 111
---

📌 Anthropic：FlashProve 隱藏模型架構

TL;DR：FlashProve 更新推理證明功能與效率，但仍是未經獨立稽核的研究原型。

🎣 AI 服務聲稱使用某個模型，不代表使用者能直接確認伺服器實際執行了什麼。若模型權重與架構又不能公開，該如何驗證回覆？

Anthropic 的開源研究原型 FlashProve 嘗試用密碼學證明處理這個問題：讓服務提供者承諾模型，並證明回覆與該模型的推理結果一致，同時隱藏敏感資訊。

🧩 **重新運算伺服器讓證明移出回覆路徑**

FlashProve 是針對推理運算的 commit-and-prove 零知識簡潔非互動式知識論證（zkSNARK）。其中一種部署方式，將原本的回覆服務與產生證明的工作分開：

1. 模型提供者先對秘密權重建立一次承諾（commitment）。
2. 推理伺服器照常產生回覆，不必等待證明。
3. 重新運算伺服器對提示與完整回覆重新執行已承諾的模型，產生證明，並公布回覆與重新運算結果之間差異的界限。
4. 用戶端驗證證明，確認該界限是否可接受。

這項設計利用了預填（prefill）與解碼（decode）的差異：解碼逐一產生 token；重新運算則能在預填階段平行處理已知的提示與回覆。Anthropic 表示，這讓推理伺服器不必為了產生證明而修改，也能先回覆、之後再產生證明。

🧩 **架構可隱藏，也能證明防護機制曾執行**

前一版假設模型架構公開；新版讓提供者只公布以領域專用語言（domain-specific language）描述的架構類別，並透過承諾與證明隱藏實際使用的是類別中的哪個模型。該語言可組合注意力（attention）、專家混合（mixtures of experts）與狀態空間層（state-space layers）等常見元件。

作為概念驗證，Anthropic 展示了隱藏 Llama 4 Maverick 與 NVIDIA Nemotron 3 Super 這兩種差異相當大的模型架構。

同一語言也能描述防護約束。提供者可同時承諾模型規格與防護規格，再證明推理結果，以及防護機制對請求和回覆的執行結果。**這證明的是指定的防護運算曾執行，不等同於證明防護規則一定有效。**

🧩 **驗證器有形式保證，但快速路徑並非全部涵蓋**

新版除了提供經形式驗證的 Lean 可執行驗證器，也提供 Rust 快速驗證器。Anthropic 使用 Aeneas 形式化證明其核心邏輯只接受 Lean 驗證器會接受的內容；周邊程式碼與底層效能最佳化雖經測試，卻沒有相同保證。Rust 驗證器也可編譯為 WebAssembly，在瀏覽器執行。

密碼學設計依賴 BLAKE2b 雜湊函式，並將其模型化為隨機預言機（random oracle）。設計以黑箱方式使用雜湊函式，因此替換函式不需要重新設計協定。Anthropic 認為此設計可能具備後量子特性，但協定仍是研究原型，尚未經過獨立安全稽核。

📊 **1k token 請求的證明吞吐最高達 3,680 tokens/sec**

以下數據均由 Anthropic 提供；效能比較的範圍與條件不完全相同：

- **證明吞吐：**新版在 1k token 請求下，每張 H100 最高達 3,680 tokens/sec；啟用架構隱藏時為 2,900 tokens/sec。前一版為 110 tokens/sec，Anthropic 稱吞吐最高提升 30 倍。
- **數值精度：**上述新版使用 10 位元與 12 位元整數模型，前一版使用 4 位元整數模型。因此這不是相同精度設定下的單純版本比較。
- **成本估計：**相較 vLLM 的預填成本，Anthropic 估計證明開銷為 3–5 倍；啟用架構隱藏後為 4–7 倍。這是預填層級的比較，不是完整服務端到端成本。
- **驗證時間：**1k token 情境下，單一 CPU 核心驗證需 0.3–0.6 秒。
- **上下文長度：**前一版可證明約 1k token 請求；新版短上下文模式最高 8k token，長上下文模式最高 256k token。素材未提供這些長度下的吞吐量。
- **浮點數概念驗證：**新版可承諾原始的 bf16 權重，但採用研究團隊自行設定的浮點數捨入規則，而非重現 GPU 算術，因此結果仍有細微差異。

💡 **架構隱藏提高保密性，也增加證明成本**

如果團隊需要向用戶證明所提供的模型，同時不公開權重與具體架構，FlashProve 的架構隱藏提供了一種值得評估的方向。代價是額外的證明開銷：Anthropic 的 1k token 數據顯示，啟用架構隱藏時的吞吐低於未啟用時。

重新運算伺服器則把證明移出回覆路徑；若服務需要即時取得證明，這種安排是否符合需求，仍須依實際流程評估。

⚠️ **證明的是差異界限，不是逐 token 完全相同**

FlashProve 的證明顯示回覆整體上與誠實伺服器可能產生的結果一致，並不保證每個 token 都相同。系統以 Divergence-From-Reference（DiFR）分數衡量合理性；密碼學證明保證的是該分數界限正確，但分數本身並不完美：誠實回覆可能得分不佳，遭操弄的回覆也可能得分良好。

Anthropic 引述先前實驗指出，在相同模型與固定取樣種子的情況下，伺服器與驗證方在超過 98% 的位置選出相同 token；素材未提供足以判斷不同模型與工作負載下表現的完整測試條件。此外，限制資料外洩是設計目的之一，不應解讀成證明能消除所有外洩風險。

🎯 **建議先比較同工作負載的成本與驗證結果**

若要評估導入，可先選固定模型、請求長度與取樣種子的工作負載，比較啟用及停用架構隱藏時的證明吞吐、驗證時間與運算成本。再分別測試短、長上下文，觀察 DiFR 界限及驗證結果是否符合應用需求。

若要評估 bf16 路徑，也應另外比較其捨入規則與既有 GPU 推理結果的差異，避免把概念驗證直接視為原生運算的完全重現。

🔗 **來源**
- 標題：Progress on FlashProve: New features and improved efficiency
- 作者／機構：Anthropic
- 連結：https://www.anthropic.com/research/progress-on-flashprove

#FlashProve #Anthropic #ZeroKnowledgeProof #zkSNARK #VerifiableInference #ModelPrivacy #Cryptography #FormalVerification #MachineLearning #AIInference
