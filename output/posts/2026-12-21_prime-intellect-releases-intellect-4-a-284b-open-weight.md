---
title: Prime Intellect Releases INTELLECT-4, a 284B Open-Weight Agent Model
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/20/prime-intellect-intellect-4-release/
evidence_grade: B
insights:
  facts: 知識工作平均 62.0%，程式撰寫結果較不一致 報導列出的評估結果顯示： - 強化學習期間：DeepSWE 的 pass@1 在最高 effort
    設定下，從 38.0% 升至 56.6%。低 effort 的最終分數也超過訓練起始時的最高 effort 分數，並使用少 33% 的 token；素材未明確說明
    token 數的比較基準。 - 跨任務平均：INTELLECT-4 在知識工作取得 62.0%，程式撰寫為 43.2%；後者低於 Inkling 2 Small
    的 45.8% 與 GLM-5.3 Flash 的 45.0%。 - 同基座模型比較：對比 DeepSeek-V4-Flash-0731，INTELLECT-4
    在 14 個測試套件中有 13 個勝出。例外是 Terminal-Bench 2.
  analysis: 選型時要把模型與代理框架一起評估 如果團隊希望研究開放權重代理，INTELLECT-4 的模型權重與相關開放元件提供了一個切入點。但若既有代理工具不是以
    Python 函式提供，整合時可能需要調整介面；模型分數也不能直接視為整套系統的表現。
  limitations: 換框架後的效果與實際部署成本仍待確認 Prime Intellect 在 Terminal-Bench 的一個子集上，以三種代理框架執行相同的
    INTELLECT-4 權重。報導指出，測試顯示在訓練所用的 Prime Agent 之外，分數較低；但素材未提供各框架的具體分數。 自行託管時，模型需要
    `intellect4` tokenizer 模式與解析器，且沒有 Jinja 聊天範本。理論推論成本也不能直接換算成實際部署價格；素材未提供實際費用或完整部署規格。
  validation: 建議固定權重，比較框架與任務表現 導入前，可先固定 INTELLECT-4 權重與測試任務，比較 Prime Agent 和既有代理框架的結果，同時記錄任務分數、token
    用量與實際成本。若主要用途是程式撰寫，也應在自身任務上與其他候選模型比較，而非只依整體表現選型。
title_zh: INTELLECT-4：用 Python 驅動代理
tldr: Prime Intellect 開放代理模型權重，以 Python 為主要操作介面。
evidence:
- claim: INTELLECT-4 是 Prime Intellect 推出的開放權重模型，目標是支援長時間運作的代理。它採用混合專家模型（Mixture-of-Experts，MoE）架構，總參數量為
    284B，每個 token 啟用 13B 參數。
  excerpt: ''
- claim: 📊 知識工作平均 62.0%，程式撰寫結果較不一致
  excerpt: It averages 62.0% on knowledge work and 43.2% on coding .
- claim: '- 強化學習期間：DeepSWE 的 pass@1 在最高 effort 設定下，從 38.0% 升至 56.6%。低 effort 的最終分數也超過訓練起始時的最高
    effort 分數，並使用少 33% 的 token；素材未明確說明 token 數的比較基準。'
  excerpt: ''
- claim: '- 跨任務平均：INTELLECT-4 在知識工作取得 62.0%，程式撰寫為 43.2%；後者低於 Inkling 2 Small 的 45.8%
    與 GLM-5.3 Flash 的 45.0%。'
  excerpt: ''
- claim: '- 理論推論成本：Prime Intellect 依 token 數與啟用參數量估算每次任務的成本，INTELLECT-4 整體為 0.84，Inkling
    2 Small 為 1.62；在知識工作中，GLM-5.3 Flash 為 0.36，低於 INTELLECT-4 的 0.40。素材未說明數值單位，且這些數字不是實際帳單價格。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-21T23:52:05.905010'
score: 101
---

📌 INTELLECT-4：用 Python 驅動代理

TL;DR：Prime Intellect 開放代理模型權重，以 Python 為主要操作介面。

🎣 代理模型不一定需要一長串原生工具。INTELLECT-4 在 Prime Agent 中只看到兩個原生工具，其他工具則以 Python 函式的形式提供。

這樣的設計把模型與代理框架綁得更緊：相同權重換用不同框架時，表現也可能改變。

🧩 **代理操作以持續運作的 Python 環境為核心**

INTELLECT-4 是 Prime Intellect 推出的開放權重模型，目標是支援長時間運作的代理。它採用混合專家模型（Mixture-of-Experts，MoE）架構，總參數量為 284B，每個 token 啟用 13B 參數。

模型在訓練時採用遞迴語言模型（recursive language model，RLM）方式，透過撰寫 Python 採取行動。在 Prime Agent 中，它看到的原生工具只有 `ipython` 和 `wait`；其他工具都是持續運作的核心環境（persistent kernel）中的 Python 函式。

因此，這套設計的區別不只在模型權重，也在工具如何透過 Python 環境提供給模型。素材沒有進一步說明 RLM 的內部實作。

🤔 **沿用既有基座，而非重新預訓練**

INTELLECT-4 是從 DeepSeek-V4-Flash-Base 進行後訓練而來，Prime Intellect 並未為它預訓練新的基座模型。模型權重採 MIT 授權；訓練框架、環境函式庫與代理執行框架也開放取得。

📊 **知識工作平均 62.0%，程式撰寫結果較不一致**

報導列出的評估結果顯示：

- **強化學習期間**：DeepSWE 的 pass@1 在最高 effort 設定下，從 38.0% 升至 56.6%。低 effort 的最終分數也超過訓練起始時的最高 effort 分數，並使用少 33% 的 token；素材未明確說明 token 數的比較基準。
- **跨任務平均**：INTELLECT-4 在知識工作取得 62.0%，程式撰寫為 43.2%；後者低於 Inkling 2 Small 的 45.8% 與 GLM-5.3 Flash 的 45.0%。
- **同基座模型比較**：對比 DeepSeek-V4-Flash-0731，INTELLECT-4 在 14 個測試套件中有 13 個勝出。例外是 Terminal-Bench 2.1，分數為 81.0，對方為 82.7。
- **理論推論成本**：Prime Intellect 依 token 數與啟用參數量估算每次任務的成本，INTELLECT-4 整體為 0.84，Inkling 2 Small 為 1.62；在知識工作中，GLM-5.3 Flash 為 0.36，低於 INTELLECT-4 的 0.40。素材未說明數值單位，且這些數字不是實際帳單價格。

💡 **選型時要把模型與代理框架一起評估**

如果團隊希望研究開放權重代理，INTELLECT-4 的模型權重與相關開放元件提供了一個切入點。但若既有代理工具不是以 Python 函式提供，整合時可能需要調整介面；模型分數也不能直接視為整套系統的表現。

⚠️ **換框架後的效果與實際部署成本仍待確認**

Prime Intellect 在 Terminal-Bench 的一個子集上，以三種代理框架執行相同的 INTELLECT-4 權重。報導指出，測試顯示在訓練所用的 Prime Agent 之外，分數較低；但素材未提供各框架的具體分數。

自行託管時，模型需要 `intellect4` tokenizer 模式與解析器，且沒有 Jinja 聊天範本。理論推論成本也不能直接換算成實際部署價格；素材未提供實際費用或完整部署規格。

🎯 **建議固定權重，比較框架與任務表現**

導入前，可先固定 INTELLECT-4 權重與測試任務，比較 Prime Agent 和既有代理框架的結果，同時記錄任務分數、token 用量與實際成本。若主要用途是程式撰寫，也應在自身任務上與其他候選模型比較，而非只依整體表現選型。

🔗 **來源**
- 標題：Prime Intellect Releases INTELLECT-4, a 284B Open-Weight Agent Model
- 作者／機構：Asif Razzaq／MarkTechPost
- 連結：https://www.marktechpost.com/2026/12/20/prime-intellect-intellect-4-release/

#INTELLECT4 #PrimeIntellect #OpenWeights #AIAgents #MixtureOfExperts #RecursiveLanguageModels #Python #ReinforcementLearning #ModelEvaluation #InferenceCost
