---
title: 'Evolution strategies at scale: LLM fine-tuning beyond reinforcement learning'
source: Hacker News
url: https://arxiv.org/abs/2509.24372
model: gpt-6.1-terra
generated_at: '2026-12-12T08:52:53.972854'
score: 107
---

📌 演化策略擴展至十億參數微調

TL;DR：論文以演化策略微調十億參數 LLM，為 RL 後訓練提供另一種選擇。

🎣 當 LLM 的參數空間變得極為龐大，不依賴反向傳播的演化策略還能用來微調嗎？

這篇論文挑戰了演化策略難以擴展至現代模型規模的普遍看法。作者指出，他們在不降低參數空間維度的情況下，完成了十億參數規模 LLM 的全參數微調。

🤔 **從強化學習之外尋找微調方法**

論文指出，強化學習（reinforcement learning，RL）已成為 LLM 微調的主流方式。相較之下，演化策略（evolution strategies，ES）因為被認為難以應付現代模型的參數規模，較少受到關注。

作者要回答的問題是：ES 能否直接搜尋如此高維的參數空間，並用於 LLM 的下游任務微調？

🧩 **不降維，直接搜尋全參數空間**

依摘要所述，這項工作將 ES 應用於十億參數規模 LLM 的全參數微調，且沒有使用降維。作者將其描述為一種**不需反向傳播（backpropagation-free）的後訓練方法**。

摘要未說明具體的 ES 實作、模型架構或訓練設定，因此無法進一步還原參數搜尋流程。

📊 **作者宣稱在多個面向優於既有 RL 實作**

根據摘要，ES 相較於既有 RL 實作呈現以下優勢：

- 對長時程任務與延遲獎勵有更好的容忍度。
- 在多種基礎 LLM 上展現穩健性。
- 較不容易發生獎勵駭客行為（reward hacking）。
- 訓練穩定性有所提升。

不過，摘要沒有提供評估指標、對照實作名稱或具體數據，因此目前無法判斷各項改善的幅度。

🎯 **將 ES 納入微調方案的評估範圍**

對處理下游任務微調的工程師而言，這項研究提供了一個值得關注的方向：全參數後訓練不一定只能從 RL 路線著手。尤其在涉及延遲獎勵或訓練穩定性的任務中，可進一步查閱論文，確認其方法與結果是否適用於自己的場景。

目前提供的摘要沒有成本與實作細節，不足以據此評估部署可行性。

🔗 **來源**
- 標題：Evolution Strategies at Scale: LLM Fine-Tuning Beyond Reinforcement Learning
- 作者／機構：Xin Qiu、Yulu Gan、Conor F. Hayes、Qiyao Liang、Yinggan Xu、Roberto Dailey、Elliot Meyerson、Babak Hodjat、Risto Miikkulainen
- 連結：https://arxiv.org/abs/2509.24372

#EvolutionStrategies #LLM #FineTuning #ReinforcementLearning #PostTraining #MachineLearning #RewardHacking #DelayedRewards #TrainingStability #FullParameterFineTuning
