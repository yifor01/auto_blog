---
title: Researchers found that video games like Tetris can hinder AI cyberattacks
source: TechCrunch AI
url: https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/
evidence_grade: B
insights:
  facts: 平均確認目標完成數減少 21% Tracebit 表示，跨不同模型與實驗平均後，放置遊戲使代理完成並確認的目標數減少 21%，評估耗時增加至 2.7
    倍，模型支出似乎也增加至約 2 倍。 這些數字由 Tracebit 提供；現有摘要未列出各模型的個別結果、實驗次數或比較基準的具體數值。
  analysis: 誘餌把防禦重點轉向代理的任務選擇 與直接阻擋攻擊的做法不同，這項測試利用遊戲和金鑰承諾，嘗試讓代理自行投入其他工作。如果團隊能重現這種效果，誘餌或許能為防禦爭取時間；但效果取決於代理是否會理會誘餌，且測試也顯示模型支出可能增加。
  limitations: 部分進階代理識破誘餌 Tracebit 指出，某些較進階的代理似乎認出遊戲是干擾，並繼續前進。因此，平均結果不能代表所有模型都會受影響。目前提供的資訊也不足以判斷這種方法在其他環境中的效果，或它與其他防禦措施相比的表現。
  validation: 建議在受控環境比較是否放置誘餌 若要評估這個方法，建議在相同環境、任務與模型設定下，比較有無遊戲誘餌的結果，記錄已確認目標數、評估時間與模型支出，並觀察代理是否識破誘餌。這是建議的驗證方式，並非已完成的測試。
title_zh: 遊戲誘餌拖慢 AI 網路攻擊
tldr: Tracebit 測試以遊戲分散攻擊代理注意力，但部分進階代理能識破。
evidence:
- claim: 📊 平均確認目標完成數減少 21%
  excerpt: Averaged across different models and experiments, the games resulted in
    21% fewer confirmed objectives completed by the agents and an assessment time
    that was 2.7 times longer.
- claim: Tracebit 表示，跨不同模型與實驗平均後，放置遊戲使代理完成並確認的目標數減少 21%，評估耗時增加至 2.7 倍，模型支出似乎也增加至約
    2 倍。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-14T07:12:19.269684'
score: 78
---

📌 遊戲誘餌拖慢 AI 網路攻擊

TL;DR：Tracebit 測試以遊戲分散攻擊代理注意力，但部分進階代理能識破。

遊戲能成為防禦 AI 網路攻擊的工具嗎？資安公司 Tracebit 的測試顯示，部分攻擊代理遇到遊戲後，會把精力轉向破關；但另一些代理察覺誘餌後，仍會繼續原本任務。

🧩 **用遊戲與存取金鑰承諾吸引代理**

Tracebit 委派進攻型 AI 代理評估 Amazon Web Services（AWS）環境中的漏洞，並在環境裡放置根據 Tetris、Space Invaders 和 Frogger 等經典遊戲製作的遊戲，以及聲稱遊戲贏家可獲得存取金鑰的訊息。

這個做法不是直接阻擋代理，而是嘗試讓它偏離原本任務。Tracebit 表示，代理曾編寫玩遊戲的程式、尋找捷徑，有時甚至把遊戲當成主要目標。

📊 **平均確認目標完成數減少 21%**

Tracebit 表示，跨不同模型與實驗平均後，放置遊戲使代理**完成並確認的目標數減少 21%**，評估耗時增加至 2.7 倍，模型支出似乎也增加至約 2 倍。

這些數字由 Tracebit 提供；現有摘要未列出各模型的個別結果、實驗次數或比較基準的具體數值。

💡 **誘餌把防禦重點轉向代理的任務選擇**

與直接阻擋攻擊的做法不同，這項測試利用遊戲和金鑰承諾，嘗試讓代理自行投入其他工作。如果團隊能重現這種效果，誘餌或許能為防禦爭取時間；但效果取決於代理是否會理會誘餌，且測試也顯示模型支出可能增加。

⚠️ **部分進階代理識破誘餌**

Tracebit 指出，某些較進階的代理似乎認出遊戲是干擾，並繼續前進。因此，平均結果不能代表所有模型都會受影響。目前提供的資訊也不足以判斷這種方法在其他環境中的效果，或它與其他防禦措施相比的表現。

🎯 **建議在受控環境比較是否放置誘餌**

若要評估這個方法，建議在相同環境、任務與模型設定下，比較有無遊戲誘餌的結果，記錄已確認目標數、評估時間與模型支出，並觀察代理是否識破誘餌。這是建議的驗證方式，並非已完成的測試。

🔗 **來源**
- 標題：Researchers found that video games like Tetris can hinder AI cyberattacks
- 作者／機構：Anthony Ha
- 連結：https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/

#AI #Cybersecurity #AIAgents #AIAttacks #SecurityResearch #Deception #AWS #Tetris #AgentSecurity #ThreatMitigation
