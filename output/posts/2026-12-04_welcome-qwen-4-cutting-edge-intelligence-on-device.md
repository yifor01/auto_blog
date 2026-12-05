---
title: 'Welcome Qwen 4: Cutting-edge intelligence on-device'
source: HuggingFace Blog
url: https://huggingface.co/blog/qwen4
model: gpt-6.1-terra
generated_at: '2026-12-05T00:09:31.864049'
score: 117
---

📌 Qwen 4 多模態模型的混合架構

TL;DR：Qwen 4 結合多模態 MoE 與長上下文，並提供多種推論工具支援。

🎣 **總參數量約 560 億，每個 token 活躍的主模型參數卻約 38 億**

Alibaba Qwen Team 推出的 Qwen4-35B-A3B，採用原生多模態專家混合模型。它能接收文字、圖片與影片，產生文字輸出，並支援 100 萬 token 的原生上下文視窗。

對工程師而言，值得關注的不只是模型規模：它的文字解碼器同時使用固定大小記憶體與稀疏注意力，還有獨立的逐層嵌入表。

🧩 **40 層解碼器交替使用記憶體與稀疏注意力**

模型的文字解碼器將四層模式重複 10 次：

- 前三層使用 Gated DeltaNet，讀取每個 token 時更新固定大小的記憶體。
- 第四層使用 Qwen Sparse Attention（QSA），讓目前的 token 從整段上下文中回看選定的個別 token。

QSA 先將 token 每四個分為一組，並平均各組的 key；接著針對每個 query 選出最多 512 組。注意力層再讀取這些組中的個別 token，以及最後尚未湊滿一組的 token，因此最多讀取 2,048 個選定 token，外加末尾最多三個 token。

🧩 **MoE 與逐層嵌入表分工處理資訊**

模型有約 350 億主模型參數，每個 token 約有 38 億參數活躍；此外，逐層 n-gram 嵌入（Per-Layer N-gram Embedding，PLE）約有 205 億參數，總計約 560 億。

模型使用 256 個路由專家。每次處理時，八個選定專家與一個共享專家共同產生輸出。資訊在層間的流動方式也不同於單一路徑：

1. 每個 token 的 2,048 維嵌入建立四份副本，形成四條殘差串流。
2. 在注意力或 MoE 區塊之前，可學習的閘門將四條串流混合成一個輸入。
3. 區塊產生輸出後，各串流分別依可學習的比例加入同一份輸出。

PLE 位於第二個解碼器層。每個 token 只讀取表中的 16 列：八次查詢編碼最近兩個 token，另八次編碼最近三個 token。這些嵌入合併後，經閘門控制其對各殘差串流的貢獻，再使用短卷積混合鄰近模式。

🧩 **圖片與影片先編碼，再送入文字解碼器**

模型使用視覺 Transformer（Vision Transformer，ViT）編碼圖片與影片：

- **圖片**：先切成 16 × 16 的圖像區塊，再將空間上每 2 × 2 個區塊合併為一個視覺 token。
- **影片**：處理器每秒取樣兩個影格，將連續取樣的影格配對；ViT 讓同一影格對中的各區塊彼此進行注意力計算。

📊 **模型卡提供基準測試，但摘錄未列具體數值**

Hugging Face 表示，Qwen Team 已在模型卡發布基準測試，並指出 Qwen4-35B-A3B 在部分任務中可與更大的 Qwen 3.8 Flash Next 相比，甚至表現更好。不過，提供的內容沒有列出具體指標或數值，無法進一步比較各項結果。

🎯 **可從 Transformers pipeline 開始試用**

素材列出的首日支援涵蓋 Transformers、llama.cpp、vLLM、SGLang 等工具，也提供 BF16、FP8、OMLX 與 GGUF 量化版本。以下是原文提供的文字推論範例：

```python
from transformers import pipeline

pipe = pipeline(
    "image-text-to-text",
    model="Qwen/Qwen4-35B-A3B",
    processor="huggingface/Qwen4-35B-A3B-processor",
    device_map="auto",
)

messages = [{"role": "user", "content": "Who are you?"}]
outputs = pipe(messages, max_new_tokens=2048, return_full_text=False)
print(outputs[0]["generated_text"])
```

使用較底層的模型與處理器介面時，可透過 `reasoning_effort` 設定 `xhigh`、`high`、`low` 或 `off`；未指定時預設為 `high`。若要進行影片推論，原文指出需安裝 `torchcodec` 和 `ffmpeg`。

模型採 Apache-2.0 授權。實際選擇部署方式時，應區分總參數量與每個 token 的活躍參數量；素材未提供硬體需求或裝置端效能數據。

🔗 **來源**
- 標題：Welcome Qwen 4: Cutting-edge intelligence on-device
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/qwen4

#Qwen4 #MultimodalAI #MixtureOfExperts #SparseAttention #GatedDeltaNet #NGramEmbeddings #VisionTransformer #LongContext #Inference #Transformers
