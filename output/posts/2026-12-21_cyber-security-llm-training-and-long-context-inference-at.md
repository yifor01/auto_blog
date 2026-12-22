---
title: Cyber security LLM training and long-context inference at TrendAI
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/cyber-security-llm-training-and-long-context-inference-at-trendai/
evidence_grade: A
insights:
  facts: 已知工作負載最長達 256K tokens，但缺少效能數據 來源描述的輸入範圍從短請求到最長 256K tokens，輸出則涵蓋精簡的結構化回應與較長的推理過程。客製化的起始模型超過
    300 億參數。 素材未提供偵測準確率、誤報率、延遲、成本或吞吐量數據，也未提供客製化模型與前沿規模 LLM 的量化對照結果。因此，無法從現有資訊判定兩者的實際差距。
  analysis: 自訂模型換取控制權，也帶來維運責任 如果團隊有大量、持續進入的專屬遙測資料，且需要控制部署環境與推論延遲，客製化並自行託管模型可能值得評估。相對地，團隊也需要管理訓練、部署與長上下文推論最佳化；這些工作是否划算，仍取決於實際需求與測試結果。
  limitations: 推理品質與部署效益仍待量化 素材未說明 GRPO 的獎勵設計、訓練細節或各階段成效，也沒有提供不同輸入長度下的推論測試結果。文中描述了方案的設計目標與取捨，但不足以確認改善幅度，或證明它一定比直接使用前沿規模
    LLM 更快、更準確或更便宜。
  validation: 建議以真實遙測同時比較判斷品質與部署成本 實務上可從一組人工確認過的事件著手，對照客製化模型與候選通用模型。在相同事件、證據與輸出要求下，分別檢查誤報、漏報，以及判定理由是否受到上下文支持。
    部署測試則建議依實際輸入長度分組，控制輸出要求，量測延遲、吞吐量與成本。是否採用客製化模型，應由偵測品質與部署代價共同決定，而不是只看單一準確率。
title_zh: 資安小模型如何處理長上下文
tldr: TrendAI 結合資安模型訓練與長輸入推論設計，兼顧判斷和部署需求。
evidence:
- claim: TrendAI 與 AWS Forward Deployed Engineering（FDE）的合作，聚焦兩個相連問題：讓模型依據完整證據推理，以及有效處理最長達
    256K tokens 的輸入。
  excerpt: 'First, cost at scale: the solution continuously analyzes large volumes
    of endpoint and security telemetry, with inputs of up to 256K tokens.'
- claim: 📊 已知工作負載最長達 256K tokens，但缺少效能數據
  excerpt: 'First, cost at scale: the solution continuously analyzes large volumes
    of endpoint and security telemetry, with inputs of up to 256K tokens.'
- claim: 來源描述的輸入範圍從短請求到最長 256K tokens，輸出則涵蓋精簡的結構化回應與較長的推理過程。客製化的起始模型超過 300 億參數。
  excerpt: 'First, cost at scale: the solution continuously analyzes large volumes
    of endpoint and security telemetry, with inputs of up to 256K tokens.'
model: gpt-6.1-terra
generated_at: '2026-12-22T00:00:44.725952'
score: 75
---

📌 資安小模型如何處理長上下文

TL;DR：TrendAI 結合資安模型訓練與長輸入推論設計，兼顧判斷和部署需求。

🎣 可疑指令不一定代表攻擊：同一段編碼過的 PowerShell 指令，也可能只是例行 IT 自動化。模型即使給出正確標籤，若理由只依賴可疑關鍵字，仍可能在較模糊的案例中誤判。

TrendAI 與 AWS Forward Deployed Engineering（FDE）的合作，聚焦兩個相連問題：讓模型依據完整證據推理，以及有效處理最長達 256K tokens 的輸入。

🤔 **正確標籤不保證模型理解了證據**

資安分析需要從大量端點與安全遙測資料中區分真正攻擊和正常活動。誤報會消耗分析師時間、拖慢調查；漏報則可能延遲回應、增加營運風險。

TrendAI 的評估發現，客製化小模型有時能得出正確結論，卻過度依賴單一表面訊號，例如可疑關鍵字、具有雙重用途的程序名稱，或異常長的命令列。這種捷徑在明顯案例中可能恰好奏效，卻會在需要考量上下文時造成誤報。

因此，除了判定標籤，模型還需要根據提供的證據說明理由，讓分析師能夠檢視並採取行動。

🧩 **異常篩選與代理調查形成分層流程**

文中描述的偵測方案，以漏斗式流程結合不同元件：

1. 輕量的變分自編碼器（variational autoencoder，VAE）學習活動基準，篩選登入紀錄中偏離基準、可能涉及初始存取的事件。
2. 候選事件交由以 LLM 為核心的代理系統調查。代理採用 ReAct（Reasoning and Acting）模式，在推理步驟與工具呼叫之間交替，以蒐集資訊並給出最終判定。
3. 客製化 LLM 也用於端點紀錄的行為分析；不同層次的發現會再彙整與關聯。

這套方案將行為分析與 LLM 推理結合。模型分析與相關威脅警示可在 TrendAI Vision One 入口檢視。

🧩 **先以 SFT 建立輸出能力，再以 GRPO 迭代**

TrendAI 從超過 300 億參數的開源模型出發，依真實攻擊情境的複雜程度組織訓練資料。資料同時包含觀察到的攻擊與合理的未來情境，目的是讓模型學習已知威脅模式，同時泛化至不熟悉的模式。

後訓練分為兩個階段：

- **監督式微調（supervised fine-tuning，SFT）**：TrendAI 在 Amazon SageMaker Studio 的 JupyterLab 執行環境中使用 LLaMA-Factory，搭配 SageMaker Distribution 映像檔與 p5en.48xlarge 執行個體。
- **群組相對策略最佳化（Group Relative Policy Optimization，GRPO）**：團隊改用 Amazon EKS 上的 verl 與自訂容器映像檔，搭配 Ray 進行分散式執行，並以 vLLM 執行模型 rollout。

文中指出，SFT 能教模型遵循輸出結構、重現高品質範例，但不一定能讓模型學會依上下文衡量證據或發展更好的推理策略。團隊改用 EKS 是為了開發時取得更大的彈性與執行個體層級控制，並非因為 SageMaker 的特定功能限制。

🧩 **長輸入的部署成本不只取決於模型大小**

TrendAI 選擇客製化較小模型，而非直接使用前沿規模 LLM，主要考量包括：大量遙測資料帶來的成本、長短輸入都需要可預期的延遲，以及對自家遙測格式與偵測流程的適配。

但自行託管也把成本與延遲的最佳化責任轉交給團隊。對長上下文工作負載而言，除了模型大小，預填階段（prefill）運算、鍵值快取（KV cache）容量、GPU 記憶體頻寬、批次處理（batching）行為與平行化拓撲都可能影響推論效率。

文中提醒，最佳設定取決於真實提示詞分布：對短輸入或合成提示詞有效的最佳化，面對長篇且語意連貫的資安輸入時，效果可能不變，甚至變差。

📊 **已知工作負載最長達 256K tokens，但缺少效能數據**

來源描述的輸入範圍從短請求到最長 256K tokens，輸出則涵蓋精簡的結構化回應與較長的推理過程。客製化的起始模型超過 300 億參數。

素材未提供偵測準確率、誤報率、延遲、成本或吞吐量數據，也未提供客製化模型與前沿規模 LLM 的量化對照結果。因此，無法從現有資訊判定兩者的實際差距。

💡 **自訂模型換取控制權，也帶來維運責任**

如果團隊有大量、持續進入的專屬遙測資料，且需要控制部署環境與推論延遲，客製化並自行託管模型可能值得評估。相對地，團隊也需要管理訓練、部署與長上下文推論最佳化；這些工作是否划算，仍取決於實際需求與測試結果。

⚠️ **推理品質與部署效益仍待量化**

素材未說明 GRPO 的獎勵設計、訓練細節或各階段成效，也沒有提供不同輸入長度下的推論測試結果。文中描述了方案的設計目標與取捨，但不足以確認改善幅度，或證明它一定比直接使用前沿規模 LLM 更快、更準確或更便宜。

🎯 **建議以真實遙測同時比較判斷品質與部署成本**

實務上可從一組人工確認過的事件著手，對照客製化模型與候選通用模型。在相同事件、證據與輸出要求下，分別檢查誤報、漏報，以及判定理由是否受到上下文支持。

部署測試則建議依實際輸入長度分組，控制輸出要求，量測延遲、吞吐量與成本。是否採用客製化模型，應由偵測品質與部署代價共同決定，而不是只看單一準確率。

🔗 **來源**
- 標題：Cyber security LLM training and long-context inference at TrendAI
- 作者／機構：Greta Pan
- 連結：https://aws.amazon.com/blogs/machine-learning/cyber-security-llm-training-and-long-context-inference-at-trendai/

#CyberSecurity #LLM #LongContext #ThreatDetection #SecurityAnalytics #ModelTraining #GRPO #Inference #AIInfrastructure #AWS
