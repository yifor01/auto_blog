---
title: The Open Data Behind Nemotron Models
source: HuggingFace Blog
url: https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models
model: gpt-6.1-terra
generated_at: '2026-12-11T08:52:48.304464'
score: 89
---

📌 NVIDIA 公開 Nemotron 訓練資料

**TL;DR：**Nemotron 公開部分訓練資料，提供工程師檢視與建構資料集的參考。

開放模型權重，不代表開發者也能看到訓練資料。NVIDIA 這次整理了 Nemotron 3 與 3.5 系列使用的公開資料集，涵蓋從預訓練到後訓練的不同階段。

不過，公開資料並非完整訓練資料。理解各資料集的用途與範圍，才是實際使用的起點。

📊 **七款模型使用的 72 個資料集已公開**

文章指出，涵蓋的七款 Nemotron 3 與 3.5 模型中，共有 **72 個用於訓練的 Hugging Face 資料集**公開提供。每張 NVIDIA 資料集卡都列出使用該資料集訓練的 Nemotron 模型，以及資料建立方式與授權資訊。

依文章引述的評估，Mozilla 在 2026 年 9 月檢視 16 個值得關注的開放模型發布案例時，將 Nemotron 列為唯一有提供任何訓練資料的模型家族。

🧩 **預訓練資料結合網頁、程式碼與合成內容**

預訓練資料涵蓋語言、程式碼與專業領域內容。文章列出的例子包括：

- **Nemotron-CC**：從 Common Crawl 篩選的英文網頁文字，佔 Nemotron 3 Ultra 訓練資料組合的 9.1 兆個 token。
- **Nemotron-Pretraining-Code**：結合整理過的 GitHub 程式碼與合成程式碼。
- **Nemotron-CC-Math**：數學相關資料；另有科學、技術、工程、數學（STEM）推理、科學程式設計與法律等專門資料集。

部分資料由合成方式產生，例如重新措辭或翻譯的網頁，以及數學解答和法律文字。文章指出，Nemotron 3 Nano 與 3 Super 約以 25 兆個 token 訓練，3 Ultra 則約為 20 兆個。

🧩 **後訓練公開監督式資料與強化學習提示**

NVIDIA 在後訓練使用兩種主要技術：

- **監督式微調（supervised fine-tuning，SFT）**：以對話和解題範例教模型遵循指令、逐步推理及使用工具。公開資料涵蓋對話、數學、科學、程式碼、軟體工程、工具使用、安全與多語言等主題。許多範例由開放的教師模型撰寫答案，再經過篩選與驗證。
- **強化學習（reinforcement learning，RL）**：模型在可自動檢查的任務上練習，例如以單元測試檢查程式碼、以已知答案驗證數學題，或檢查工具呼叫的結構。公開內容主要是提示與環境；模型回應或行動則在 RL 過程中產生並接受評分。

NVIDIA 為部分模型公開基於 NeMo Gym 的 RL 訓練資料組合。僅 3 Ultra 的七個公開組合就包含約 33.8 萬個提示，其中約四分之一用於訓練指令遵循能力。

💡 **合成資料經過結構、正確性與內容篩選**

NVIDIA 表示，合成資料讓團隊能建立逐步數學解答、多輪工具使用等目標範例，而不必完全依賴人工蒐集與標註。文章也指出，這種方式提供組織分享訓練資料的機會，同時不必公開敏感或專有的來源紀錄。

生成範例投入訓練前，會經過三類檢查：

1. **結構檢查**：移除格式錯誤的範例，並篩除重複推理。
2. **自動驗證**：使用編譯器、數值檢查與語言識別等方式，找出錯誤或損壞的輸出。
3. **針對性內容篩選**：標記並移除與特定政治實體立場一致或宣揚民族主義敘事的輸出。

資料集卡會記錄對話資料由哪個模型生成，供使用者檢視。NVIDIA 也指出，Nemotron 模型並非以這些生成模型的權重作為起點；另有 Nemotron 3.5 Bolt E4B 建立於 Google 的 Gemma 模型之上。

⚠️ **公開的是訓練資料子集，不是全部內容**

文章明確指出，釋出的資料集只佔模型訓練資料的一部分。影像資料提供的是**標註與來源影像指引**，而非聲稱公開所有來源影像。

因此，評估或使用資料集時，仍應逐一查看資料集卡中的建立方式與授權資訊，不能把這些公開資料視為完整訓練組合。

🎯 **從資料集卡與訓練階段開始探索**

想研究開放模型資料的工程師，可以先依需求選擇預訓練、SFT 或 RL 資料，再透過資料集卡確認對應模型、建立方式與授權。對合成資料流程有興趣的團隊，也可將文章列出的生成、篩選與驗證步驟作為實作參考。

🔗 **來源**
- 標題：The Open Data Behind Nemotron Models
- 作者／機構：Hugging Face、NVIDIA
- 連結：https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models

#Nemotron #OpenData #TrainingData #SyntheticData #Pretraining #PostTraining #SupervisedFineTuning #ReinforcementLearning #HuggingFace #NVIDIA
