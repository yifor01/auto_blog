---
title: Odyssey’s path to real-time world model inference on Amazon EC2 P6-B200
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/odysseys-path-to-real-time-world-model-inference-on-amazon-ec2-p6-b200/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:51:02.757831'
score: 85
---

📌 AWS：世界模型換 GPU 為何不夠快？

TL;DR：Odyssey 透過效能剖析與最佳化，將 B200 推論提升至 13.3 FPS。

🎣 把世界模型搬到規格更強的 GPU，不代表就能獲得規格表上的加速幅度。Odyssey 將模型從 NVIDIA H100 移到 B200 後，畫面生成速度只從 6.3 FPS 提升至 10.0 FPS，仍低於即時服務的 16 FPS 目標。

🤔 **即時互動需要低延遲，高畫質模型卻更耗算力**

機器人控制與生成式 AI 遊戲等互動應用，將低延遲視為產品需求。世界模型（world model）則會依據使用者或代理的動作，持續生成在物理與時間上保持一致的視覺體驗。

Odyssey 的 Odyssey-2 Max 每個生成步驟所需的浮點運算量，是前代 Odyssey-2 Pro 的 6 倍。H100 雖能讓前代模型符合即時服務水準協議（SLA），執行新模型時卻只有 6.3 FPS。

B200 的半精度稠密運算能力在規格上是 H100 的 2.3 倍，但直接移轉後僅達 10.0 FPS，約為 H100 基準的 1.6 倍。對即時生成服務而言，未發揮的效能也意味著每個生成影格的運算成本增加。

📊 **第一階段將 B200 從 10.0 提升至 13.3 FPS**

Odyssey 與 AWS Forward Deployed Engineering 團隊以兩階段方式處理這個落差。第一階段透過效能剖析（profiling），找出瓶頸並套用不依賴特定 GPU 的修正，以及針對 Blackwell 的最佳化。

| 執行條件 | 影格率 | 相對 H100 基準 |
|---|---:|---:|
| H100 | 6.3 FPS | 基準 |
| B200，直接移轉 | 10.0 FPS | 1.6 倍 |
| B200，第一階段最佳化後 | 13.3 FPS | 2.1 倍 |

第一階段維持原生半精度，端到端延遲降低 24.6%，但仍未達到 16 FPS 目標。後續 Odyssey 團隊採用最佳化的 MXFP8 核心來縮小剩餘差距，並稱對品質的影響很小。

🧩 **Attention 核心的表現取決於 CUDA 版本**

團隊剖析 Odyssey-2 Max 擴散模型（diffusion model）的去雜訊器，並比較 cuDNN 與 FA4 注意力（attention）核心。測試顯示，硬體與核心之外，軟體環境也會改變結果：

- 在 PyTorch 2.9.1、CUDA 12.9 環境中，FA4 在測試序列長度上的平均吞吐量比 cuDNN 低約 17%。
- 升級至 PyTorch 2.10.0、CUDA 13.0 後，FA4 在 Odyssey-2 Max 的資料形狀下比 cuDNN 快 3.8%，因此團隊改用 FA4。

文章認為差距縮小很可能與新版編譯工具鏈有關，但未將此原因視為已確認的結論。

💡 **縮小編譯區域，編譯時間從 466 秒降至 24 秒**

原始設定使用 Torch Compile 將完整去雜訊迴圈編譯為單一運算圖，編譯需時 466 秒。團隊調整模型實作，測試不同的區域編譯（regional compilation）範圍：

| 編譯範圍 | 編譯時間 |
|---|---:|
| 完整迴圈 | 466 秒 |
| 完整模型 | 191 秒 |
| DiT 區塊 | 24 秒 |

三種設定的執行時間相同。文章指出，在這個模型與 B200 的測試條件下，GPU 的計算工作足以掩蓋啟動額外區域的開銷。因此，縮小編譯範圍改善了開發迭代與冷啟動時間，卻沒有造成執行時間損失。

⚠️ **剖析資料本身也需要驗證**

團隊發現，PyTorch Perfetto 追蹤資料中，同一資料流的核心時間片有時會輕微重疊，導致 Perfetto UI 載入時丟棄資料、扭曲後續分析。作者懷疑這是 Kineto 或 CUPTI 的時間戳記產生的假象。

為處理問題，團隊撰寫自訂指令碼，以掃描線演算法（sweep-line algorithm）計算含重疊時間片的剖析統計資料。

🎯 **先量測瓶頸，再決定硬體與軟體調整**

這個案例顯示，GPU 升級應搭配實際工作負載的剖析與基準測試。工程團隊可以比較不同核心與相依套件版本，也可測試縮小編譯範圍是否能改善冷啟動，而不犧牲執行時間。

第一階段之後，GEMM 核心仍佔總核心時間的 47%，因此較低精度的矩陣乘法成為下一階段的重要候選方向。不過，文章中的編譯與核心測試結果都來自特定模型及硬體環境，不能直接推定其他工作負載會有相同收益。

🔗 **來源**
- 標題：Odyssey’s path to real-time world model inference on Amazon EC2 P6-B200
- 作者／機構：Fabian Güra、Jeff Hawke／Odyssey、AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/odysseys-path-to-real-time-world-model-inference-on-amazon-ec2-p6-b200/

#WorldModels #RealTimeInference #GenerativeAI #GPU #NVIDIA #AmazonEC2 #PyTorch #CUDA #Profiling #ModelOptimization
