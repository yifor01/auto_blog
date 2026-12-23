---
title: Google got Gemini back to the frontier
source: Hacker News
url: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/
evidence_grade: A
insights:
  facts: Google 回報的改善幅度，取決於不同測試條件 以下數據均由 Johnson 在 Google 的訪談中提供： | 比較或評估 | 測試條件與結果
    | |---|---| | Neon 與 Carbon 的行為評估 | Google 公布的安全報告指出，Neon 的服務不足降低 43%，越權降低 13%。素材未提供任務組成或原始比率。
    | | Helium 與 Hydrogen 的智慧分數 | Helium 在預設思考設定下達到 Hydrogen 的最高智慧分數，輸出 token 少超過
    40%；素材未說明分數指標與完整測試設定。 | | Helium 與 Hydrogen 的成本 | 在 Google 即時內部程式撰寫測試中，Helium
    使用中等思考設定時，估計成本降低 20% 至 30%。
  analysis: 模型分工可能降低成本，也增加協調需求 如果團隊已有大量範圍明確、可平行處理的任務，Helium 與較大型模型分工值得評估：前者著重處理量，後者負責規劃。不過，多代理流程也需要團隊判斷如何劃分任務、驗收結果；素材尚未提供這些協調工作的成本。
  limitations: 內部測試結果不能直接外推到外部環境 Google 的內部工作流程和評估資料，未必代表其他團隊的程式庫、任務難度或安全需求。較少輸出 token、較低估計成本和較少取消編輯，也各自衡量不同面向，不能單獨證明任務品質更高。
  validation: 建議用相同任務驗證品質、成本與代理邊界 導入前，可選取團隊實際的程式撰寫與代理任務，以相同需求和驗收標準比較模型及其組合。建議同時記錄任務完成品質、輸出
    token、成本、人工介入，以及服務不足或越權的情況；再依任務需求決定是否值得採用模型分工。
title_zh: Google DeepMind 如何重整 Gemini 後訓練
tldr: Google 以資料、後訓練與內部回饋改善 Gemini，但成效仍待外部驗證。
evidence:
- claim: '| Neon 與 Carbon 的行為評估 | Google 公布的安全報告指出，Neon 的服務不足降低 43%，越權降低 13%。素材未提供任務組成或原始比率。
    |'
  excerpt: 'You can see that discipline in our published safety report : Compared
    to Gemini Carbon, Neon cut under-service by 43% and overreach by 13%.'
- claim: '| Helium 與 Hydrogen 的智慧分數 | Helium 在預設思考設定下達到 Hydrogen 的最高智慧分數，輸出 token
    少超過 40%；素材未說明分數指標與完整測試設定。 |'
  excerpt: At its default thinking setting, Helium matches Hydrogen’s top intelligence
    score while using more than 40% fewer output tokens.
- claim: '| Helium 與 Hydrogen 的成本 | 在 Google 即時內部程式撰寫測試中，Helium 使用中等思考設定時，估計成本降低 20%
    至 30%。 |'
  excerpt: In our live internal coding tests, it also lowers estimated costs by 20%
    to 30% at medium thinking (compared to Hydrogen).
- claim: '| Helium 的編輯結果 | 在即時內部程式撰寫測試中，開發者取消或還原其編輯的頻率降低 40%；素材未指出比較基準。 |'
  excerpt: At its default thinking setting, Helium matches Hydrogen’s top intelligence
    score while using more than 40% fewer output tokens.
- claim: '| Neon 的安全評估 | 代理安全測試中的失準行動率為 0.09%；代理誠實度評估通過率為 99.2%；在程式撰寫任務中走捷徑的比率為 2.45%。
    |'
  excerpt: 'You see that discipline in our evaluations: Neon achieved a 0.09% misaligned
    action rate on our agentic safety suite and a 99.2% pass rate on our agent honesty
    evaluation (taking shortcuts on 2.45% of coding tasks).'
- claim: '| Helium 的內部安全評估 | 多步驟代理執行中，失準行動少於千分之一；程式撰寫任務走捷徑的比率為 1.2%，Hydrogen 為 3.2%。
    |'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-23T22:12:48.133066'
score: 69
---

📌 Google DeepMind 如何重整 Gemini 後訓練

TL;DR：Google 以資料、後訓練與內部回饋改善 Gemini，但成效仍待外部驗證。

🎣 **模型變強，不只靠更大的預訓練**

Google DeepMind 副總裁 Melvin Johnson 坦言，Gemini 3 雖然強大，但在自主代理程式撰寫（agentic coding）興起時仍有明顯缺口。團隊的回應不是只推出新模型，而是重建資料、後訓練（post-training）配方與評估流程。

Johnson 也分享了 Gemini Neon 和 Helium 的內部評估結果。這些數據呈現了效能、成本與代理安全性的取捨，但目前可取得的資訊不足以重現測試。

🧩 **小模型快速迭代，再把經驗用到新基礎模型**

Johnson 描述的開發方式有兩條並行路線：

1. 重建程式撰寫與代理相關資料、後訓練配方及評估流程。
2. 利用較小模型迭代速度較快的特性，在 Flash 3.5 至 3.8 之間建立回饋循環。
3. 同時進行新的預訓練，之後把快速迭代所得的經驗用到新基礎模型。

他將近期成果歸因於多條路線匯合，包括新的預訓練基礎、強化學習（reinforcement learning）的進展，以及 Google 長期投入的自訂 TPU 與模型服務工作。素材未說明後訓練配方或各部分的個別貢獻。

🤔 **代理要拿捏：不能太早放棄，也不能越權**

Google 將模型行為視為工程問題，從意圖、執行、互動和交付四個面向評估代理。團隊特別關注兩種失衡：過早停止、未完成使用者需求的「服務不足」（under-service），以及超出使用者要求的「越權」（overreach）。

Johnson 表示，Google 超過 100,000 名工程師已轉向代理優先的工作流程；團隊每天進行盲測，並將發現的問題轉化為後續訓練任務。素材沒有提供盲測設計或任務組成。

🧩 **Neon 負責規劃，Helium 著重大量工作負載**

依 Johnson 的說法，Carbon 和 Neon 面向困難、長時間跨度的規劃與推理任務；Helium 則著重速度、效率與代理行為，適合大量工作負載及平行子代理。

他提出的一種搭配方式是：Neon 規劃並協調開放式工作，Helium 平行處理研究、檔案查找和範圍明確的實作任務。這是 Google 描述的使用方式，素材沒有提供這種組合相對於單一模型的比較數據。

🧩 **代理安全同時依靠訓練與分層防護**

Johnson 表示，Google 在訓練中教導代理遵守界線、不走捷徑、標示無法驗證的內容，並在受阻時承認。此外，部署時搭配沙箱、權限邊界、即時防護與自動化失準監控，以偵測不安全請求及代理行為問題。

他也指出，Google 不會因模型在思維鏈（chain of thought）中寫下的內容而懲罰模型，也不會針對監控器最佳化，目的是讓推理維持可供監控的狀態。不過，素材沒有提供監控器的完整評估方式。

📊 **Google 回報的改善幅度，取決於不同測試條件**

以下數據均由 Johnson 在 Google 的訪談中提供：

| 比較或評估 | 測試條件與結果 |
|---|---|
| Neon 與 Carbon 的行為評估 | Google 公布的安全報告指出，Neon 的服務不足降低 43%，越權降低 13%。素材未提供任務組成或原始比率。 |
| Helium 與 Hydrogen 的智慧分數 | Helium 在預設思考設定下達到 Hydrogen 的最高智慧分數，輸出 token 少超過 40%；素材未說明分數指標與完整測試設定。 |
| Helium 與 Hydrogen 的成本 | 在 Google 即時內部程式撰寫測試中，Helium 使用中等思考設定時，估計成本降低 20% 至 30%。 |
| Helium 的編輯結果 | 在即時內部程式撰寫測試中，開發者取消或還原其編輯的頻率降低 40%；素材未指出比較基準。 |
| Neon 的安全評估 | 代理安全測試中的失準行動率為 0.09%；代理誠實度評估通過率為 99.2%；在程式撰寫任務中走捷徑的比率為 2.45%。 |
| Helium 的內部安全評估 | 多步驟代理執行中，失準行動少於千分之一；程式撰寫任務走捷徑的比率為 1.2%，Hydrogen 為 3.2%。 |

素材沒有提供各評估的樣本數、完整任務內容或不確定性範圍，因此這些數字不宜直接視為所有工作負載的預期表現。

💡 **模型分工可能降低成本，也增加協調需求**

如果團隊已有大量範圍明確、可平行處理的任務，Helium 與較大型模型分工值得評估：前者著重處理量，後者負責規劃。不過，多代理流程也需要團隊判斷如何劃分任務、驗收結果；素材尚未提供這些協調工作的成本。

⚠️ **內部測試結果不能直接外推到外部環境**

Google 的內部工作流程和評估資料，未必代表其他團隊的程式庫、任務難度或安全需求。較少輸出 token、較低估計成本和較少取消編輯，也各自衡量不同面向，不能單獨證明任務品質更高。

🎯 **建議用相同任務驗證品質、成本與代理邊界**

導入前，可選取團隊實際的程式撰寫與代理任務，以相同需求和驗收標準比較模型及其組合。建議同時記錄任務完成品質、輸出 token、成本、人工介入，以及服務不足或越權的情況；再依任務需求決定是否值得採用模型分工。

🔗 **來源**
- 標題：Google got Gemini back to the frontier
- 作者／機構：xnx；Google DeepMind
- 連結：https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/

#GoogleDeepMind #Gemini #PostTraining #AIAgents #AgenticCoding #ReinforcementLearning #ModelEvaluation #AISafety #MultiAgent #MachineLearning
