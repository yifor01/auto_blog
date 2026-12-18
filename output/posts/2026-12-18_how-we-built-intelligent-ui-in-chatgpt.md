---
title: How we built Intelligent UI in ChatGPT
source: OpenAI Blog
url: https://openai.com/index/how-we-built-intelligent-ui
evidence_grade: B
insights:
  facts: 來源描述取捨，未提供量化比較 OpenAI 指出，HTML 生成需要較多 token，預製卡片則只需少量 token 指定參數；但摘錄沒有提供各格式的
    token 數、延遲或效能測試結果，也沒有量化 Intelligent UI 相對於既有方式的改善幅度。
  analysis: 介面需求多變時，彈性值得評估 如果團隊面對大量難以預先枚舉的回答形式，能依回答調整介面的方案可能比逐一製作卡片更有吸引力；但前提是團隊願意支援相應的編譯、執行與渲染元件。對格式固定的需求，預製卡片仍可能是較直接的選擇。
  limitations: 原生渲染不等於所有情境都更快 摘錄未公開新格式的詳細規格、支援範圍與量化效能，也沒有提供跨平臺比較。因此，目前不能斷定 Intelligent
    UI 在所有回答或裝置上都比 HTML 或預製卡片更快、更穩定。
  validation: 建議以相同任務比較三種呈現方式 若要評估類似設計，建議先選一個固定任務，例如雙地點天氣比較，分別測試預製卡片、HTML 與動態介面。控制輸入和資訊內容一致，再比較生成時間、token
    用量、互動是否符合需求，以及行動裝置上的穩定性。這是建議的驗證方式，並非來源已完成的測試。
title_zh: OpenAI 如何讓回答變成介面
tldr: OpenAI 為 ChatGPT 引入新回應格式，探索文字之外的原生互動介面。
model: gpt-6.1-terra
generated_at: '2026-12-18T21:18:39.167815'
pinned: true
---

📌 **OpenAI 如何讓回答變成介面**

TL;DR：OpenAI 為 ChatGPT 引入新回應格式，探索文字之外的原生互動介面。

🎣 模型能解釋複雜概念，卻不一定能只靠文字讓人理解；它能提出做法，也不代表文字是執行任務的最佳介面。

OpenAI 因此打造 Intelligent UI，讓 ChatGPT 的回答不再只依賴 Markdown，而能針對回答呈現視覺化與互動介面。

🤔 **Markdown 精簡易串流，但互動能力有限**

OpenAI 表示，Markdown 適合作為預設格式：它精簡、使用的 token 較少，語法簡單，也能在回答串流時逐步呈現。此外，預訓練資料中有大量 Markdown，模型已經熟悉這種格式。

但 Markdown 主要提供文字與基本格式，例如標題和表格。當使用者需要比較資訊、理解圖解或操作工具時，文字未必是最容易使用的呈現方式。

🧩 **新回應格式同時描述畫面與互動**

Intelligent UI 的核心是一種表達能力更強的回應格式，用來決定使用者看到什麼，以及如何與回答互動。為了支援這種格式，OpenAI 更新了 ChatGPT 的回應堆疊，加入：

- **伺服器端編譯器（server-side compiler）**
- **用戶端執行環境（client runtime）**
- **平臺原生渲染器（platform-native renderers）**

素材中的介面範例包括食譜份量調整、文件差異比較與跑步成績圖表。不過，摘錄沒有說明新格式的語法、編譯流程或互動狀態如何管理，因此無法據此判斷這些功能的具體實作方式。

🧩 **HTML 有彈性，預製卡片速度快，兩者各有取捨**

OpenAI 在新系統之前嘗試過兩種擴充 Markdown 的方式：

- **直接產生 HTML**：模型能自由建立符合請求的視覺化或互動介面，但描述版面、樣式和行為需要較多 token。行動裝置還必須透過 WebView 渲染，OpenAI 表示，多個 WebView 同時開啟時曾造成應用程式當機，介面也有嵌入網頁的割裂感。
- **預製回答卡片**：模型只需用少量 token 指定參數，用戶端就能呈現原生介面，適合天氣等格式可預期的請求。但卡片的版面與功能必須預先設計；例如單地點天氣卡片無法直接把兩個城市的預報並排比較。

Intelligent UI 要處理的正是這個取捨：讓回答比預製卡片更能適應不同請求，同時追求聊天介面的速度與原生感。

📊 **來源描述取捨，未提供量化比較**

OpenAI 指出，HTML 生成需要較多 token，預製卡片則只需少量 token 指定參數；但摘錄沒有提供各格式的 token 數、延遲或效能測試結果，也沒有量化 Intelligent UI 相對於既有方式的改善幅度。

💡 **介面需求多變時，彈性值得評估**

如果團隊面對大量難以預先枚舉的回答形式，能依回答調整介面的方案可能比逐一製作卡片更有吸引力；但前提是團隊願意支援相應的編譯、執行與渲染元件。對格式固定的需求，預製卡片仍可能是較直接的選擇。

⚠️ **原生渲染不等於所有情境都更快**

摘錄未公開新格式的詳細規格、支援範圍與量化效能，也沒有提供跨平臺比較。因此，目前不能斷定 Intelligent UI 在所有回答或裝置上都比 HTML 或預製卡片更快、更穩定。

🎯 **建議以相同任務比較三種呈現方式**

若要評估類似設計，建議先選一個固定任務，例如雙地點天氣比較，分別測試預製卡片、HTML 與動態介面。控制輸入和資訊內容一致，再比較生成時間、token 用量、互動是否符合需求，以及行動裝置上的穩定性。這是建議的驗證方式，並非來源已完成的測試。

🔗 **來源**
- 標題：How we built Intelligent UI in ChatGPT
- 作者／機構：Andrew Chen、Ethan Kay／OpenAI
- 連結：https://openai.com/index/how-we-built-intelligent-ui

#OpenAI #ChatGPT #IntelligentUI #GenerativeUI #LLM #UserInterface #NativeRendering #Streaming #HTML #Markdown
