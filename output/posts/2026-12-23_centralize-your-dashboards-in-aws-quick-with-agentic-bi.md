---
title: Centralize your dashboards in AWS Quick with agentic BI migration
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/centralize-your-dashboards-in-aws-quick-with-agentic-bi-migration/
evidence_grade: B
insights:
  limitations: 來源檔案只提供設計，資料與權限須另行準備 BI migration 每次遷移一個儀表板，且只讀取來源檔案中的儀表板設計；它不會載入 Tableau
    擷取資料或 Power BI 資料模型中的資料。新分析使用的是團隊事先建立並選定的 Quick 資料集。 此外，分享設定、權限和排程不會從來源系統帶入，必須在
    Quick 重新設定。若原儀表板依使用者或區域限制資料，發布前還要確認資料集已設定資料列層級安全性（row-level security，RLS）。 自動建置不代表結果與來源完全一致
    素材未提供各類圖表、計算或複雜儀表板的遷移成功率，也未量化人工修正的工作量。尤其被標為「近似處理」的項目，是否符合業務需求，仍需要團隊自行確認。
  facts: AWS 描述了遷移流程，未提供成效數據 AWS 指出，使用程式化或代理式工具遷移，比手動逐項重建更快；但提供的素材沒有列出遷移時間、成功率、比較基準或測試條件。文中建議以
    10 到 15 個具代表性的儀表板試行，以評估完整遷移規模；這是建議規模，並非實驗結果。
  analysis: 適合先處理共用資料集的儀表板 如果多個儀表板使用相同資料集，團隊可依 AWS 建議先準備一次資料，再逐一遷移，並用報告追蹤進度。這可能減少重複準備資料與逐項建置的工作，但團隊仍須投入時間檢查近似處理項目、補齊未遷移內容及重新設定權限。
  validation: 先用單一儀表板比較，再擴大試行 建議選一個已有可用 Quick 資料集的儀表板，分別記錄手動重建與 BI migration 所需的建置及修正時間，並比較圖表、計算結果、篩選條件與權限設定。若結果符合需求，再擴展至具代表性的試行集合；這是驗證建議，並非來源已完成的測試。
title_zh: AWS Quick 代理式儀表板遷移
tldr: AWS Quick 以對話重建 BI 儀表板，減少逐項手動搬移。
model: gpt-6.1-terra
generated_at: '2026-12-23T22:13:11.650209'
score: 68
---

📌 AWS Quick 代理式儀表板遷移

TL;DR：AWS Quick 以對話重建 BI 儀表板，減少逐項手動搬移。

🎣 搬移 BI 服務時，資料準備好了，不代表使用者能立刻看到熟悉的儀表板。圖表、計算欄位和篩選條件若要逐一重建，待遷移的儀表板越多，工作量也越大。

AWS 在 Quick chat 加入 BI migration 功能，讓團隊上傳 Tableau 或 Power BI 檔案，以自然語言啟動遷移；代理程式會提出計畫，經使用者核准後重建分析，並回報尚待處理的項目。

🧩 **先準備資料集，再讓代理程式重建分析**

與分析師手動重建每個圖表、計算欄位和篩選條件不同，BI migration 會讀取來源檔案中的儀表板設計，並檢查所選資料集是否符合儀表板使用的欄位。流程如下：

1. 在 Quick 中先建立資料集，資料可來自檔案或已連接的來源。
2. 在 Quick chat 上傳 Tableau 或 Power BI 檔案，並要求遷移；也可附上原始儀表板的截圖作為視覺參考。
3. 檢查資料集比對結果與遷移計畫，核准後才開始建置。
4. Quick 建立 Quick Sight 分析，依計畫檢查結果並修正不符項目。
5. 檢閱遷移報告與分析，滿意後發布成可分享的儀表板。

來源指出，重建範圍包括工作表、圖表、版面、色彩、字型、計算欄位、篩選條件和參數，也涵蓋 Tableau 的細節層級運算式（level of detail expressions，LOD）與資料表計算，以及 Power BI 的 Data Analysis Expressions（DAX）量值。

遷移報告會將各項目標為**已遷移、近似處理或未遷移**，並附上原因。因此，完成建置不等於所有內容都已原樣重現。

⚠️ **來源檔案只提供設計，資料與權限須另行準備**

BI migration 每次遷移一個儀表板，且只讀取來源檔案中的儀表板設計；它不會載入 Tableau 擷取資料或 Power BI 資料模型中的資料。新分析使用的是團隊事先建立並選定的 Quick 資料集。

此外，分享設定、權限和排程不會從來源系統帶入，必須在 Quick 重新設定。若原儀表板依使用者或區域限制資料，發布前還要確認資料集已設定資料列層級安全性（row-level security，RLS）。

📊 **AWS 描述了遷移流程，未提供成效數據**

AWS 指出，使用程式化或代理式工具遷移，比手動逐項重建更快；但提供的素材沒有列出遷移時間、成功率、比較基準或測試條件。文中建議以 10 到 15 個具代表性的儀表板試行，以評估完整遷移規模；這是建議規模，並非實驗結果。

💡 **適合先處理共用資料集的儀表板**

如果多個儀表板使用相同資料集，團隊可依 AWS 建議先準備一次資料，再逐一遷移，並用報告追蹤進度。這可能減少重複準備資料與逐項建置的工作，但團隊仍須投入時間檢查近似處理項目、補齊未遷移內容及重新設定權限。

⚠️ **自動建置不代表結果與來源完全一致**

素材未提供各類圖表、計算或複雜儀表板的遷移成功率，也未量化人工修正的工作量。尤其被標為「近似處理」的項目，是否符合業務需求，仍需要團隊自行確認。

🎯 **先用單一儀表板比較，再擴大試行**

建議選一個已有可用 Quick 資料集的儀表板，分別記錄手動重建與 BI migration 所需的建置及修正時間，並比較圖表、計算結果、篩選條件與權限設定。若結果符合需求，再擴展至具代表性的試行集合；這是驗證建議，並非來源已完成的測試。

🔗 **來源**
- 標題：Centralize your dashboards in AWS Quick with agentic BI migration
- 作者／機構：Kevin Page／AWS ML
- 連結：https://aws.amazon.com/blogs/machine-learning/centralize-your-dashboards-in-aws-quick-with-agentic-bi-migration/

#AWSQuick #QuickSight #BusinessIntelligence #DashboardMigration #AgenticAI #Tableau #PowerBI #DataAnalytics #DataGovernance #DataVisualization
