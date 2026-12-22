---
title: '3FS: High Performance Distributed Filesystem'
source: Hacker News
url: https://github.com/deepseek-ai/3fs
evidence_grade: B
insights:
  facts: 大型叢集展示吞吐量，但不是直接對照測試 README 提供兩組正式環境觀測數據： - 訓練與評估儲存：240 個節點的 3FS 叢集，在後訓練與評估工作並行的一天內，平均讀取頻寬為
    0.96 TiB/s、峰值 4.67 TiB/s；平均寫入為 0.25 TiB/s、峰值 3.23 TiB/s。檢查點寫入期間，約每 20 分鐘出現一次約
    3 TiB/s、持續約 6 秒的寫入突波。每個儲存節點配有 20 顆 30.72 TB SSD 與兩張 400 Gbps RDMA 網卡。 - 推論 KVCache：專用
    300 節點 3FS 執行個體儲存約 100 PiB KVCache。在一天內，平均讀取頻寬為 6.3 TiB/s、峰值 10.
  validation: 建置前先確認指令集與資源需求 目標主機需具備 x86_64 的 SSE4.2、AVX2，或 ARM64 的 ARMv8-A 與 LSE。README
    建議使用專案提供的 Docker 建置環境；複製儲存庫後，可先初始化子模組並啟動容器： ```bash git submodule update --init
    --recursive docker build -f docker/Dockerfile.build-env -t 3fs-build-env:dev docker
    docker run --rm -it -v "$PWD":/workspace -w /workspace 3fs-build-env:dev bash
    ``` 完整建置若啟用測試並使用 8 個平行工作，README 建議預留約 32
  analysis: 直連與共享儲存值得評估，也帶來部署前提 如果團隊已有 SSD 與 RDMA 儲存環境，且需要跨節點讀取訓練資料或保存推論 KVCache，3FS
    的共享儲存與多種 I/O 介面值得納入評估。相較於原本以一般檔案存放 KVCache，vnext 的直連路徑提供了另一種整合方式；是否有實際收益，仍取決於工作負載與部署條件。
  limitations: 單次正式環境數據不能推定成本或效能優勢 素材沒有提供與 DRAM 快取、其他儲存方案，或 main 分支的直接比較，也沒有說明 EC
    對容量、效能或復原的影響。因此，不能僅憑上述觀測數據判定直連方案較快或較省成本。
title_zh: 3FS：以共享儲存支援訓練與推論
tldr: 3FS 結合 SSD、RDMA 與 KVCache 直連，為 AI 工作負載提供共享儲存。
evidence:
- claim: '- 訓練與評估儲存：240 個節點的 3FS 叢集，在後訓練與評估工作並行的一天內，平均讀取頻寬為 0.96 TiB/s、峰值 4.67 TiB/s；平均寫入為
    0.25 TiB/s、峰值 3.23 TiB/s。檢查點寫入期間，約每 20 分鐘出現一次約 3 TiB/s、持續約 6 秒的寫入突波。每個儲存節點配有 20
    顆 30.72 TB SSD 與兩張 400 Gbps RDMA 網卡。'
  excerpt: Aggregate read bandwidth averages 0.96 TiB/s and peaks at 4.67 TiB/s, while
    aggregate write bandwidth averages 0.25 TiB/s and peaks at 3.23 TiB/s; every 20
    minutes, write bandwidth bursts to around 3 TiB/s for about 6 seconds during checkpoint
    writes.
- claim: '- 推論 KVCache：專用 300 節點 3FS 執行個體儲存約 100 PiB KVCache。在一天內，平均讀取頻寬為 6.3 TiB/s、峰值
    10.8 TiB/s；平均寫入為 530 GiB/s、峰值 858 GiB/s，每個請求的讀取延遲中位數為 14.7 ms。README 另指出，完整一週內
    DeepSeek-V4-Flash 與 DeepSeek-V4-Pro 的平均快取命中率分別約為 95.0% 與 97.6%。'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-21T23:55:12.566632'
score: 87
---

📌 3FS：以共享儲存支援訓練與推論

TL;DR：3FS 結合 SSD、RDMA 與 KVCache 直連，為 AI 工作負載提供共享儲存。

AI 訓練與推論不只需要快速運算，也需要讓多個運算節點持續取得資料。但若資料存取必須考慮位置，分散式應用的開發就會更複雜。

3FS 嘗試用共享儲存層處理這個問題；其 vnext 分支還讓專用 KVCache 用戶端直接存取儲存服務。

🧩 **以解耦架構與強一致性提供共享儲存**

Fire-Flyer File System（3FS）是為 AI 訓練與推論設計的分散式檔案系統。README 指出，它結合大量 SSD 的吞吐量與儲存節點的 RDMA 網路頻寬，讓應用程式不必考慮資料所在位置即可存取儲存資源。

架構上的幾個重點包括：

- **強一致性**：使用 Chain Replication with Apportioned Queries（CRAQ），讓應用程式較容易推理資料狀態。
- **檔案介面**：中繼資料服務採無狀態設計，後端使用具交易能力的鍵值儲存，例如 FoundationDB。
- **多種 I/O 介面**：提供 FUSE、使用者空間環形 I/O（USRBIO），以及可不經 FUSE 掛載直接存取的原生檔案系統與 blob 用戶端。

README 列出的工作負載包括資料準備、訓練資料讀取、平行檢查點（checkpointing）與推論 KVCache。作者指出，跨運算節點隨機存取訓練樣本，可免除預先擷取或打亂資料集的需求；這項主張仍需依實際工作負載驗證。

🧩 **vnext 讓 KVCache 從檔案存取改為直連**

相較於 main 分支，vnext 新增抹除編碼（erasure coding，EC）支援，以及專用 KVCache 用戶端。

原本 KVCache 以一般檔案儲存；新用戶端則透過儲存服務的 chunk API 直接存取。KVCache 會保存先前 token 在解碼器層的 key 與 value 向量，以避免推論時重複計算。

README 將 3FS 定位為 DRAM 快取的替代方案，主張能提供高吞吐量與更大容量。不過，素材沒有提供新舊存取方式或 EC 的直接效能比較。

📊 **大型叢集展示吞吐量，但不是直接對照測試**

README 提供兩組正式環境觀測數據：

- **訓練與評估儲存**：240 個節點的 3FS 叢集，在後訓練與評估工作並行的一天內，平均讀取頻寬為 0.96 TiB/s、峰值 4.67 TiB/s；平均寫入為 0.25 TiB/s、峰值 3.23 TiB/s。檢查點寫入期間，約每 20 分鐘出現一次約 3 TiB/s、持續約 6 秒的寫入突波。每個儲存節點配有 20 顆 30.72 TB SSD 與兩張 400 Gbps RDMA 網卡。
- **推論 KVCache**：專用 300 節點 3FS 執行個體儲存約 100 PiB KVCache。在一天內，平均讀取頻寬為 6.3 TiB/s、峰值 10.8 TiB/s；平均寫入為 530 GiB/s、峰值 858 GiB/s，每個請求的讀取延遲中位數為 14.7 ms。README 另指出，完整一週內 DeepSeek-V4-Flash 與 DeepSeek-V4-Pro 的平均快取命中率分別約為 95.0% 與 97.6%。

這些數據由專案提供，素材未說明其對照基準，也未明確指出上述觀測使用哪個分支。

🎯 **建置前先確認指令集與資源需求**

目標主機需具備 x86_64 的 SSE4.2、AVX2，或 ARM64 的 ARMv8-A 與 LSE。README 建議使用專案提供的 Docker 建置環境；複製儲存庫後，可先初始化子模組並啟動容器：

```bash
git submodule update --init --recursive
docker build -f docker/Dockerfile.build-env -t 3fs-build-env:dev docker
docker run --rm -it -v "$PWD":/workspace -w /workspace 3fs-build-env:dev bash
```

完整建置若啟用測試並使用 8 個平行工作，README 建議預留約 32 GiB 記憶體與 60 GiB 可用磁碟空間。容器內建置的執行檔若要直接在主機執行，還需要相容的 glibc 與系統函式庫。

💡 **直連與共享儲存值得評估，也帶來部署前提**

如果團隊已有 SSD 與 RDMA 儲存環境，且需要跨節點讀取訓練資料或保存推論 KVCache，3FS 的共享儲存與多種 I/O 介面值得納入評估。相較於原本以一般檔案存放 KVCache，vnext 的直連路徑提供了另一種整合方式；是否有實際收益，仍取決於工作負載與部署條件。

⚠️ **單次正式環境數據不能推定成本或效能優勢**

素材沒有提供與 DRAM 快取、其他儲存方案，或 main 分支的直接比較，也沒有說明 EC 對容量、效能或復原的影響。因此，不能僅憑上述觀測數據判定直連方案較快或較省成本。

🎯 **建議以相同負載比較新舊 KVCache 路徑**

導入前可在可行範圍內比較 main 的一般檔案存取與 vnext 的 KVCache 直連，盡量控制硬體、資料量與請求負載，並記錄吞吐量、讀取延遲、快取命中率及資源成本。若同時評估 EC，建議另行控制設定，避免把不同變因的影響混在一起。

🔗 **來源**
- 標題：3FS: High Performance Distributed Filesystem
- 作者／機構：anigbrowl
- 連結：https://github.com/deepseek-ai/3fs

#3FS #DistributedFileSystem #AITraining #LLMInference #KVCache #RDMA #SSD #StorageArchitecture #ErasureCoding #HighPerformanceIO
