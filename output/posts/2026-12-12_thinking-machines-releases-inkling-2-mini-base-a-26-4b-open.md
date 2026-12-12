---
title: Thinking Machines Releases Inkling 2 Mini Base, a 26.4B Open Base Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/11/thinking-machines-inkling-2-mini-base/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:53:17.567228'
score: 101
---

📌 Thinking Machines 開放循環專家基座

TL;DR：Inkling 2 Mini Base 開放權重，供工程師探索多模態基座微調。

🎣 問模型「法國首都是哪裡？」，它可能列出國名、出一份選擇題，或寫出帶署名的網頁內容。

這不是聊天機器人答非所問，而是 Thinking Machines Lab 新釋出的基座模型展現出的文字續寫行為。相較之下，經過後訓練的 Inkling 2 Mini 會直接回答「Paris」。

🧩 **24 層權重透過循環執行 48 次**

Inkling 2 Mini Base 是一個 26.4B 參數的開放權重模型，採用循環式混合專家（looped Mixture-of-Experts，MoE）架構：

- 模型是 24 層、僅解碼器（decoder-only）的 transformer，前饋層採用稀疏 MoE。
- 每個 token 在每層會送往 128 個專家中的 8 個；注意力（attention）混合局部與全域層。
- 中間 12 層以共享權重執行 3 次，因此每個 token 經過 48 次層運算，但模型仍只有 24 層權重。
- 循環執行 1 次時啟用 3.4B 參數；每增加 1 次約增加 1.0B，預設 3 次共啟用 5.4B 參數。

模型也使用視覺 transformer，將影像投射到與文字相同的隱藏空間。它接受文字與影像輸入，但只產生文字輸出。

💡 **基座模型以續寫為主，不使用聊天範本**

這個檢查點位於監督式微調（SFT）、中期訓練（midtraining）與強化學習之前。它接收原始文字，預測合理的下一個 token，行為更接近自動完成，而非聊天助手。

這個差異對微調有意義：素材指出，微調已後訓練的助手可能繼承其人物設定與回應格式，也較難看出後訓練本身帶來的影響。

🤔 **專家裁剪後，透過蒸餾補回能力**

初始預訓練後，團隊裁剪了三分之二的專家，接著在「癒合」（healing）階段，從較大型的內部基座模型蒸餾能力。釋出的檢查點是這個階段的結果。

因此，其 token 分布部分反映教師模型，而不只反映預訓練資料。研究團隊表示，重複取樣時的輸出仍保持多樣性，沒有發生坍縮。

🎯 **部署前先區分基座與聊天模型**

此檢查點以混合 NVFP4 與 MXFP8 格式儲存，大小約 20GB。模型卡列出單臺 NVIDIA DGX Spark 為支援硬體；其他 GPU 也可使用，建議至少具備 32GB VRAM。

支援框架包括 SGLang、vLLM 和 Hugging Face Transformers。模型卡提供的 vLLM 啟動指令如下：

```bash
vllm serve "thinkingmachines/Inkling-2-Mini-Base"
```

模型權重以 Apache 2.0 授權開放，也可透過 Tinker 進行原始文字續寫取樣與 LoRA 微調。報導未提供 Tinker 的價格。

⚠️ **現有評測分數不能直接套用到基座**

模型卡指出，這個檢查點沒有獨立的 benchmark 測試套件。報導所列的 SWE-bench Verified 與 Terminal Bench 分數屬於後訓練的 Inkling 2 Mini 聊天模型，不能當作 Base 的評測結果。

🔗 **來源**
- 標題：Thinking Machines Releases Inkling 2 Mini Base, a 26.4B Open Base Model
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/11/thinking-machines-inkling-2-mini-base/

#OpenWeights #BaseModel #MixtureOfExperts #LoopedTransformer #MultimodalAI #ModelDistillation #LoRA #FineTuning #Inference #MachineLearning
