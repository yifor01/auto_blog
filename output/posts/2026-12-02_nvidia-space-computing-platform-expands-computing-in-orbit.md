---
title: NVIDIA Space Computing Platform Expands Computing in Orbit and Accelerates
  Geospatial Agents
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/nvidia-space-computing-platform-expands-computing-in-orbit-and-accelerates-geospatial-agents/
model: gpt-6.1-terra
generated_at: '2026-12-02T14:56:26.729972'
score: 73
---

📌 NVIDIA 把 AI 運算推向軌道

TL;DR：NVIDIA 結合軌道運算與地理空間工具，加速衛星資料分析。

🎣 **衛星資料越收越多，運算不一定要留在地面**

衛星星系持續收集影像、雷達與其他感測器資料，但資料處理流程未必能跟上收集速度。NVIDIA 的構想是將部分運算移到軌道，讓大型模型推論更接近資料來源。

🤔 **從衛星觀測到分析結果，瓶頸不只有算力**

地理空間工作流程涉及多種感測器、檔案格式、座標系統、處理工具、基礎模型與資料庫。挑戰不只是加速單一環節，還包括讓 AI 代理具備足夠的地理空間知識，將這些工具串接起來。

NVIDIA Space Computing 是針對這類工作負載設計的全端加速運算平臺，其中包括兩個部分：

- **Kyber Galaxy**：為軌道資料中心設計的加速運算平臺。
- **GeoNeMo**：旨在讓 AI 代理成為地理空間專家的開放軟體工具套件。

🧩 **Kyber Galaxy 將機櫃級運算重新封裝為衛星系統**

NVIDIA 表示，Kyber Galaxy 旨在以適合太空使用的緊湊設計，將 Vera Rubin NVL72 與 NVL4 的運算能力帶到軌道。NVIDIA 負責提供加速運算系統，太空載具與發射合作夥伴則將其整合進衛星平臺，搭配電力、散熱、通訊及任務運作系統。

以 Vera Rubin NVL72 版本為例，其設計包括：

- 以無纜線的 NVLink 中板連接 18 個運算刀鋒模組與 9 個 NVLink 交換器刀鋒模組。
- 將 72 個 Rubin GPU、36 個 Vera CPU，以及 NVLink 交換器晶片與網路介面整合為單一系統。
- 目標是將質量與體積降至地面版 Vera Rubin NVL72 的三分之一，便於發射與整合。

太空環境也影響硬體選型。NVIDIA 描述的設計包括耐輻射元件、監控系統並觸發復原的硬體看門狗，以及降低真空環境污染風險的低放氣材料。

☀️ **電力與散熱設計依賴太陽能和輻射器**

NVIDIA 規劃讓 Kyber Galaxy 軌道資料中心使用太陽能陣列供電。部分客戶正在評估低地球軌道的晨昏太陽同步軌道，希望取得近乎連續的日照。

散熱則透過液冷迴路將刀鋒模組的廢熱送至衛星上的輻射器，再以紅外線輻射散熱至太空。這與地面資料中心使用冷水機、冷卻水塔或風扇的方式不同。

📊 **每顆衛星的推論效能宣稱最高達 3.6 exaflops**

NVIDIA 宣稱，採用 Vera Rubin NVL72 的 Kyber Galaxy，每顆衛星最高可提供 3.6 exaflops 的 NVFP4 推論效能，相當於一顆 NVIDIA H100 GPU 的 900 倍。這是廠商提出的最高效能數字，並非素材中呈現的實際工作負載測試結果。

NVIDIA 也指出，NVLink 的擴展頻寬可支援分離式服務、專家平行化與分散式 KV cache 等推論技術，讓模型執行分布在多顆 GPU 上。

💡 **衛星先做前處理，軌道資料中心共享大型模型運算**

NVIDIA 描述的衛星分析流程可分為：

1. 搭載 NVIDIA Jetson 的衛星對觀測資料進行前處理。
2. 衛星將相關觀測資料送至由 Kyber Galaxy 驅動的軌道資料中心。
3. 軌道資料中心作為多個衛星星系共享的基礎設施，執行大型模型推論、多感測器融合與地理空間 AI 工作。

在軟體端，Kyber Galaxy 計畫執行與其他 NVIDIA 系統相同的 CUDA 平臺，讓開發者能建立影像處理、偵測、分割及端到端 AI 代理工作流程，並部署至軌道或地面系統。

至於 GeoNeMo，NVIDIA 將其定位為地理空間 AI 與代理的開放工具套件。素材也指出，Planet Labs 正採用 GeoNeMo，協助使用者更快查詢地球表面的變化；但目前提供的內容沒有說明具體整合方式。

🎯 **實務啟示：先盤點資料與運算的分工**

對處理衛星資料的工程師而言，這套平臺提供了一個值得關注的分工方向：在衛星端先處理觀測資料，再將相關資料交給共享運算設施進行較大型的分析。若工作流程跨越衛星、軌道與地面系統，相同 CUDA 平臺的部署構想也有助於評估軟體如何跨環境使用。

不過，素材尚未提供 GeoNeMo 的安裝方式、程式碼範例或具體工具介面；Kyber Galaxy 的效能與部署描述也主要來自 NVIDIA，實際應用仍需進一步資料驗證。

🔗 **來源**
- 標題：NVIDIA Space Computing Platform Expands Computing in Orbit and Accelerates Geospatial Agents
- 作者／機構：May Casterline／NVIDIA
- 連結：https://developer.nvidia.com/blog/nvidia-space-computing-platform-expands-computing-in-orbit-and-accelerates-geospatial-agents/

#NVIDIA #SpaceComputing #GeospatialAI #AIAgents #SatelliteData #OrbitalDataCenters #KyberGalaxy #GeoNeMo #CUDA #AcceleratedComputing
