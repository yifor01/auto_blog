---
title: Easing power grid congestion
source: Google DeepMind
url: https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:52:18.666188'
pinned: true
---

📌 Google DeepMind 毫秒緩解電網壅塞

TL;DR：兩款模型以毫秒級速度提出電網控制方案，加速壅塞分析。

電力供應足夠，不代表電能送得出去。當少數輸電線路接近負載上限，即使鄰近線路仍有餘裕，電網業者也可能得花錢調整發電排程。

Google DeepMind 提出 CANOS-PST 與 CANOS-Switch，嘗試利用既有設備重新分配電力流向，在避免昂貴發電調整的情況下緩解壅塞。

🤔 **瓶頸不只在發電量，也在輸電路徑**

輸電線路超過負載限制時會過熱，即使只有一條線路過載，也可能威脅整個電網的安全。業者通常透過降低瓶頸一側的發電量、提高另一側的發電量來處理，但這些調整往往成本高昂。

重新安排電力流向是另一種選擇。問題在於，調整單一設備就可能影響整個電網；傳統最佳化工具必須同時處理交流電的物理特性，以及大量可能的設備設定，因此計算可能過慢。

🧩 **兩款模型分別控制變壓器與變電所開關**

兩款模型都採用物理約束，結合圖神經網路（graph neural network）與內嵌的可微分潮流求解器（differentiable power flow solver），用來建模並預測電力在網路中的流動。

它們以電網的即時狀態為輸入，包括網路布局，以及特定位置的用電需求和發電量，再分別預測控制設定：

- **CANOS-PST**：調整移相變壓器（phase-shifting transformer, PST），控制各輸電線路上的電力流向。
- **CANOS-Switch**：決定變電所開關的開啟或關閉狀態，改變電網連接方式。

📊 **模擬中達到毫秒級求解，過載分別降低 31% 與 21%**

Google DeepMind 使用以真實美國輸電網為藍本的合成資料集，以及 ARPA-E Grid Optimization Competition 的資料進行測試。

| 模型與測試網路 | 線路過載降低 | 比較結果 |
|---|---:|---|
| CANOS-PST：超過千座變電所、數千條線路、29 個 PST | 31% | 與傳統最佳化工具相當，速度快 2 至 3 個數量級 |
| CANOS-Switch：類似規模網路、15 個開關 | 21% | 快速近似求解器為 10%，較慢的精確最佳化工具為 20%；速度提升幅度與前者相近 |

Google DeepMind 表示，在基於真實網路的模擬中，兩款模型都能在毫秒內找出電力路由方案。這有助於分析傳統最佳化工具因耗時而難以處理的大量情境。

⚠️ **從模擬走進控制室，仍須跨過驗證關卡**

目前兩款模型分別控制 PST 與開關，但實際控制室需要協調多種設備。Google DeepMind 指出，未來可將方法擴展到共同協調更多電網控制；部署前，也必須由領域專家進行嚴謹的離線測試，並與實際運轉情況比較。

🎯 **毫秒級求解可用於大量情境篩選**

對電網規劃者而言，這類工具的潛在價值不只在日常壅塞處理，也包括評估新太陽能或風力發電場提案：透過模擬 PST 與開關控制，檢查既有線路是否仍有可利用的容量。不過，現階段結果仍來自測試，不能直接等同於控制室中的實際表現。

🔗 **來源**
- 標題：Easing power grid congestion
- 作者／機構：The Energy Grids Team／Google DeepMind
- 連結：https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/

#GoogleDeepMind #MachineLearning #PowerGrid #GridCongestion #GraphNeuralNetworks #PowerFlow #GridOptimization #EnergyAI #CANOSPST #CANOSSwitch
