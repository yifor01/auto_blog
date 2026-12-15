---
title: Personalizing Seller Forum discussions for over a million sellers across five
  stores
source: Amazon Science
url: https://www.amazon.science/blog/personalizing-seller-forum-discussions-for-over-a-million-sellers-across-five-stores
evidence_grade: A
insights:
  facts: 四週測試中，點擊率提升 36% Amazon 表示，在為期四週的 A/B 測試中，系統的點擊率提升 36%，投票互動提升 57%。每日約 6 億組配對則是橫跨五個站點的推論規模。
    這些數字由 Amazon 提供；素材未交代 A/B 測試的對照組具體設定、各組樣本數、原始指標或統計顯著性。雖然個人化系統導入前的動態消息依熱門度排序，仍不能僅憑素材確認它就是此次測試的完整對照設定。
  analysis: 分層設計的價值，在於把成本留給需要語意判斷的環節 從提供的架構與測試結果來看，需要處理大量結構化推薦資料的團隊，可以考慮類似分工：先以排序模型處理大規模配對，再針對內容品質使用較有針對性的語言判斷。
    這項設計也帶來取捨。延遲標籤回補可減少假負例，但犧牲資料新鮮度；精簡嵌入有助保留業務特徵訊號，但需要以下游推薦表現確認，不能只看向量的最近鄰品質。
  limitations: 整體成效不等於各個元件的獨立貢獻 素材沒有拆解業務特徵、重複曝光過濾或 LLM 內容選擇各自帶來多少提升，也未提供成本、延遲、各站點成效或內容分類錯誤率。因此，無法據此判定哪個元件貢獻最大，或確認相同取捨適用於其他社群。
  validation: 建議以受控比較驗證推薦與選文的取捨 若要評估類似系統，建議先固定資料期間、候選討論串與評估條件，比較熱門度排序與個人化排序；再單獨檢驗加入曝光過濾或
    LLM 選文後的變化。決策時可同時觀察點擊與投票互動、推論成本和延遲，並抽查選文結果，避免只憑單一互動指標判斷內容是否有用。
title_zh: Amazon 賣家論壇推薦：樹模型搭配 LLM
tldr: Amazon 以樹模型排序、LLM 篩選論壇內容，兼顧推薦規模與內容品質。
evidence:
- claim: 📊 四週測試中，點擊率提升 36%
  excerpt: In a four-week A/B test, the system achieved a 36% increase in click-through
    rate and a 57% increase in voting engagement, demonstrating that connecting sellers
    with the right community discussions drives meaningfully higher engagement.
- claim: Amazon 表示，在為期四週的 A/B 測試中，系統的點擊率提升 36%，投票互動提升 57%。每日約 6 億組配對則是橫跨五個站點的推論規模。
  excerpt: In a four-week A/B test, the system achieved a 36% increase in click-through
    rate and a 57% increase in voting engagement, demonstrating that connecting sellers
    with the right community discussions drives meaningfully higher engagement.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:39:27.129708'
score: 89
---

📌 Amazon 賣家論壇推薦：樹模型搭配 LLM

TL;DR：Amazon 以樹模型排序、LLM 篩選論壇內容，兼顧推薦規模與內容品質。

🎣 **推薦內容受歡迎，不代表對每位賣家都有用**

Amazon 賣家論壇原本以討論串的熱門程度決定動態消息。這可能讓需求與多數人不同的賣家難以找到相關資訊，也可能放大標題聳動的內容。

Amazon 因此建立個人化系統，每天評估約 6 億組賣家與討論串配對。它沒有讓 LLM 負責整條推薦流程，而是把大規模排序、重複曝光控制與內容判斷交給不同元件。

🤔 **同一個論壇，賣家的資訊需求差異很大**

Amazon 的賣家論壇涵蓋美國、英國、德國、日本與印度五個站點，活躍賣家超過 100 萬。剛推出第一項產品的新賣家，與經營多個產品類別的成熟品牌，可能需要截然不同的資訊。

討論內容也從具體營運問題到開放式話題都有。熱門度排序雖然能呈現高互動討論，卻沒有考慮某個話題是否與個別賣家的業務情境相關。

🧩 **五階段流程將排序與內容判斷分工**

系統每天在 SageMaker Processing Jobs 執行，包含訓練資料準備、模型訓練、推論評分、內容選擇，以及新賣家的 warm-start（初始推薦）產生。素材未進一步說明 warm-start 的實作方式。

各階段採用不同工具：

- **XGBoost 梯度提升樹（gradient-boosted trees）**：根據結構化特徵，為賣家與討論串配對評分。
- **確定性規則**：限制同一討論串對同一賣家的重複曝光。
- **LLM 內容選擇**：判斷討論標題是否可能促進建設性的社群互動。

Amazon 的設計理念是讓 LLM 專注於較主觀的語言判斷，而非用於每個階段。Amazon 認為，對這個案例而言，全面使用 LLM 會大幅增加推論成本，且不會改善延遲或準確度；素材未提供支撐這項比較的量測數據。

🧩 **64 維語意向量保留空間給賣家特徵**

每組賣家與討論串配對使用三類特徵：

1. **賣家業務輪廓**：描述營運情境，即使互動紀錄有限，也能區分不同需求。
2. **行為訊號**：包含點擊、瀏覽、回覆、贊成票與反對票，近期行為的權重較高。
3. **內容嵌入（content embeddings）**：將討論標題表示為 64 維密集向量，以捕捉興趣與主題間的語意相似性，不必完全依賴關鍵字吻合。

這些向量由使用論壇貼文訓練的 FastText 淺層神經網路產生。Amazon 也評估過較高維度的替代方案，包括 Amazon Titan 文字嵌入與經指令微調的句子編碼器。

高維方案在保留的標題資料上，最近鄰品質略好，但下游測試未保住這項優勢。Amazon 指出，1,024 維嵌入削弱了賣家業務特徵在 XGBoost 排序中的訊號；64 維 FastText 則提供相近的語意收益，並保持特徵空間精簡，也讓每日流程不必為取得嵌入多一次連向 Bedrock 的網路請求。

🧩 **延遲點擊回補，換取較準確的訓練標籤**

排序模型使用「點擊／未點擊」二元標籤訓練。Amazon 選用提升樹，而非神經網路，理由是特徵類型混合且稀疏，部分賣家的互動歷史有限；提升樹也能原生處理缺失值與混合特徵類型。

訓練時的一個問題是：討論串顯示後，賣家可能過了數天才點擊。若太早收集標籤，就可能把實際會點擊的配對誤標為未點擊。

系統因此對前一週的訓練資料補入後續觀察到的點擊事件，再進行模型訓練。代價是訓練資料新鮮度延遲一週；Amazon 認為，考量賣家興趣相對穩定，這項取捨可以接受。模型也先在保留的週資料上離線調整，再進入 A/B 測試。

🧩 **曝光規則與 LLM 選文分別處理不同問題**

推論時，模型對活躍賣家與符合條件的討論串評分，移除低於相關性門檻的配對，並為每位賣家產生排序清單。推薦送出前還有兩項處理：

- **過度曝光過濾**：追蹤兩週內曾向賣家顯示的討論串；若同一討論串已在多個日期出現，就從後續推薦中移除，改用下一個高分候選項。
- **LLM 內容選擇**：透過 Amazon Bedrock 使用 Claude 評估討論標題，依語氣、內容充實程度等訊號，協助挑選可能促進建設性互動的討論。

為避免分類結果異常，系統對每日排除數量設有人工設定的硬性上限。若超過上限，系統會發出警報並回退到前一天的選擇結果，讓團隊調查。

📊 **四週測試中，點擊率提升 36%**

Amazon 表示，在為期四週的 A/B 測試中，系統的點擊率提升 **36%**，投票互動提升 **57%**。每日約 6 億組配對則是橫跨五個站點的推論規模。

這些數字由 Amazon 提供；素材未交代 A/B 測試的對照組具體設定、各組樣本數、原始指標或統計顯著性。雖然個人化系統導入前的動態消息依熱門度排序，仍不能僅憑素材確認它就是此次測試的完整對照設定。

💡 **分層設計的價值，在於把成本留給需要語意判斷的環節**

從提供的架構與測試結果來看，需要處理大量結構化推薦資料的團隊，可以考慮類似分工：先以排序模型處理大規模配對，再針對內容品質使用較有針對性的語言判斷。

這項設計也帶來取捨。延遲標籤回補可減少假負例，但犧牲資料新鮮度；精簡嵌入有助保留業務特徵訊號，但需要以下游推薦表現確認，不能只看向量的最近鄰品質。

⚠️ **整體成效不等於各個元件的獨立貢獻**

素材沒有拆解業務特徵、重複曝光過濾或 LLM 內容選擇各自帶來多少提升，也未提供成本、延遲、各站點成效或內容分類錯誤率。因此，無法據此判定哪個元件貢獻最大，或確認相同取捨適用於其他社群。

🎯 **建議以受控比較驗證推薦與選文的取捨**

若要評估類似系統，建議先固定資料期間、候選討論串與評估條件，比較熱門度排序與個人化排序；再單獨檢驗加入曝光過濾或 LLM 選文後的變化。決策時可同時觀察點擊與投票互動、推論成本和延遲，並抽查選文結果，避免只憑單一互動指標判斷內容是否有用。

🔗 **來源**
- 標題：Personalizing Seller Forum discussions for over a million sellers across five stores
- 作者／機構：Amazon
- 連結：https://www.amazon.science/blog/personalizing-seller-forum-discussions-for-over-a-million-sellers-across-five-stores

#Personalization #RecommendationSystems #XGBoost #GradientBoostedTrees #LLM #ContentSelection #FastText #FeatureEngineering #ABTesting #AmazonScience
