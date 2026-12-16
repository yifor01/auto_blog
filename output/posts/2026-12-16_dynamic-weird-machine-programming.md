---
title: Dynamic Weird Machine Programming
source: OpenAI Blog
url: https://openai.com/index/dynamic-weird-machine-programming
evidence_grade: B
insights:
  facts: 特定測試中，模型每次試驗都達成程式碼執行 OpenAI 表示，在針對 NGINX HTTP/2 漏洞的測試中，GPT-6 Cyber 在每次試驗都達成程式碼執行；在相同描述的測試條件下，傳統漏洞利用方法則持續失敗。
    素材未提供試驗次數、完整測試環境或更多比較數據，因此無法據此量化兩種方法的成功率差距。
  analysis: 漏洞分流可能需要考量動態調整能力 如果團隊過去將漏洞利用難度視為降低修補優先順序的理由，就值得重新檢視這項判斷是否仍有證據支持。OpenAI
    建議在漏洞分流中納入 AI 輔助測試，並在證據顯示可利用性提高時，修訂通用漏洞評分系統（CVSS）分數。
  limitations: 單一漏洞測試不能代表所有環境 素材只描述一項 NGINX HTTP/2 漏洞測試，沒有提供足以判斷其他漏洞或設定是否也有相同結果的證據。洩漏堆積記憶體內容是文中提出的調整依據之一，但素材未詳述示範方法的完整使用前提。
  validation: 建議以受控測試重評修補優先順序 對具備授權測試環境的團隊，可考慮針對待分流漏洞，比較既有利用方法與 AI 輔助方法，並控制目標版本、設定和測試條件。建議記錄各方法是否能穩定達成預期結果，再依證據判斷是否調整漏洞評分與修補順序。
title_zh: OpenAI：AI 動態調整漏洞利用
tldr: OpenAI 展示模型動態調整攻擊載荷，提醒防禦團隊重新評估漏洞風險。
model: gpt-6.1-terra
generated_at: '2026-12-16T08:16:58.577618'
pinned: true
---

📌 OpenAI：AI 動態調整漏洞利用

TL;DR：OpenAI 展示模型動態調整攻擊載荷，提醒防禦團隊重新評估漏洞風險。

🎣 過去被認為太難利用的漏洞，真的可以排在修補清單後面嗎？

OpenAI 指出，AI 可能讓部分漏洞變得更容易可靠利用。這項變化不只影響攻擊方式，也可能改變防禦團隊對修補優先順序的判斷。

🧩 **模型根據目標狀態調整攻擊載荷**

OpenAI 將這項技術稱為動態怪異機器程式設計（dynamic weird machine programming）。其核心是讓模型參與漏洞利用過程，評估線上目標的執行狀態，再動態調整攻擊載荷（payload）與利用技術。

例如，模型可以根據洩漏的堆積記憶體（heap memory）內容採取不同動作。相較之下，過去要建立可靠的漏洞利用程式，往往需要預先處理應用程式版本、設定、作業系統，以及隨流量變化的堆積配置等差異。

OpenAI 的示範不再要求單一利用程式適用於所有設定，而是讓模型在評估目標狀態的過程中進行調整。

📊 **特定測試中，模型每次試驗都達成程式碼執行**

OpenAI 表示，在針對 NGINX HTTP/2 漏洞的測試中，GPT-6 Cyber 在每次試驗都達成程式碼執行；在相同描述的測試條件下，傳統漏洞利用方法則持續失敗。

素材未提供試驗次數、完整測試環境或更多比較數據，因此無法據此量化兩種方法的成功率差距。

💡 **漏洞分流可能需要考量動態調整能力**

如果團隊過去將漏洞利用難度視為降低修補優先順序的理由，就值得重新檢視這項判斷是否仍有證據支持。OpenAI 建議在漏洞分流中納入 AI 輔助測試，並在證據顯示可利用性提高時，修訂通用漏洞評分系統（CVSS）分數。

⚠️ **單一漏洞測試不能代表所有環境**

素材只描述一項 NGINX HTTP/2 漏洞測試，沒有提供足以判斷其他漏洞或設定是否也有相同結果的證據。洩漏堆積記憶體內容是文中提出的調整依據之一，但素材未詳述示範方法的完整使用前提。

🎯 **建議以受控測試重評修補優先順序**

對具備授權測試環境的團隊，可考慮針對待分流漏洞，比較既有利用方法與 AI 輔助方法，並控制目標版本、設定和測試條件。建議記錄各方法是否能穩定達成預期結果，再依證據判斷是否調整漏洞評分與修補順序。

🔗 **來源**
- 標題：Dynamic Weird Machine Programming
- 作者／機構：OpenAI
- 連結：https://openai.com/index/dynamic-weird-machine-programming

#AI #Cybersecurity #VulnerabilityAssessment #Exploitability #WeirdMachines #DynamicExploitation #SecurityTesting #VulnerabilityTriage #CVSS #OpenAI
