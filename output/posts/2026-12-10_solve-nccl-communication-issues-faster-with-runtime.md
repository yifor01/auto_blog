---
title: Solve NCCL Communication Issues Faster with Runtime Diagnostics
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:09:09.816492'
score: 80
---

📌 NVIDIA 用 NCCL 執行期診斷定位通訊問題

TL;DR：NCCL 診斷工具協助工程師找出節點、網路與設定異常。

🎣 **NCCL 報錯，根因不一定在 NCCL**

分散式訓練發生通訊錯誤時，錯誤訊息常出現在 NVIDIA Collective Communications Library（NCCL）這一層。但問題可能來自下層的 GPU、網路或服務，也可能來自上層應用程式。

真正耗時的往往不是修復，而是找出哪個節點出了問題，以及背後的原因。

🤔 **通訊堆疊的上下層都可能出問題**

NCCL 為 NVIDIA GPU 與網路提供多 GPU、多節點通訊原語，會連接所有 GPU，並對整個運算互連環境施加負載。

素材列出的潛在原因涵蓋：

- **NCCL 下層**：NVLink 中斷、網路通訊問題，或缺少 Fabric Manager 服務。
- **NCCL 上層**：資料載入器卡在訓練資料下載、共用檔案系統導致容器啟動瓶頸，或應用程式錯誤使部分 rank 未加入 NCCL 集體通訊 API。

NCCL 執行期診斷的目的，是協助在問題影響訓練工作前，定位常見異常。

🧩 **主動診斷測硬體，RAS 診斷比對節點差異**

診斷框架分成兩類，選擇取決於工作狀態與排查問題：

| 類型 | 執行方式 | 適合情境 |
|---|---|---|
| 主動診斷（Active diagnostics） | 通訊器初始化期間同步執行 | 懷疑特定節點，願意在初始化時花幾秒測試硬體 |
| RAS 診斷（RAS diagnostics） | 在 RAS 子系統內非同步執行 | 工作已在執行，或需要找出哪個節點與其他節點不同 |

啟用主動診斷：

```bash
NCCL_RUN_DIAGNOSTICS=1
```

主動診斷在一般 NCCL 通訊流量開始前執行，因此回報的失敗通常指向系統本身，例如 GPU、互連、驅動程式或設定，而非應用程式。

RAS 診斷則跨 rank 比對硬體清單與設定，不經過工作的資料路徑。可以設定環境變數啟用：

```bash
NCCL_RUN_RAS_DIAGNOSTICS=1
```

也可以對執行中的工作按需查詢：

```bash
ncclras -D
```

兩類診斷均已內建，不需要額外相依套件；結果僅供參考，不會因為偵測到異常而中止通訊器初始化。輸出中的 `[OK]` 表示檢查未發現問題，`[INFO]` 則表示有值得進一步檢查的狀況。

💡 **NCCL 2.32 增加頻寬與跨節點一致性檢查**

NCCL 2.31 已提供診斷框架，以及本文範例使用的檢查。2.32 則進一步加入：

- **網路頻寬驗證**：主動診斷使用 `ib_write_bw`，涵蓋同 NIC 與跨 NIC 路徑，並在支援時使用主記憶體與 GPU 記憶體。
- **PCIe 設定檢查**：涵蓋 ACS、ATS 與 IOMMU。這些設定關係到 GPUDirect RDMA 的最佳效能。
- **錯誤資訊收集**：收集 GPU Xid 與 NVSwitch SXid，標示所屬主機及預先定義的處理類別；此功能需要核心日誌的特權存取權限。
- **跨 rank 一致性檢查**：比對 NVIDIA 驅動程式版本，以及 NVLink 連線數量與速度。
- **傳輸路徑偵測**：回報 GPU 之間實際使用的 NVLink、PCIe、晶片間或網路路徑，以及使用各路徑的 rank，有助於發現節點悄悄從 NVLink 退回 PCIe 的情況。

📊 **範例：從頻寬離群值找到忙碌的 NIC**

NVIDIA 的範例描述一個雙節點工作：工作能成功執行，`ibstat` 也顯示連線正常且速率符合預期，但集體通訊速度明顯低於相同程式碼在其他節點組合上的表現。

範例先以 `ib_write_bw` 在一個 NIC 上製造競爭流量，再啟用主動診斷執行工作。頻寬檢查會在相鄰節點的選定 rank 配對之間傳輸資料，每個 rank 最多測試兩個 peer，並回報與中位數相差超過 30% 的 rank。

輸出顯示，8 個 rank 的同 NIC 頻寬最小值、中位數與最大值分別為 136.1、440.0、440.4 Gbit/s。其中 rank 1 為 136.1 Gbit/s，與中位數相差超過 30%，因此被標記為 `[INFO]`。

這個結果提供了進一步排查的方向，但 `[INFO]` 本身不代表已經確認根因。

🎯 **先選診斷模式，再追查異常 rank**

如果工作尚未開始且懷疑硬體或網路，啟用主動診斷可在初始化時測試；如果工作已在執行，或問題是「哪個節點與其他節點不同」，可先用 RAS 診斷比對。

收到 `[INFO]` 後，再根據輸出中的 rank、節點或設定追查。診斷不會替工作中止執行，但回報的狀況可能預示後續卡住、資料毀損或集體通訊失敗。

🔗 **來源**
- 標題：Solve NCCL Communication Issues Faster with Runtime Diagnostics
- 作者／機構：Stephen Sachs／NVIDIA Developer
- 連結：https://developer.nvidia.com/blog/solve-nccl-communication-issues-faster-with-runtime-diagnostics/

#NCCL #NVIDIA #RuntimeDiagnostics #DistributedTraining #MultiGPU #RAS #NetworkDiagnostics #NVLink #PCIe #GPUDirectRDMA
