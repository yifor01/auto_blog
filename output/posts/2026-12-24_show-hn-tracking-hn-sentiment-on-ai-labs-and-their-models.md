---
title: 'Show HN: Tracking HN sentiment on AI labs and their models'
source: Hacker News
url: https://www.adriankrebs.ch/hn-lab-sentiment/
evidence_grade: B
insights:
  facts: 同一時期，公司與模型的訊號不必一致 素材中的儀表板列出 Anthropic 在 2026 年 12 月的公司情緒月淨分數為 -34。另以 Claude
    Opus 5.6 為例，模型區塊在發布後第 4 天列出 177 則評價，其中負面佔 48%、正面佔 40%，淨分數為 -8。 這兩筆資料分別衡量公司與模型，且統計期間不同，不能視為直接對照的實驗結果。素材未提供該月份的公司留言數，也未說明情緒分類的準確率。
  analysis: 把社群觀感當線索，而非模型效能指標 如果團隊想了解 HN 社群如何討論某家公司或模型，分開查看兩類分數與討論量，比只看單一淨分數更能保留語境。模型評價數也值得一併檢查，因為只有表達模型好壞的留言才會納入。
  limitations: 評價門檻不等於結論可靠 40 則是儀表板顯示模型分數的門檻，不代表分數已足以反映更廣泛的使用者意見。素材也未交代留言蒐集、情緒判定與模型名稱辨識的方法，因此無法評估分類誤差或樣本偏差。
  validation: 選型時搭配自有任務比較 建議將儀表板用來尋找值得進一步檢查的社群反應；若要比較模型，可在相同任務與評估條件下測試候選模型，再依任務結果與成本決策，而非只依情緒淨分數選型。
title_zh: AI 模型受好評，不代表公司也受歡迎
tldr: HN 情緒儀表板分開追蹤公司與模型評價，協助工程師觀察社群反應。
evidence:
- claim: 素材中的儀表板列出 Anthropic 在 2026 年 12 月的公司情緒月淨分數為 -34。另以 Claude Opus 5.6 為例，模型區塊在發布後第
    4 天列出 177 則評價，其中負面佔 48%、正面佔 40%，淨分數為 -8。
  excerpt: Net Net Ratings Ratings Released Date Change Δ Input $/M In $/M Output
    $/M Out $/M Kimi K3.2 Flash Kimi K3.2 Flash Dec 22, 2026 No earlier model $0.3
    input $1.2 output · 4 ratings Few ratings 4 2026-12-22 — $0.3 $1.2 Sample 4 ratings
    · Day 3 of 45 Release 2026-12-22 Per 1M tokens $0.3 in / $1.2 out Search HN comments
    about Kimi K3.2 Flash ↗ Claude Opus 5.6 Claude Opus 5.6 Dec 21, 2026 −63 vs Opus
    5.5 $4 input $20 output · 177 ratings 48% 40% −8 177 2026-12-21 −63 $4 $20 Negative
    / positive 48% / 40% Sample 177 ratings · Day 4 of 45 Release 2026-12-21 Change
    vs Opus 5.5 −63 points Per 1M tokens $4 in / $20 out Search HN comments about
    Opus 5.6 ↗ Claude Sonnet 5.6 Claude Sonnet 5.6 Dec 21, 2026 No earlier model $2
    input $10 output · 18 ratings Few ratings 18 2026-12-21 — $2 $10 Sample 18 ratings
    · Day 4 of 45 Release 2026-12-21 Per 1M tokens $2 in / $10 out Search HN comments
    about Sonnet 5.6 ↗ Gemini Helium Gemini Helium Dec 18, 2026 +24 vs Gemini 4 Hydrogen
    $1.5 input $7.5 output · 47 ratings 13% 79% +66 47 2026-12-18 +24 $1.5 $7.5 Negative
    / positive 13% / 79% Sample 47 ratings · Day 7 of 45 Release 2026-12-18 Change
    vs Gemini 4 Hydrogen +24 points Per 1M tokens $1.5 in / $7.5 out Search HN comments
    about Gemini Helium ↗ Meta Muse Glimmer 1.5 Meta Muse Glimmer 1.5 Open Dec 18,
    2026 −12 vs Muse Glimmer $0.3 input $1.2 output · 59 ratings 12% 68% +56 59 2026-12-18
    −12 $0.3 $1.2 Weights Open Negative / positive 12% / 68% Sample 59 ratings · Day
    7 of 45 Release 2026-12-18 Change vs Muse Glimmer −12 points Per 1M tokens $0.3
    in / $1.2 out Search HN comments about Muse Glimmer 1.5 ↗ Mistral 5 Mistral 5
    Open Dec 17, 2026 No earlier model $0.105–0.21 input $0.3–0.6 output · 95 ratings
    12% 77% +65 95 2026-12-17 — $0.105–0.21 $0.3–0.6 Weights Open Negative / positive
    12% / 77% Sample 95 ratings · Day 8 of 45 Release 2026-12-17 Nano per 1M tokens
    $0.105 in / $0.3 out Flash per 1M tokens $0.21 in / $0.6 out Search HN comments
    about Mistral 5 ↗ DeepSeek V4.1 Flash 1214 DeepSeek V4.1 Flash 1214 Open Dec 14,
    2026 +21 vs DeepSeek V4.1 Flash $0.15–0.3 input $0.6–1.2 output · 171 ratings
    8% 80% +73 171 2026-12-14 +21 $0.15–0.3 $0.6–1.2 Weights Open Negative / positive
    8% / 80% Sample 171 ratings · Day 11 of 45 Release 2026-12-14 Change vs DeepSeek
    V4.1 Flash +21 points Off-peak per 1M tokens $0.15 in / $0.6 out Peak per 1M tokens
    $0.3 in / $1.2 out Search HN comments about DeepSeek V4.1 Flash 1214 ↗ GPT-6.3
    Astra GPT-6.3 Astra Dec 11, 2026 +49 vs GPT-6.2 $8 input $40 output · 393 ratings
    21% 67% +46 393 2026-12-11 +49 $8 $40 Negative / positive 21% / 67% Sample 393
    ratings · Day 14 of 45 Release 2026-12-11 Change vs GPT-6.2 +49 points Per 1M
    tokens $8 in / $40 out Search HN comments about GPT-6.3 Astra ↗ Meta Muse Ember
    1.1 Meta Muse Ember 1.1 Dec 8, 2026 No earlier model $0.07 input $0.35 output
    · 30 ratings Few ratings 30 2026-12-08 — $0.07 $0.35 Sample 30 ratings · Day 17
    of 45 Release 2026-12-08 Per 1M tokens $0.07 in / $0.35 out Search HN comments
    about Muse Ember 1.1 ↗ MiniMax M4 MiniMax M4 Open Dec 3, 2026 No earlier model
    $0.8 input $3.1 output · 36 ratings Few ratings 36 2026-12-03 — $0.8 $3.1 Weights
    Open Sample 36 ratings · Day 22 of 45 Release 2026-12-03 Per 1M tokens $0.8 in
    / $3.1 out Search HN comments about MiniMax M4 ↗ Amazon Ergo Amazon Ergo Open
    Dec 1, 2026 No earlier model $1 input $3 output · 40 ratings 28% 53% +25 40 2026-12-01
    — $1 $3 Weights Open Negative / positive 28% / 53% Sample 40 ratings · Day 24
    of 45 Release 2026-12-01 Per 1M tokens $1 in / $3 out Search HN comments about
    Ergo ↗ GLM-5.4 GLM-5.4 Open Nov 23, 2026 No earlier model $1.4 input $4.4 output
    · 32 ratings Few ratings 32 2026-11-23 — $1.4 $4.4 Weights Open Sample 32 ratings
    · Day 32 of 45 Release 2026-11-23 Per 1M tokens (Dec 2026) $1.4 in / $4.4 out
    Search HN comments about GLM-5.4 ↗ Gemini 4 Neon Gemini 4 Neon Nov 18, 2026 No
    earlier model $3 input $15 output · 556 ratings 11% 78% +66 556 2026-11-18 — $3
    $15 Negative / positive 11% / 78% Sample 556 ratings · Day 37 of 45 Release 2026-11-18
    Per 1M tokens $3 in / $15 out Search HN comments about Gemini 4 Neon ↗ GPT-6.2
    GPT-6.2 Nov 17, 2026 −37 vs GPT-6.1 Sol $2–8 input $10–40 output · 218 ratings
    42% 39% −3 218 2026-11-17 −37 $2–8 $10–40 Negative / positive 42% / 39% Sample
    218 ratings · Day 38 of 45 Release 2026-11-17 Change vs GPT-6.1 Sol −37 points
    Sol per 1M tokens $2 in / $10 out Astra per 1M tokens $8 in / $40 out Search HN
    comments about GPT-6.2 ↗ Qwen4 Qwen4 Open Nov 16, 2026 No earlier model No price
    No price · 442 ratings 17% 70% +52 442 2026-11-16 — — — Weights Open Negative
    / positive 17% / 70% Sample 442 ratings · Day 39 of 45 Release 2026-11-16 Per
    1M tokens Unavailable Search HN comments about Qwen4 ↗ Gemini 4 Hydrogen Gemini
    4 Hydrogen Nov 12, 2026 +14 vs Gemini 3.8 Flash $1.5 input $7.5 output · 126 ratings
    19% 61% +42 126 2026-11-12 +14 $1.5 $7.5 Negative / positive 19% / 61% Sample
    126 ratings · Day 43 of 45 Release 2026-11-12 Change vs Gemini 3.8 Flash +14 points
    Per 1M tokens $1.5 in / $7.
model: gpt-6.1-terra
generated_at: '2026-12-24T22:12:54.590205'
score: 69
---

📌 AI 模型受好評，不代表公司也受歡迎

TL;DR：HN 情緒儀表板分開追蹤公司與模型評價，協助工程師觀察社群反應。

🎣 一家公司在 Hacker News 上的評價偏負面，旗下模型仍可能獲得好評。這個儀表板將兩者分開統計，避免把對公司的態度直接等同於對模型能力的看法。

🧩 **公司情緒與模型評價採用不同統計對象**

公司區塊觀察提及 AI 實驗室的留言中，讚揚或批評公司的比例，並以「正面比例減去負面比例」計算淨分數。介面可切換淨分數、正負面比例與討論量，也提供按月或最近 12 週的期間選項。

模型區塊則只計入表達模型表現好壞的留言，不把所有提及模型的留言都視為評價。模型至少需要 **40 則評價**才會顯示分數；發布後的前 45 天，分數仍可能變動。

📊 **同一時期，公司與模型的訊號不必一致**

素材中的儀表板列出 Anthropic 在 2026 年 12 月的公司情緒月淨分數為 **-34**。另以 Claude Opus 5.6 為例，模型區塊在發布後第 4 天列出 177 則評價，其中負面佔 48%、正面佔 40%，淨分數為 **-8**。

這兩筆資料分別衡量公司與模型，且統計期間不同，不能視為直接對照的實驗結果。素材未提供該月份的公司留言數，也未說明情緒分類的準確率。

💡 **把社群觀感當線索，而非模型效能指標**

如果團隊想了解 HN 社群如何討論某家公司或模型，分開查看兩類分數與討論量，比只看單一淨分數更能保留語境。模型評價數也值得一併檢查，因為只有表達模型好壞的留言才會納入。

⚠️ **評價門檻不等於結論可靠**

40 則是儀表板顯示模型分數的門檻，不代表分數已足以反映更廣泛的使用者意見。素材也未交代留言蒐集、情緒判定與模型名稱辨識的方法，因此無法評估分類誤差或樣本偏差。

🎯 **選型時搭配自有任務比較**

建議將儀表板用來尋找值得進一步檢查的社群反應；若要比較模型，可在相同任務與評估條件下測試候選模型，再依任務結果與成本決策，而非只依情緒淨分數選型。

🔗 **來源**
- 標題：Show HN: Tracking HN sentiment on AI labs and their models
- 作者／機構：hubraumhugo
- 連結：https://www.adriankrebs.ch/hn-lab-sentiment/

#HackerNews #SentimentAnalysis #AIModels #AILabs #LLM #ModelEvaluation #DiscussionVolume #CommunityFeedback #DataVisualization #ModelSelection
