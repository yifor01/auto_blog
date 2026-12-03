---
title: 'VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs'
source: HuggingFace Blog
url: https://huggingface.co/blog/qvac/visionpsy2-blog
model: gpt-6.1-terra
generated_at: '2026-12-03T19:13:02.207230'
score: 93
---

📌 VisionPsy2：端側 VLM 壓進十億參數內

TL;DR：VisionPsy2 用後訓練與剪枝打造端側 VLM，提供部署與效能取捨。

🎣 參數更少的視覺語言模型（VLM），表現一定比較差嗎？Tether AI Research 宣稱，新推出的 VisionPsy2 在部分評測中，以不到十億參數的模型超越更大型的模型，並能在手機上執行。

🧩 **兩種尺寸，分別著重品質與部署成本**

VisionPsy2 包含兩個端側多模態模型：

- **VisionPsy2-850M**：約 8.5 億參數，著重模型品質。
- **VisionPsy2-490M**：約 4.9 億參數，著重精簡與端側執行。

作者指出，模型建立在加強的後訓練（post-training）與失敗案例分析流程之上。兩者都支援多張圖片推理與多輪對話，這些能力是 VisionPsy 家族新增的功能。

🧩 **490M 透過剪枝與蒸餾恢復效能**

VisionPsy2-490M 的製作方式，是從 Qwen3.5-0.8B 出發，依序進行：

1. 使用 **2-Sign Test** 進行深度剪枝。
2. 剪減多層感知器（MLP）的寬度與詞彙表。
3. 以蒸餾（distillation）恢復效能。

作者表示，這個流程減少了來源模型 44% 的參數；在 26 項多模態基準的整體平均分數上，490M 得到 60.98，高於來源模型的 59.70。素材未提供各步驟的具體實作與訓練設定。

📊 **850M 整體平均分數為 69.30**

作者以統一的 VLMEvalKit 流程評估 26 項多模態基準，開放式問題由 Qwen3.6-27B 擔任評審。下表為 0–100 尺度的正規化分數：

| 評估面向 | VisionPsy2-850M | VisionPsy2-490M | Qwen3.5-2B | Qwen3.5-0.8B |
|---|---:|---:|---:|---:|
| 文件理解與光學字元辨識（OCR） | 77.8 | 68.1 | 77.3 | 70.1 |
| 視覺感知 | 67.5 | 61.5 | 66.3 | 57.8 |
| 推理與知識 | 63.6 | 51.9 | 64.3 | 51.0 |
| 指令遵循與可靠性 | 73.2 | 67.6 | 70.4 | 62.7 |
| 26 項基準整體平均 | 69.30 | 60.98 | 69.25 | 59.70 |

依作者的評測，850M 是受測的 4B 以下 VLM 中整體平均分數最高者。不過，它與表中的 Qwen3.5-2B 整體分數接近，且在推理與知識面向略低於後者。

📊 **手機測試中，490M 以較低記憶體換取速度**

作者提供的 Galaxy S26+ 測試結果顯示：

- **850M**：回應時間低於 4 秒，使用 1.2 GB 記憶體。
- **490M**：回應時間為 2.9 秒，使用 0.8 GB 記憶體。

作者表示，490M 保留了 850M 的 88% 效能，同時回應快 23%、記憶體使用量少 36%。素材未列出該手機測試的完整設定，因此這些數字較適合作為初步比較。

🎯 **依品質與資源需求選擇模型**

若應用需要在裝置上處理圖片，850M 與 490M 提供不同的品質、速度與記憶體取捨。作者列出的用途包括文件、圖表與圖片文字理解，以及本機代理讀取畫面和導覽介面。

兩款模型提供 safetensors 與 GGUF 權重，也有 Q4、Q8 量化版本。素材指出，它們可在伺服器上使用 Transformers、vLLM 執行，也可透過 llama.cpp 或 QVAC SDK 在裝置端執行。實際選型仍應以目標裝置及任務測試為準。

🔗 **來源**
- 標題：VisionPsy2: Pushing the Sub-1B Frontier for On-Device VLMs
- 作者／機構：Tether AI Research；Hugging Face（發布平臺）
- 連結：https://huggingface.co/blog/qvac/visionpsy2-blog

#VisionPsy2 #VLM #MultimodalAI #OnDeviceAI #EdgeAI #ModelPruning #KnowledgeDistillation #PostTraining #Quantization #OCR
