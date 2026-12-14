---
title: 'How LLMs Are Trained: A Step-by-Step Guide From Raw Web Text to Reasoning
  Models'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/13/how-llms-are-trained/
evidence_grade: A
insights:
  facts: 來源數據顯示偏好與基準提升，但測試條件有限 以下數據皆由 MarkTechPost 文章引述： - 模型偏好：InstructGPT 的 1.3B
    後訓練模型，在所評估的 API 提示分布上，比 175B GPT-3 基礎模型更受人工評估者偏好。摘要未提供偏好比例。 - 推論基準：DeepSeekMath
    使用 GRPO 後，GSM8K 從 82.9% 升至 88.2%，MATH 從 46.8% 升至 51.7%。摘要未提供完整訓練與評估設定，因此不宜推論其他任務會有相同幅度的提升。
    - 訓練利用率：Llama 3 在 BF16 下回報的模型 FLOPs 利用率（MFU）為 38% 至 43%；其中使用 16,384 顆 GPU、8K 序列時為
    41%。這是特定設定下的利用率，不是跨系統的通用基準。
  analysis: 資料、模型大小與後訓練各自解決不同問題 若團隊需要的是可靠回應指令，InstructGPT 的對照說明，單純增加參數不應是唯一考量；若目標包含數學或程式碼等可驗證任務，GRPO
    類方法則提供另一種訓練訊號。代價是，前者需要適合的示範或偏好資料，後者需要可用的答案檢查或測試機制。
  limitations: 跨模型數字不能直接視為公平比較 不同斷詞器會改變 token 數；不同模型與訓練階段也可能使用不同資料和計算資源。FineWeb-Edu
    的改善幅度、DeepSeekMath 的完整實驗條件，以及各方法在其他任務上的表現，摘要都不足以確認。上述結果應視為具體案例，而非所有 LLM 的保證。
  validation: 建議先固定基礎模型，再比較後訓練選擇 實務上若要評估 SFT、偏好訓練或可驗證獎勵的效益，建議先固定基礎模型與評估題集，再分別比較不同訓練方式；同時記錄任務正確率或人工偏好，以及所需資料和運算成本。這是建議的驗證方式，並非來源已完成的測試。
title_zh: LLM 訓練全流程解析
tldr: 從資料清理到推論強化學習，掌握 LLM 訓練的階段與取捨。
evidence:
- claim: InstructGPT 提供了一個對照：在其評估的提示分布上，人工評估者偏好經後訓練的 1.3B 模型，而非 175B 的 GPT-3 基礎模型。這說明後訓練對使用者偏好很重要，但兩者的差異不只參數量，不能把結果解讀成單一變因的控制實驗。
  excerpt: Its 1.3B post-trained model was preferred over the 175B GPT-3 base model.
- claim: 資料混合比例也是設計選擇。文章引述 Llama 3 的最終預訓練組成：約 50% 一般知識、25% 數學與推論、17% 程式碼、8% 多語言 tokens。這是一個模型的配置，不代表其他任務或模型都適用相同比例。
  excerpt: Llama 3’s final pretraining mix was roughly 50% general knowledge, 25%
    math and reasoning, 17% code and 8% multilingual tokens ( Llama 3 paper ).
- claim: 詞彙表大小有明確取捨：較大的詞彙表可能用較少 token 表示文字，卻會增加嵌入層與輸出層的大小。Llama 3 使用 128K 詞彙表，其中 28K
    是為非英語語言加入的 token。不同斷詞器產生的 token 數不同，因此跨模型比較 token 用量只能視為近似值。
  excerpt: 'Llama 3 uses a 128K vocabulary: 100K tokens from OpenAI’s tiktoken plus
    28K added for non-English languages.'
- claim: 架構方面，文章指出，多數正式部署的 LLM 採用僅解碼器 Transformer（decoder-only Transformer）。自注意力（self-attention）讓每個位置能取得先前位置的資訊。Llama
    3 405B 是稠密 Transformer，具有 128K-token 上下文視窗；另一種設計是專家混合模型（mixture of experts，MoE），以多個專家
    MLP 取代原本的 MLP，並將每個 token 路由至少數專家。
  excerpt: Llama 3 405B, for example, is a dense Transformer with a 128K-token context
    window.
- claim: 文章將 Llama 3 405B 的訓練分成三段：
  excerpt: Meta’s Llama 3 405B consumed 15.6T text tokens and 3.8×10²⁵ FLOPs on up
    to 16,384 H100 GPUs.
- claim: '- 初始預訓練：使用 AdamW，峰值學習率為 8×10⁻⁵，經 8,000 步線性預熱後，再於 1.2M 步內以餘弦衰減降至 8×10⁻⁷。'
  excerpt: It then follows cosine decay to 8×10⁻⁷ over 1.2M steps.
- claim: '- 長上下文預訓練：上下文長度分六次從 8K 擴展至 128K tokens，使用約 800B tokens。'
  excerpt: ''
- claim: '- 退火（annealing）：文章指出最後使用 40M tokens，將學習率線性降至零，增加高品質來源的取樣比例，並平均此階段的檢查點以產生最終基礎模型。'
  excerpt: 'Stage 3 — Annealing : For the final 40M tokens, the learning rate drops
    linearly to 0.'
- claim: 文章引用的粗略估算是：訓練運算量約為「6 × 參數量 × 訓練 token 數」。以 Llama 3 405B 和 15.6T tokens 換算，約為
    3.79×10²⁵ FLOPs，接近 Meta 回報的 3.8×10²⁵ FLOPs。這是估算關係，不能直接取代各種架構或訓練設定的實測。
  excerpt: Meta’s Llama 3 405B consumed 15.6T text tokens and 3.8×10²⁵ FLOPs on up
    to 16,384 H100 GPUs.
- claim: 記憶體同樣是關卡。文章估計，混合精度 Adam 訓練中，每個參數的權重、梯度和最佳化器狀態約需 16 bytes；405B 參數約需 6.5 TB，且尚未計入活化值。
  excerpt: Meta’s Llama 3 405B consumed 15.6T text tokens and 3.8×10²⁵ FLOPs on up
    to 16,384 H100 GPUs.
- claim: '- 直接偏好最佳化（direct preference optimization，DPO）：直接使用被選中與被拒絕的回答配對訓練，不需要獨立獎勵模型，也不在訓練期間取樣。文章列出
    Llama 3 使用的 DPO 設定為 β=0.1、學習率 10⁻⁵。'
  excerpt: Llama 3 used DPO with β = 0.1 and a learning rate of 10⁻⁵.
- claim: '- 模型偏好：InstructGPT 的 1.3B 後訓練模型，在所評估的 API 提示分布上，比 175B GPT-3 基礎模型更受人工評估者偏好。摘要未提供偏好比例。'
  excerpt: Its 1.3B post-trained model was preferred over the 175B GPT-3 base model.
- claim: '- 推論基準：DeepSeekMath 使用 GRPO 後，GSM8K 從 82.9% 升至 88.2%，MATH 從 46.8% 升至 51.7%。摘要未提供完整訓練與評估設定，因此不宜推論其他任務會有相同幅度的提升。'
  excerpt: 'GRPO drops the critic and builds its baseline from a group of samples:
    In DeepSeekMath, GRPO lifted GSM8K from 82.9% to 88.2% and MATH from 46.8% to
    51.7%.'
- claim: '- 訓練利用率：Llama 3 在 BF16 下回報的模型 FLOPs 利用率（MFU）為 38% 至 43%；其中使用 16,384 顆 GPU、8K
    序列時為 41%。這是特定設定下的利用率，不是跨系統的通用基準。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-14T07:13:14.891848'
score: 72
---

📌 LLM 訓練全流程解析

TL;DR：從資料清理到推論強化學習，掌握 LLM 訓練的階段與取捨。

同樣是預測下一個 token，為什麼有些模型只會續寫文字，有些卻能回應指令、解題或產生程式碼？

關鍵不只在模型大小。預訓練建立基礎能力，後訓練則進一步調整模型的回應方式；兩者需要的資料、訓練訊號與基礎設施並不相同。

🤔 **基礎模型不是聊天機器人**

MarkTechPost 的文章將 LLM 訓練概括為兩大階段：先透過大量資料進行預訓練，再透過後訓練讓模型更符合使用需求。

預訓練完成後，基礎模型擅長依照上下文繼續產生文字，但不一定可靠地遵循指令。例如，收到問題時，它可能回答，也可能繼續寫出更多問題。監督式微調（supervised fine-tuning，SFT）和偏好訓練，就是為了進一步調整這類行為。

InstructGPT 提供了一個對照：在其評估的提示分布上，人工評估者偏好經後訓練的 1.3B 模型，而非 175B 的 GPT-3 基礎模型。這說明後訓練對使用者偏好很重要，但兩者的差異不只參數量，不能把結果解讀成單一變因的控制實驗。

🧩 **資料品質與混合比例先決定模型看到什麼**

文章指出，預訓練資料以經過篩選的網路文字為主，也包括程式碼、數學及多語言來源。原始網路爬取資料含有雜訊、重複內容和制式文字，因此資料處理的重點之一是移除不需要的內容。

FineWeb 是文章列出的公開案例：

- FineWeb 從 96 個 Common Crawl 快照建立了 15T-token 資料集。
- FineWeb-Edu 利用 LLM 分類器評分，保留 1.3T tokens 的教育性文字。
- 文章指出，使用 FineWeb-Edu 預訓練的模型，在 MMLU、ARC 等知識與推論基準上有顯著改善，但未提供具體分數或完整比較條件。
- 資料處理程式碼以 datatrove 提供，資料則放在 Hugging Face。

資料**混合比例**也是設計選擇。文章引述 Llama 3 的最終預訓練組成：約 50% 一般知識、25% 數學與推論、17% 程式碼、8% 多語言 tokens。這是一個模型的配置，不代表其他任務或模型都適用相同比例。

🧩 **Token 與架構設計會影響訓練和推論成本**

模型接收的不是原始文字，而是由斷詞器（tokenizer）轉成整數 ID 的 token 序列。文章介紹的位元組配對編碼（byte pair encoding，BPE）會讓常見詞彙成為較少的 token，較少見的詞則拆成可重用的片段。

詞彙表大小有明確取捨：較大的詞彙表可能用較少 token 表示文字，卻會增加嵌入層與輸出層的大小。Llama 3 使用 128K 詞彙表，其中 28K 是為非英語語言加入的 token。不同斷詞器產生的 token 數不同，因此跨模型比較 token 用量只能視為近似值。

架構方面，文章指出，多數正式部署的 LLM 採用僅解碼器 Transformer（decoder-only Transformer）。自注意力（self-attention）讓每個位置能取得先前位置的資訊。Llama 3 405B 是稠密 Transformer，具有 128K-token 上下文視窗；另一種設計是專家混合模型（mixture of experts，MoE），以多個專家 MLP 取代原本的 MLP，並將每個 token 路由至少數專家。

🧩 **預訓練用下一個 token 當答案**

預訓練的基本目標是：給定先前的 token，預測下一個 token。訓練不需要人工為每個位置標註答案，因為文字本身就提供了目標。

資料流可簡化為：

1. 文字經斷詞器轉成 token ID。
2. 模型根據先前 token 預測下一個 token。
3. 將預測結果與文字中實際的下一個 token 比較，計算損失。
4. 更新模型參數，重複訓練。

因果遮罩（causal mask）確保預測時只能使用先前位置。文章指出，這也讓一段 8,192-token 序列能在單次處理中提供 8,192 個預測問題。

文章將 Llama 3 405B 的訓練分成三段：

- **初始預訓練**：使用 AdamW，峰值學習率為 8×10⁻⁵，經 8,000 步線性預熱後，再於 1.2M 步內以餘弦衰減降至 8×10⁻⁷。
- **長上下文預訓練**：上下文長度分六次從 8K 擴展至 128K tokens，使用約 800B tokens。
- **退火（annealing）**：文章指出最後使用 40M tokens，將學習率線性降至零，增加高品質來源的取樣比例，並平均此階段的檢查點以產生最終基礎模型。

🧩 **大規模訓練不只受算力限制，也受記憶體限制**

文章引用的粗略估算是：訓練運算量約為「6 × 參數量 × 訓練 token 數」。以 Llama 3 405B 和 15.6T tokens 換算，約為 3.79×10²⁵ FLOPs，接近 Meta 回報的 3.8×10²⁵ FLOPs。這是估算關係，不能直接取代各種架構或訓練設定的實測。

記憶體同樣是關卡。文章估計，混合精度 Adam 訓練中，每個參數的權重、梯度和最佳化器狀態約需 16 bytes；405B 參數約需 6.5 TB，且尚未計入活化值。

ZeRO 的做法是在資料平行工作程序之間切分最佳化器狀態、梯度與參數，而不是讓每個工作程序都保留完整副本。文章指出，ZeRO 在 DeepSpeed 中提供，PyTorch FSDP 採用相同理念。

大規模訓練還必須處理故障。在文章引述的 Llama 3 為期 54 天快照中，共發生 466 次工作中斷，其中 419 次非預期。這也是文章強調定期儲存檢查點及快速重新啟動的原因。

🧩 **後訓練把續寫能力轉成指令回應**

後訓練使用的訊號與預訓練不同：

- **SFT**：使用提示與回應配對訓練，目的是讓模型學習期望的回答方式。文章指出，其損失仍是下一個 token 的交叉熵。
- **偏好訓練**：利用兩個回答中哪個較佳的訊號，調整模型偏好。文章指出，這類訊號比完整示範更便宜取得。
- **直接偏好最佳化（direct preference optimization，DPO）**：直接使用被選中與被拒絕的回答配對訓練，不需要獨立獎勵模型，也不在訓練期間取樣。文章列出 Llama 3 使用的 DPO 設定為 β=0.1、學習率 10⁻⁵。
- **基於人類回饋的強化學習（RLHF）與 AI 回饋**：文章也列出這兩種方向。Anthropic 的 Constitutional AI 使用書面原則引導自我檢討與修訂，再以 AI 偏好模型提供強化學習獎勵。

Llama 3 的 SFT 資料生成案例則使用拒絕取樣（rejection sampling）：對每個提示產生多個答案，以獎勵模型評分並保留最佳答案。文章指出，這個流程重複多輪，每輪從更強的模型開始。

🧩 **可驗證任務讓推論訓練取得獎勵訊號**

對數學答案與程式碼測試這類可檢查任務，文章指出，強化學習可以不依賴人類評審取得獎勵。

DeepSeek 的群組相對策略最佳化（Group Relative Policy Optimization，GRPO）不使用獨立的評論家模型，而是從一組取樣結果建立基準。文章也指出，DeepSeek-R1-Zero 直接在基礎模型上執行 GRPO，沒有先進行 SFT。

📊 **來源數據顯示偏好與基準提升，但測試條件有限**

以下數據皆由 MarkTechPost 文章引述：

- **模型偏好**：InstructGPT 的 1.3B 後訓練模型，在所評估的 API 提示分布上，比 175B GPT-3 基礎模型更受人工評估者偏好。摘要未提供偏好比例。
- **推論基準**：DeepSeekMath 使用 GRPO 後，GSM8K 從 82.9% 升至 88.2%，MATH 從 46.8% 升至 51.7%。摘要未提供完整訓練與評估設定，因此不宜推論其他任務會有相同幅度的提升。
- **訓練利用率**：Llama 3 在 BF16 下回報的模型 FLOPs 利用率（MFU）為 38% 至 43%；其中使用 16,384 顆 GPU、8K 序列時為 41%。這是特定設定下的利用率，不是跨系統的通用基準。

💡 **資料、模型大小與後訓練各自解決不同問題**

若團隊需要的是可靠回應指令，InstructGPT 的對照說明，單純增加參數不應是唯一考量；若目標包含數學或程式碼等可驗證任務，GRPO 類方法則提供另一種訓練訊號。代價是，前者需要適合的示範或偏好資料，後者需要可用的答案檢查或測試機制。

⚠️ **跨模型數字不能直接視為公平比較**

不同斷詞器會改變 token 數；不同模型與訓練階段也可能使用不同資料和計算資源。FineWeb-Edu 的改善幅度、DeepSeekMath 的完整實驗條件，以及各方法在其他任務上的表現，摘要都不足以確認。上述結果應視為具體案例，而非所有 LLM 的保證。

🎯 **建議先固定基礎模型，再比較後訓練選擇**

實務上若要評估 SFT、偏好訓練或可驗證獎勵的效益，建議先固定基礎模型與評估題集，再分別比較不同訓練方式；同時記錄任務正確率或人工偏好，以及所需資料和運算成本。這是建議的驗證方式，並非來源已完成的測試。

🔗 **來源**
- 標題：How LLMs Are Trained: A Step-by-Step Guide From Raw Web Text to Reasoning Models
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/13/how-llms-are-trained/

#LLM #Pretraining #PostTraining #Tokenization #Transformer #DistributedTraining #SFT #DPO #ReinforcementLearning #GRPO
