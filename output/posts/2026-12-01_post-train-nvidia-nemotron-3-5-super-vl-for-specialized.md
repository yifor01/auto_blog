---
title: Post-Train NVIDIA Nemotron 3.5 Super VL for Specialized Computer-Use Agents
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/post-train-nvidia-nemotron-3-5-super-vl-for-specialized-computer-use-agents/
model: gpt-6.1-terra
generated_at: '2026-12-01T07:58:15.910951'
score: 94
---

📌 NVIDIA 後訓練瀏覽器代理

TL;DR：NVIDIA 示範用可驗證獎勵訓練瀏覽器代理，並檢查其行為變化。

🎣 **表單填完了，不代表任務真的完成**

代理找到客戶、填入聯絡人和問題描述，最後卻把應設為 Urgent 的優先順序留在 Normal。從表面操作看似接近成功，儲存結果卻不符合要求。

NVIDIA 的教學以這類瀏覽器工作流程為例，示範如何為電腦操作代理設計可驗證的任務，並比較原始模型與後訓練模型。

🤔 **把客服流程變成可評分任務**

教學使用瀏覽器測試應用程式 Support Desk Lab。代理接到指示後，需要找到正確的客戶紀錄、取得指定資訊，並以正確欄位值提交支援請求。

例如，任務可能要求代理找到某家公司的未結帳務問題，使用帳戶上的聯絡人、設定優先順序，並確認請求已儲存。這讓成功與否不只取決於代理是否操作過介面，也取決於最終儲存結果是否符合要求。

🧩 **模型、環境與訓練框架分工合作**

教學使用三個主要元件：

- **NVIDIA Nemotron 3.5 Super VL**：讀取任務與視覺觀察，產生下一個回應或動作。
- **NeMo Gym**：串接任務、代理執行框架、應用程式狀態、工具與驗證器，讓任務嘗試能夠執行並評分。
- **NeMo RL**：收集多步驟任務的執行軌跡，並利用環境回傳的獎勵協調模型更新。

教學採用具備可驗證獎勵的強化學習（reinforcement learning，RL）：模型嘗試完成任務 → 環境檢查結果並給予獎勵 → 訓練系統使用獎勵更新模型。

其中，群組相對策略最佳化（group relative policy optimization，GRPO）會對同一任務取樣多次嘗試，利用相對獎勵引導更新。

📊 **基準模型完成 20 個驗證任務中的 10 個**

訓練前，教學先在驗證集評估原始模型，並保存整體指標與個別執行軌跡（rollout）。

其中一個軌跡顯示，模型找到正確客戶，也填入正確的問題、聯絡人與主旨，但在 11 個動作後儲存的請求優先順序仍是 Normal，與任務要求的 Urgent 不符。這提供了訓練時可針對的具體行為。

教學接著以訓練集啟動 GRPO 訓練，先做兩次更新的冒煙測試，再執行 50 步訓練。提供的摘要**沒有包含最終測試比較結果**，因此無法判斷後訓練模型改善了多少。

⚠️ **獎勵上升，也需要檢查代理實際做了什麼**

教學建議在訓練前後檢查整條流程，而不只看獎勵曲線：

- 先執行一組已知成功與一組已知失敗的動作，確認應用程式能重設，且驗證器給出預期分數。
- 檢查模型收到的截圖；若執行框架調整了圖片大小，動作座標必須正確映射回瀏覽器，否則可能把座標問題誤認為模型失敗。
- 將任務分成訓練、驗證與測試集，並在切分時將相關客戶紀錄或任務變體分組，避免近似重複資料出現在不同集合。
- 訓練時除了獎勵，也追蹤任務成功率、無效動作、動作數、逾時與遭截斷的對話。獎勵上升仍可能來自不完整的驗證器，或特別容易的任務子集。

最終比較應使用未參與訓練與檢查點選擇的保留測試集，並查看結果背後的動作軌跡。

🎯 **先建立可靠的評分環境，再調整模型**

對工程師而言，這篇教學的實務重點是把瀏覽器任務拆成可重設、可驗證的流程，再用基準軌跡定位失敗行為。執行前需要起始模型檢查點、訓練與推論用 GPU 基礎設施，以及可在每次嘗試之間重設的測試應用程式。

教學產出包含客製化模型產物、可重用的環境與訓練設定，以及與原始模型的比較。摘要中的指令與任務資料是簡化範例；完整可執行內容需參考搭配的程式庫。

🔗 **來源**
- 標題：Post-Train NVIDIA Nemotron 3.5 Super VL for Specialized Computer-Use Agents
- 作者／機構：Chris Alexiuk／NVIDIA
- 連結：https://developer.nvidia.com/blog/post-train-nvidia-nemotron-3-5-super-vl-for-specialized-computer-use-agents/

#NVIDIA #Nemotron #ComputerUseAgents #BrowserAutomation #PostTraining #ReinforcementLearning #VerifiableRewards #GRPO #NeMoGym #NeMoRL
