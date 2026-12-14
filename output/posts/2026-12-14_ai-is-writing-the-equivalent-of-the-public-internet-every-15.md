---
title: AI is writing the equivalent of the public internet every 15 days
source: Hacker News
url: https://www.sid.ai/research/llm-output-vs-human-text
evidence_grade: B
insights:
  facts: 約 15Q 輸出 token，對照 8.7Q 文字存量 以下均為 SID Research 對 2026 年的估計，Q 代表千兆的千倍，即 10
    的 15 次方： - 全球 LLM 處理量約 200–230Q，其中約 6.5% 為輸出 token，作者估計輸出總量約 15Q。 - 數位文字存量約 8.7Q，其中可索引公開網路約
    0.6Q，私人數位文字約 8.1Q。 - 以約 15Q 除以 8.7Q，換算約為 1.7 倍；這是全年輸出量與累積文字存量的比較。 作者也估計，2026 年
    LLM 每 15 天產生相當於可索引公開網路存量的輸出量。不過，這些數字不是對全球所有文字的直接普查。
  analysis: 生成量暴增，不代表公開語料同步成長 研究估計，多數 LLM 輸出並未進入上述兩類文字語料。如果團隊要用公開網路規模推測 AI 文字的產生速度，這項比較提醒我們：可搜尋到的文字與模型實際輸出，可能是不同的衡量對象。
  limitations: 私人文字規模與輸出流向仍缺直接證據 私人文字無法透過搜尋結果直接取得，其規模是研究估計值；公開與私人語料也未排除 AI 文字。此外，片段未提供完整的第三種估算法修正細節，也未證實
    LLM 輸出如何影響公開網路的成長速度。
  validation: 建議先統一口徑，再比較估算結果 若要評估這類數字的可信度，建議固定年份與地理範圍，分別比較「總處理 token」及「輸出 token」，再測試平均價格與市場佔比假設變動時，估計結果的幅度。決策時可觀察不同方法得出的範圍是否仍足以支持原結論；這是驗證建議，並非已完成的測試。
title_zh: AI 每 15 天生成一個公開網路？
tldr: 研究估算 LLM 輸出量，提醒工程師區分生成量與可取得的文字存量。
evidence:
- claim: '- 全球 LLM 處理量約 200–230Q，其中約 6.5% 為輸出 token，作者估計輸出總量約 15Q。'
  excerpt: 'Key findings include: Global LLM token volume for 2026 will likely fall
    between 200-230Q, of which approximately 6.5% are output tokens, for a total of
    approximately 15Q.'
- claim: '- 數位文字存量約 8.7Q，其中可索引公開網路約 0.6Q，私人數位文字約 8.1Q。'
  excerpt: We estimate that the entire, accumulated stock of human-generated digital
    text is around 8.7Q tokens, with 0.6Q on the indexed public web and 8.1Q not on
    the indexed public web across private messages, emails, software tools, cloud
    and local files, etc.
- claim: '- 以約 15Q 除以 8.7Q，換算約為 1.7 倍；這是全年輸出量與累積文字存量的比較。'
  excerpt: Comparing the volumes of LLM output and human-authored text We present
    evidence suggesting that, as of December 2026, LLMs will have likely generated
    1.7x as many output tokens as humans have written across all digital sources,
    e.g.
model: gpt-6.1-terra
generated_at: '2026-12-14T07:11:57.421758'
score: 80
---

📌 AI 每 15 天生成一個公開網路？

TL;DR：研究估算 LLM 輸出量，提醒工程師區分生成量與可取得的文字存量。

🎣 一個搜尋引擎可索引的公開網路，累積了多少文字？這份研究估計，2026 年的 LLM 平均每 15 天就能產生等量的輸出 token。

但「產生等量文字」不等於這些文字都出現在網路上。這個比較把全年生成流量，與某個時間點累積的文字存量放在一起，解讀時必須先看清範圍。

🤔 **比較的是 LLM 輸出，與公開及私人文字存量**

研究將 LLM 輸出 token 定義為總處理 token 扣除輸入與快取 token。另一側則包含兩類文字：

- **可索引公開網路**：搜尋引擎結果頁面能找到的公開網站文字。
- **私人數位文字**：搜尋結果找不到的文字，例如私人訊息、電子郵件、文件與企業軟體系統中的內容。

研究將兩者合稱「人類生成的數位文字」，但沒有從中移除 AI 生成內容。作者認為，大規模辨識 AI 文字的錯誤率未知；同時，這些語料規模主要從 2024 年估計值外推，因此認為混入 AI 文字的風險有限。

🧩 **三種估算法交叉比對，仍仰賴價格與市場假設**

研究以三種途徑估計 2026 年全球 LLM token 處理量：

1. **由上而下**：用 Anthropic 營收及其觀察到的 token 支出佔比推估全球支出，再除以假設的平均 token 價格。此法得到約 226Q。
2. **由下而上**：將 10 家模型與推論供應商公布的速率年化後加總，得到約 206Q。作者將其視為下限，因為涵蓋的供應商有限，且部分資料來自上半年。
3. **檢視第三方估計**：研究比對其他機構的估計，並表示修正了一項已知錯誤；提供的片段未說明該修正的細節。

相較於只展示一張缺乏來源與分析的預測圖，這份研究至少公開了估算口徑，並以多種途徑交叉比對。但由上而下的方法仍取決於營收成長、支出佔比與平均價格能否代表全球市場。

📊 **約 15Q 輸出 token，對照 8.7Q 文字存量**

以下均為 SID Research 對 2026 年的估計，Q 代表千兆的千倍，即 10 的 15 次方：

- 全球 LLM 處理量約 200–230Q，其中約 6.5% 為輸出 token，作者估計輸出總量約 15Q。
- 數位文字存量約 8.7Q，其中可索引公開網路約 0.6Q，私人數位文字約 8.1Q。
- 以約 15Q 除以 8.7Q，**換算**約為 1.7 倍；這是全年輸出量與累積文字存量的比較。

作者也估計，2026 年 LLM 每 15 天產生相當於可索引公開網路存量的輸出量。不過，這些數字不是對全球所有文字的直接普查。

💡 **生成量暴增，不代表公開語料同步成長**

研究估計，多數 LLM 輸出並未進入上述兩類文字語料。如果團隊要用公開網路規模推測 AI 文字的產生速度，這項比較提醒我們：可搜尋到的文字與模型實際輸出，可能是不同的衡量對象。

⚠️ **私人文字規模與輸出流向仍缺直接證據**

私人文字無法透過搜尋結果直接取得，其規模是研究估計值；公開與私人語料也未排除 AI 文字。此外，片段未提供完整的第三種估算法修正細節，也未證實 LLM 輸出如何影響公開網路的成長速度。

🎯 **建議先統一口徑，再比較估算結果**

若要評估這類數字的可信度，建議固定年份與地理範圍，分別比較「總處理 token」及「輸出 token」，再測試平均價格與市場佔比假設變動時，估計結果的幅度。決策時可觀察不同方法得出的範圍是否仍足以支持原結論；這是驗證建議，並非已完成的測試。

🔗 **來源**
- 標題：AI is writing the equivalent of the public internet every 15 days
- 作者／機構：SID Research；theanonymousone（Hacker News）
- 連結：https://www.sid.ai/research/llm-output-vs-human-text

#LLM #Tokens #GenerativeAI #MachineLearning #DataAnalysis #WebData #DigitalText #Inference #Estimation #AIResearch
