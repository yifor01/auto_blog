---
title: Open Source Volumetric Capture
source: Hacker News
url: https://ritmps.github.io/chumps/
model: gpt-6.1-terra
generated_at: '2026-12-05T23:23:15.783733'
score: 83
---

📌 開源人體體積捕捉一鍵處理

TL;DR：OpenVolCap 用自製相機與開源流程，協助擷取人體四維動作資料。

🎣 **自製相機也能串起體積捕捉流程**

想擷取人體動作，不一定要從封閉系統開始。OpenVolCap 是一套免費、開源的體積捕捉（volumetric capture）系統，搭配 Raspberry Pi 自製相機，提供資料擷取與處理流程。

🧩 **Chump 節點以 Raspberry Pi 為核心**

Chump 系統的相機節點使用 3D 列印外殼，內部容納 Raspberry Pi 5 與 PoE 擴充板（PoE HAT），並可更換不同配置的相機上蓋。

專案介紹將這套系統定位為簡易、價格可負擔的方案，支援「一鍵」擷取與資料處理。

🧩 **資料可處理為兩種格式，訓練方法可自選**

專案介紹的流程如下：

1. 使用 Chump 相機擷取人體四維動作資料。
2. 透過資料處理流程，轉換為 Postshot 或 Instant NGP 格式。
3. 使用選擇的光場最佳化（light field optimization）方法進行訓練，例如高斯潑濺（gaussian splatting）、神經輻射場（neural radiance fields），或其他體積渲染（volume rendering）技術。

🎯 **適合探索自建捕捉與渲染流程**

對想自行組裝捕捉設備、比較不同體積渲染方法的工程師來說，OpenVolCap 提供了一個開源起點。現有介紹未提供安裝指令、相機配置細節或擷取品質數據，實作前仍需查閱專案文件。

🔗 **來源**
- 標題：Open Source Volumetric Capture
- 作者／機構：bongoherbert
- 連結：https://ritmps.github.io/chumps/

#OpenVolCap #VolumetricCapture #OpenSource #RaspberryPi #GaussianSplatting #NeuralRadianceFields #VolumeRendering #LightFieldOptimization #HumanPerformanceCapture #3DPrinting
