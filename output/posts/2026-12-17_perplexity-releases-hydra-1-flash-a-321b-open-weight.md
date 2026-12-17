---
title: Perplexity Releases Hydra 1 Flash, a 321B Open-Weight Research Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/17/perplexity-releases-hydra-1-flash-a-321b-open-weight-research-model/
evidence_grade: B
insights:
  validation: 代管部署較容易起步，自行部署仍需考量搜尋依賴 代管方式可透過 Hydra CLI 使用，支援 macOS 或 Linux，需要 Rust
    1.95 以上版本；Perplexity API key 涵蓋推論與網頁搜尋。`--allow-shell` 會讓代理取得使用者自身的權限，Perplexity
    建議使用 Docker 沙箱。 自行部署方面，FP8 權重檔案合計約 328 GB，無法放入單張 24 GB 消費級顯示卡或單張 80 GB H100。Perplexity
    列出 vLLM 與 SGLang 作為模型服務選項，但未列出最低硬體需求；內建網頁擷取仍需要 Perplexity API key。
  facts: 法律研究成本有獨立測量，領先幅度仍需審慎看待 Vals AI 使用自己的評測框架，以高 effort 設定測試單一 Hydra 代理，測得每項法律研究任務成本為
    0.09 美元。Perplexity 稱 Hydra 是該法律測試中表現最佳的開放權重模型，但 GLM 5.3 的 55.29% 分數落在 Hydra 的
    ±3.45 個百分點誤差範圍內，報導未提供 Hydra 的具體分數。 另一項結果來自 Perplexity 自行報告的 WANDR 評測：Hydra 使用其中
    99 項任務，單代理以不到 Claude Opus 5.5 五分之一的成本達到相當表現；GPT-6.2 Sol 的單代理分數仍為最高。素材未提供這組比較的具體分數與成本金額。
  analysis: 共享權重與分工設計適合納入研究工作流程評估 如果團隊需要處理涉及多個網頁的研究任務，Hydra 的代理分工與共享工作區值得評估。代價則包括部署或
    API 使用方式的選擇，以及允許代理執行 shell 時的權限管理。
  limitations: 開放權重不等於所有功能都可離線運作 素材未提供多代理相對單代理的效益數據，也未提供自行部署的最低硬體規格。此外，內建網頁擷取仍需 Perplexity
    API key；現有評測不能直接保證其他領域任務的品質或成本。
title_zh: Perplexity 開放多代理研究模型
tldr: Hydra 1 Flash 開放模型權重，支援多代理協作網頁研究。
evidence:
- claim: Hydra 1 Flash 是一個 321B 參數的混合專家模型（mixture-of-experts，MoE），以 Z.ai 的 GLM-5.3-Flash
    為基礎。Perplexity 凍結基礎模型，只透過強化學習（reinforcement learning）訓練 rank-32 的低秩適配器（LoRA）；發布時，適配器已合併至模型權重。
  excerpt: Hydra 1 Flash is a 321B mixture-of-experts research model from Perplexity,
    built on Z.ai’s GLM-5.3-Flash .
- claim: 最終訓練使用 1,000 顆 NVIDIA GB300 GPU，歷時約 5 天，涵蓋約 212B 訓練 token，並使用最多 12,000 個即時網頁沙箱。
  excerpt: It covered about 212B trained tokens and up to 12,000 live-web sandboxes.
- claim: 自行部署方面，FP8 權重檔案合計約 328 GB，無法放入單張 24 GB 消費級顯示卡或單張 80 GB H100。Perplexity 列出
    vLLM 與 SGLang 作為模型服務選項，但未列出最低硬體需求；內建網頁擷取仍需要 Perplexity API key。
  excerpt: ''
- claim: Vals AI 使用自己的評測框架，以高 effort 設定測試單一 Hydra 代理，測得每項法律研究任務成本為 0.09 美元。Perplexity
    稱 Hydra 是該法律測試中表現最佳的開放權重模型，但 GLM 5.3 的 55.29% 分數落在 Hydra 的 ±3.45 個百分點誤差範圍內，報導未提供
    Hydra 的具體分數。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-17T21:32:20.753500'
score: 100
---

📌 Perplexity 開放多代理研究模型

TL;DR：Hydra 1 Flash 開放模型權重，支援多代理協作網頁研究。

🎣 **一個研究模型，也能組成代理團隊**

網頁研究不只需要生成答案，還需要搜尋、取得並篩選資料。Perplexity 的 Hydra 1 Flash 可以單獨執行這些工作，也能讓多個使用相同權重的代理分工。

它的訓練與評測細節值得關注，但使用前仍須區分開放權重、網頁搜尋依賴，以及評測結果的證據強度。

🧩 **凍結基礎模型，再以強化學習訓練 LoRA**

Hydra 1 Flash 是一個 321B 參數的混合專家模型（mixture-of-experts，MoE），以 Z.ai 的 GLM-5.3-Flash 為基礎。Perplexity 凍結基礎模型，只透過強化學習（reinforcement learning）訓練 rank-32 的低秩適配器（LoRA）；發布時，適配器已合併至模型權重。

相較於直接更新基礎模型權重，這個做法將訓練集中在適配器。報導沒有提供不同訓練方式的對照，因此無法判斷各設計選擇對結果的個別貢獻。

最終訓練使用 1,000 顆 NVIDIA GB300 GPU，歷時約 5 天，涵蓋約 212B 訓練 token，並使用最多 12,000 個即時網頁沙箱。

🧩 **代理共享工作區，由 Peer 0 統籌答案**

每個代理稱為 peer，會撰寫短程式來搜尋、取得及篩選網頁。多代理執行時，流程如下：

1. Peer 0 拆分研究工作。
2. 各 peer 在共享工作區中處理任務，並透過非同步訊息溝通。
3. Peer 0 提交最終答案。

訓練時最多使用 4 個 peer；8 與 16 個 peer 的團隊則以零樣本（zero-shot）方式測試。素材未提供這些團隊規模的結果，因此不能據此認定增加代理一定更有效。

🎯 **代管部署較容易起步，自行部署仍需考量搜尋依賴**

代管方式可透過 Hydra CLI 使用，支援 macOS 或 Linux，需要 Rust 1.95 以上版本；Perplexity API key 涵蓋推論與網頁搜尋。`--allow-shell` 會讓代理取得使用者自身的權限，Perplexity 建議使用 Docker 沙箱。

自行部署方面，FP8 權重檔案合計約 328 GB，無法放入單張 24 GB 消費級顯示卡或單張 80 GB H100。Perplexity 列出 vLLM 與 SGLang 作為模型服務選項，但未列出最低硬體需求；內建網頁擷取仍需要 Perplexity API key。

📊 **法律研究成本有獨立測量，領先幅度仍需審慎看待**

Vals AI 使用自己的評測框架，以高 effort 設定測試單一 Hydra 代理，測得每項法律研究任務成本為 0.09 美元。Perplexity 稱 Hydra 是該法律測試中表現最佳的開放權重模型，但 GLM 5.3 的 55.29% 分數落在 Hydra 的 ±3.45 個百分點誤差範圍內，報導未提供 Hydra 的具體分數。

另一項結果來自 Perplexity 自行報告的 WANDR 評測：Hydra 使用其中 99 項任務，單代理以不到 Claude Opus 5.5 五分之一的成本達到相當表現；GPT-6.2 Sol 的單代理分數仍為最高。素材未提供這組比較的具體分數與成本金額。

💡 **共享權重與分工設計適合納入研究工作流程評估**

如果團隊需要處理涉及多個網頁的研究任務，Hydra 的代理分工與共享工作區值得評估。代價則包括部署或 API 使用方式的選擇，以及允許代理執行 shell 時的權限管理。

⚠️ **開放權重不等於所有功能都可離線運作**

素材未提供多代理相對單代理的效益數據，也未提供自行部署的最低硬體規格。此外，內建網頁擷取仍需 Perplexity API key；現有評測不能直接保證其他領域任務的品質或成本。

🎯 **建議先用相同任務比較單代理與多代理**

導入前可選取團隊既有的網頁研究任務，控制任務內容與評估方式，比較單代理和多代理的答案品質、成本及完成時間。這是建議的驗證方式，並非素材中已完成的測試。

🔗 **來源**
- 標題：Perplexity Releases Hydra 1 Flash, a 321B Open-Weight Research Model
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/17/perplexity-releases-hydra-1-flash-a-321b-open-weight-research-model/

#Perplexity #Hydra1Flash #OpenWeights #MultiAgent #WebResearch #MixtureOfExperts #LoRA #ReinforcementLearning #LLM #ModelDeployment
