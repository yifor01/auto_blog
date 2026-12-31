---
title: How LLMs work, an intuitive and visual guide
source: Hacker News
url: https://www.jonathanlhuang.com/llms/
evidence_grade: A
insights:
  facts: 示例數字說明機率，並非效能比較 作者提供的 50%、30%、20%，來自二元模型的「is」列；0.9 與 0.1 則來自 Transformer
    的示意輸出。兩者用來說明預測方式，素材未提供實測資料集、評估指標或正式基準比較，因此不能據此判定效能差距。
  analysis: 選擇預測方式，也是在取捨上下文與表示方式 若團隊要理解下一 token 預測，二元模型的固定機率表便於檢視；若問題需要區分前文中的國名，素材所描述的
    Transformer 輸出則能納入更多上下文。不過，僅憑這段素材，無法比較兩者的實際運算成本或準確率。
  limitations: 查表問題與 Transformer 完整機制仍需分開看 長上下文查表的表格膨脹與未見序列問題，是素材針對簡單查表方法指出的限制。另一方面，片段未展開
    Transformer 在嵌入之後如何完成計算，也沒有提供不同上下文長度下的實測結果。
  validation: 建議用成對輸入檢查上下文影響 若要驗證這個差異，可建議使用相同詞彙表與成對輸入，例如只替換句中的國名，分別記錄兩種模型對候選下一 token
    的機率。比較時應固定輸入格式，並另外定義正確答案與評估指標；這是建議的測試方式，並非素材已執行的實驗。
title_zh: 從二元模型理解 LLM 預測
tldr: 從二元模型比較 LLM，理解上下文如何影響下一個 token 的預測。
evidence:
- claim: '- Paris 的機率是 50%。'
  excerpt: Bigram language model Bigram language model Next word The capital of France
    Germany is Paris Berlin Rome London Current word The 0.0 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 0.0 0.0 capital 0.0 0.0 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 of 0.0 0.0 0.0 0.4
    0.4 0.0 0.1 0.05 0.05 0.0 France 0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 Germany
    0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 is 0.0 0.0 0.0 0.0 0.0 0.0 0.5 0.3 0.2
    0.0 Paris 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 Berlin 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 0.0 0.0 0.0 Rome 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 London 1.0 0.0 0.0
    0.0 0.0 0.0 0.0 0.0 0.0 0.0 Each row shows the probabilities of the next word
    One of the simplest ways to predict the next word is through the bigram
- claim: '- Berlin 的機率是 30%。'
  excerpt: Bigram language model Bigram language model Next word The capital of France
    Germany is Paris Berlin Rome London Current word The 0.0 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 0.0 0.0 capital 0.0 0.0 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 of 0.0 0.0 0.0 0.4
    0.4 0.0 0.1 0.05 0.05 0.0 France 0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 Germany
    0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 is 0.0 0.0 0.0 0.0 0.0 0.0 0.5 0.3 0.2
    0.0 Paris 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 Berlin 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 0.0 0.0 0.0 Rome 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 London 1.0 0.0 0.0
    0.0 0.0 0.0 0.0 0.0 0.0 0.0 Each row shows the probabilities of the next word
    One of the simplest ways to predict the next word is through the bigram
- claim: '- Rome 的機率是 20%。'
  excerpt: Bigram language model Bigram language model Next word The capital of France
    Germany is Paris Berlin Rome London Current word The 0.0 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 0.0 0.0 capital 0.0 0.0 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 of 0.0 0.0 0.0 0.4
    0.4 0.0 0.1 0.05 0.05 0.0 France 0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 Germany
    0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 is 0.0 0.0 0.0 0.0 0.0 0.0 0.5 0.3 0.2
    0.0 Paris 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 Berlin 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 0.0 0.0 0.0 Rome 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 London 1.0 0.0 0.0
    0.0 0.0 0.0 0.0 0.0 0.0 0.0 Each row shows the probabilities of the next word
    One of the simplest ways to predict the next word is through the bigram
- claim: 因此，將 France 換成 Germany，模型就能依不同上下文調整「is」之後的機率。素材中的 Transformer 示意表，對「The capital
    of France is」給出 Paris 0.9、Berlin 0.1；這同樣是示例，不是實測結果。
  excerpt: END Input sequence The 0.0 0.9 0.0 0.0 0.0 0.0 0.1 0.0 0.0 0.0 0.0 0.0
    capital 0.0 0.0 1.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 0.0 of 0.0 0.0 0.0 0.6 0.4
    0.0 0.0 0.0 0.0 0.0 0.0 0.0 France 0.0 0.0 0.0 0.0 0.0 1.0 0.0 0.0 0.0 0.0 0.0
    0.0 is 0.0 0.0 0.0 0.0 0.0 0.0 0.9 0.1 0.0 0.0 0.0 0.0 Like our bigram language
    model, a transformer-based LLM predicts the next token
- claim: 作者提供的 50%、30%、20%，來自二元模型的「is」列；0.9 與 0.1 則來自 Transformer 的示意輸出。兩者用來說明預測方式，素材未提供實測資料集、評估指標或正式基準比較，因此不能據此判定效能差距。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-31T22:50:42.293080'
score: 66
---

📌 從二元模型理解 LLM 預測

TL;DR：從二元模型比較 LLM，理解上下文如何影響下一個 token 的預測。

🎣 **同樣以「is」結尾，答案卻不該一樣**

「The capital of France is」與「The capital of Germany is」只有一個國名不同。但如果模型只看最後一個字，這兩句話的下一個字機率將完全相同。

作者 jonathanhuang 從這個限制出發，對照二元語言模型與以 Transformer 為基礎的 LLM，說明上下文如何改變下一個 token 的預測。

🤔 **二元模型只依目前 token 查表**

二元語言模型（bigram language model）使用機率表：每一列對應目前的 token，列中的數值則表示下一個 token 的機率。

在素材的示例中，輸入以「is」結尾時，模型從「is」那一列抽樣：

- Paris 的機率是 50%。
- Berlin 的機率是 30%。
- Rome 的機率是 20%。

這些是示例表格中的機率，不是模型效能測試結果。由於查表只使用目前的 token，前面的國名是 France 或 Germany，都不會改變「is」這一列的機率。

🧩 **反覆抽樣，讓模型逐步產生文字**

模型的詞彙表（vocabulary）不只包含單字，也需要包含標點符號和結束標記。素材將這些元素稱為 token，並以 12 個 token 的詞彙表示範。

產生一段文字的流程是：

1. 將輸入文字轉成 token。
2. 預測下一個 token 的機率分布。
3. 從機率分布中抽樣。
4. 若抽到結束標記就停止；否則將新 token 接回輸入，重複預測。

這種把先前輸出接回來、逐個 token 產生文字的方式稱為**自迴歸（autoregressive）生成**。在二元模型中，雖然先前輸出會被接回序列，每次查表仍只看目前的 token。

🤔 **增加查表上下文，代價是表格變大**

一個改進方式是用更多 token 當查表依據，例如讓「France is」和「Germany is」分別對應不同的列。但查表上下文越長，表格規模就越大，精確序列未曾在資料中出現的機會也越高。

素材以 12 個 token、回看 3 個 token 為例：共有 12 × 12 × 12 個可能的列，每列再存放 12 個下一 token 機率，總計 **20,736 個表格項目**。

另一個問題是未見過的序列。如果某個查表序列從未出現在訓練資料中，素材描述的簡單計數方法會使該列的項目全為零，因而無法抽樣。

🧩 **Transformer 依輸入序列調整機率**

和二元模型一樣，以 Transformer 為基礎的 LLM 也會對詞彙表產生下一個 token 的機率分布。差別在於，二元模型使用固定的查表列；素材將 LLM 的輸出描述為依輸入序列產生的表格，每列預測時都能考慮截至該位置的所有 token。

因此，將 France 換成 Germany，模型就能依不同上下文調整「is」之後的機率。素材中的 Transformer 示意表，對「The capital of France is」給出 Paris 0.9、Berlin 0.1；這同樣是示例，不是實測結果。

作者指出，LLM 將訓練所得資訊編碼為權重（weights），再透過矩陣乘法及其他運算，依輸入序列計算機率。

🧩 **從 token ID 到嵌入向量**

素材進一步介紹推論流程的前段：

1. **詞元化（tokenization）**：將文字轉為 token ID。示例中，「The capital of France is」對應 ID 序列 `[0, 1, 2, 3, 5]`。
2. **嵌入（embedding）查表**：ID 本身是任意編號，不能表達 token 之間的關係；嵌入表則把每個 token 對應到一組訓練時學得的數字。

示例中的每個嵌入向量有 3 個數字，可想成三維空間中的一個點。素材片段只介紹到這個階段，未提供後續完整運算流程。

📊 **示例數字說明機率，並非效能比較**

作者提供的 50%、30%、20%，來自二元模型的「is」列；0.9 與 0.1 則來自 Transformer 的示意輸出。兩者用來說明預測方式，素材未提供實測資料集、評估指標或正式基準比較，因此不能據此判定效能差距。

💡 **選擇預測方式，也是在取捨上下文與表示方式**

若團隊要理解下一 token 預測，二元模型的固定機率表便於檢視；若問題需要區分前文中的國名，素材所描述的 Transformer 輸出則能納入更多上下文。不過，僅憑這段素材，無法比較兩者的實際運算成本或準確率。

⚠️ **查表問題與 Transformer 完整機制仍需分開看**

長上下文查表的表格膨脹與未見序列問題，是素材針對簡單查表方法指出的限制。另一方面，片段未展開 Transformer 在嵌入之後如何完成計算，也沒有提供不同上下文長度下的實測結果。

🎯 **建議用成對輸入檢查上下文影響**

若要驗證這個差異，可建議使用相同詞彙表與成對輸入，例如只替換句中的國名，分別記錄兩種模型對候選下一 token 的機率。比較時應固定輸入格式，並另外定義正確答案與評估指標；這是建議的測試方式，並非素材已執行的實驗。

🔗 **來源**
- 標題：How LLMs work, an intuitive and visual guide
- 作者／機構：jonathanhuang
- 連結：https://www.jonathanlhuang.com/llms/

#LLM #Transformer #LanguageModel #Bigram #Tokenization #Embedding #Autoregressive #NextTokenPrediction #MachineLearning #NaturalLanguageProcessing
