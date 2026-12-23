---
title: Claude is refusing to do a ton of math now
source: The Verge AI
url: https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now
evidence_grade: B
insights:
  facts: 初步測試中，一半題目遭 Opus 5.6 拒答 ETH Zurich 博士生 Jasper Dekoninck 告訴 The Verge，他使用涵蓋競賽、奧林匹亞與研究問題的
    MathArena 基準進行初步測試時，Opus 5.6 直接拒答了一半題目。他認為其中許多拒答並無必要。 報導未提供該測試的題目數、完整設定或其他模型的對照結果，因此這個比例不能直接代表所有數學研究的拒答率。
  analysis: 團隊需要在模型能力與可用性之間取捨 如果工作流程經常涉及上述受限領域，團隊可能需要考量新版模型拒答或降用舊模型的影響；使用舊模型雖可維持原有安全分類器，是否能滿足特定工作的需求，仍須自行評估。
  limitations: 限制何時縮小，尚無明確時程 Anthropic 表示預期會降低誤判、逐步縮小限制範圍，但未提供具體做法或時程。現有素材也不足以判斷各數學領域的誤拒比例，以及限制對實際研究產出的整體影響。
  validation: 建議用相同的良性題目比較新舊模型 導入前可選取符合自身工作的良性數學題目，使用相同提示分別測試新舊模型，記錄拒答、轉用其他模型的情況與回答品質，並由具領域知識的人員檢視拒答是否合理。這是建議的驗證方式，並非報導中已完成的測試。
title_zh: Anthropic 數學防護引研究爭議
tldr: Claude 新模型擴大數學安全限制，研究者需評估誤拒對工作流程的影響。
model: gpt-6.1-terra
generated_at: '2026-12-23T22:14:01.738318'
score: 61
---

📌 Anthropic 數學防護引研究爭議

TL;DR：Claude 新模型擴大數學安全限制，研究者需評估誤拒對工作流程的影響。

🎣 **模型能力升級，數學研究卻可能受阻**

Anthropic 推出 Claude Opus 5.6 與 Sonnet 5.6，同時對部分數學研究設下較保守的安全限制。接受 The Verge 採訪的數學家表示，限制涵蓋的範圍過廣，已妨礙部分研究工作。

🤔 **安全限制涵蓋的不只是密碼學**

Anthropic 表示，限制會觸發於大多數密碼學、數論、複雜度理論及量子演算法研究，也涵蓋部分代數幾何和組合學等相鄰領域。公司認為，這些領域與保護網路資料的加密技術有關；但報導指出，它們也包含許多目前看來與破解加密技術幾乎無關的研究。

研究者分享的遭遇包括數學問題遭拒，以及原本使用 Opus 5.6 的請求被降至 Opus 5.5 處理。

🧩 **新模型採取較保守的限制，判斷機制仍不明**

Anthropic 表示，這些限制是刻意採取的保守做法：寧可初期過嚴，再隨時間減少誤判並縮小範圍。公司也表示，內部採用類似限制，但部分研究者仍可從事「防禦性」工作。

與此不同，Opus 5.5 和 Sonnet 5.5 仍可使用，且維持原有的安全分類器。**素材沒有說明新版限制的具體判斷流程或技術實作**；一位受訪研究者認為分類器可能過於寬泛，但這是他的推測，並非已確認的機制。

📊 **初步測試中，一半題目遭 Opus 5.6 拒答**

ETH Zurich 博士生 Jasper Dekoninck 告訴 The Verge，他使用涵蓋競賽、奧林匹亞與研究問題的 MathArena 基準進行初步測試時，Opus 5.6 直接拒答了一半題目。他認為其中許多拒答並無必要。

報導未提供該測試的題目數、完整設定或其他模型的對照結果，因此這個比例不能直接代表所有數學研究的拒答率。

💡 **團隊需要在模型能力與可用性之間取捨**

如果工作流程經常涉及上述受限領域，團隊可能需要考量新版模型拒答或降用舊模型的影響；使用舊模型雖可維持原有安全分類器，是否能滿足特定工作的需求，仍須自行評估。

⚠️ **限制何時縮小，尚無明確時程**

Anthropic 表示預期會降低誤判、逐步縮小限制範圍，但未提供具體做法或時程。現有素材也不足以判斷各數學領域的誤拒比例，以及限制對實際研究產出的整體影響。

🎯 **建議用相同的良性題目比較新舊模型**

導入前可選取符合自身工作的良性數學題目，使用相同提示分別測試新舊模型，記錄拒答、轉用其他模型的情況與回答品質，並由具領域知識的人員檢視拒答是否合理。這是建議的驗證方式，並非報導中已完成的測試。

🔗 **來源**
- 標題：Claude is refusing to do a ton of math now
- 作者／機構：Robert Hart／The Verge AI
- 連結：https://www.theverge.com/ai-artificial-intelligence/1061986/claude-is-refusing-to-do-a-ton-of-math-now

#Anthropic #Claude #AI #Mathematics #AISafety #Research #ModelEvaluation #FalsePositives #MathArena #LLM
