---
title: 'Ash: a leading Physical AI model built for the edge'
source: HuggingFace Blog
url: https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model
model: gpt-6.1-terra
generated_at: '2026-12-05T00:16:46.685616'
score: 87
---

📌 Ash 壓縮機器人模型，瞄準邊緣部署

TL;DR：Ash 將機器人模型縮小約六成，為邊緣部署提供新選擇。

🎣 機器人的控制系統可以在本機運作，但驅動它的 AI 模型不一定放得進同一臺電腦。若改用雲端，每次決策又得依賴可能延遲或中斷的網路連線。

Ash 嘗試從模型大小著手：壓縮既有的開源機器人模型，再針對原模型的弱點進行微調。

🤔 **機器人模型必須與控制系統共享運算資源**

視覺語言動作模型（Vision-Language-Action model，VLA）接收攝影機影像與文字指令，輸出機器人的動作。模型每執行一次，會產生一小段動作序列。

文章指出，機器人板載電腦還要處理移動、感知與能源管理。Physical Intelligence 的開源模型 π0.5 已發布的 checkpoint 有 36.2 億個參數，對嵌入式硬體而言，記憶體佔用與決策耗時都是部署考量。

🧩 **先壓縮、再以教師模型恢復行為**

Multiverse Computing 將 CompactifAI 技術套用到 π0.5，流程分成四步：

1. **分析**：以張量網路（tensor network）分析原模型，判斷各部分承載的行為，以及可縮減的程度。
2. **壓縮**：針對不同元件選用壓縮技術。
3. **恢復**：以完整尺寸模型作為教師，重新訓練壓縮模型，使其重現教師的行為。
4. **微調**：針對原模型的弱點選擇資料，進一步訓練壓縮模型。

Ash 有兩個版本：**Ash-Droid** 延續 π0.5 DROID 的通才定位，使用真實機器人資料；**Ash-Libero** 則延續 LIBERO 版本的專家定位，後者針對單一模擬桌面上的 40 項任務微調。

| 模型 | 參數量 | 權重檔大小 |
|---|---:|---:|
| 原始 π0.5 | 36.2 億 | 7.47 GB |
| Ash-Droid | 15.1 億 | 3.02 GB |
| Ash-Libero | 14.6 億 | 2.92 GB |

📊 **Ash-Droid 在兩項公開評測中高於原模型**

以下數據均來自文章作者自行執行的評測，指標為任務成功率：

| 評測 | 原始 π0.5 | Ash |
|---|---:|---:|
| MolmoSpaces | 20.5% | Ash-Droid：30.8% |
| RoboLab | 30.6% | Ash-Droid：41.8% |
| LIBERO-PRO | 53.7% | Ash-Libero：58.1% |

MolmoSpaces 在模擬住宅中測試機器手臂操作。Ash-Droid 未使用 MolmoSpaces 資料訓練，在九項任務中均高於原始 π0.5 DROID。不過，作者指出，**相較原模型的大部分提升來自訓練資料，而非壓縮本身**。

RoboLab 涵蓋 120 項模擬桌面操作任務。作者測得 Ash-Droid 的成功率為 41.8%，原始 π0.5 DROID 為 30.6%；Ash-Droid 也未使用 RoboLab 資料訓練。

💡 **縮小後可在 8 GB 邊緣電腦執行**

文章以 TensorRT 測量單次模型決策的延遲。在 Jetson Orin Nano Super 8 GB 上，Ash-Droid 與 Ash-Libero 分別為 230 毫秒與 221 毫秒；原始模型在全精度、使用標準 PyTorch 與 TensorRT 的測試條件下，因記憶體不足而無法執行。

在 NVIDIA H200 上，Ash-Droid 的延遲為 17.1 毫秒，原始 DROID 版本為 30.2 毫秒；峰值記憶體則分別為 3.6 GB 與 7.3 GB。

⚠️ **評測提升不能直接歸因於壓縮**

這些結果顯示壓縮後的模型在作者測試中較省資源，但任務成功率同時受到後續訓練資料影響。此外，MolmoSpaces 與 RoboLab 都是模擬評測；文章提供的數據不等同於實體機器人部署後的表現。

🎯 **先評估記憶體，再評估決策延遲**

對規劃邊緣部署的工程師而言，Ash 的流程提供了一個方向：壓縮既有模型、以教師模型恢復行為，再用針對性資料微調。選型時可分開檢查模型是否放得進目標硬體、單次決策耗時，以及目標任務的成功率。

🔗 **來源**
- 標題：Ash: a leading Physical AI model built for the edge
- 作者／機構：Multiverse Computing；刊於 Hugging Face Blog
- 連結：https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model

#PhysicalAI #Robotics #VLA #EdgeAI #ModelCompression #TensorNetworks #ModelDistillation #FineTuning #RobotLearning #EmbodiedAI
