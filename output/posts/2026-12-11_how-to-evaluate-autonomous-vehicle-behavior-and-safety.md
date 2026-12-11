---
title: How to Evaluate Autonomous Vehicle Behavior and Safety Performance with NVIDIA
  Halos SAFE
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/how-to-evaluate-autonomous-vehicle-behavior-and-safety-performance-with-nvidia-halos-safe/
model: gpt-6.1-terra
generated_at: '2026-12-11T08:55:16.789907'
score: 87
---

📌 NVIDIA 用模擬評估自駕安全

TL;DR：Halos SAFE 結合危險場景模擬與統計分析，協助工程師評估自駕策略。

🎣 自駕車在一般道路情境中表現良好，不代表它能安全應對罕見的危險互動。但若只靠大量實際測試來取得精確的風險估計，驗證時間與成本可能成為瓶頸。

NVIDIA 的 Halos SAFE 嘗試用模擬補足這個缺口：不只建立高風險場景，也協助開發者篩選值得檢視的事件，並利用統計方法估計策略表現。

🤔 **安全驗證需要的不只是更多模擬**

自駕車安全驗證必須涵蓋廣泛的駕駛情境，包括罕見但高風險的互動。模擬可以用於合成危險場景，也能在一般情境中大規模測試策略。

不過，要用模擬結果評估安全性，仍需解決三個問題：

- 危險場景是否足夠貼近真實互動？
- 大量模擬結果中，哪些行為需要優先審查？
- 如何根據模擬與其他測試資料，更精確地估計風險？

🧩 **三個元件分別處理場景、行為與統計**

Halos SAFE 是 NVIDIA 的安全評估框架，利用以模擬為基礎的 NCAP、DCAS 和 SOTIF 測試套件，協助加速自駕車驗證。框架包含三個元件：

1. **Halos Scenario Transfer**：將真實行車紀錄器影片中的危險互動，轉移到一般駕駛紀錄的神經重建場景。開發者可比較加入危險互動前後，策略的行為是否改變。此流程結合基於 Cosmos 3 的影片擴散模型（video diffusion model），以及編輯模擬資產的代理式工作流程。
2. **Halos Safety Reasoner**：使用視覺語言模型（vision-language model，VLM）分析模擬影片與紀錄，解釋可能不安全的行為，協助辨識險些碰撞、調查潛在誤報，並排列人工審查的優先順序。
3. **Halos Data Science**：結合待測策略的有限測量結果、其他策略或地區的既有結果，以及成本較低的模擬測量。此統計工作流程會考量不同資料來源之間的差異，以在相同測試預算下產生更精確的表現估計。

NVIDIA 表示，Scenario Transfer 流程將於近期釋出；這些元件也將整合至未來適用於 L2++、L3 和 L4 的安全認證 Halos SAFE 產品。

💡 **以切入車道場景比較策略反應**

NVIDIA 的教學以 Alpamayo 2 Edge 作為主要待測駕駛策略，並使用 AlpaSim 進行閉迴路模擬：策略接收觀測、選擇動作，再影響後續模擬時間步。模擬會產生執行紀錄、影片與指標，供後續分析。

範例的比較流程如下：

1. 在原始重建場景中執行策略，確認模擬完成並檢視影片。
2. 重播原始場景與已提供的危險變體，觀察其他車輛何時切入自車車道。
3. 只將原始場景替換成危險變體，重新執行同一策略。
4. 比較相同互動時間區間的影片和指標，檢查危險互動是否改變策略反應，或引入原場景中沒有的失敗情況。

Safety Reasoner 可進一步分析模擬過程，協助找出碰撞指標可能漏掉的風險行為，再由人員決定優先審查哪些事件。摘要未提供這組範例的具體測試結果，因此不能據此判定策略在切入情境中的安全表現。

🎯 **先比較場景差異，再決定審查重點**

想重現教學的工程師，需要先複製 `NVIDIA/halos-safe` 專案，設定本機路徑、安裝相依套件，並下載教學所需的 USDZ 場景資產。下載前須登入 Hugging Face，且具備資料集存取權限。

```bash
cp -n configs/paths/example.yaml configs/paths/local.yaml
# 編輯 local.yaml，設定所需路徑

./scripts/setup_env.py paths=local
uv run --script scripts/download_tutorial.py paths=local
```

接著可依教學先執行一般場景，再執行已提供的切入變體。這種比較方式的重點是控制場景差異，讓審查者能聚焦危險互動對策略行為的影響；最後再結合影片、指標與模型解釋，決定哪些事件需要人工調查。

🔗 **來源**
- 標題：How to Evaluate Autonomous Vehicle Behavior and Safety Performance with NVIDIA Halos SAFE
- 作者／機構：Sushant Veer／NVIDIA
- 連結：https://developer.nvidia.com/blog/how-to-evaluate-autonomous-vehicle-behavior-and-safety-performance-with-nvidia-halos-safe/

#AutonomousVehicles #SafetyValidation #Simulation #ScenarioGeneration #VideoDiffusion #VisionLanguageModel #RiskAssessment #ClosedLoopSimulation #NVIDIA #HalosSAFE
