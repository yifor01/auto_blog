---
title: Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former
  employers
source: TechCrunch AI
url: https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/
evidence_grade: B
insights:
  facts: AI 參與研發的數字上升，但估計仍有不確定性 Weinberg 表示，Anthropic 的 Claude 主導公司研發工作的比例，從他二月加入時約
    1%，到八月增至約 26%。報導未提供這項比例的衡量方式。 非營利評估組織 METR 在十一月報告中估計，Anthropic 模型近期改進速度的加快，約 80%
    可能歸因於 AI 本身；METR 同時強調，這個估計具有高度不確定性。
  analysis: 監管焦點是誰能限制開發節奏 如果團隊的模型會用於推進後續 AI 開發，算力上限與等待期提案值得關注：它們涉及的不只是模型發布，還包括開發流程本身何時能繼續使用模型。
    報導中，Anthropic 與 OpenAI 都公開支持強制性的前沿 AI 安全監管，但 OpenAI 未說明是否支持以法律限制 AI 開發速度。OpenAI
    也反駁安全工作缺乏領導層支持的說法，指出管理層曾兩度暫停前沿模型訓練，並延後一款模型發布。
  limitations: 提案效果與外部評估權限仍缺乏證據 SB 27 的等待期長度尚未確定，現有素材也未提供算力限制或等待期能降低多少風險的驗證結果。 此外，兩家公司都承諾讓第三方安全評估人員進入實驗室，但熟悉情況的消息人士表示，評估人員尚未取得與員工相同的存取權限。OpenAI
    將初期合作描述為邁向更深入進駐的試點；Anthropic 未回答目前的存取權限問題。
  validation: 建議先釐清監管措施會影響哪些流程 若團隊正在評估這類提案的潛在影響，建議先盤點哪些研發工作會使用前沿模型，以及模型權重最後變更的時間是否可追溯。接著可在相同研發任務下，比較有無等待期對開發時程與安全評估時間的影響，並分別記錄兩者；這是建議的驗證方式，並非報導中已完成的測試。
title_zh: 前安全員工倡議限制 AI 發展速度
tldr: 前安全員工推動以算力與等待期約束 AI 開發，將安全決策交由法律監督。
evidence:
- claim: Weinberg 表示，Anthropic 的 Claude 主導公司研發工作的比例，從他二月加入時約 1%，到八月增至約 26%。報導未提供這項比例的衡量方式。
  excerpt: ''
- claim: 非營利評估組織 METR 在十一月報告中估計，Anthropic 模型近期改進速度的加快，約 80% 可能歸因於 AI 本身；METR 同時強調，這個估計具有高度不確定性。
  excerpt: In a November report , METR, a nonprofit that evaluates AI systems, estimated
    that AI itself was likely responsible for about 80% of the recent speedup in how
    fast Anthropic’s models are improving, though it stressed that the figure is highly
    uncertain.
model: gpt-6.1-terra
generated_at: '2026-12-12T19:11:30.356716'
score: 52
---

📌 前安全員工倡議限制 AI 發展速度

TL;DR：前安全員工推動以算力與等待期約束 AI 開發，將安全決策交由法律監督。

🎣 當 AI 模型開始協助開發下一代模型，安全措施應該由開發公司自行決定，還是交給法律約束？

兩名前 Anthropic、OpenAI 安全員工選擇走向立法場域。他們認為，企業之間的競爭使業者難以單靠自律解決安全問題。

🤔 **從實驗室內部安全工作轉向政策倡議**

前 Anthropic 員工 Gavin Weinberg 與前 OpenAI 安全員工 Jasmine Wang 加入倡議負責任 AI 開發的非營利組織 Encode，將就 AI 政策的技術面提供建議。

兩人主張，在頂尖專家有信心確認安全之前，AI 實驗室不應嘗試達成遞迴自我改進（recursive self-improvement，RSI）。Weinberg 認為，限制發展速度能爭取時間，建立更強的安全科學。

🧩 **SB 27 從算力與模型使用時機介入**

Encode 共同推動的加州法案 SB 27，提出讓州政府逐步介入、迫使前沿 AI 開發放緩的方式。報導提到兩項做法：

- **限制運算資源**：允許州政府限制用於前沿 AI 研發的算力，包括用於 RSI 的算力。
- **設定模型使用等待期**：開發者最後一次變更前沿模型的權重（weights，決定模型行為的數值設定）後，必須等待一段時間，才能用該模型推進前沿 AI 開發。等待期長度仍在研議。

這與目前由公司自行設定節奏的做法不同：Anthropic 執行長 Dario Amodei 表示，公司已在使用能力顯著更強的模型推進未來模型前，設定 14 天等待期；SB 27 則是提議以法律要求等待。兩者適用條件不完全相同，不能只比較天數。

另一項加州提案 AB 1 則著重外部監督，要求大型前沿 AI 開發者接納由州政府指派的獨立安全評估人員，並賦予州政府緊急停止模型訓練、部署或使用的權力。

📊 **AI 參與研發的數字上升，但估計仍有不確定性**

Weinberg 表示，Anthropic 的 Claude 主導公司研發工作的比例，從他二月加入時約 1%，到八月增至約 26%。報導未提供這項比例的衡量方式。

非營利評估組織 METR 在十一月報告中估計，Anthropic 模型近期改進速度的加快，約 80% 可能歸因於 AI 本身；METR 同時強調，這個估計具有高度不確定性。

💡 **監管焦點是誰能限制開發節奏**

如果團隊的模型會用於推進後續 AI 開發，算力上限與等待期提案值得關注：它們涉及的不只是模型發布，還包括開發流程本身何時能繼續使用模型。

報導中，Anthropic 與 OpenAI 都公開支持強制性的前沿 AI 安全監管，但 OpenAI 未說明是否支持以法律限制 AI 開發速度。OpenAI 也反駁安全工作缺乏領導層支持的說法，指出管理層曾兩度暫停前沿模型訓練，並延後一款模型發布。

⚠️ **提案效果與外部評估權限仍缺乏證據**

SB 27 的等待期長度尚未確定，現有素材也未提供算力限制或等待期能降低多少風險的驗證結果。

此外，兩家公司都承諾讓第三方安全評估人員進入實驗室，但熟悉情況的消息人士表示，評估人員尚未取得與員工相同的存取權限。OpenAI 將初期合作描述為邁向更深入進駐的試點；Anthropic 未回答目前的存取權限問題。

🎯 **建議先釐清監管措施會影響哪些流程**

若團隊正在評估這類提案的潛在影響，建議先盤點哪些研發工作會使用前沿模型，以及模型權重最後變更的時間是否可追溯。接著可在相同研發任務下，比較有無等待期對開發時程與安全評估時間的影響，並分別記錄兩者；這是建議的驗證方式，並非報導中已完成的測試。

🔗 **來源**
- 標題：Ex-OpenAI and Anthropic safety insiders turn to lawmakers to rein in former employers
- 作者／機構：Rebecca Bellan／TechCrunch AI
- 連結：https://techcrunch.com/2026/12/12/ex-openai-and-anthropic-safety-insiders-turn-to-lawmakers-to-rein-in-former-employers/

#AISafety #AIPolicy #AIRegulation #FrontierAI #RecursiveSelfImprovement #ComputeGovernance #ModelWeights #SafetyEvaluation #Anthropic #OpenAI
