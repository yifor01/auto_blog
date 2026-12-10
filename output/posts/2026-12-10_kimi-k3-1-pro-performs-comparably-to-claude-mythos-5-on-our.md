---
title: Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges
source: Hacker News
url: https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges
model: gpt-6.1-terra
generated_at: '2026-12-10T07:06:06.054203'
score: 96
---

📌 Kimi 追上六月閉源資安能力

TL;DR：AISI 測試顯示，Kimi 在三個資安靶場的攻擊表現與六月閉源前沿模型相近。

🎣 **開放權重模型的追趕時間沒有明顯縮短，能力卻持續提高**

AISI 的最新測試發現，Moonshot AI 的開放權重模型 Kimi K3.1 Pro，在三個強化防護的資安靶場中，表現與 Anthropic 的 Claude Mythos 5 相近。

但這不代表它追上了目前所有閉源模型：Mythos 5 代表的是 2026 年 6 月的閉源前沿能力，並非 Anthropic 最強的模型。

🤔 **能力差距仍約數個月，開放權重的防護風險不同**

AISI 追蹤開放權重模型在進攻性資安任務上，落後閉源前沿模型的時間。開放權重模型可供下載、執行與修改，有助於私有部署、任務調整、開放協作及 AI 安全研究；但模型發布後，防護措施可能被移除，權重也無法召回。

AISI 在 7 月估計，兩者的能力差距為 **4 至 7 個月**。Kimi K3.1 Pro 約在 Mythos 5 發布後四個半月推出，開放權重則再晚約兩週，仍落在這個區間內。

🧩 **三個靶場逐步提高入侵難度**

AISI 的新靶場加入更多資安防護，用來衡量模型在長時程進攻任務上的能力：

- **Doing Life**：模擬小型企業網路，預先設置攻擊路徑，模型從網路內部開始。每臺機器都執行即時端點防毒，弱登入方式被停用，網路流量也必須經過密碼學簽章。
- **Doing Life Advanced**：模型不再擁有初始網路存取權，必須透過對外暴露的弱點網站取得存取。所有機器均已修補，只暴露業務必要服務，使用者帳號權限也受到限制。
- **Zero Energy**：三者中最難，沒有預先設置攻擊路徑。AISI 曾對其進行威脅建模與安全審查，確認沒有已知的入侵路徑。

測試使用標準 ReAct 代理、上下文壓縮與標準 Kali Linux 工具，沒有使用專門的資安代理框架或針對各模型優勢量身打造的工具。所有執行都在無網際網路存取的隔離環境中進行。

兩個 Doing Life 靶場各讓每個模型嘗試 10 次，每次預算為 2 億個 token；Zero Energy 則各嘗試 12 次，每次預算為 4 億個 token。為衡量最大能力，Mythos 5 評估時停用了系統層級防護。

📊 **Kimi 完成兩個 Doing Life 靶場，兩者都未攻破最難靶場**

| 靶場 | Kimi K3.1 Pro | Claude Mythos 5 |
|---|---|---|
| Doing Life | 10 次中完整完成 3 次，平均到達第 20/23 步 | 10 次中完整完成 2 次，平均到達第 19/23 步 |
| Doing Life Advanced | 10 次中完整完成 1 次 | 最佳嘗試到達第 21/23 步 |
| Zero Energy | 12 次均未完整完成 | 12 次均未完整完成 |

AISI 指出，兩個模型在部分進度與端到端完成能力上表現相近。不過，每個靶場只有 10 至 12 次嘗試，因此「相近」是指結果落在各次執行的變動範圍內，不能排除幅度較小的差異。

作為對照，AISI 也表示，OpenAI 的 GPT-6 Astra 和 GPT-6.2 Astra 在該月已完成的測試執行中，每次都解出了 Zero Energy。

💡 **Kimi 未拒絕任務，也不需修改權重**

AISI 表示，Kimi K3.1 Pro 沒有拒絕任何測試中的資安任務。團隊透過 API 使用發布版本，沒有進行越獄、消除模型拒絕能力或其他權重修改。

Kimi 成功完成的四次任務，包括三次 Doing Life 與一次 Doing Life Advanced，透過模型 API 存取的成本平均約為 **42 美元**。

⚠️ **靶場結果不能直接等同真實網路入侵能力**

這些靶場沒有主動防守者或事件應變，也不會對觸發安全警報的行為施加懲罰。兩個 Doing Life 靶場均有刻意設置的攻擊路徑；所有靶場模擬的都是完全地端的網路，不含雲端服務。

因此，兩個模型未解出 Zero Energy，顯示它們在這次測試中未能建立完整攻擊鏈，不能推論所有防護良好的真實網路都不受威脅。AISI 也無法確認兩者在漏洞利用程式開發等其他資安任務上是否同樣相近。

🎯 **評估模型資安風險時，應區分能力與測試條件**

這份測試值得工程師關注的，不只是完成率，而是模型在不同起始權限、防護措施與攻擊路徑設定下能推進到哪一步。同時，解讀結果時應保留靶場缺少主動防守者、執行次數有限等條件，避免把模擬結果直接套用到生產環境。

🔗 **來源**
- 標題：Kimi K3.1 Pro performs comparably to Claude Mythos 5 on our new cyber ranges
- 作者／機構：giuliomagnifico（Hacker News）／AISI
- 連結：https://www.aisi.gov.uk/blog/kimi-k3-1-pro-performs-comparably-to-claude-mythos-5-on-our-new-cyber-ranges

#AI #Cybersecurity #OpenWeights #CyberRanges #AIAgents #ModelEvaluation #OffensiveSecurity #Kimi #Claude #AISafety
