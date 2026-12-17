---
title: 'Where to split large models across GPU nodes, Part 2: Inference'
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/where-to-split-large-models-across-gpu-nodes-part-2-inference/
evidence_grade: B
insights:
  facts: AWS 測試中，跨節點布局的結果取決於負載 以下數據由 AWS 提供，測試條件與比較基準各不相同： - DeepSeek-V3 單節點對雙節點：在
    2,048 token 提示詞、256 token 回答及 vLLM 0.10.1.1 下，單節點使用一半 GPU，達到最佳雙節點布局輸出吞吐量的 98%。在
    vLLM 0.21 下，單節點於並行數 1–64 時與管線布局持平。 - 跨節點 TP 的延遲：使用 vLLM 0.21，將 TP 8 拆成兩節點各 4 張
    GPU，相較單節點 TP 8，單一並行請求的每 token 耗時增加 21%；並行數 8–64 時增加 16–34%。 - 長提示詞例外：對至少 4 個並行的
    8,192 或 30,000 token 提示詞，或 vLLM 0.
  analysis: 先分清瓶頸是單端點吞吐量，還是每 GPU 效益 若模型與目標負載能由單節點支撐，複製單節點模型是值得先比較的選項。若長提示詞讓單一端點吞吐量成為限制，雙節點管線布局可能有幫助，但
    AWS 的 DeepSeek-V3 測試也顯示，每端點吞吐量提高不等於每 GPU 效益提高。
  limitations: 通訊微基準與特定版本結果，不能直接泛化 DeepEP V2 測試沒有載入模型，不能直接當成完整模型的加速或減速幅度。AWS 也指出，在
    DeepSeek-V3 的 vLLM 0.10.1.1 測試中，部分跨節點差距來自執行器與 all-reduce 核心切換，而非網路本身。不同版本的結果不宜直接混為同一組比較。
    部署前提還包括 EKS 或 SageMaker HyperPod 的相關設定、含 EFA 軟體堆疊的 vLLM 容器，以及每臺節點足以容納模型權重的磁碟或記憶體空間。
  validation: 用實際上下文與並行數，比較三種布局 建議先固定模型版本、提示詞與回答長度、並行請求數及 vLLM 版本，再比較單節點 TP、跨節點 TP，以及節點內
    TP 加節點間 PP。 決策時同時觀察 TPOT、TTFT、輸出吞吐量與每 GPU 輸出，並確認 KV cache 是否足以支撐目標負載。若主要需求是單端點吞吐量，應與每
    GPU 效益分開評估。
title_zh: AWS 大模型跨節點推論怎麼切？
tldr: AWS 比較多節點推論布局，指出通訊延遲與 KV cache 容量是部署關鍵。
evidence:
- claim: AWS 的部署決策路徑使用 vLLM、EFA 網路與每臺配備 8 張 NVIDIA H200 GPU 的 p5en.48xlarge 節點，並以
    Amazon EKS 或 SageMaker HyperPod 排程。每張 GPU 有 141 GB 記憶體，每臺節點合計 1,128 GB。
  excerpt: 'The solution is a decision path for serving one model on more than one
    node: It uses vLLM on p5en.48xlarge nodes (eight NVIDIA H200 GPUs with 141 GB
    of memory each, 1,128 GB per node) with EFA, scheduled by Amazon EKS or SageMaker
    HyperPod on Amazon EKS with LeaderWorkerSet and Kueue (Figure 1).'
- claim: Kimi K2 Instruct 的 FP8 權重大小為 1,029 GB。AWS 在 8,192 token 上限下，使用 vLLM 0.32
    成功以單節點 TP 8 啟動模型，但權重載入後，KV cache 只剩 12,640 tokens。
  excerpt: ''
- claim: '- DeepSeek-V3 單節點對雙節點：在 2,048 token 提示詞、256 token 回答及 vLLM 0.10.1.1 下，單節點使用一半
    GPU，達到最佳雙節點布局輸出吞吐量的 98%。在 vLLM 0.21 下，單節點於並行數 1–64 時與管線布局持平。'
  excerpt: ''
- claim: '- 跨節點 TP 的延遲：使用 vLLM 0.21，將 TP 8 拆成兩節點各 4 張 GPU，相較單節點 TP 8，單一並行請求的每 token
    耗時增加 21%；並行數 8–64 時增加 16–34%。'
  excerpt: 'Splitting the same TP 8 group 4+4 across two nodes made every token slower:
    21 percent at 1 request in flight and 16–34 percent at 8–64 on vLLM 0.21.'
- claim: '- 長提示詞例外：對至少 4 個並行的 8,192 或 30,000 token 提示詞，或 vLLM 0.32 下至少 32 個並行的 2,048
    token 提示詞，雙節點管線布局的每端點輸出吞吐量為單節點的 1.15–1.55 倍；單節點的每 GPU 輸出仍較高。'
  excerpt: ''
- claim: '- Kimi K2 的雙節點布局：在 EKS 測試中，PP 2 × TP 8 相較 TP 16，在並行數 1 與 8 時分別減少 39% 與 28%
    的每 token 耗時；並行數 1、8、32 時，輸出吞吐量分別為 TP 16 的 1.6、1.5、1.4 倍。每個數值是六次執行的平均。'
  excerpt: ''
- claim: '- DeepEP V2 通訊測試：每 GPU 128 個合成 token 時，雙節點的每次交換耗時為單節點的 3.4–3.9 倍；每 GPU 4,096
    個 token 時約為 1.6–1.9 倍。'
  excerpt: ''
- claim: DeepEP V2 測試沒有載入模型，不能直接當成完整模型的加速或減速幅度。AWS 也指出，在 DeepSeek-V3 的 vLLM 0.10.1.1
    測試中，部分跨節點差距來自執行器與 all-reduce 核心切換，而非網路本身。不同版本的結果不宜直接混為同一組比較。
  excerpt: 'Served on one node and in two layouts across two nodes, with 2,048-token
    prompts and 256-token answers on vLLM 0.10.1.1 (each row pools two or three separate
    allocations on a Slurm cluster): One node delivered 98 percent of the best two-node
    layout’s output on half the GPUs.'
model: gpt-6.1-terra
generated_at: '2026-12-17T21:37:26.048031'
score: 93
---

📌 AWS 大模型跨節點推論怎麼切？

TL;DR：AWS 比較多節點推論布局，指出通訊延遲與 KV cache 容量是部署關鍵。

🎣 模型權重放得進一臺 GPU 節點，不代表它能支撐所需的上下文長度與並行請求；反過來說，使用兩臺節點，也不一定能讓每個 token 生成得更快。

AWS 的測試顯示，跨節點推論的取捨不只在 GPU 記憶體，還包括每個解碼步驟要經過多少次網路通訊。

🤔 **解碼每個 token，都可能反覆等待跨節點通訊**

LLM 推論分成兩個階段：預填（prefill）一次處理整段提示詞，主要受運算能力限制；解碼（decode）則逐個生成 token。

使用張量平行（tensor parallelism，TP）時，每層結束都會執行全規約（all-reduce）通訊。AWS 指出，每個請求的訊息可能只有幾 KB，時間主要受固定延遲影響。對 61 層模型而言，跨節點通訊約會在每個 token 的生成過程中發生 120 次。

因此，AWS 使用 `vllm bench serve` 觀察每個輸出 token 耗時（time per output token，TPOT）、輸出吞吐量與首個 token 的等待時間（time to first token，TTFT）。

🧩 **先判斷是否需要跨節點，再選擇平行布局**

AWS 的部署決策路徑使用 vLLM、EFA 網路與每臺配備 8 張 NVIDIA H200 GPU 的 p5en.48xlarge 節點，並以 Amazon EKS 或 SageMaker HyperPod 排程。每張 GPU 有 141 GB 記憶體，每臺節點合計 1,128 GB。

測試支持的判斷順序是：

1. **確認模型的實際容量需求**：除了權重，也要計入目標上下文長度與並行請求所需的 KV cache。
2. **若單節點能滿足需求，先考慮複製模型，而非拆分單一副本**：跨節點 TP 會讓頻繁的通訊經過網路。
3. **若必須跨節點，比較不同布局**：AWS 的 Kimi K2 測試比較了節點內 TP 8、節點間管線平行（pipeline parallelism，PP 2），以及跨兩節點 TP 16。

這與單純把 TP 群組延伸到更多 GPU 的做法不同：管線布局將 TP 限制在節點內，以減少解碼期間頻繁跨節點通訊的代價。AWS 也指出，這與 vLLM 將 TP 設為每節點 GPU 數量、PP 設為節點數量的建議一致。

🧩 **權重放得下，KV cache 仍可能不足**

Kimi K2 Instruct 的 FP8 權重大小為 1,029 GB。AWS 在 8,192 token 上限下，使用 vLLM 0.32 成功以單節點 TP 8 啟動模型，但權重載入後，KV cache 只剩 12,640 tokens。

在 1,024 token 提示詞、128 token 回答的測試中，單一並行請求的生成速度為每個 token 8.7 毫秒；當並行請求增至 32 個，請求需要等待 KV cache，TTFT 中位數升至 5.0 秒。

對這個工作負載，第二臺節點帶來的主要好處是**容量，而非低負載速度**。這也說明評估「模型是否放得下」時，不能只看權重大小。

🧩 **MoE 跨節點專家平行，還要承擔資料交換成本**

對混合專家模型（mixture-of-experts，MoE），跨多節點的專家平行（expert parallelism，EP）會把專家分散到不同 GPU。每個 token 的隱藏狀態需送往專家所在的 GPU，再傳回；每個 MoE 層因此有 dispatch 與 combine 兩次全對全（all-to-all）交換。

AWS 也測試了 DeepEP V2 搭配 EFA 的通訊堆疊。這項測試使用符合 Kimi K2 形狀的合成 token，**沒有載入完整模型**，因此結果反映的是通訊成本，而非端到端推論效能。

📊 **AWS 測試中，跨節點布局的結果取決於負載**

以下數據由 AWS 提供，測試條件與比較基準各不相同：

- **DeepSeek-V3 單節點對雙節點**：在 2,048 token 提示詞、256 token 回答及 vLLM 0.10.1.1 下，單節點使用一半 GPU，達到最佳雙節點布局輸出吞吐量的 98%。在 vLLM 0.21 下，單節點於並行數 1–64 時與管線布局持平。
- **跨節點 TP 的延遲**：使用 vLLM 0.21，將 TP 8 拆成兩節點各 4 張 GPU，相較單節點 TP 8，單一並行請求的每 token 耗時增加 21%；並行數 8–64 時增加 16–34%。
- **長提示詞例外**：對至少 4 個並行的 8,192 或 30,000 token 提示詞，或 vLLM 0.32 下至少 32 個並行的 2,048 token 提示詞，雙節點管線布局的每端點輸出吞吐量為單節點的 1.15–1.55 倍；單節點的每 GPU 輸出仍較高。
- **Kimi K2 的雙節點布局**：在 EKS 測試中，PP 2 × TP 8 相較 TP 16，在並行數 1 與 8 時分別減少 39% 與 28% 的每 token 耗時；並行數 1、8、32 時，輸出吞吐量分別為 TP 16 的 1.6、1.5、1.4 倍。每個數值是六次執行的平均。
- **DeepEP V2 通訊測試**：每 GPU 128 個合成 token 時，雙節點的每次交換耗時為單節點的 3.4–3.9 倍；每 GPU 4,096 個 token 時約為 1.6–1.9 倍。

💡 **先分清瓶頸是單端點吞吐量，還是每 GPU 效益**

若模型與目標負載能由單節點支撐，複製單節點模型是值得先比較的選項。若長提示詞讓單一端點吞吐量成為限制，雙節點管線布局可能有幫助，但 AWS 的 DeepSeek-V3 測試也顯示，每端點吞吐量提高不等於每 GPU 效益提高。

⚠️ **通訊微基準與特定版本結果，不能直接泛化**

DeepEP V2 測試沒有載入模型，不能直接當成完整模型的加速或減速幅度。AWS 也指出，在 DeepSeek-V3 的 vLLM 0.10.1.1 測試中，部分跨節點差距來自執行器與 all-reduce 核心切換，而非網路本身。不同版本的結果不宜直接混為同一組比較。

部署前提還包括 EKS 或 SageMaker HyperPod 的相關設定、含 EFA 軟體堆疊的 vLLM 容器，以及每臺節點足以容納模型權重的磁碟或記憶體空間。

🎯 **用實際上下文與並行數，比較三種布局**

建議先固定模型版本、提示詞與回答長度、並行請求數及 vLLM 版本，再比較單節點 TP、跨節點 TP，以及節點內 TP 加節點間 PP。

決策時同時觀察 TPOT、TTFT、輸出吞吐量與每 GPU 輸出，並確認 KV cache 是否足以支撐目標負載。若主要需求是單端點吞吐量，應與每 GPU 效益分開評估。

🔗 **來源**
- 標題：Where to split large models across GPU nodes, Part 2: Inference
- 作者／機構：Andrew Smith／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/where-to-split-large-models-across-gpu-nodes-part-2-inference/

#LLM #Inference #GPU #DistributedInference #TensorParallelism #PipelineParallelism #ExpertParallelism #vLLM #EFA #KVCache
