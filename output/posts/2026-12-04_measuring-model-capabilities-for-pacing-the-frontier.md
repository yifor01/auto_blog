---
title: Measuring model capabilities for pacing the frontier
source: Anthropic Research
url: https://www.anthropic.com/research/measuring-capabilities-pacing-frontier
model: gpt-6.1-terra
generated_at: '2026-12-05T00:06:50.158297'
pinned: true
---

📌 Anthropic：光看預訓練損失不夠

TL;DR：Anthropic 主張結合損失與能力評測，掌握 AI 能力進展。

🎣 模型的預訓練損失幾乎相同，能力卻可能有明顯差距。若實驗室只用損失設定 AI 發展速度的上限，可能忽略其他訓練階段帶來的能力提升。

Anthropic 共同創辦人暨首席科學家 Jared Kaplan 分享了自家的預訓練損失曲線，並討論如何用多種指標，協助實驗室在推進前沿模型時控制風險。

🤔 **共同上限需要搭配理解與監測能力**

文章回應 OpenAI 首席科學家 Jakub Pachocki 的提議：各實驗室可以依據損失等指標採用共同上限，並承諾在理解和監測 AI 行為的能力達到特定里程碑之前，不跨越這些上限。

Kaplan 表示，鑑於 AI 對齊（alignment）仍存在不確定性，應避免在沒有人工監督下發生遞迴自我改進。他支持合作建立共同衡量方式，但認為不能只依賴預訓練損失。

🧩 **損失適合預測，卻看不到強化學習的貢獻**

預訓練損失衡量原始預訓練 LLM 壓縮文字資訊的能力，常以困惑度（perplexity）表示。它不依賴後續的強化學習（reinforcement learning，RL）；而 RL 可以教導模型解決科學問題、撰寫程式碼，以及成為有幫助、誠實且無害的 AI 助手。

損失的優點是：單一數值能概括多種能力，而且可在 RL 開始前衡量，協助預測模型完成預訓練後的能力。相較可能逐漸飽和的基準測試，損失多年來仍具參考價值，也可能對尚未被明確測試的新能力提供警訊。

但 Kaplan 指出，大規模 RL 曾帶來顯著的能力提升，預訓練損失卻幾乎沒有變化。

📊 **損失相近的模型，能力分數仍有差距**

Anthropic 使用內部版 Epoch Capabilities Index，稱為 AECI，將多種能力基準測試整合到同一尺度。文章指出，Claude 3.5、3.6 和 3.7 Sonnet 的預訓練損失幾乎相同，但 AECI 分數分別是 130、133 和 140。

比較 Anthropic 與 OpenAI 的曲線時，文章也提醒兩個限制：

- **損失數值不能直接跨公司比較**：兩家使用的資料集與單位不同，可以比較曲線趨勢，不能比較數值高低。
- **AECI 比較並非完全同條件**：Claude 使用最佳內部設定測試，OpenAI 模型則使用公開設定。

AECI 也不是完美解法：其中許多關鍵基準正在飽和，對現今模型而言已變得太容易。

⚠️ **只限制損失，可能把資源推向更多 RL**

Kaplan 列出把損失當作上限的三個主要缺點：

1. **無法涵蓋所有能力來源**：RL 帶來的能力提升不一定反映在預訓練損失上。
2. **容易被操弄**：實驗室可能讓損失數值看起來較差，卻不降低最終模型能力。能力指標也可能被操弄，但文章認為代價較高。
3. **可能改變投入方向**：如果只限制預訓練，實驗室可能轉而擴大 RL；作者認為這可能是更危險的路徑。

此外，損失會受評估資料集選擇影響，而目前也不知道可達到的最低損失，因此很難判斷特定幅度的改善究竟有多重要。

💡 **訓練運算量也不能單獨代表能力**

Kaplan 認為，預訓練損失雖有缺點，仍比總訓練運算量更適合衡量模型能力，因為近年演算法進步快速，且主導了能力成長。

文章提供一個資料點：Anthropic 當年發布的大多數 Claude 模型，包括推進能力前沿的模型，訓練運算量都低於 1e26 FLOPs，許多甚至低得多。不過，作者也強調運算資源仍是 AI 研發中可能最重要的資源之一。

🎯 **用多種量測方式判斷模型能力**

對模型開發與評估團隊而言，預訓練損失可作為 RL 前的預測工具，但不宜單獨視為能力上限。文章建議搭配安全的直接能力測量，例如在早期使用少量 RL 或監督式微調（supervised fine-tuning）後進行評估，同時留意基準飽和與測試設定差異。

🔗 **來源**
- 標題：Measuring model capabilities for pacing the frontier
- 作者／機構：Jared Kaplan／Anthropic
- 連結：https://www.anthropic.com/research/measuring-capabilities-pacing-frontier

#Anthropic #AI #LLM #Pretraining #ReinforcementLearning #ModelEvaluation #AICapabilities #Alignment #Benchmarks #AISafety
