---
title: Using Lakebase to make Lakebase more reliable
source: Databricks
url: https://www.databricks.com/blog/using-lakebase-make-lakebase-more-reliable
evidence_grade: B
insights:
  facts: 目前揭露的是設計與目標，並非成效數據 Databricks 表示，SLAyer 目前用於 Databricks 與 Neon 上的 Lakebase
    Postgres，各自使用不同的資料來源與操作手冊。99.99% 是既有的連線可用性目標；素材未提供 SLAyer 導入後的可用性變化、調查時間或修復成功率。
  analysis: 要複製這個做法，先建立可追溯的調查基礎 若團隊已有可按端點檢視的遙測資料、案例記錄與工程師審查流程，這套設計可作為自動化調查的參考。代價是，團隊仍需維護假說檢查、操作手冊與審查機制，而不只是部署代理。
  limitations: 資料不足時，不能推論調查或修復一定可靠 素材未提供假說判斷的準確率、錯誤修復比例，也未完整說明五個代理各自的職責。因此，尚無法判斷這套方法相對人工調查能節省多少時間，或能否直接適用於其他服務。
  validation: 建議先比較同批事件的人工與代理調查 可選取同一批下降事件，讓人工流程與代理流程分別調查，控制可使用的資料範圍，再比較調查耗時、工程師駁回的發現，以及修復後同一可用性指標的變化。這是導入前的驗證建議，並非
    Databricks 已揭露的測試結果。
title_zh: Databricks 用代理調查可靠性
tldr: SLAyer 自動調查可用性下降，以可驗證假說與程式規則輔助修復。
evidence:
- claim: 建立 SLAyer 前，Databricks 已針對各端點定義連線可用性指標，以 99.99% 為目標，並在每週服務健康檢討中追蹤下降事件。團隊會將問題分派給負責團隊，修復上線後再查看同一指標。
  excerpt: Before we built the factory, we'd already defined per-endpoint connection
    availability indicators against our 99.99% target, put them on a dashboard, and
    wired dips into our weekly service health review.
- claim: Databricks 表示，SLAyer 目前用於 Databricks 與 Neon 上的 Lakebase Postgres，各自使用不同的資料來源與操作手冊。99.99%
    是既有的連線可用性目標；素材未提供 SLAyer 導入後的可用性變化、調查時間或修復成功率。
  excerpt: Before we built the factory, we'd already defined per-endpoint connection
    availability indicators against our 99.99% target, put them on a dashboard, and
    wired dips into our weekly service health review.
model: gpt-6.1-terra
generated_at: '2026-12-18T21:31:46.778792'
score: 80
---

📌 Databricks 用代理調查可靠性

TL;DR：SLAyer 自動調查可用性下降，以可驗證假說與程式規則輔助修復。

重大故障通常會觸發告警，但未達告警門檻的小型失敗，也可能累積成可靠性問題。Databricks 面臨的瓶頸是：即使有 AI 代理協助，每次調查仍得由工程師手動啟動，過去的發現也不會自動帶入下一次。

為此，Databricks 建立了 SLAyer，讓代理主動調查可用性下降事件，並在證據支持時提出經測試的修復。

🤔 **從每週人工調查，轉向持續累積的案例**

建立 SLAyer 前，Databricks 已針對各端點定義連線可用性指標，以 99.99% 為目標，並在每週服務健康檢討中追蹤下降事件。團隊會將問題分派給負責團隊，修復上線後再查看同一指標。

這個流程找出了原本被忽略的失敗，包括被算成使用者錯誤的系統故障，以及被區域平均值掩蓋的單一資料庫中斷。但找到事件後，工程師仍須手動提示代理進行調查。Databricks 也觀察到，代理可能抓住第一個錯誤就給出看似合理、實際經不起查驗的解釋。

SLAyer 的差異在於：它將每次可用性下降記錄成案例（case），讓調查證據、後續審查與修復結果能持續累積，而非留在單次代理工作階段中。

🧩 **以端點分鐘識別下降事件，避免重試扭曲計數**

SLAyer 不直接用失敗連線次數衡量停機：失去連線的用戶端可能重試多次，讓單一資料庫的問題被過度計算。另一方面，區域成功率又可能掩蓋個別資料庫的中斷。

Databricks 因此採用「不良端點分鐘」（bad endpoint-minute）：某個資料庫端點在一分鐘內至少發生一次系統錯誤，且沒有任何成功連線，就計為一個不良端點分鐘。同一端點在同一分鐘內，不論重試多少次都只計一次。

同一區域內聚集的不良端點分鐘構成一次可用性下降事件；一次事件可能有多個原因。

🧩 **代理提出假說，程式根據證據計算信心分數**

SLAyer 的調查流程由排程協調器、代理與 Python 命令列介面（CLI）共同執行：

1. 每小時讀取 Lakehouse 中已穩定的遙測資料，也就是資料列已停止到達的資料，並在 Lakebase Postgres 建立案例。
2. 協調器將案例交給調查代理；CLI 記錄查詢、預測與結果。
3. 代理提出可受檢驗的假說，並尋找可能推翻它的反例。
4. 程式排除預測失敗的假說，再依據檢查結果、未解決的反對意見，以及是否尋找過反例，計算其餘假說的信心分數。
5. 當證據支持修復時，系統可提出經測試的拉取請求（pull request，PR），由工程師審查。

例如，若假說認為運算資源啟動緩慢是因為預備容量不足，就應檢查請求是否超過可供容量，並隨後等待機器。相同區域與時間範圍內成功啟動的請求可作為對照：如果它們要求相同容量卻正常啟動，原假說就可能錯誤或不完整。

這也說明為何時間重疊不足以證明因果：某個事故與下降事件同時發生，不代表它影響了事件中的所有端點。

🧩 **案例留在資料庫，重複問題可走捷徑**

Databricks 將持久狀態存入 Postgres，代理只能透過會驗證寫入內容的 CLI 修改狀態。CLI 每次執行命令時都從資料庫重建狀態視圖；若工作程序中斷，下一次每小時排程可重新接手工作，而不遺失既有歷史。工程師則透過建置於同一資料庫上的審查應用程式查看結果。

案例也能改善後續調查。若至少三個案例歸於同一根因，且沒有審查者駁回，名為 Librarian 的代理會將該原因整理成特徵規則（signature），包含程式檢查條件及最多六項有證據支持的檢查：

- 新事件通過所有檢查時，直接交給工程師審查。
- 任一檢查失敗時，進入完整調查。
- 已標記修復的問題再次出現時，案例會移至佇列前端。

📊 **目前揭露的是設計與目標，並非成效數據**

Databricks 表示，SLAyer 目前用於 Databricks 與 Neon 上的 Lakebase Postgres，各自使用不同的資料來源與操作手冊。99.99% 是既有的連線可用性目標；素材未提供 SLAyer 導入後的可用性變化、調查時間或修復成功率。

💡 **要複製這個做法，先建立可追溯的調查基礎**

若團隊已有可按端點檢視的遙測資料、案例記錄與工程師審查流程，這套設計可作為自動化調查的參考。代價是，團隊仍需維護假說檢查、操作手冊與審查機制，而不只是部署代理。

⚠️ **資料不足時，不能推論調查或修復一定可靠**

素材未提供假說判斷的準確率、錯誤修復比例，也未完整說明五個代理各自的職責。因此，尚無法判斷這套方法相對人工調查能節省多少時間，或能否直接適用於其他服務。

🎯 **建議先比較同批事件的人工與代理調查**

可選取同一批下降事件，讓人工流程與代理流程分別調查，控制可使用的資料範圍，再比較調查耗時、工程師駁回的發現，以及修復後同一可用性指標的變化。這是導入前的驗證建議，並非 Databricks 已揭露的測試結果。

🔗 **來源**
- 標題：Using Lakebase to make Lakebase more reliable
- 作者／機構：Databricks
- 連結：https://www.databricks.com/blog/using-lakebase-make-lakebase-more-reliable

#Databricks #Lakebase #AIAgents #Reliability #Postgres #Observability #IncidentInvestigation #HypothesisTesting #Automation #SoftwareEngineering
