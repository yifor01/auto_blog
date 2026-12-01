---
title: 'How Canva Competes in the AI Era: Models, Evals & MCP'
source: Latent Space
url: https://latent.space/p/canva/
model: gpt-6.1-terra
generated_at: '2026-12-01T08:02:42.434326'
score: 82
---

📌 Canva AI 策略：模型、評測與 MCP

TL;DR：Canva 結合自研影像模型、使用者回饋與 MCP，讓設計能力融入 AI 工作流程。

🎣 AI 生成圖片後，設計工作就完成了嗎？Canva AI 研究主管 Stef Corazza 認為，生成結果只能達到使用者意圖的 70% 至 80%，因此後續編輯能力仍然重要。

Canva 的做法不只是推出影像模型：它也把評測納入訓練回饋，並透過 MCP 將產品能力提供給 AI 助手。

🧩 **Craft 先規劃版面，再生成圖片**

Canva Craft 是從頭建置並訓練的基礎模型（foundation model），可用於影像生成與編輯。專案於 2025 年底啟動，訓練資料來源包括購買的資料、Canva 製作的內容，以及使用者授權使用的資料。

Craft 的生成流程可分為兩步：

1. **規劃版面**：先處理元素之間的階層與空間關係。Corazza 將這類規劃比作 3D 設計中的場景圖（scene graph）。
2. **生成像素**：再透過擴散（diffusion）將規劃轉換成影像。

版面規劃並非 Craft 獨有；報導也提到 Reve 與 Ideogram 的影像模型採用類似做法。

📊 **評測進入訓練迴圈，而非只在完成後進行**

Corazza 表示，Canva 使用一套包含九項準則的設計評分規準評估圖片，結果再回饋至模型訓練。摘要僅提及其中的設計可讀性與對比度，未列出完整準則。

他認為，評測是建模的一部分：團隊透過持續的回饋迴圈改善模型接觸到的內容，並提供更有用的資料。

Canva 也看重使用者在編輯器內工作的偏好資訊。Corazza 認為，這可能比單純的「讚或倒讚」提供更細緻的線索。

📊 **Craft 的每張圖片成本較低，排名則有變動**

報導指出，Craft 推出時在 DesignArena 的影像排行榜排名第四，報導時已降至第十二。DesignArena 列出的 Craft 成本為每張圖片 0.03 美元，低於報導所比較的 OpenAI 領先影像模型的 0.053 美元，以及 Microsoft MAI-Image-2.7 的 0.035 美元。

Corazza 則認為，前五或前十名模型之間的差異，已小於人類品味之間的差異。這是他對模型比較的看法，並非報導提供的量化結論。

🧩 **Craft 生成圖片，Brush 編輯周邊設計**

Craft 已透過 Canva AI 中的 Dream Lab 在全球提供。Canva 希望持續提升 Craft 的速度與可編輯性，讓使用者能調整生成結果。

另一個模型 Brush 是用於設計的視覺語言模型（vision-language model），可編輯 Canva 設計中的文字、版面與其他元素。Canva 將兩者的分工概括為：**Craft 生成圖片，Brush 精修圖片周邊的設計**。

與 Craft 不同，Brush 以開放權重模型（open weights model）為基礎，而非從頭訓練。Canva 未透露所用的基礎模型；Corazza 表示，這個基礎模型可能改變，過去也經常更換。Brush 目前在 Canva AI 的 Pro 方案中提供，未來計畫擴大開放。

💡 **影片使用外部模型，MCP 對接 AI 助手**

Canva 目前決定不從頭打造影片生成模型，而是搭配外部模型。報導以透過 MCP 使用 ByteDance 的 Seedance 2.5 為例，說明使用者可在 AI 助手內使用 Canva 的 AI 影片生成功能。

Canva 也已正式開放 MCP，並向 AI 助手提供更多功能。Corazza 表示，透過 MCP 或 API 取得的功能，與 Canva 面向使用者的產品功能相同；企業內部人員也能藉此建立自訂應用程式與工作流程。

🎯 **把評測、編輯與整合視為同一條工作流程**

對工程師而言，Canva 的案例提供兩個值得關注的方向：一是將設計評測回饋納入模型改進，而不只在模型完成後評分；二是透過 MCP 或 API，讓既有產品能力進入自訂應用程式與 AI 助手工作流程。

同時，Craft 與 Brush 的分工也反映出一個產品設計重點：生成圖片只是起點，使用者仍需要後續調整設計的能力。

🔗 **來源**
- 標題：How Canva Competes in the AI Era: Models, Evals & MCP
- 作者／機構：Latent Space
- 連結：https://latent.space/p/canva/

#Canva #GenerativeAI #ImageGeneration #ImageEditing #ModelEvaluation #MCP #VisionLanguageModel #DiffusionModels #DesignAI #AIAgents
