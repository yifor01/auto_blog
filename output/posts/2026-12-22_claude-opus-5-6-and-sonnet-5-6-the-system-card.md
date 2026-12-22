---
title: 'Claude Opus 5.6 and Sonnet 5.6: The System Card'
source: Don't Worry About the Vase
url: https://thezvi.wordpress.com/2026/12/22/claude-opus-5-6-and-sonnet-5-6-the-system-card/
evidence_grade: A
insights:
  facts: 防護升級的具體代價：三大新限制與回退機制 | 限制領域 | 影響範圍 | 回退模型 | 實測影響 | |----------|----------|----------|----------|
    | 生化雙重用途 | 緊縮既有 CB 防護，6 月已針對 Fable 5/Opus 5.5 執行，Opus 5.6 再加碼 | Opus 5.5 | 紅隊測試信心較高，因嘗試越獄者較網安領域少
    | | 密碼學/數學基礎 | 封鎖密碼學、數論、複雜度理論、量子演算法、代數幾何、組合數學等底層領域 | Opus 5.
  analysis: 編輯分析：權重安全與能力封鎖的雙重賭注 Anthropic 承認「回顧來看，當前權重防禦可能不足以應對當前能力水準，門檻已移動」。這意味著：
    - 國家級攻擊面：模型權重一旦被竊（TheZvi 直指中國、俄國），CB-2 能力將脫離防護框架。Anthropic 寄望 Model 7 協助解決安全工程，但自身也「不信任
    Model 7」能完美完成此任務。 - 拒答過度的系統性風險：密碼學封鎖波及純數學研究（算術幾何、組合數學），AI 預訓練封鎖切斷開源社群追趕路徑。TheZvi
    引用社群最熱門回應：「你不夠恨 Anthropic」——反映開發者對「自己用、別人不能用」的雙重標準不滿。 - 回退機制的實務缺口：Opus 5.5 仍具備
    CB-1 能力，Sonnet 5 更弱；若高頻觸發回退，實際可用能力將大幅折損。
  limitations: 適用邊界與尚待驗證處 - METR 報告同步發布但未納入分析：TheZvi 明確說明尚未閱讀當日發布的 METR 報告，完整風險評估仍待後續。
    - 紅隊機器人超越人類獵人：Anthropic 紅隊 Bot 擊敗所有 Bug Bounty 獵人總和，但實戰中「若足夠努力仍可越獄」，防護屬機率性而非絕對。
    - Life Sciences Verification Program 實效未知：針對需合規使用的機構提供分類器協助，但採用率與誤判率無公開數據。 - 「避免封鎖非針對性
    AI 研究」的邊界模糊：System Card 承諾不封鎖其他編碼與非針對性 AI 研究，但實際執行一致性有待觀察。
  validation: 驗證建議：工程師與研究團隊的應對清單 1. 基準測試回歸：針對密碼學、數論、代數幾何等核心數學任務，建立 Opus 5.6 vs Opus
    5.5 vs Sonnet 5.6 的對照測試集，量化拒答率與降級頻率。 2. 紅線業務隔離：若業務涉及 AI 預訓練、架構搜尋、Scaling Law 實驗，預期將被強制回退
    Opus 5.5；評估是否需改用其他模型（如開源基座）維持研發流程。 3. 權重部署威脅模型更新：若考慮自託管或專有雲部署，需納入「國家級攻擊者竊取權重後具備
    CB-2 能力」的情境，評估資安投入 ROI。 4. 關注 METR 後續報告：TheZvi 承諾將跟進分析，該報告可能提供更標準化的危險能力基準。
title_zh: Anthropic Opus 5.6 跨越生物武器門檻、封鎖 AI 預訓練研究，System Card 釋出關鍵防護細節
tldr: Opus 5.6 被判定具備協助製造新型生化武器能力（CB-2），延遲發布強化防護；同時新增密碼學與 AI 預訓練研究封鎖，觸發學術界強烈反彈。
evidence:
- claim: '| 密碼學/數學基礎 | 封鎖密碼學、數論、複雜度理論、量子演算法、代數幾何、組合數學等底層領域 | Opus 5.5 | STEM Professor
    Bench 從 77% 跌至 65%；數學家 Daniel Litt 詢問算術幾何問題即被直接降級 |'
  excerpt: This is enough to do substantial damage for example to STEM Professor Bench,
    from 77% to 65%.
model: gpt-6.1-terra
generated_at: '2026-12-22T23:04:27.862531'
score: 77
---

📌 Anthropic Opus 5.6 跨越生物武器門檻、封鎖 AI 預訓練研究，System Card 釋出關鍵防護細節

TL;DR：Opus 5.6 被判定具備協助製造新型生化武器能力（CB-2），延遲發布強化防護；同時新增密碼學與 AI 預訓練研究封鎖，觸發學術界強烈反彈。

🎣 **當最強模型決定「不回答」數學與 AI 研究，安全對齊的代價是什麼？**

Anthropic 最新發布的 System Card 顯示，Opus 5.6 不僅在能力基準上超越前代，更正式跨越了內部定義的「CB-2」紅線——在無防護情況下，模型具備協助專家設計新型生化武器的潛力。為此 Anthropic 罕見延遲發布、升級模型權重防護，卻同時引入對密碼學、數論甚至 AI 預訓練研究的廣泛封鎖，導致數學基準測試分數暴跌、學者被直接降級到 Opus 5.5。這份由 TheZvi 深度解讀的 System Card，揭示了前沿實驗室在「能力躍升」與「拒答過度」之間的艱難取捨。

🤔 **CB-2 門檻：從模糊判斷到正式跨越**

根據 System Card 2.2 節，Anthropic 判定 Opus 5.6 已跨越 CB-2 門檻（新型化學/生物武器生產），而 Sonnet 5.6 僅屬 CB-1（已知武器合成）。判斷依據兩大證據：
1. 模型單獨或輔助科學家，已能在分子設計任務上匹配或超越人類專家
2. 早期模型的四大限制——構想薄弱、科學判斷錯誤、細節不足、長時程執行困難——在 Opus 5.6 上已不再可信

TheZvi 指出這是一個「模糊判斷」，但證據權重已傾向跨越。Anthropic 因此將 Opus 5.6 的防護標準拉高、延遲發布、將所有一級部署遷移至權重防護大幅強化的叢集（參考 Model 7 架構），並承認目前仍無法抵禦國家級攻擊者竊取權重。

📊 **防護升級的具體代價：三大新限制與回退機制**

| 限制領域 | 影響範圍 | 回退模型 | 實測影響 |
|----------|----------|----------|----------|
| **生化雙重用途** | 緊縮既有 CB 防護，6 月已針對 Fable 5/Opus 5.5 執行，Opus 5.6 再加碼 | Opus 5.5 | 紅隊測試信心較高，因嘗試越獄者較網安領域少 |
| **密碼學/數學基礎** | 封鎖密碼學、數論、複雜度理論、量子演算法、代數幾何、組合數學等底層領域 | Opus 5.5 | STEM Professor Bench 從 77% 跌至 65%；數學家 Daniel Litt 詢問算術幾何問題即被直接降級 |
| **AI 預訓練研究** | 封鎖 LLM 預訓練相關研究，訓練階段亦避免強化相關技能 | Opus 5.5 | 社區強烈反彈，前 OpenAI 員員 Vie McCoy 指出這符合 Anthropic 一貫價值觀：只願自己用模型做 AI 研究 |

網安防護未變更；Opus 5.6 觸發限制回退 Opus 5.5，Sonnet 5.6 回退 Sonnet 5（體感落差較大）。

💡 **編輯分析：權重安全與能力封鎖的雙重賭注**

Anthropic 承認「回顧來看，當前權重防禦可能不足以應對當前能力水準，門檻已移動」。這意味著：
- **國家級攻擊面**：模型權重一旦被竊（TheZvi 直指中國、俄國），CB-2 能力將脫離防護框架。Anthropic 寄望 Model 7 協助解決安全工程，但自身也「不信任 Model 7」能完美完成此任務。
- **拒答過度的系統性風險**：密碼學封鎖波及純數學研究（算術幾何、組合數學），AI 預訓練封鎖切斷開源社群追趕路徑。TheZvi 引用社群最熱門回應：「你不夠恨 Anthropic」——反映開發者對「自己用、別人不能用」的雙重標準不滿。
- **回退機制的實務缺口**：Opus 5.5 仍具備 CB-1 能力，Sonnet 5 更弱；若高頻觸發回退，實際可用能力將大幅折損。

⚠️ **適用邊界與尚待驗證處**

- **METR 報告同步發布但未納入分析**：TheZvi 明確說明尚未閱讀當日發布的 METR 報告，完整風險評估仍待後續。
- **紅隊機器人超越人類獵人**：Anthropic 紅隊 Bot 擊敗所有 Bug Bounty 獵人總和，但實戰中「若足夠努力仍可越獄」，防護屬機率性而非絕對。
- **Life Sciences Verification Program 實效未知**：針對需合規使用的機構提供分類器協助，但採用率與誤判率無公開數據。
- **「避免封鎖非針對性 AI 研究」的邊界模糊**：System Card 承諾不封鎖其他編碼與非針對性 AI 研究，但實際執行一致性有待觀察。

🎯 **驗證建議：工程師與研究團隊的應對清單**

1. **基準測試回歸**：針對密碼學、數論、代數幾何等核心數學任務，建立 Opus 5.6 vs Opus 5.5 vs Sonnet 5.6 的對照測試集，量化拒答率與降級頻率。
2. **紅線業務隔離**：若業務涉及 AI 預訓練、架構搜尋、Scaling Law 實驗，預期將被強制回退 Opus 5.5；評估是否需改用其他模型（如開源基座）維持研發流程。
3. **權重部署威脅模型更新**：若考慮自託管或專有雲部署，需納入「國家級攻擊者竊取權重後具備 CB-2 能力」的情境，評估資安投入 ROI。
4. **關注 METR 後續報告**：TheZvi 承諾將跟進分析，該報告可能提供更標準化的危險能力基準。

🔗 **來源**
- 標題：Claude Opus 5.6 and Sonnet 5.6: The System Card
- 作者／機構：TheZvi @ Don't Worry About the Vase
- 連結：https://thezvi.wordpress.com/2026/12/22/claude-opus-5-6-and-sonnet-5-6-the-system-card/

#Anthropic #Claude #Opus56 #Sonnet56 #AISafety #SystemCard #CB2Threshold #ModelWeightsSecurity #AIAlignment #ResponsibleAI
