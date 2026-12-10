---
title: How Mazda and OpenAI are rethinking automotive design with Astra
source: OpenAI Blog
url: https://openai.com/index/mazda-openai-automotive-design-astra
model: gpt-6.1-terra
generated_at: '2026-12-10T07:02:22.687874'
pinned: true
---

📌 OpenAI 與 Mazda 用 AI 迭代車體設計

TL;DR：Astra 結合模擬與多代理協作，探索汽車設計最佳化，同時揭示局部改善的風險。

🎣 改善車頭氣流，整車阻力卻可能上升。

OpenAI 與 Mazda 的合作顯示，AI 能自主探索設計並執行模擬，但工程師仍需要檢查局部變更對整體系統的影響。

🧩 **從設計規範出發，讓 Astra 反覆修改吸能盒**

OpenAI 的前線部署工程師與 Mazda 的空氣力學、碰撞安全團隊合作，探索 AI 如何融入既有工具、工作流程與設計限制。

在碰撞安全案例中，團隊要設計保險桿後方的吸能盒（crash can）。它在碰撞時會潰縮以吸收能量；設計目標是在不超過指定峰值傳力的條件下，盡可能提高吸能量。

團隊先將 Mazda 的設計與模擬規範納入 Codex skills，接著由 Astra 自主執行：

1. 在 Siemens NX 中探索吸能盒的三維形狀。
2. 使用 HyperMesh 將數位模型劃分成較小的元素，也就是網格劃分（meshing）。
3. 執行碰撞模擬，分析零件如何潰縮。
4. 根據結果調整形狀，進入下一輪迭代。

經過數十次迭代後，OpenAI 表示，新設計在模擬中的吸能量接近矩形初始設計的兩倍，同時重量更輕、傳遞的峰值力相同。

📊 **車頭局部表現改善，整車阻力卻增加**

空氣力學團隊則從連接水箱護罩與引擎蓋的車頭面板著手。氣流流經車頭時可能脫離表面，產生紊流與能量損失，進而增加阻力。

Astra 自主調整面板形狀、執行 OpenFOAM 模擬，再分析氣流以決定下一輪修改。團隊以局部總壓損失作為氣流能量損失的指標：約 24 小時內，Astra 測試了數十種設計，找到的方案比量產面板的局部總壓損失低 12.8%。

但 Mazda 隨後使用 STAR-CCM+ 對整車氣流執行較高精度模擬，發現車頭的改善雖然仍在，**整車阻力反而增加**。工程師分析後指出，流過車頭的氣流保留了更多能量，繞過車身側面後干擾車尾尾流，增加的車尾阻力超過了車頭的收益。

🧩 **四組 AI 代理協作，將最佳化範圍擴大到整車**

為了考量多個零件之間的交互影響，團隊在 2017 年式 Mazda CX-5 上探索多代理協作。四組代理各自發展設計，每組由一個領導代理協調另外三個代理，分別探索車輛的不同區域。

各組可平行修改幾何形狀、執行模擬、檢查設計限制，並透過共享訊息板交流結果。其中一組提出延長後擾流板並重塑車尾角落，另一組則將這些變更結合自己的車頭與車輪設計。

代理比較不同擾流板後，選出較有潛力的方案進行較長時間的 OpenFOAM 模擬。模擬估計，該方案的阻力比原始 CX-5 設計低 9.3%。

💡 **替代模型用既有模擬資料加快候選設計評估**

當代理能更快產生設計，模擬時間便成為瓶頸。OpenAI 指出，高精度物理模擬可能需要數天到數週才能評估一個設計，因此團隊探索使用替代模型（surrogate model）近似模擬結果。

評估使用 DrivAerML 開源資料集，內含 500 種幾何形狀不同的參考車輛高精度流體模擬資料：

- **零樣本預測（zero-shot）**：Astra 未使用資料集的訓練範例，直接預測測試車輛表面的壓力與壁面剪應力，車輛阻力平均預測誤差為 5.7%。
- **建立替代模型**：使用 67 輛車的模擬資料訓練後，平均誤差降至 1.14%；使用 400 輛車的資料時降至 0.95%。

OpenAI 表示，後者的結果優於使用同一資料集訓練的專用 NVIDIA DoMINO 替代模型。

🎯 **先看局部指標，再用整體模擬驗證**

這次合作提供的實務教訓是：可以用 AI 加速探索候選設計，但局部指標改善不等於整體性能改善。對工程團隊而言，將設計規範與限制納入工作流程，並在局部篩選後驗證整體系統，與自動化產生設計同樣重要。

🔗 **來源**
- 標題：How Mazda and OpenAI are rethinking automotive design with Astra
- 作者／機構：OpenAI
- 連結：https://openai.com/index/mazda-openai-automotive-design-astra

#OpenAI #Mazda #Astra #AutomotiveDesign #Aerodynamics #CrashSafety #Simulation #AIAgents #SurrogateModel #EngineeringOptimization
