---
title: How SAP post-trained Amazon Nova for ABAP and proprietary enterprise code with
  Amazon Nova Forge
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/how-sap-post-trained-amazon-nova-for-abap-and-proprietary-enterprise-code-with-amazon-nova-forge/
evidence_grade: A
insights:
  facts: 關鍵數據與觀察 - 一般能力保持：HumanEval 與 IFEval 分數在 CPT、SFT 後均無顯著下降，未發生災難性遺忘，故實驗未混入通用領域資料。
    - Ariba 20 任務實作基準（CodeBLEU / LLM Judge Pass Rate）： - Base：CodeBLEU 0.506、Pass
    Rate 20% - Base + SFT：與 Base 無顯著差異（SFT 單獨無法提升領域指標） - CPT：結構與風格明顯改善 - CPT + SFT：將知識轉化為可通過輸出
    - V2 CPT 資料（補充合成文件風格與 SFT 風格資料）：CodeBLEU 升至 0.643，Pass Rate 達 35%（單一最大增益來源）
  analysis: 核心洞見：領域理解與符號記憶要分工 素材強調的預算級啟示：精確符號記憶需要記住移動中的目標（內部 API 新增、重命名、棄用速度遠超訓練週期），這正是生產級編程助手採用「模型負責領域理解、檢索負責提供當前精確符號」的分工邏輯。若評估只盯
    Exact Match，會誤導團隊持續砸 CPT 預算，卻忽略真正缺的是檢索層。
  limitations: 實驗邊界與尚未驗證項目 - 僅為實驗性評估，非生產部署，也非生產就緒評估。 - 結論限於實驗使用的資料集與基準。 - Repository-level
    訓練、FIM 訓練變體、SFT 資料衛生過濾器標記為「下一輪迭代實作」，尚未在本次實驗中驗證。 - ABAP 軌僅聚焦第 4 層評估，缺乏與 Ariba 軌同樣完整的分層對比數據。
  validation: 給工程團隊的驗證建議 1. 先建檢索再加 CPT：在自有代碼庫上先接上 RAG，以 Exact Match 測試檢索層能補齊多少符號缺口，再決定是否投入
    CPT 預算。 2. 分層評估代替單一指標：複製文中四層評估邏輯（廉價結構檢查 → 昂貴功能驗證），避免被 Exact Match 誤導。 3. 控制變因做消融：Base
    → Base+SFT → CPT → CPT+SFT → CPT(V2)+SFT，逐階段測 HumanEval/IFEval 確認無退化，再看領域基準。 4.
    決策指標：若檢索層已解決 80%+ 符號錯誤，CPT 的邊際效益可能不如投資 SFT 資料品質或檢索召回率。
title_zh: SAP 聯手 AWS 後訓練 Nova 2 Lite，攻克 ABAP 與專屬企業代碼
tldr: SAP 用兩階段後訓練讓 Nova 2 Lite 吃進 ABAP 與 Ariba 專有代碼，CPT 提升領域理解、SFT 修飾輸出、檢索補齊符號。
evidence:
- claim: 1. 資料準備：CPT 資料包含原始碼、文件、架構筆記與 SFT 風格資料，經去除版權標頭、生成標記等雜訊後，打包成 32K–64K token
    序列；SFT 資料為指令格式對（實作請求、代碼解釋、自指導資料），經去重與長度過濾。
  excerpt: For CPT data preparation, we remove unwanted content such as copyright
    notices, license headers, generated markers, other metadata that could pollute
    training, and pack the data into 32K–64K token sequences to maximize training
    throughput.
- claim: '- Base：CodeBLEU 0.506、Pass Rate 20%'
  excerpt: Second, the largest single improvement resulted from the addition of the
    V2 CPT data, raising CodeBLEU from 0.506 to 0.643, and the pass rate from 20 percent
    to 35 percent.
- claim: '- V2 CPT 資料（補充合成文件風格與 SFT 風格資料）：CodeBLEU 升至 0.643，Pass Rate 達 35%（單一最大增益來源）'
  excerpt: Second, the largest single improvement resulted from the addition of the
    V2 CPT data, raising CodeBLEU from 0.506 to 0.643, and the pass rate from 20 percent
    to 35 percent.
- claim: 4. 決策指標：若檢索層已解決 80%+ 符號錯誤，CPT 的邊際效益可能不如投資 SFT 資料品質或檢索召回率。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-22T22:54:32.805919'
score: 81
---

📌 SAP 聯手 AWS 後訓練 Nova 2 Lite，攻克 ABAP 與專屬企業代碼

TL;DR：SAP 用兩階段後訓練讓 Nova 2 Lite 吃進 ABAP 與 Ariba 專有代碼，CPT 提升領域理解、SFT 修飾輸出、檢索補齊符號。

通用模型在 Python 基準上早已逼近飽和，但換成 SAP 專有的 ABAP，或是內部框架堆疊二十年的 Ariba 代碼庫，生成的程式碼往往連編譯都過不了。這不是模型不夠聰明，而是公開語料根本不覆蓋企業真正在跑的程式碼分佈。

🤔 **公開語料與生產代碼的嚴重錯位**

素材指出，ABAP 運行超過四十年、承載全球大量 ERP 工作負載，卻幾乎完全藏在私有系統裡；Ariba 雖建立在通用語言之上，卻累積了二十年內部 API、慣例與架構模式。前者缺「語法與領域」，後者缺「領域慣例」。SAP 的商業動機很單純：打造內部 AI 程式設計助手，協助工程師在龐大代碼庫中導航、依慣例實作、解釋陌生代碼、縮短新人上手期——這一切的前提，是模型必須內化「領域知識」。

🧩 **兩階段後訓練食譜：CPT 注入理解、SFT 定型輸出**

整個流程在 Amazon Nova Forge 上跑通，核心分三塊：
1. **資料準備**：CPT 資料包含原始碼、文件、架構筆記與 SFT 風格資料，經去除版權標頭、生成標記等雜訊後，打包成 32K–64K token 序列；SFT 資料為指令格式對（實作請求、代碼解釋、自指導資料），經去重與長度過濾。
2. **兩階段管線**：先對 Ariba 語料做持續預訓練（CPT），再接三類指令做監督微調（SFT）。ABAP 與 Ariba 兩條軌分別實驗，Ariba 先跑完整流程。
3. **分層評估**：四層從廉價粗略到昂貴精確，Ariba 專注第 1–3 層，ABAP 專注第 4 層。關鍵發現在第 2、3 層：CPT 模型已掌握 Ariba 的控制流、架構邏輯與子系統解釋，卻常輸出錯誤的函式名、參數常數、類別路徑——若只看 Exact Match 會嚴重低估 CPT 的領域增益。

📊 **關鍵數據與觀察**

- **一般能力保持**：HumanEval 與 IFEval 分數在 CPT、SFT 後均無顯著下降，未發生災難性遺忘，故實驗未混入通用領域資料。
- **Ariba 20 任務實作基準**（CodeBLEU / LLM Judge Pass Rate）：
  - Base：CodeBLEU 0.506、Pass Rate 20%
  - Base + SFT：與 Base 無顯著差異（SFT 單獨無法提升領域指標）
  - CPT：結構與風格明顯改善
  - CPT + SFT：將知識轉化為可通過輸出
  - **V2 CPT 資料（補充合成文件風格與 SFT 風格資料）**：CodeBLEU 升至 **0.643**，Pass Rate 達 **35%**（單一最大增益來源）

💡 **核心洞見：領域理解與符號記憶要分工**

素材強調的預算級啟示：精確符號記憶需要記住移動中的目標（內部 API 新增、重命名、棄用速度遠超訓練週期），這正是生產級編程助手採用「模型負責領域理解、檢索負責提供當前精確符號」的分工邏輯。若評估只盯 Exact Match，會誤導團隊持續砸 CPT 預算，卻忽略真正缺的是檢索層。

⚠️ **實驗邊界與尚未驗證項目**

- 僅為**實驗性評估**，非生產部署，也非生產就緒評估。
- 結論限於實驗使用的資料集與基準。
- Repository-level 訓練、FIM 訓練變體、SFT 資料衛生過濾器標記為「下一輪迭代實作」，尚未在本次實驗中驗證。
- ABAP 軌僅聚焦第 4 層評估，缺乏與 Ariba 軌同樣完整的分層對比數據。

🎯 **給工程團隊的驗證建議**

1. **先建檢索再加 CPT**：在自有代碼庫上先接上 RAG，以 Exact Match 測試檢索層能補齊多少符號缺口，再決定是否投入 CPT 預算。
2. **分層評估代替單一指標**：複製文中四層評估邏輯（廉價結構檢查 → 昂貴功能驗證），避免被 Exact Match 誤導。
3. **控制變因做消融**：Base → Base+SFT → CPT → CPT+SFT → CPT(V2)+SFT，逐階段測 HumanEval/IFEval 確認無退化，再看領域基準。
4. **決策指標**：若檢索層已解決 80%+ 符號錯誤，CPT 的邊際效益可能不如投資 SFT 資料品質或檢索召回率。

🔗 **來源**
- 標題：How SAP post-trained Amazon Nova for ABAP and proprietary enterprise code with Amazon Nova Forge
- 作者／機構：Bingchen Liu @ AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/how-sap-post-trained-amazon-nova-for-abap-and-proprietary-enterprise-code-with-amazon-nova-forge/

#AWS #SAP #AmazonNova #LLM #PostTraining #CPT #SFT #ABAP #EnterpriseAI #CodeGeneration
