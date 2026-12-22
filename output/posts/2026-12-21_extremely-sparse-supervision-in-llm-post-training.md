---
title: Extremely sparse supervision in LLM post-training
source: Amazon Science
url: https://www.amazon.science/blog/extremely-sparse-supervision-in-llm-post-training
evidence_grade: A
insights:
  analysis: 選哪個 token，與保留多少訊號同樣重要 素材描述的最佳稀疏監督機制 minmaxtok，使用獎勵最負與最正的 token 梯度。研究者將選出的
    token 分類，發現其中包括數字與數值、數學運算子、篇章標記及實義詞。這顯示選取結果具有可解讀的語意類別，但尚不足以單獨證明模型為何進步。 消融實驗也發現，監督密度與推理表現並非單調關係：從完整覆蓋減少訊號時，表現先下降；到極稀疏區間時，表現回升，甚至可能超過密集基準；再低於某個最低門檻，表現又會惡化。
    獎勵方向的效果則與模型能力差異有關。在 OPD 實驗中，學生具有足夠表徵能力時，正獎勵 token 更能促進推理；學生能力弱於教師時，負獎勵 token 的訓練結果較佳。
  facts: 8B 學生超過密集訓練版本與 4B 教師 Amazon 報告的代表性結果使用 Qwen3-8B 學生與 Qwen3-4B-Instruct-2507
    教師：稀疏監督學生不僅超過密集監督版本，也超過教師模型本身。素材未提供評估指標、分數或測試資料集名稱，因此無法量化差距。 研究還指出，約保留 0.01% 的監督訊號時，約
    10% 的模型參數需要有意義的更新，即可帶來明顯推理改善；素材未提供「有意義更新」的判定門檻。
  limitations: 現象跨設定出現，作用機制與效益仍待釐清 Amazon 表示，驗證範圍從數學推理延伸至程式推理、跨模型家族，訓練方式也從 OPD 延伸至基於近端策略最佳化（proximal
    policy optimization，PPO）的可驗證獎勵強化學習（reinforcement learning with verifiable reward，RLVR）。這些設定都觀察到極稀疏監督能改善推理，且許多情況下勝過密集方法；但素材未列出各設定的完整配置與數據。
    此外，部分表現最好的稀疏監督學生，與教師之間的 Kullback-Leibler divergence 反而增加。這支持「進步不只是模仿教師」的觀察，但尚不足以確定背後的學習機制。
  validation: 建議控制模型與任務，並同時量測品質及成本 若要評估是否採用，建議在相同教師、學生、任務與訓練條件下，比較密集監督、每條軌跡隨機選一個 token，以及依分歧選取
    token 的方法。 除了任務推理表現，也應量測記憶體峰值、訓練時間與 token 選取成本；再改變監督密度，檢查表現是否出現研究描述的先降、回升、再下降趨勢。這些是建議的驗證步驟，並非素材已報告的測試結果。
title_zh: Amazon：單一 token 監督也能提升推理
tldr: Amazon 研究顯示，極稀疏監督可提升 LLM 推理，並可能降低記憶體需求。
evidence:
- claim: 若軌跡長 5,000 個 token，保留比例為 1/5,000，也就是 0.02%。研究使用基於 Qwen3 系列的九種教師與學生配置，涵蓋學生比教師小、兩者同規模，以及學生比教師大的情況。Amazon
    表示，所有配置的學生推理能力都有可測得的改善。
  excerpt: If a trajectory contains 5,000 tokens, only 0.02% of the sequence receives
    teacher supervision.
- claim: 📊 8B 學生超過密集訓練版本與 4B 教師
  excerpt: In our headline results (with a Qwen3-8B student learning from a Qwen3-4B-Instruct-2507
    teacher), the sparsely supervised student not only outperformed its densely supervised
    counterpart but also surpassed the teacher model itself.
- claim: Amazon 報告的代表性結果使用 Qwen3-8B 學生與 Qwen3-4B-Instruct-2507 教師：稀疏監督學生不僅超過密集監督版本，也超過教師模型本身。素材未提供評估指標、分數或測試資料集名稱，因此無法量化差距。
  excerpt: In our headline results (with a Qwen3-8B student learning from a Qwen3-4B-Instruct-2507
    teacher), the sparsely supervised student not only outperformed its densely supervised
    counterpart but also surpassed the teacher model itself.
- claim: 研究還指出，約保留 0.01% 的監督訊號時，約 10% 的模型參數需要有意義的更新，即可帶來明顯推理改善；素材未提供「有意義更新」的判定門檻。
  excerpt: With approximately 0.01% of the supervision signal retained, only around
    10% of the model parameters require meaningful updates to achieve substantial
    reasoning improvements.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:51:33.667266'
score: 113
---

📌 Amazon：單一 token 監督也能提升推理

TL;DR：Amazon 研究顯示，極稀疏監督可提升 LLM 推理，並可能降低記憶體需求。

🎣 一條推理過程產生數千個 token，訓練時卻只保留其中一個 token 的梯度，模型會學不到東西嗎？

Amazon 研究指出，答案未必。在其測試中，隨機選取單一 token 仍能改善推理能力；若依教師與學生模型的分歧挑選，稀疏監督甚至可能勝過密集監督。

🤔 **密集監督提供完整回饋，也帶來記憶體負擔**

研究聚焦 LLM 的後訓練（post-training）。以數學推理為例，一道任務可能讓模型產生數千個 token；一般做法會利用各 token 的訊號計算梯度，更新模型參數。

在線上策略蒸餾（on-policy distillation，OPD）中，學生模型先產生推理軌跡，教師模型再對軌跡中每個 token 位置提供回饋。這類密集監督需要比較教師與學生在整個輸出詞彙表上的分布，雖然能更精細地對齊預測，也會消耗大量記憶體。

🧩 **每條推理軌跡只保留一個梯度訊號**

研究者先設計極端測試：學生產生一條推理軌跡後，隨機保留一個 token 的梯度訊號，遮罩其餘位置，使它們不參與參數更新。

若軌跡長 5,000 個 token，保留比例為 1/5,000，也就是 **0.02%**。研究使用基於 Qwen3 系列的九種教師與學生配置，涵蓋學生比教師小、兩者同規模，以及學生比教師大的情況。Amazon 表示，所有配置的學生推理能力都有可測得的改善。

接著，研究者改依教師與學生分布的分歧選擇 token。結果顯示，只監督一到兩個經策略選取的 token，就能在部分情況下追平或超越使用完整密集訊號的訓練。

💡 **選哪個 token，與保留多少訊號同樣重要**

素材描述的最佳稀疏監督機制 minmaxtok，使用獎勵最負與最正的 token 梯度。研究者將選出的 token 分類，發現其中包括數字與數值、數學運算子、篇章標記及實義詞。這顯示選取結果具有可解讀的語意類別，但尚不足以單獨證明模型為何進步。

消融實驗也發現，監督密度與推理表現並非單調關係：從完整覆蓋減少訊號時，表現先下降；到極稀疏區間時，表現回升，甚至可能超過密集基準；再低於某個最低門檻，表現又會惡化。

獎勵方向的效果則與模型能力差異有關。在 OPD 實驗中，學生具有足夠表徵能力時，正獎勵 token 更能促進推理；學生能力弱於教師時，負獎勵 token 的訓練結果較佳。

📊 **8B 學生超過密集訓練版本與 4B 教師**

Amazon 報告的代表性結果使用 **Qwen3-8B 學生**與 **Qwen3-4B-Instruct-2507 教師**：稀疏監督學生不僅超過密集監督版本，也超過教師模型本身。素材未提供評估指標、分數或測試資料集名稱，因此無法量化差距。

研究還指出，約保留 **0.01% 的監督訊號**時，約 **10% 的模型參數**需要有意義的更新，即可帶來明顯推理改善；素材未提供「有意義更新」的判定門檻。

💡 **節省監督訊號，不等於已證明全面省成本**

稀疏監督的工程吸引力在於減少需要處理的 token 級訊號。Amazon 也指出，相較於密集 OPD，這有降低記憶體消耗的實際好處。

若團隊的後訓練瓶頸是比較教師與學生的完整詞彙分布，這個方向值得評估；但素材沒有提供記憶體節省幅度、訓練時間或選取 token 的額外成本，不能據此推論端到端效益。

⚠️ **現象跨設定出現，作用機制與效益仍待釐清**

Amazon 表示，驗證範圍從數學推理延伸至程式推理、跨模型家族，訓練方式也從 OPD 延伸至基於近端策略最佳化（proximal policy optimization，PPO）的可驗證獎勵強化學習（reinforcement learning with verifiable reward，RLVR）。這些設定都觀察到極稀疏監督能改善推理，且許多情況下勝過密集方法；但素材未列出各設定的完整配置與數據。

此外，部分表現最好的稀疏監督學生，與教師之間的 Kullback-Leibler divergence 反而增加。這支持「進步不只是模仿教師」的觀察，但尚不足以確定背後的學習機制。

🎯 **建議控制模型與任務，並同時量測品質及成本**

若要評估是否採用，建議在相同教師、學生、任務與訓練條件下，比較密集監督、每條軌跡隨機選一個 token，以及依分歧選取 token 的方法。

除了任務推理表現，也應量測記憶體峰值、訓練時間與 token 選取成本；再改變監督密度，檢查表現是否出現研究描述的先降、回升、再下降趨勢。這些是建議的驗證步驟，並非素材已報告的測試結果。

🔗 **來源**
- 標題：Extremely sparse supervision in LLM post-training
- 作者／機構：Amazon
- 連結：https://www.amazon.science/blog/extremely-sparse-supervision-in-llm-post-training

#LLM #PostTraining #SparseSupervision #OnPolicyDistillation #Reasoning #KnowledgeDistillation #ReinforcementLearning #PPO #MemoryEfficiency #MachineLearning
