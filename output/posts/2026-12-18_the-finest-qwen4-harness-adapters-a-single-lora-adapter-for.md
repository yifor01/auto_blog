---
title: 'The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic
  coding at every reasoning level'
source: HuggingFace Blog
url: https://huggingface.co/blog/qwen4-harness-adapters
evidence_grade: B
insights:
  facts: high 等級解題率相同，token 比較則跨等級 HuggingFace 提供的 SWE-bench Pro Hard 結果： - 適配器與基礎模型都使用
    high 推理等級時，解題率皆為 69.3%。指標是 avg@3，也就是每個任務三次嘗試的平均解題率。 - 適配器使用 high、基礎模型使用 low 時，適配器每次成功解題的輸出
    token 少 21%。 - 文中指出，圖表的 token 數使用不同的任務集合，只納入圖中所有模型都成功解出的任務。素材未提供這個集合的任務數，也未列出完整的
    low、xhigh 數據。
  analysis: 適配器更適合結合指定代理框架評估 如果團隊使用 Pi coding agent，並希望在不同推理等級間共用權重，這種在代理框架內訓練單一 LoRA
    的方式值得評估。其代價是需要維護適配器，並確認自身任務與推理等級下的效果。 素材也提到可取得適配器，或透過 llama.cpp 在本機執行合併後的 GGUF
    格式模型，但未提供具體安裝指令或硬體需求。
  limitations: 跨等級結果不能直接推論同等級節省幅度 21% 的比較是「適配器 high」對「基礎模型 low」；素材沒有提供相同推理等級下的輸出 token
    差距。因此，不能據此宣稱 high 對 high 也節省 21%。 此外，雖然文章指出適配器可能減少工具呼叫，這段素材沒有列出本次工具呼叫次數、執行時間或其他代理框架上的完整結果。
  validation: 建議用相同任務比較成功率與成本 實際導入前，可在自己的任務集上，固定代理框架、任務與工具呼叫預算，比較基礎模型和適配器在各推理等級的表現。建議分別記錄解題率、每次成功解題的輸出
    token、工具呼叫次數與執行時間，並清楚區分各指標使用的任務集合。
title_zh: HuggingFace：單一 LoRA 跨推理等級
tldr: 單一 LoRA 支援多種推理等級，有助評估程式代理的 token 成本。
evidence:
- claim: HuggingFace 報告，在 SWE-bench Pro Hard 上，其 Qwen4 程式代理適配器以 high 等級推理時，每次成功解題使用的輸出
    token，比基礎模型以 low 等級推理時少 21%。
  excerpt: On SWE-bench Pro Hard, our Qwen4-35B-A3B harness adapter at high reasoning
    effort uses 21% fewer output tokens per solved attempt than the base model at
    low .
- claim: HuggingFace 過去的做法是在單一推理等級下，以群組相對策略最佳化（Group Relative Policy Optimization，GRPO）訓練適配器。但在
    Qwen4-35B-A3B 上，作者發現某個等級的改善未必能可靠地轉移到其他等級。
  excerpt: On SWE-bench Pro Hard, our Qwen4-35B-A3B harness adapter at high reasoning
    effort uses 21% fewer output tokens per solved attempt than the base model at
    low .
- claim: 4. 三個等級使用相同的工具呼叫預算。長度懲罰從第一個 token 起線性增加，分別在 8k、16k、32k token 達到上限。
  excerpt: ORBIT Discrete levels from low to xhigh Sequential RL, weight averaging,
    then multi-teacher OPD Binary, verifiable rewards with progressively shorter limits
    (32k, 16k, 8k and 4k) and no length penalty.
- claim: '- 適配器與基礎模型都使用 high 推理等級時，解題率皆為 69.3%。指標是 avg@3，也就是每個任務三次嘗試的平均解題率。'
  excerpt: At high , both models achieve a solve rate of 69.3% (avg@3, the mean solve
    rate over three attempts per task).
- claim: '- 適配器使用 high、基礎模型使用 low 時，適配器每次成功解題的輸出 token 少 21%。'
  excerpt: On SWE-bench Pro Hard, our Qwen4-35B-A3B harness adapter at high reasoning
    effort uses 21% fewer output tokens per solved attempt than the base model at
    low .
- claim: 21% 的比較是「適配器 high」對「基礎模型 low」；素材沒有提供相同推理等級下的輸出 token 差距。因此，不能據此宣稱 high 對
    high 也節省 21%。
  excerpt: On SWE-bench Pro Hard, our Qwen4-35B-A3B harness adapter at high reasoning
    effort uses 21% fewer output tokens per solved attempt than the base model at
    low .
model: gpt-6.1-terra
generated_at: '2026-12-18T21:24:54.563301'
score: 106
---

📌 HuggingFace：單一 LoRA 跨推理等級

TL;DR：單一 LoRA 支援多種推理等級，有助評估程式代理的 token 成本。

🎣 **高推理等級，也可能比低等級更省 token**

HuggingFace 報告，在 SWE-bench Pro Hard 上，其 Qwen4 程式代理適配器以 high 等級推理時，每次成功解題使用的輸出 token，比基礎模型以 low 等級推理時少 21%。

但這是跨推理等級的比較，不等於適配器在所有條件下都更省。了解訓練方式與測試條件，才能判斷它是否適合自己的代理系統。

🤔 **單一等級訓練的成果，不一定能轉移**

Harness adapter 是在代理框架（agent harness）內訓練的一小組權重。框架負責提供提示與工具；訓練則使用低秩適配（LoRA），保持基礎模型權重凍結。

HuggingFace 過去的做法是在單一推理等級下，以群組相對策略最佳化（Group Relative Policy Optimization，GRPO）訓練適配器。但在 Qwen4-35B-A3B 上，作者發現某個等級的改善未必能可靠地轉移到其他等級。

作者提出一個可能原因：聊天範本會在系統提示中調整指示模型投入多少推理的句子。只在單一等級訓練時，適配器只看過其中一種指令。

🧩 **三種推理等級共同參與一次更新**

這次的目標，是為 Pi coding agent 訓練一個可涵蓋 low、high、xhigh 三種推理等級的適配器。作者使用 TRL 的 AsyncGRPOTrainer，以及 UltraTerminal 資料集中的軟體工程與終端機任務。

素材描述的基準訓練配置如下：

1. 將 UltraTerminal 困難子集的 447 個任務，分別套用到三種推理等級。
2. 每個 GRPO 步驟中，同一任務在各等級產生各自的一組嘗試（rollouts），並在組內比較。
3. 將三個等級的損失平均，進行一次更新；每個等級各佔三分之一。
4. 三個等級使用相同的工具呼叫預算。長度懲罰從第一個 token 起線性增加，分別在 8k、16k、32k token 達到上限。

這些數字是**長度懲罰達到上限的位置**，素材並未將它們描述為生成長度的硬性限制。相較於先前只在單一等級訓練的做法，這個基準配置讓三種等級都參與更新。

📊 **high 等級解題率相同，token 比較則跨等級**

HuggingFace 提供的 SWE-bench Pro Hard 結果：

- 適配器與基礎模型都使用 high 推理等級時，解題率皆為 69.3%。指標是 avg@3，也就是每個任務三次嘗試的平均解題率。
- 適配器使用 high、基礎模型使用 low 時，適配器每次成功解題的輸出 token 少 21%。
- 文中指出，圖表的 token 數使用不同的任務集合，只納入圖中所有模型都成功解出的任務。素材未提供這個集合的任務數，也未列出完整的 low、xhigh 數據。

💡 **適配器更適合結合指定代理框架評估**

如果團隊使用 Pi coding agent，並希望在不同推理等級間共用權重，這種在代理框架內訓練單一 LoRA 的方式值得評估。其代價是需要維護適配器，並確認自身任務與推理等級下的效果。

素材也提到可取得適配器，或透過 llama.cpp 在本機執行合併後的 GGUF 格式模型，但未提供具體安裝指令或硬體需求。

⚠️ **跨等級結果不能直接推論同等級節省幅度**

21% 的比較是「適配器 high」對「基礎模型 low」；素材沒有提供相同推理等級下的輸出 token 差距。因此，不能據此宣稱 high 對 high 也節省 21%。

此外，雖然文章指出適配器可能減少工具呼叫，這段素材沒有列出本次工具呼叫次數、執行時間或其他代理框架上的完整結果。

🎯 **建議用相同任務比較成功率與成本**

實際導入前，可在自己的任務集上，固定代理框架、任務與工具呼叫預算，比較基礎模型和適配器在各推理等級的表現。建議分別記錄解題率、每次成功解題的輸出 token、工具呼叫次數與執行時間，並清楚區分各指標使用的任務集合。

🔗 **來源**
- 標題：The finest Qwen4 harness adapters: a single LoRA adapter for efficient agentic coding at every reasoning level
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/qwen4-harness-adapters

#HuggingFace #Qwen4 #LoRA #AgenticCoding #ReinforcementLearning #GRPO #ReasoningEffort #SWEBench #TokenEfficiency #AgentHarness
