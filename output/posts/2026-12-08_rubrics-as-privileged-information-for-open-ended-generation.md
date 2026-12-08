---
title: Rubrics as Privileged Information for Open-Ended Generation
source: Apple ML
url: https://machinelearning.apple.com/research/rubrics-privileged-information
model: gpt-6.1-terra
generated_at: '2026-12-08T05:54:50.182762'
score: 94
---

📌 【Apple ML】評分規準強化自蒸餾

TL;DR：用評分規準引導自蒸餾，為開放式生成提供逐 token 訓練訊號。

🎣 **好答案不只一種，為何要讓模型模仿單一答案？**

開放式問題可能有多種有效回應。若訓練時只把一份參考答案當成目標，學生模型可能被限制在其中一種表達方式。

這篇研究提出另一條路：讓模型學習評分規準所描述的偏好結構，而非逼近單一參考答案。

🧩 **讓教師模型透過評分規準指導學生**

同策略自蒸餾（on-policy self-distillation，OPSD）使用同一個模型擔任學生與教師，但兩者取得的上下文不同。研究將評分規準（rubrics）作為教師可用的特權資訊（privileged information，PI），延伸 OPSD 至開放式生成。

作者區分了兩種特權資訊：

- **硬性資訊**：例如數學題的標準答案，會對有效的後續內容形成結構性限制。
- **軟性資訊**：評分規準描述偏好，但仍容許多種有效回應。

作者的觀點是，參考答案只是有效回應集合中的一個例子，朝它蒸餾可能過度限制學生；評分規準則能描述這些有效回應共同遵循的偏好結構。

💡 **評分規準不只給分，也能提供逐 token 訊號**

評分規準也可用來產生強化學習（reinforcement learning，RL）的單一數值獎勵。這篇研究比較了這種「評分規準作為獎勵」的方法，以及將評分規準作為蒸餾用特權資訊的方法 RuPI。

作者指出，在學生模型生成的內容上，RuPI 能提供更密集的逐 token 監督訊號。在本文的開放式生成設定中，軟性的評分規準特權資訊，比硬性的參考答案特權資訊提供更強且更有效的訓練訊號。

📊 **RuPI 在健康與科學問答評估中優於比較方法**

研究涵蓋 Qwen 與 Llama 模型家族，並使用 HealthBench 評估開放式健康回應；該基準依照醫師制定的評分規準評分。

| 評估設定 | 結果 |
|---|---|
| HealthBench：RuPI 對比評分規準作為獎勵的 RL | RuPI 絕對分數最多高出 0.10 |
| HealthBench：在訓練配方與 KL 方向一致下，RuPI 對比參考答案特權資訊 | RuPI 在三個模型上的絕對分數高出 0.034 至 0.079 |
| 以 RubricHub Science 語料訓練、在 ResearchQA 評估 | RuPI 為 66.6%，參考答案特權資訊蒸餾為 64.2%，評分規準作為獎勵的 RL 為 57.6% |

🎯 **開放式任務可評估規準是否適合用於蒸餾**

對需要處理多種有效答案的工程師而言，這項研究提供了一個比較方向：除了將評分規準轉成獎勵，也可評估將它作為蒸餾時的特權資訊，並與參考答案蒸餾、獎勵式訓練比較。

摘要未提供實作流程、模型訓練設定或評分規準的完整細節；實際導入前仍需查閱原文。

🔗 **來源**
- 標題：Rubrics as Privileged Information for Open-Ended Generation
- 作者／機構：Deepika Bablani、Ajay Gupta、Wanming Chen
- 連結：https://machinelearning.apple.com/research/rubrics-privileged-information

#SelfDistillation #PrivilegedInformation #Rubrics #OpenEndedGeneration #ReinforcementLearning #LLM #HealthBench #ResearchQA #Qwen #Llama
