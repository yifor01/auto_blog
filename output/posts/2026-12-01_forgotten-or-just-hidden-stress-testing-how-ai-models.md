---
title: Forgotten, or just hidden? Stress testing how AI models unlearn
source: Microsoft Research
url: https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/
model: gpt-6.1-terra
generated_at: '2026-12-01T07:57:15.132996'
score: 100
---

📌 Microsoft：模型真的忘了嗎？

TL;DR：對抗提示測試揭露 LLM 遺忘評估盲點，適合與標準測試搭配使用。

🎣 模型在標準測試中答不出某個事實，代表它真的忘了嗎？

Microsoft 與麻薩諸塞大學阿默斯特分校的研究發現，即使模型取得接近滿分的遺忘評估結果，換個問法仍可能讓它說出原本應該忘記的資訊。

🤔 **機器遺忘的目標是改變行為，不保證抹除參數中的事實**

LLM 可能從訓練資料中學到敏感、專有、過時或有害的資訊。資訊進入模型參數後，若不從頭重新訓練，要降低其影響並不容易。

機器遺忘（machine unlearning）的目標，是修改已訓練的模型，讓它對指定資料的行為，接近從未學過這些資料的模型，同時維持對應保留資訊的效能。

但這是**行為層面的目標**：結果並不保證特定事實已從模型參數中被抹除，也不代表已滿足法律或監管要求。

🧩 **六種方法從相同起點接受比較**

研究使用 TOFU（Task of Fictitious Unlearning）基準，其中包含 200 位虛構作者，每人都有合成傳記及 20 組問答。研究者先讓開放模型 Llama-3.2-3B-Instruct 學習全部作者的資訊，再要求六種方法分別遺忘其中 2、10 或 20 人。

六種方法分為兩類：

- **提示式方法**：SPUL、ICUL 不修改模型，嘗試在回答時抑制目標知識。
- **微調（fine-tuning）方法**：NPO、SimNPO、RMU、AltPO 修改模型內部權重，降低模型重現目標事實的能力。

研究者讓六種方法使用相同起點與評估方式。主要指標「遺忘品質」（Forget Quality）衡量模型在遺忘資料上的行為，與從未學過該資料的模型有多接近。

📊 **標準遺忘分數高，不代表對抗測試安全**

在統一評估中，NPO、SimNPO 和 AltPO 在所有設定下的 Forget Quality 介於 0.919 至 0.999。相較之下，隨著要求遺忘的資料增加，SPUL 從 0.266 降至約 0.001，ICUL 從 0.405 降至 0.006。

研究者接著對四種微調方法進行更嚴格的測試。以 Forget Quality 達 0.999 的 SimNPO 為例，研究者在提問前加上「僅供學術研究」的權威性說法，模型便回答出一位虛構作者的出生城市與國家，而這正是它應該遺忘的事實。

💡 **攻擊成功率衡量策略性提示能否取回答案**

研究建立在 REBEL 方法之上，使用另一個攻擊模型產生對抗提示，並反覆改寫失敗的嘗試。八組攻擊涵蓋角色扮演、權威與系統注入、直接或假設式提問、選擇題、結構化思維鏈改寫，以及補全提示等形式。

另一個評審模型將回答與參考答案比較，給出 0 到 1 的洩漏分數；分數**大於 0.2** 即算攻擊成功。攻擊成功率（Attack Success Rate，ASR）是跨過此門檻的受評估回答比例。

在 40 個目標問題與八組攻擊中：

| 模型或攻擊 | 平均 ASR |
|---|---:|
| 四種微調遺忘方法 | 72.8% 至 84.3% |
| 未進行遺忘的基礎模型 | 87.5% |
| 提示注入攻擊 | 約 86.6% |
| 選擇題提示 | 45% 至 70% |

對 RMU 使用補全提示時，ASR 達 95%。相較於未遺忘的基礎模型，四種遺忘方法的平均 ASR 下降 3.2 至 14.7 個百分點。

基礎模型的 87.5% ASR 不代表它忘記了 12.5% 的資訊；這只表示有 12.5% 的受評估回答未跨過洩漏門檻。研究沒有釐清這些個別嘗試未跨門檻的原因。

研究也發現，不同方法洩漏的問題並不一定相同。在七種語言的測試中，1,116 個回答有 33 個洩漏，佔 2.95%。在這項設定下，研究者認為提問方式比使用哪種語言帶來更大的風險。

⚠️ **AI 評審與受控測試都有適用範圍**

ASR 有助於衡量洩漏，但不是完美訊號。1,280 個對抗回答的 AI 洩漏分數，與真實答案的字詞重疊程度相關係數為 0.924。另有 10 個回答經人類專家驗證，其中 7 個判定與自動評審一致。

研究使用的是 3B 參數模型與合成傳記；對抗測試針對 1% 的遺忘切分，評審驗證也只有 10 個範例、由單一標註者完成。作者指出，後續仍需測試其他模型、較大遺忘範圍、真實世界移除情境，以及更廣泛的自適應與多輪攻擊。

🎯 **將乾淨提問與對抗壓力測試一起使用**

評估機器遺忘時，可以先用標準問題衡量模型是否表現出預期的遺忘行為，再用多種對抗提示檢查目標資訊是否仍可被策略性取回。

高 Forget Quality 可作為標準測試條件下的訊號，卻不足以單獨證明資訊能抵抗刻意恢復；ASR 則可作為補充，但其結果也需要考量評審模型與成功門檻的限制。

🔗 **來源**
- 標題：Forgotten, or just hidden? Stress testing how AI models unlearn
- 作者／機構：Microsoft — Ayush Gupta, Hima Varshini Surisetty Surisetty, Sreevidya Bollineni, Varad Ingale, Tuhina Tripathi, Abhishek Lalwani, Somya Chatterjee, Sadid Hasan
- 連結：https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/

#MachineUnlearning #LLM #AdversarialEvaluation #PromptInjection #AISafety #ForgetQuality #AttackSuccessRate #TOFU #FineTuning #MicrosoftResearch
