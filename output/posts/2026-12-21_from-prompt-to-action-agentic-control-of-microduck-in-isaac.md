---
title: 'From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson
  Orin Nano'
source: HuggingFace Blog
url: https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck
evidence_grade: B
insights:
  validation: 先以瀏覽器手動操作，再接上代理程式 依教學所述，準備環境需要一臺支援 NVIDIA GPU 與 Docker 的 Linux 工作站，以及安裝受支援
    JetPack SDK 的 Jetson Orin Nano Super Developer Kit。兩臺設備須使用相同的專案版本，且工作站要能透過 SSH
    連接 Jetson。 工作站設定完成後，可從專案根目錄啟動 Pollen 的瀏覽器操作介面： ```bash .venv/bin/python sim/launch.py
    --gui ``` 首次執行會在工作站上以 Docker 建置控制器與瀏覽器操作介面。移除 `--gui` 後，Isaac Sim 會在背景執行，仍可透過瀏覽器操作。
  facts: 來源展示可重設的模擬場景，未提供效能數據 原文展示 Microduck 在模擬辦公室咖啡區中移動，並描述可重設場景、反覆測試不同條件。提供的內容沒有列出任務成功率、延遲或與其他方法比較的數據。
  analysis: 共用介面有助於保留應用流程 如果團隊需要先在模擬中開發，再規劃實體部署，共用 API 可作為銜接應用程式的基礎。同時，HIL 讓代理程式和控制器在目標
    Jetson 硬體上執行，但也需要額外的 GPU 工作站與跨設備設定。
  limitations: 共用介面不等於已驗證實機表現 原文描述實體部署的規劃方式：應用程式將透過共用的 WebRTC 介面、移動指令與感測器訊息，連接 Microduck
    的網路位址及機載服務。提供的內容沒有實體部署測試結果，因此不能據此判定模擬表現會直接轉移到實機。
title_zh: 微鴨機器人以共用介面連接模擬與實機
tldr: Microduck 共用模擬與實機 API，讓開發者在目標硬體上測試代理程式。
evidence:
- claim: 2. Jetson 上的 Hermes 代理程式使用 NVIDIA Nemotron 3.5 Bolt E2B 2GB 理解語言、選擇工具並產生回應。
  excerpt: The application uses NVIDIA Nemotron 3.5 Bolt E2B 2GB for language understanding,
    tool selection, and Microduck responses.
model: gpt-6.1-terra
generated_at: '2026-12-21T23:56:14.815210'
score: 86
---

📌 微鴨機器人以共用介面連接模擬與實機

TL;DR：Microduck 共用模擬與實機 API，讓開發者在目標硬體上測試代理程式。

🎣 機器人代理程式能在模擬中移動，不代表它已經在目標硬體上運作。這篇教學把代理程式和控制器放到 Jetson Orin Nano，再由另一臺工作站模擬機器人，讓開發者能在重複的場景中測試整套應用。

🤔 **同一套應用介面連接模擬與實體機器人**

NVIDIA Isaac Sim 現在支援 Microduck 的原生 API。開發者可以透過相同介面發送移動指令，並接收攝影機影像、感測器讀數和機器人狀態。

這篇教學展示的方式，不只是讓代理程式在模擬環境中執行，而是採用**硬體迴圈（hardware-in-the-loop，HIL）**：

- Jetson Orin Nano 執行代理應用程式與 Pollen 機器人控制軟體。
- 配備 GPU 的工作站執行 Isaac Sim，模擬 Microduck 及其環境。
- Isaac Sim 代替實體機器人，提供模擬的身體、致動器與感測器資料。

相較於教學中以瀏覽器手動操作的方式，代理應用程式則接收文字要求與攝影機觀察結果，選擇工具來控制機器人。

🧩 **從文字要求到步行回饋，分工跨越兩臺設備**

教學描述的流程可整理為：

1. 使用者透過聊天介面提出要求，例如請 Microduck 走向藍球。
2. Jetson 上的 Hermes 代理程式使用 NVIDIA Nemotron 3.5 Bolt E2B 2GB 理解語言、選擇工具並產生回應。
3. 視覺語言模型（vision-language model，VLM）NVIDIA Cosmos 3 Edge 分析攝影機影片，辨識物件並提供視覺脈絡。兩個模型都在 Jetson 本機執行。
4. Jetson 上 Pollen 的控制器 robotd 執行步行策略，向 Isaac Sim 傳送關節目標。
5. Isaac Sim 推進模擬並回傳關節位置與慣性測量單元（IMU）讀數，控制器再依回饋計算下一組目標。

模擬環境使用 Newton Physics Engine 模擬關節運動及腳與地面的接觸。鴨子頭部的虛擬攝影機會隨視角移動；模擬的飛行時間（time-of-flight）感測器則以 8×8 網格測量場景幾何，協助策略估計與物體的距離。

應用程式透過 WebRTC 連接 Pollen 控制器，Pollen 服務與 Isaac Sim 則透過 TCP 交換指令和感測器資料。

🎯 **先以瀏覽器手動操作，再接上代理程式**

依教學所述，準備環境需要一臺支援 NVIDIA GPU 與 Docker 的 Linux 工作站，以及安裝受支援 JetPack SDK 的 Jetson Orin Nano Super Developer Kit。兩臺設備須使用相同的專案版本，且工作站要能透過 SSH 連接 Jetson。

工作站設定完成後，可從專案根目錄啟動 Pollen 的瀏覽器操作介面：

```bash
.venv/bin/python sim/launch.py --gui
```

首次執行會在工作站上以 Docker 建置控制器與瀏覽器操作介面。移除 `--gui` 後，Isaac Sim 會在背景執行，仍可透過瀏覽器操作。

📊 **來源展示可重設的模擬場景，未提供效能數據**

原文展示 Microduck 在模擬辦公室咖啡區中移動，並描述可重設場景、反覆測試不同條件。提供的內容沒有列出任務成功率、延遲或與其他方法比較的數據。

💡 **共用介面有助於保留應用流程**

如果團隊需要先在模擬中開發，再規劃實體部署，共用 API 可作為銜接應用程式的基礎。同時，HIL 讓代理程式和控制器在目標 Jetson 硬體上執行，但也需要額外的 GPU 工作站與跨設備設定。

⚠️ **共用介面不等於已驗證實機表現**

原文描述實體部署的規劃方式：應用程式將透過共用的 WebRTC 介面、移動指令與感測器訊息，連接 Microduck 的網路位址及機載服務。提供的內容沒有實體部署測試結果，因此不能據此判定模擬表現會直接轉移到實機。

🎯 **建議先比較相同任務，再評估部署**

實務上可先固定指令、目標物與起始位置，在模擬場景重複測試，記錄任務是否完成及完成時間；若有實體設備，再以相同任務比較結果。這是建議的驗證方式，並非原文已完成的測試。

🔗 **來源**
- 標題：From Prompt to Action: Agentic Control of Microduck in Isaac Sim and Jetson Orin Nano
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/nvidia/from-prompt-to-action-agentic-control-of-microduck

#Robotics #Microduck #IsaacSim #JetsonOrinNano #RobotSimulation #HardwareInTheLoop #AIAgents #VisionLanguageModels #RobotControl #NVIDIA
