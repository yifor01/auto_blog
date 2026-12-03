---
title: Enable Reasoning-Based Robotic Navigation with NVIDIA Alpamayo
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:11:10.350176'
score: 96
---

📌 NVIDIA 將駕駛推理模型擴展至機器人導航

TL;DR：NVIDIA 提供機器人導航模型與微調配方，協助適配不同機體與場景。

🎣 駕駛模型能否用來指引人形機器人走路？關鍵不只是辨識環境，還要處理不同機體的攝影機視角、運動限制與導航任務。

NVIDIA 將 Alpamayo 從乘用車擴展到人形機器人、工業車輛、自主移動機器人（AMR）與四足機器人等機體。導航是其朝通用推理式自主系統邁出的第一步。

🧩 **從攝影機畫面與指令預測路徑點**

Alpamayo 2 Edge for robotics 是一個 20 億參數的推理式視覺語言動作模型（vision-language-action，VLA），建立在原始 Alpamayo 2 Edge 駕駛模型的架構上，結合 Cosmos 3 Edge 視覺語言骨幹與動作專家（action expert）。

模型以真實與合成導航資料訓練，支援室內、室外環境。它接收攝影機觀察與自然語言指令，預測由 x、y 位置和偏航角組成的路徑點，再交由相容的運動控制器執行。

機器人版本最多支援四個攝影機，涵蓋前、後、左、右視角；攝影機配置與觀察歷史可依目標機體調整。NVIDIA 表示，搭配 Alpamayo 2 Edge 既有的最佳化技術，模型可在 NVIDIA Jetson Thor 上即時推論。

🧩 **人形機器人以閉迴路持續更新路徑**

在人形機器人導航範例中，資料與控制流程如下：

1. 模型接收頭部攝影機的歷史影格，以及自然語言導航指令。
2. 模型預測八個未來路徑點，每個路徑點包含機器人座標系中的 x、y 位置與偏航角。
3. 獨立的全身控制器將路徑點轉換為協調的機器人動作。
4. 機器人移動後，模型接收更新的攝影機畫面，繼續預測下一組路徑點。

位置以公尺表示，偏航角以弧度表示；每次預測的輸出形狀為 8 × 3。這種閉迴路流程讓模型在執行過程中持續依新觀察更新預測。

📊 **基準測試涵蓋房間與物件目標導航**

NVIDIA 表示，Alpamayo 2 Edge for robotics 在房間到房間、跨房間，以及前往已見與未見物件類別的導航評估中，四項評估的成功率均居比較模型之首，同時也是比較中參數量最小的模型。

成功率代表成功完成的導航回合比例。不過，提供的素材未列出各模型的具體成功率，因此無法判斷領先幅度。

🧩 **以任務示範微調，適配不同機體**

NVIDIA 提供監督式微調（supervised fine-tuning，SFT）配方，使用任務示範調整路徑點預測，讓模型適應機器人的攝影機配置、動力特性與導航任務。

人形機器人範例先建立基準，再用室內導航示範微調，並在閉迴路模擬中比較微調前後的目標完成情況：

- **基準環境**：VLN-CE，要求代理在連續空間中遵循自然語言指令，抵達室內目標。
- **執行與模擬**：SONIC 全身控制器執行預測路徑點，MuJoCo 模擬人形機器人的物理運動。
- **範例資料**：1,992 個 Unitree G1 在 Matterport3D 場景行走的回合，以 LeRobot 資料集提供。每個回合包含指令、機器人與頭部攝影機姿態，以及未來八個路徑點；資料集不含影像。

素材介紹了比較流程，但未提供微調前後的目標完成率。

💡 **另一條配方用專家混合處理越野駕駛**

除了機器人導航微調，NVIDIA 也提供 Alpamayo 2 Edge 的專家混合（mixture-of-experts，MoE）訓練配方，透過學習式路由器整合專門的駕駛專家，以平衡不同駕駛領域的表現。

越野範例在 NVIDIA Isaac Sim 中探索駕駛模型後訓練前後的表現，並介紹路由器如何整合以 TartanDrive 微調的越野專家，再比較軌跡預測結果。素材未提供具體比較數據。

🎯 **實務上先建立閉迴路基準，再衡量微調價值**

對評估機器人導航的工程師而言，這套流程提供了一個明確切入點：先以目標機體的攝影機配置與控制器建立基準，再用任務示範微調，並比較閉迴路中的目標完成情況。

選用資料時也要注意，文中提供的人形機器人範例資料集不含影像；實際建置流程時，仍需依原始專案說明確認環境與資料準備方式。

🔗 **來源**
- 標題：Enable Reasoning-Based Robotic Navigation with NVIDIA Alpamayo
- 作者／機構：Thomas Tian／NVIDIA Developer
- 連結：https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/

#NVIDIA #Alpamayo #Robotics #RobotNavigation #VLA #EmbodiedAI #HumanoidRobotics #FineTuning #MixtureOfExperts #AutonomousDriving
