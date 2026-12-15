---
title: 'Anthropic Economic Index data release: December 2026'
source: Anthropic Research
url: https://www.anthropic.com/research/economic-index-data-release-december-2026
evidence_grade: B
insights:
  facts: 熱門任務佔比下降，職業任務涵蓋率上升 Anthropic 在這次發布中指出： - 任務分布：2024 年 10 月，最常見的 1% 任務佔約 32%
    的對話；2026 年 10 月降至 26%。同期，最常見的 10% 任務佔比從 79% 降至 68%。 - 職業任務涵蓋：若累計計算自 2024 年 4 月以來曾出現在
    Chat 和 Cowork 對話中的任務，至少有 25% 任務被涵蓋的職業佔比，從當時的 4.6% 升至 2026 年 10 月的 10.5%。若只計算各月份出現的任務，則從
    4.6% 升至 7.7%。 - 國家差異：Anthropic 以各國佔 Claude 使用量的比例，相對於其佔工作年齡人口的比例衡量使用情形。
  analysis: 月度序列適合觀察變化，前提是先對齊口徑 對研究 AI 使用趨勢的團隊而言，固定抽樣與月度資料提供了持續比較的基礎。不過，若要比較不同職業或產品，應先確認資料起始月份、任務涵蓋率的計算方式，以及是否採累計口徑；例如
    Cowork 工作階段從 2026 年 4 月才進入樣本。
  limitations: 新序列不是舊報告的直接延續 Anthropic 建議將本次發布視為新的基準，觀察趨勢時比較此序列內的月份，而非直接對照過去報告的數字。這些資料描述的是
    Claude 的使用情況，素材未提供足夠證據，將上述變化直接推論為整體經濟效果，或解釋國家收入與使用量之間的因果關係。
  validation: 驗證趨勢時，先固定資料版本與比較條件 建議分析者先選定同一資料版本，並在新序列內比較目標月份；控制產品、職業範圍及累計或單月口徑，再檢查變更紀錄。若後續資料修訂，可用相同條件重新計算，觀察任務佔比或職業涵蓋率的趨勢是否改變。
title_zh: Anthropic 月更經濟指數，重建使用基準
tldr: Anthropic 改為月更 Claude 使用資料，分析趨勢時需以新序列為基準。
evidence:
- claim: '- 任務分布：2024 年 10 月，最常見的 1% 任務佔約 32% 的對話；2026 年 10 月降至 26%。同期，最常見的 10% 任務佔比從
    79% 降至 68%。'
  excerpt: ''
- claim: '- 職業任務涵蓋：若累計計算自 2024 年 4 月以來曾出現在 Chat 和 Cowork 對話中的任務，至少有 25% 任務被涵蓋的職業佔比，從當時的
    4.6% 升至 2026 年 10 月的 10.5%。若只計算各月份出現的任務，則從 4.6% 升至 7.7%。'
  excerpt: ''
- claim: '- 國家差異：Anthropic 以各國佔 Claude 使用量的比例，相對於其佔工作年齡人口的比例衡量使用情形。根據其分析，收入差異可解釋的國家間使用差異，從
    2024 年 10 月的 66% 升至 2026 年 10 月的 85%。'
  excerpt: 'Countries now follow this pattern more closely: differences in income
    explained 66% of the variation in usage in October 2024 and 85% in October 2026
    (Figure 3).'
- claim: '- Claude Code 產出：2026 年 5 月至 10 月，與修復、建置或設定軟體相關的工作階段佔比從 56% 降至 45%；產出文件、報告與分析的佔比則從
    19% 升至 23%。'
  excerpt: The share of sessions related to fixing, building, or configuring software
    fell from 56% in May 2026 to 45% in October, while the share producing documents,
    reports, and analysis rose from 19% to 23% over the same period (Figure 4).
model: gpt-6.1-terra
generated_at: '2026-12-15T13:31:40.593591'
pinned: true
---

📌 Anthropic 月更經濟指數，重建使用基準

TL;DR：Anthropic 改為月更 Claude 使用資料，分析趨勢時需以新序列為基準。

🎣 Claude 的用途正在擴散，但這不代表可以直接拿新數字與舊報告比較。Anthropic 重建了經濟指數的資料管線，連抽樣、分類與地理資料都變了。

🤔 **資料改為月更，但仍有約 45 天延遲**

Anthropic Economic Index 追蹤 Claude 在不同職業、產業與地區的使用情況，並開放基礎資料供研究者和政策制定者使用。Anthropic 表示，系統改進讓它能以接近即時的方式追蹤使用變化，因此從這次發布開始改為每月公布資料；完整報告則仍會定期發布。

每月資料預計在該月底後約 45 天公布，歷史資料也可能隨分類方法改進而修訂，每次修訂都會附上變更紀錄。

本次資料涵蓋至 2026 年 10 月，包括 Chat 和 Cowork、第一方（1P）API，以及 Claude Code 的標準化月度資料集。Chat 的月度時間序列可回溯至 2024 年 4 月；1P API 與 Claude Code 的資料則從 2026 年 4 月開始。

🧩 **從單週抽樣改為每小時抽樣，再彙整成月資料**

新管線與過去報告有四項主要差異：

- **抽樣**：過去報告大約抽取一週的資料；現在按產品每小時抽取固定數量的對話，再按月彙整。
- **分類**：過去各報告使用分類當時最新的 Claude Sonnet 模型；本次則用 Sonnet 4.6 分類所有月份。分類器現在能看到更多對話內容，包括通常包含主要使用者請求的開頭。
- **職業分類與篩選**：新版使用較新的 O*NET 資料庫與標準職業分類（Standard Occupational Classification，SOC），並依 O*NET 階層提供不同層級的工作活動類別；流量排除規則則一致套用於完整歷史。
- **地理位置**：使用較新的位置資料庫，將對話對應至國家與次區域。

Anthropic 表示，未來可能改用較新的分類模型，並在變更紀錄中記載變更及其對資料的影響。

📊 **熱門任務佔比下降，職業任務涵蓋率上升**

Anthropic 在這次發布中指出：

- **任務分布**：2024 年 10 月，最常見的 1% 任務佔約 32% 的對話；2026 年 10 月降至 26%。同期，最常見的 10% 任務佔比從 79% 降至 68%。
- **職業任務涵蓋**：若累計計算自 2024 年 4 月以來曾出現在 Chat 和 Cowork 對話中的任務，至少有 25% 任務被涵蓋的職業佔比，從當時的 4.6% 升至 2026 年 10 月的 10.5%。若只計算各月份出現的任務，則從 4.6% 升至 7.7%。
- **國家差異**：Anthropic 以各國佔 Claude 使用量的比例，相對於其佔工作年齡人口的比例衡量使用情形。根據其分析，收入差異可解釋的國家間使用差異，從 2024 年 10 月的 66% 升至 2026 年 10 月的 85%。
- **Claude Code 產出**：2026 年 5 月至 10 月，與修復、建置或設定軟體相關的工作階段佔比從 56% 降至 45%；產出文件、報告與分析的佔比則從 19% 升至 23%。

💡 **月度序列適合觀察變化，前提是先對齊口徑**

對研究 AI 使用趨勢的團隊而言，固定抽樣與月度資料提供了持續比較的基礎。不過，若要比較不同職業或產品，應先確認資料起始月份、任務涵蓋率的計算方式，以及是否採累計口徑；例如 Cowork 工作階段從 2026 年 4 月才進入樣本。

⚠️ **新序列不是舊報告的直接延續**

Anthropic 建議將本次發布視為新的基準，觀察趨勢時比較此序列內的月份，而非直接對照過去報告的數字。這些資料描述的是 Claude 的使用情況，素材未提供足夠證據，將上述變化直接推論為整體經濟效果，或解釋國家收入與使用量之間的因果關係。

🎯 **驗證趨勢時，先固定資料版本與比較條件**

建議分析者先選定同一資料版本，並在新序列內比較目標月份；控制產品、職業範圍及累計或單月口徑，再檢查變更紀錄。若後續資料修訂，可用相同條件重新計算，觀察任務佔比或職業涵蓋率的趨勢是否改變。

🔗 **來源**
- 標題：Anthropic Economic Index data release: December 2026
- 作者／機構：Anthropic
- 連結：https://www.anthropic.com/research/economic-index-data-release-december-2026

#Anthropic #Claude #EconomicIndex #AIUsage #DataRelease #TimeSeries #OccupationalAnalysis #DataClassification #ClaudeCode #AIResearch
