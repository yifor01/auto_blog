---
title: Run Any Inference Engine in Its Own Container with a More Modular Dynamo
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/
evidence_grade: B
insights:
  facts: 高並行測試多交付 20% token，完整條件未提供 NVIDIA 表示，在 NVIDIA GB200 NVL72 上進行的 AgentX benchmark
    中，高並行條件下 Sidecar 比 Dynamo 程式內後端多交付 20% token。提供的素材未列出具體並行數、測試時間或完整工作負載設定。
  analysis: 獨立升級的前提是介面與能力相容 如果團隊已建置並測試過相容的上游或修補版引擎映像檔，Sidecar 可讓團隊保留既有引擎啟動與服務流程，不必改用
    Dynamo 專屬的引擎進入點。Dynamo 與引擎也能分別升級，但前提是 gRPC 介面和所需能力仍相容。
  limitations: 「可接入」不等於任意引擎都能直接運行 素材提到 Dynamo 團隊與 vLLM、SGLang、NVIDIA TensorRT-LLM
    團隊合作公開 gRPC 介面，但沒有提供各引擎的完整相容條件。20% 的測試結果也不足以推論所有模型、硬體或並行程度都會得到相同收益。
  validation: 導入前以相同負載比較兩種部署 建議團隊使用相同模型、引擎映像檔、硬體與請求負載，比較程式內後端和 Sidecar 的 token 交付率，並分別觀察不同並行程度的結果。同時確認引擎的
    gRPC 介面及所需能力是否相容，再決定是否遷移。
title_zh: NVIDIA Dynamo 用 Sidecar 解耦推理引擎
tldr: Dynamo 新增 Sidecar 部署選項，讓相容引擎獨立運行並降低升級耦合。
evidence:
- claim: 📊 高並行測試多交付 20% token，完整條件未提供
  excerpt: In an AgentX benchmark, the sidecar helped deliver 20% more tokens than
    the in-process Dynamo at high concurrencies on NVIDIA GB200 NVL72.
- claim: NVIDIA 表示，在 NVIDIA GB200 NVL72 上進行的 AgentX benchmark 中，高並行條件下 Sidecar 比 Dynamo
    程式內後端多交付 20% token。提供的素材未列出具體並行數、測試時間或完整工作負載設定。
  excerpt: In an AgentX benchmark, the sidecar helped deliver 20% more tokens than
    the in-process Dynamo at high concurrencies on NVIDIA GB200 NVL72.
- claim: 素材提到 Dynamo 團隊與 vLLM、SGLang、NVIDIA TensorRT-LLM 團隊合作公開 gRPC 介面，但沒有提供各引擎的完整相容條件。20%
    的測試結果也不足以推論所有模型、硬體或並行程度都會得到相同收益。
  excerpt: In an AgentX benchmark, the sidecar helped deliver 20% more tokens than
    the in-process Dynamo at high concurrencies on NVIDIA GB200 NVL72.
model: gpt-6.1-terra
generated_at: '2026-12-18T21:30:09.551919'
score: 84
---

📌 NVIDIA Dynamo 用 Sidecar 解耦推理引擎

TL;DR：Dynamo 新增 Sidecar 部署選項，讓相容引擎獨立運行並降低升級耦合。

🎣 GPU 每秒能產生更多 token，不代表用戶端就能收到同樣幅度的效能提升。請求轉送與回應串流，也可能成為推理服務的瓶頸。

NVIDIA Dynamo 1.8.0 新增 Sidecar 部署選項，試圖同時處理引擎升級耦合與高並行串流的問題。

🤔 **程式內整合讓引擎升級必須配合 Worker**

原有的程式內（in-process）Python worker 會把推理引擎匯入為函式庫，直接呼叫引擎的生成 API。兩者之間的介面取決於引擎版本所暴露的類別與函式；NVIDIA 指出，這些介面經常變動，也不保證向後相容。

因此，引擎升級、自訂映像檔與相依套件變更，都需要配合 worker 調整。新增的 Sidecar 選項則讓相容引擎以未修改的形式運行在自己的容器中，透過公開、具語意化版本管理的 gRPC 介面與 Dynamo 溝通。

🧩 **Rust Sidecar 負責註冊、轉譯與串流**

在 Kubernetes 中，Sidecar 與主要應用容器位於同一個 pod，共享網路並可透過 localhost 通訊。Dynamo 的部署方式是讓推理引擎運行在主容器，旁邊的 Rust Sidecar 負責與 Dynamo 整合。

一筆請求的路徑如下：

1. **註冊服務**：Sidecar 連接引擎，讀取其模型與服務能力，再向 Dynamo Discovery 註冊 worker 端點和模型資訊。
2. **路由請求**：前端將提示詞轉為 token ID；路由器選定 worker 後，前端將 token ID 與生成設定送給對應的 Sidecar。
3. **呼叫引擎**：Sidecar 將 Dynamo 的內部請求格式轉為引擎原生的 gRPC 呼叫，由引擎依原有執行路徑生成 token。
4. **回傳結果**：引擎透過同一個 gRPC 呼叫串流 token，Sidecar 再將 token ID 轉送至 Dynamo 前端。

Sidecar 也會轉送 KV cache 事件，供路由器等元件使用。NVIDIA 表示，支援新引擎或框架時，需要在 Sidecar 加入對應 API 的轉譯。

🧩 **將轉送工作移出 Python 解譯器**

NVIDIA 指出，在原有程式內後端，Dynamo 的 Python 處理程序與引擎前端程序共用解譯器。高並行串流時，多個處理程序會受全域解譯器鎖（GIL）限制，即使其他 CPU 核心閒置，也可能在轉送 token 時互相競爭。

Rust Sidecar 將請求轉送與串流工作移至多執行緒 worker，讓不同核心可以處理不同請求。依文章說明，多程序處理、效能分析與垃圾回收調校也能減輕原有瓶頸，但會增加複雜度。

📊 **高並行測試多交付 20% token，完整條件未提供**

NVIDIA 表示，在 NVIDIA GB200 NVL72 上進行的 AgentX benchmark 中，高並行條件下 Sidecar 比 Dynamo 程式內後端多交付 20% token。提供的素材未列出具體並行數、測試時間或完整工作負載設定。

💡 **獨立升級的前提是介面與能力相容**

如果團隊已建置並測試過相容的上游或修補版引擎映像檔，Sidecar 可讓團隊保留既有引擎啟動與服務流程，不必改用 Dynamo 專屬的引擎進入點。Dynamo 與引擎也能分別升級，但前提是 gRPC 介面和所需能力仍相容。

⚠️ **「可接入」不等於任意引擎都能直接運行**

素材提到 Dynamo 團隊與 vLLM、SGLang、NVIDIA TensorRT-LLM 團隊合作公開 gRPC 介面，但沒有提供各引擎的完整相容條件。20% 的測試結果也不足以推論所有模型、硬體或並行程度都會得到相同收益。

🎯 **導入前以相同負載比較兩種部署**

建議團隊使用相同模型、引擎映像檔、硬體與請求負載，比較程式內後端和 Sidecar 的 token 交付率，並分別觀察不同並行程度的結果。同時確認引擎的 gRPC 介面及所需能力是否相容，再決定是否遷移。

🔗 **來源**
- 標題：Run Any Inference Engine in Its Own Container with a More Modular Dynamo
- 作者／機構：Alec Flowers／NVIDIA Developer
- 連結：https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/

#NVIDIA #Dynamo #Inference #Sidecar #Kubernetes #Rust #gRPC #LLMServing #TokenStreaming #AIInfrastructure
