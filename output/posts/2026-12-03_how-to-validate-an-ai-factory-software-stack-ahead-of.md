---
title: How to Validate an AI Factory Software Stack Ahead of Hardware Delivery
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/how-to-validate-an-ai-factory-software-stack-ahead-of-hardware-delivery/
model: gpt-6.1-terra
generated_at: '2026-12-03T19:15:19.836433'
score: 83
---

📌 NVIDIA Mokka：硬體到貨前驗證 GPU 軟體堆疊

TL;DR：Mokka 模擬 GPU 介面，讓團隊在硬體到貨前測試維運流程。

🎣 GPU 叢集尚未到貨，平臺團隊就得等著才能測試部署與故障處理嗎？

NVIDIA 的開源專案 Mokka 提供另一種做法：在 CPU 節點上模擬 GPU 基礎設施，讓 Kubernetes 軟體堆疊提前演練。搭配 NVIDIA DSX Air，團隊還能把測試擴展到模擬的網路與機櫃拓撲。

🤔 **GPU 可被辨識，不代表叢集已準備好**

AI 工廠投入運作前，平臺團隊需要驗證的不只是 GPU 是否啟動，還包括：

- GPU Operator 能否搭配指定的驅動程式版本與 GPU 設定檔安裝、驗證？
- 節點是否回報排程器所需的 NVLink 網域資訊？
- 發生 Xid 79 錯誤時，系統是否標記到正確節點上的正確 GPU？
- ResourceClaim 是否如預期配置及釋放資源？

這些問題通常要等實體硬體到貨後才能測試。Mokka 的目標，是讓其中部分軟體整合與維運驗證提前進行。

🧩 **模擬 GPU 介面，讓既有軟體不需修改**

Mokka 在一般 CPU 節點上模擬 GPU、SuperNIC 和交換器結構。它不是 GPU 模擬器：**不執行 CUDA kernel，也不搬移資料**，而是模擬 GPU 與上層軟體之間的介面。

它的節點代理程式會依 GPU 設定檔建立軟體所需的介面，包括：

- 以模擬的 `libnvidia-ml.so` 回應 NVML 呼叫。
- 建立呈現 GPU 的 PCI 樹狀結構與 sysfs 階層。
- 在 `/proc` 和 `/sys` 下提供驅動程式與核心模組狀態。
- 提供裝置節點、CDI 規格、NVLink、Fabric Manager、IMEX 和 InfiniBand 裝置等狀態。

因此，未修改的 `nvidia-smi` 能在 CPU 節點上回報模擬 GPU；NVIDIA device plugin、DRA driver、DCGM 和 GPU Operator 等元件，也能透過原本使用的檔案與函式庫互動。

🧩 **DSX Air 補上網路與機櫃拓撲**

單獨使用 Mokka，可以在筆記型電腦或 CI runner 上建立小型模擬 GPU 叢集。對於需要網路結構、較多主機或較完整拓撲的測試，DSX Air 則提供 AI 工廠環境模擬。

DSX Air 描述伺服器與交換器的對應關係；Mokka 則為各節點的 GPU 指派 NVLink 網域與 clique。當兩者描述相同的機櫃配置時，排程器便能看到相應的放置距離。

團隊也可以把拓撲和 GPU 設定檔寫入檔案，在破壞性測試前建立檢查點、共享模擬環境，或透過 API 將模擬流程納入 CI。

💡 **先演練故障，再修改正式環境**

Mokka 與 DSX Air 的組合可用於幾種具體測試：

- **故障處理**：將 GPU 設為 `lost`、`fallen_off_bus` 或 `ecc_uncorrectable`，並佇列化 Xid，驗證補救控制器是否正確封鎖節點、排空工作負載或發出通知。
- **變更驗證**：在管線中建立模擬叢集、安裝現有堆疊、套用政策或拓撲變更，再檢查錯誤偵測、資源配置與節點標籤。
- **規模與設計比較**：擴大模擬節點數，觀察各元件的規模限制；也可比較機櫃布局與 NVLink 網域邊界，了解排程放置及機櫃故障的影響。

⚠️ **介面測試不能取代實際 GPU 運算驗證**

Mokka 模擬的是上層軟體看到的狀態與介面，並不執行 CUDA kernel 或搬移資料。因此，這類測試適合提前驗證探索、排程、監控和故障處理流程，但不能據此確認實際 GPU 工作負載的執行情況。

🎯 **先在本機建立最小測試環境**

素材提供的起步方式是在本機 Kind 叢集安裝 Mokka。需要 Helm 3.8 以上版本、kubectl、Docker 和 Kind：

```bash
kind create cluster --name mokka

helm install nvml-mock \
  oci://ghcr.io/nvidia/k8s-test-infra/chart/nvml-mock \
  --namespace mokka --create-namespace
```

其他使用 systemd 執行 containerd 1.7 以上版本的叢集也可使用。若團隊已在維護 GPU 探索、排程或健康監控軟體，可以先從本機或 CI 的模擬測試著手，再視拓撲與網路驗證需求使用 DSX Air。

🔗 **來源**
- 標題：How to Validate an AI Factory Software Stack Ahead of Hardware Delivery
- 作者／機構：Usha Kodali／NVIDIA
- 連結：https://developer.nvidia.com/blog/how-to-validate-an-ai-factory-software-stack-ahead-of-hardware-delivery/

#NVIDIA #Mokka #DSXAir #Kubernetes #GPU #AIFactory #Simulation #NVLink #CI #InfrastructureTesting
