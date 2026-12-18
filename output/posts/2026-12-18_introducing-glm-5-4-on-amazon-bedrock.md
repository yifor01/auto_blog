---
title: Introducing GLM 5.4 on Amazon Bedrock
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/introducing-glm-5-4-on-amazon-bedrock/
evidence_grade: B
insights:
  validation: 串接程式撰寫代理前，先確認權限與執行環境 原文示範將開源、模型無關的程式撰寫代理 OpenCode，透過其原生 `amazon-bedrock`
    provider 連接同一個推論設定檔。OpenCode 可在專案中編輯檔案與執行命令，因此使用前應確認其操作權限。 範例使用瀏覽器整合測試並修訂原型；開發環境另需安裝
    Node.js，並具備網路連線，讓代理可視需要安裝 npm 套件。AWS 建議依最小權限原則設定 IAM 權限，並在可能時優先使用短期憑證。測試結束後，也應停止本機開發伺服器，清理實驗用
    API 金鑰與額外授予的 IAM 權限。 建議用相同任務比較品質、延遲與費用 導入前可選一項既有程式任務，讓 GLM 5.
  facts: 來源示範遊戲原型，但未提供基準數據 AWS 文章展示 OpenCode 使用 GLM 5.4 建立瀏覽器遊戲初始原型，並表示過程不需手動撰寫程式碼。素材沒有提供模型評估指標、對照基準、延遲或成本數據。
  analysis: 代管 API 可減少服務維運，代理操作仍需管控 若團隊希望將程式撰寫代理接入代管模型，Bedrock 可省去自行維運模型服務的工作；但代理能編輯檔案、執行命令時，團隊仍需依實際任務設定權限與操作範圍。推論按
    token 計費，實際支出則需依用量與定價評估。
  limitations: 資料邊界與模型表現仍須分開確認 AWS 表示，Bedrock 上的 GLM 5.4 推論完全位於 AWS 資料邊界內；Z.ai 無法存取提示、回應或日誌，資料也不會用於模型訓練。Bedrock
    採用零操作員存取（zero operator access, ZOA）資料安全模型，但仍受模型專屬的濫用與兒童性虐待素材（CSAM）偵測規範約束，資料保留細節應查閱官方文件。
    另一方面，單一原型示範不足以證明模型在不同程式專案、多模態任務或長時間代理流程中的表現。
title_zh: AWS 上架 GLM 5.4：共享層跑兩遍
tldr: GLM 5.4 登上 Bedrock，工程師可免維運模型伺服器呼叫。
model: gpt-6.1-terra
generated_at: '2026-12-18T21:29:30.769818'
score: 89
---

📌 **AWS 上架 GLM 5.4：共享層跑兩遍**

TL;DR：GLM 5.4 登上 Bedrock，工程師可免維運模型伺服器呼叫。

🎣 模型要多處理一次輸入，不一定得再複製一套權重。Z.ai 表示，GLM 5.4 會讓同一組層執行兩次，由第二次處理修正第一次的結果。

這個聚焦程式撰寫與多步驟推理的模型，現已透過 Amazon Bedrock 提供代管推論 API，費用依 token 計算。

🧩 **28 層共享區塊執行兩次，不重複權重**

Z.ai 將 GLM 5.4 描述為其首個採用迴圈 Transformer（loop transformer）架構的旗艦模型。模型會讓一個包含 28 層的共享區塊執行兩次：

1. 資料通過共享區塊，產生第一次處理結果。
2. 同一區塊再次處理結果，嘗試進一步修正。

與為第二次處理配置另一套權重不同，這個設計重複使用同一組權重。不過，素材未提供兩種做法的效能、延遲或成本比較，因此不能據此判定實際收益。

Z.ai 也提出「廣義程式撰寫」（generalized coding）的概念：透過程式碼生成，不只處理傳統軟體專案，也可製作設計、遊戲與影片等產物。程式撰寫代理可運用模型規劃修改、操作工具，並依測試結果修訂輸出。

🤔 **Bedrock 提供代管呼叫，也新增影像與影片輸入**

相較於素材所述的 GLM 5.3，GLM 5.4 新增支援影像與影片輸入。素材未說明這些輸入的格式限制或評估結果。

在 Bedrock 上，使用者不必自行維運模型服務基礎設施。想先試用的人可透過主控臺工作區傳送提示、進行多輪對話，或比較不同模型的回應；應用程式則可使用 `bedrock-runtime` 端點，透過 AWS 建議的 OpenAI 相容 Chat Completions 與 Responses API 呼叫，也可使用 Bedrock Converse 或 Invoke API。

跨區域推論有兩種設定選擇：Global 設定檔可將請求路由至全球支援的商用 AWS 區域；若推論需留在美國境內，則可使用 US 地理設定檔，將推論限制在支援的美國 AWS 區域。

🎯 **串接程式撰寫代理前，先確認權限與執行環境**

原文示範將開源、模型無關的程式撰寫代理 OpenCode，透過其原生 `amazon-bedrock` provider 連接同一個推論設定檔。OpenCode 可在專案中編輯檔案與執行命令，因此使用前應確認其操作權限。

範例使用瀏覽器整合測試並修訂原型；開發環境另需安裝 Node.js，並具備網路連線，讓代理可視需要安裝 npm 套件。AWS 建議依最小權限原則設定 IAM 權限，並在可能時優先使用短期憑證。測試結束後，也應停止本機開發伺服器，清理實驗用 API 金鑰與額外授予的 IAM 權限。

📊 **來源示範遊戲原型，但未提供基準數據**

AWS 文章展示 OpenCode 使用 GLM 5.4 建立瀏覽器遊戲初始原型，並表示過程不需手動撰寫程式碼。素材沒有提供模型評估指標、對照基準、延遲或成本數據。

💡 **代管 API 可減少服務維運，代理操作仍需管控**

若團隊希望將程式撰寫代理接入代管模型，Bedrock 可省去自行維運模型服務的工作；但代理能編輯檔案、執行命令時，團隊仍需依實際任務設定權限與操作範圍。推論按 token 計費，實際支出則需依用量與定價評估。

⚠️ **資料邊界與模型表現仍須分開確認**

AWS 表示，Bedrock 上的 GLM 5.4 推論完全位於 AWS 資料邊界內；Z.ai 無法存取提示、回應或日誌，資料也不會用於模型訓練。Bedrock 採用零操作員存取（zero operator access, ZOA）資料安全模型，但仍受模型專屬的濫用與兒童性虐待素材（CSAM）偵測規範約束，資料保留細節應查閱官方文件。

另一方面，單一原型示範不足以證明模型在不同程式專案、多模態任務或長時間代理流程中的表現。

🎯 **建議用相同任務比較品質、延遲與費用**

導入前可選一項既有程式任務，讓 GLM 5.4 與團隊目前使用的模型在相同提示、工具與測試條件下執行，再比較測試結果、人工修訂量、延遲及推論費用。這是建議的驗證方式，並非來源已完成的對照實驗。

🔗 **來源**
- 標題：Introducing GLM 5.4 on Amazon Bedrock
- 作者／機構：Alex Thewsey
- 連結：https://aws.amazon.com/blogs/machine-learning/introducing-glm-5-4-on-amazon-bedrock/

#GLM #AmazonBedrock #AWS #LoopTransformer #CodingAgent #MultimodalAI #InferenceAPI #ModelServing #OpenCode #AISecurity
