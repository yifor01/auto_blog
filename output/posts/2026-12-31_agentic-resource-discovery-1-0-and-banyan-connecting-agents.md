---
title: 'Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World''s
  Open Data'
source: HuggingFace Blog
url: https://huggingface.co/blog/agentic-resource-discovery
evidence_grade: B
insights:
  facts: 18 題測試中，平均耗時從 130.8 秒降至 45.9 秒 HuggingFace 表示，測試涵蓋 18 個多步驟公開資料問題，每個模型執行五次，每種設定共
    720 次嘗試。相較於未使用即時探索的設定，加入即時探索後： - 平均執行耗時下降 65%，從 130.8 秒降至 45.9 秒。 - 未快取的上下文與輸出
    token 從 41.2k 降至 18.3k，下降 56%；跨回合累計輸入 token 下降 83%。 - 平均推論成本從 4.30 美分降至 2.15 美分，下降
    50%；此數字包含探索所需的推論成本。 - 作者表示，所有受測模型的準確度持平或提升，但素材未提供各模型的準確率與明細。
  analysis: 資料來源經常變動時，探索與查詢分離值得考慮 如果團隊需要讓代理人查詢不同發布者的資料，ARD 與 OKF 可作為整理來源描述的方式，不必將每個資料來源的細節都寫死在代理人設定中。素材也指出，新增資料來源不需要重新訓練模型。
    但這種做法仍仰賴可搜尋的 OKF 記錄，以及代理人能依記錄查詢原始發布機構；建立和維護描述的成本，素材未提供量化資料。
  limitations: 跨任務效益與資料描述品質仍缺證據 目前提供的測試集中於多步驟公開資料問題，且沒有各模型的準確率明細，因此無法據此判定同樣的效益會出現在其他任務或私有目錄。ARD
    支援跨登錄服務搜尋，也不代表每筆資料的描述與來源限制都已完整或正確。
  validation: 建議用相同問題比較有無即時探索 若要評估導入，可先選一組團隊實際需要的資料查詢，固定代理人模型、問題與可用資料來源，比較有無 Banyan
    探索時的答案正確性、耗時、token 與成本，並檢查代理人是否正確處理來源卡片中的注意事項。這是驗證建議，不是素材中已完成的測試。
title_zh: HuggingFace 讓代理人搜尋開放資料
tldr: ARD 與 Banyan 讓代理人找到資料來源，再向發布機構取得數據。
evidence:
- claim: '- 平均執行耗時下降 65%，從 130.8 秒降至 45.9 秒。'
  excerpt: Across 18 multi-step public-data questions (five runs per model, 720 attempts
    per setup), giving agents live discovery cut average wall time by 65% (130.8s
    to 45.9s), agent context and output tokens by 56% (41.2k to 18.3k uncached + output
    tokens, and 83% fewer cumulative input tokens across turns), and average inference
    cost by 50% (4.30¢ to 2.15¢, including discovery inference)—while matching or
    improving accuracy on every model tested.
- claim: '- 未快取的上下文與輸出 token 從 41.2k 降至 18.3k，下降 56%；跨回合累計輸入 token 下降 83%。'
  excerpt: Across 18 multi-step public-data questions (five runs per model, 720 attempts
    per setup), giving agents live discovery cut average wall time by 65% (130.8s
    to 45.9s), agent context and output tokens by 56% (41.2k to 18.3k uncached + output
    tokens, and 83% fewer cumulative input tokens across turns), and average inference
    cost by 50% (4.30¢ to 2.15¢, including discovery inference)—while matching or
    improving accuracy on every model tested.
- claim: '- 平均推論成本從 4.30 美分降至 2.15 美分，下降 50%；此數字包含探索所需的推論成本。'
  excerpt: Across 18 multi-step public-data questions (five runs per model, 720 attempts
    per setup), giving agents live discovery cut average wall time by 65% (130.8s
    to 45.9s), agent context and output tokens by 56% (41.2k to 18.3k uncached + output
    tokens, and 83% fewer cumulative input tokens across turns), and average inference
    cost by 50% (4.30¢ to 2.15¢, including discovery inference)—while matching or
    improving accuracy on every model tested.
model: gpt-6.1-terra
generated_at: '2026-12-31T22:45:47.092791'
score: 100
---

📌 **HuggingFace 讓代理人搜尋開放資料**

TL;DR：ARD 與 Banyan 讓代理人找到資料來源，再向發布機構取得數據。

🎣 面對陌生的公開資料，AI 代理人不只要知道答案在哪裡，還得找到正確的指標代碼、API 格式與資料限制。若每次都從頭探索，查詢本身就可能耗掉大量時間與 token。

HuggingFace 介紹的 Banyan 試圖將這些資訊整理成可搜尋的資料描述，讓代理人先找到來源，再向原始發布機構查詢。

🧩 **ARD 搜尋資源，OKF 描述資料**

Agentic Resource Discovery（ARD）1.0 將工具、指令與資料集放進同一套探索機制。相較於把每個能力寫死在設定檔，或將大量工具描述塞進上下文視窗，代理人可在執行時搜尋需要的資源。

ARD 1.0 的設計包括：

- **統一資源條目**：使用 AI Catalog 條目描述資源，並包含發布者識別、版本解析與來源等資訊。
- **可擴充的中繼資料**：透過 JSON-LD 的 `@context` 加入領域專屬欄位，供登錄服務索引與篩選。
- **聯邦搜尋**：登錄服務可透過 HTTP POST `/search` 接收查詢，並向上遊服務搜尋，同時保留來源歸屬，將憑證限制在各自的邊界。

Open Knowledge Format（OKF）則負責描述資料本身，包括變數測量的內容、單位、注意事項、來源及查詢方式。這些描述以 Markdown 與 frontmatter 表示；Banyan 搜尋的是資料描述，而非複製後的原始資料表。

🧩 **先找到變數卡片，再查詢原始發布機構**

HuggingFace 提供的示範，是比較 Apple 與西班牙的研發支出。代理人的流程為：

1. 使用 Banyan 的 `search_datasets` 搜尋相關變數。
2. 取得 OKF 記錄，其中包含變數定義、來源存取範本與資料注意事項。
3. 直接向美國證券交易委員會（SEC）與世界銀行查詢原始數據。
4. 根據取得的資料計算並回答問題。

例如，SEC 的記錄不只提供研發支出的概念名稱與查詢範本，也提醒代理人處理公司識別碼，以及留意非曆年制會計年度。HuggingFace 將這種做法比作檢索增強生成（retrieval-augmented generation，RAG）：檢索到的是資料來源的描述，而不是直接用來回答的文字段落。

🧩 **本機檔案可搜尋，ARD 服務處理跨環境探索**

文章指出，OKF 記錄是獨立的 Markdown 檔案，因此將檔案同步到本機後，程式開發代理人也能透過檔案搜尋找到 API 資訊。不過，當目錄持續成長，或代理人無法存取本機檔案系統時，ARD 服務可將搜尋機制與用戶端分離。

HuggingFace 託管的 Banyan 目錄涵蓋超過 125,000 個公開變數，索引執行於 CPU Space，使用預先計算並存放在記憶體中的向量，提供 MCP 工具與 ARD 搜尋介面。素材指出，查詢不會離開該 Space。使用者可將 MCP 用戶端連接至 HuggingFace 託管的服務，搜尋不需 API 金鑰。

📊 **18 題測試中，平均耗時從 130.8 秒降至 45.9 秒**

HuggingFace 表示，測試涵蓋 18 個多步驟公開資料問題，每個模型執行五次，每種設定共 720 次嘗試。相較於未使用即時探索的設定，加入即時探索後：

- 平均執行耗時下降 65%，從 130.8 秒降至 45.9 秒。
- 未快取的上下文與輸出 token 從 41.2k 降至 18.3k，下降 56%；跨回合累計輸入 token 下降 83%。
- 平均推論成本從 4.30 美分降至 2.15 美分，下降 50%；此數字包含探索所需的推論成本。
- 作者表示，所有受測模型的準確度持平或提升，但素材未提供各模型的準確率與明細。

💡 **資料來源經常變動時，探索與查詢分離值得考慮**

如果團隊需要讓代理人查詢不同發布者的資料，ARD 與 OKF 可作為整理來源描述的方式，不必將每個資料來源的細節都寫死在代理人設定中。素材也指出，新增資料來源不需要重新訓練模型。

但這種做法仍仰賴可搜尋的 OKF 記錄，以及代理人能依記錄查詢原始發布機構；建立和維護描述的成本，素材未提供量化資料。

⚠️ **跨任務效益與資料描述品質仍缺證據**

目前提供的測試集中於多步驟公開資料問題，且沒有各模型的準確率明細，因此無法據此判定同樣的效益會出現在其他任務或私有目錄。ARD 支援跨登錄服務搜尋，也不代表每筆資料的描述與來源限制都已完整或正確。

🎯 **建議用相同問題比較有無即時探索**

若要評估導入，可先選一組團隊實際需要的資料查詢，固定代理人模型、問題與可用資料來源，比較有無 Banyan 探索時的答案正確性、耗時、token 與成本，並檢查代理人是否正確處理來源卡片中的注意事項。這是驗證建議，不是素材中已完成的測試。

🔗 **來源**
- 標題：Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World's Open Data
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/agentic-resource-discovery

#AI #AIAgents #AgenticResourceDiscovery #Banyan #OpenKnowledgeFormat #OpenData #MCP #DataDiscovery #FederatedSearch #RAG
