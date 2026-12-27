---
title: Dedicated cryptanalysis safeguards for Gemini
source: Google DeepMind
url: https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
evidence_grade: B
insights:
  facts: 防護已開始部署，但未提供成效數據 Google DeepMind 表示，新防護預期只影響少數非常特定的請求，但素材未提供拒答率、誤拒率、測試資料或比較基準。文中也提到，美國國家安全局、網路安全暨基礎設施安全局及國家網路總監辦公室於
    12 月 2 日發布建議，呼籲加速遷移至後量子加密。
  analysis: 防禦用途仍可使用，團隊需留意工作流程變化 如果團隊以 Gemini 協助後量子遷移或安全審查，公告提供了繼續使用這些功能的依據。不過，實際作業可能涉及不同形式的密碼學請求，因此是否需要調整提問或另行安排人工處理，仍取決於實際回應。
  limitations: 雙重用途請求仍可能遭到不必要的拒絕 Google DeepMind 承認，針對加密分析等雙重用途工作的 AI 防護，偶爾可能產生不必要的拒答，並表示會持續降低誤判。由於素材沒有說明防護的判定方法，也沒有提供實測數據，尚無法判斷特定團隊受到的影響。
  validation: 建議用既有防禦任務檢查影響 導入前可挑選既有的後量子遷移、函式庫使用與安全審查請求，在可比較的設定下觀察回應；控制請求內容與工作背景，記錄任務完成情形及不必要拒答的次數，再據此決定是否需要調整流程。
title_zh: Google DeepMind 為 Gemini 加密分析設限
tldr: Gemini 新增加密分析防護，開發者仍可使用防禦與遷移功能。
model: gpt-6.1-terra
generated_at: '2026-12-27T21:30:50.008351'
pinned: true
---

📌 Google DeepMind 為 Gemini 加密分析設限

TL;DR：Gemini 新增加密分析防護，開發者仍可使用防禦與遷移功能。

🎣 **同樣與密碼學有關，請求可能得到不同回應**

協助遷移至後量子密碼學，以及協助削弱廣泛使用的加密機制，在 Google DeepMind 的新政策中有明確區別。對仰賴 Gemini 的工程師而言，關鍵是理解防護範圍，以及誤拒對工作流程的影響。

🧩 **從一般濫用限制，延伸到專門的密碼學防護**

Google DeepMind 表示，將更新生成式 AI 禁止使用政策，明確禁止利用其模型降低廣泛使用之密碼學機制的安全性。這項更新與既有的網路攻擊及化學、生物、放射性或核子濫用限制一致。

相較於原有的廣泛風險限制，新措施特別針對密碼學：Google DeepMind 已開始在最新的 Gemini 模型 Carbon 和 Neon 上部署防護，目的是防止使用模型破解廣泛使用的密碼學機制、削弱其底層困難度假設，或以影響密碼學的方式縮小計算複雜度類別之間的差距。

🧩 **防禦工作與教學仍在支援範圍內**

Google DeepMind 表示，防禦者仍可使用 Gemini 協助將程式碼遷移至後量子密碼學（post-quantum cryptography），以及使用密碼學函式庫保護軟體。安全審查、強化系統程式碼和防禦性安全作業，也仍屬支援用途。

在學術領域，Gemini 仍支援密碼學及加密分析演算法的教學與教科書式學習，也會繼續協助產生和檢查數學證明。

📊 **防護已開始部署，但未提供成效數據**

Google DeepMind 表示，新防護預期只影響少數非常特定的請求，但素材未提供拒答率、誤拒率、測試資料或比較基準。文中也提到，美國國家安全局、網路安全暨基礎設施安全局及國家網路總監辦公室於 12 月 2 日發布建議，呼籲加速遷移至後量子加密。

💡 **防禦用途仍可使用，團隊需留意工作流程變化**

如果團隊以 Gemini 協助後量子遷移或安全審查，公告提供了繼續使用這些功能的依據。不過，實際作業可能涉及不同形式的密碼學請求，因此是否需要調整提問或另行安排人工處理，仍取決於實際回應。

⚠️ **雙重用途請求仍可能遭到不必要的拒絕**

Google DeepMind 承認，針對加密分析等雙重用途工作的 AI 防護，偶爾可能產生不必要的拒答，並表示會持續降低誤判。由於素材沒有說明防護的判定方法，也沒有提供實測數據，尚無法判斷特定團隊受到的影響。

🎯 **建議用既有防禦任務檢查影響**

導入前可挑選既有的後量子遷移、函式庫使用與安全審查請求，在可比較的設定下觀察回應；控制請求內容與工作背景，記錄任務完成情形及不必要拒答的次數，再據此決定是否需要調整流程。

🔗 **來源**
- 標題：Dedicated cryptanalysis safeguards for Gemini
- 作者／機構：Google DeepMind
- 連結：https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/

#GoogleDeepMind #Gemini #AISafety #Cryptography #Cryptanalysis #PostQuantumCryptography #Cybersecurity #SecurityPolicy #DefensiveSecurity #AIGuardrails
