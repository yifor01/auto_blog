---
title: How we manage the lifecycle of ZDR prompts
source: Together AI
url: https://www.together.ai/blog/zero-data-retention
evidence_grade: B
insights:
  facts: 來源明列保留時間，但未提供效能數據 Together AI 指出，模型 ID、時間戳記與請求 ID 等用量資料不屬於 ZDR 範圍。批次作業上傳的檔案保留
    7 天，除非提前刪除；Playground 上傳的檔案保留 24 小時。素材未提供快取對延遲的改善數據，也沒有與其他服務的比較結果。
  analysis: 與只看提示文字相比，還要盤點衍生資料 若團隊會在識別欄位填入敏感內容，或依賴前綴快取，評估資料保留時就不宜只看提示與回應文字。Together
    AI 將這些欄位與內容衍生值納入 ZDR，同時允許 KV 快取依 TTL 存續；是否符合團隊需求，取決於可接受的資料生命週期。
  limitations: ZDR 不涵蓋所有上傳資料與第三方模型 帳號、組織、計費及用量資料，以及為提供服務而需保留的檔案，例如微調（fine-tuning）檔案，遵循其他規則。第三方代管的
    Passthrough 模型提示資料也不在 ZDR 範圍內；Together AI 表示，啟用 ZDR 時會自動停用這類模型的存取。 素材未提供獨立稽核結果，也未說明各模型實際使用的快取
    TTL；不能僅憑這份說明判定特定部署符合所有資料處理要求。
  validation: 建議先驗證設定，再比較快取取捨 建議管理員先確認組織的 Prompt Storage 設定，並盤點批次、Playground 與微調等使用流程。若要評估快取，建議使用非敏感測試資料，在相同模型與請求條件下比較適用的快取設定，以回應延遲及團隊允許的保留時間作為決策指標；內部刪除機制仍需依供應商提供的證據確認。
title_zh: Together AI 如何管理零保留提示資料
tldr: Together AI 預設啟用 ZDR，但 KV 快取仍可能保留最長 24 小時。
model: gpt-6.1-terra
generated_at: '2026-12-22T00:01:11.579340'
score: 75
---

📌 Together AI 如何管理零保留提示資料

TL;DR：Together AI 預設啟用 ZDR，但 KV 快取仍可能保留最長 24 小時。

🎣 **「零資料保留」不代表請求結束時所有資料立即消失。** Together AI 的做法是限制推論內容的用途，並依資料類型管理生命週期；其中，KV 快取可能存續超過單次請求。

🤔 **代理系統的上下文，可能包含大量企業資料**

當代理系統讀取程式碼儲存庫、文件、工單或資料庫時，工具呼叫產生的上下文會隨推論請求送往 AI 服務。上下文愈長，資料如何被處理與保留就愈重要。

Together AI 表示，其推論端點提供零資料保留（Zero Data Retention，ZDR），啟用後，提示與回應資料僅用於完成使用者送出的請求。

🧩 **ZDR 涵蓋的不只是提示文字**

Together AI 將可能重建請求的表示也納入 ZDR 範圍，包括 token ID、鍵值快取（KV cache）張量，以及用於路由的雜湊、指紋與嵌入向量（embedding）。使用者填入的 `user`、`session_id` 和 `prompt_cache_key` 欄位也在範圍內。

推論請求的生命週期可分為四個階段：

1. **邊緣閘道**驗證請求並轉送至 GPU 資料中心；請求期間保留在記憶體中，以便必要時重試。
2. **區域路由器**執行准入控制，並記錄計費所需的用量資料。
3. **推論伺服器**套用提示範本、將文字轉成 token ID，並處理工具呼叫。
4. **模型工作程序**使用準備好的輸入，在 GPU 上執行模型。

Together AI 表示，請求與回應在傳輸途中會加密；不論請求完成、取消或失敗，各階段都會釋放所持有的請求與回應資料。KV 快取則是可能超過單次請求生命週期的例外。

🧩 **KV 快取可重用前綴，也帶來額外保留時間**

KV 快取保存模型處理提示時的部分結果，讓後續具有相同開頭的請求能重用這些工作，例如對話的下一輪或共用相同系統提示的請求。

快取可能位於 GPU 記憶體、部署內共用的伺服器記憶體或 NVMe 儲存裝置。Together AI 表示，快取項目會在存活時間（TTL）到期時刪除，空間不足時通常會更早淘汰；允許的最長 TTL 為 **24 小時**。

在專用端點上，只有該部署的請求能重用快取。無伺服器端點若使用 `cache_salt`，只有 salt 值和前綴皆相符的項目才能重用。管理員也可在專用端點關閉前綴快取。

🧩 **組織設定預設啟用，但仍須確認服務範圍**

ZDR 是套用至整個組織的設定。新 API 帳號預設關閉 Prompt Storage，也就是啟用 ZDR；組織管理員可在 **Organization Settings → General → Privacy → Prompt Storage** 查看或變更。

Together AI 也表示，會透過程式碼檢查、日誌過濾及自動化路徑測試，避免提示資料進入應用程式日誌、追蹤紀錄、指標匯出與當機傾印。

📊 **來源明列保留時間，但未提供效能數據**

Together AI 指出，模型 ID、時間戳記與請求 ID 等用量資料不屬於 ZDR 範圍。批次作業上傳的檔案保留 7 天，除非提前刪除；Playground 上傳的檔案保留 24 小時。素材未提供快取對延遲的改善數據，也沒有與其他服務的比較結果。

💡 **與只看提示文字相比，還要盤點衍生資料**

若團隊會在識別欄位填入敏感內容，或依賴前綴快取，評估資料保留時就不宜只看提示與回應文字。Together AI 將這些欄位與內容衍生值納入 ZDR，同時允許 KV 快取依 TTL 存續；是否符合團隊需求，取決於可接受的資料生命週期。

⚠️ **ZDR 不涵蓋所有上傳資料與第三方模型**

帳號、組織、計費及用量資料，以及為提供服務而需保留的檔案，例如微調（fine-tuning）檔案，遵循其他規則。第三方代管的 Passthrough 模型提示資料也不在 ZDR 範圍內；Together AI 表示，啟用 ZDR 時會自動停用這類模型的存取。

素材未提供獨立稽核結果，也未說明各模型實際使用的快取 TTL；不能僅憑這份說明判定特定部署符合所有資料處理要求。

🎯 **建議先驗證設定，再比較快取取捨**

建議管理員先確認組織的 Prompt Storage 設定，並盤點批次、Playground 與微調等使用流程。若要評估快取，**建議**使用非敏感測試資料，在相同模型與請求條件下比較適用的快取設定，以回應延遲及團隊允許的保留時間作為決策指標；內部刪除機制仍需依供應商提供的證據確認。

🔗 **來源**
- 標題：How we manage the lifecycle of ZDR prompts
- 作者／機構：Together AI
- 連結：https://www.together.ai/blog/zero-data-retention

#ZeroDataRetention #DataPrivacy #LLM #Inference #KVCache #PromptCaching #DataLifecycle #AISecurity #EnterpriseAI #TogetherAI
