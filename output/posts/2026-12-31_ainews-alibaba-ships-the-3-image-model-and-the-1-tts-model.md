---
title: '[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image
  3.5 and Qwen Audio 4... but no longer open'
source: Latent Space
url: https://latent.space/p/ainews-alibaba-ships-the-3-image-model-and-the-1-tts-model-qwen-image-3-5-and-qwen-audio-4-but-no-lo/
evidence_grade: B
insights:
  facts: 圖像編輯榜第三，不等於所有任務都第三 Arena 的評測中，Qwen-Image-3.5 在 Image Edit 並列第三、獲 1,481 分，單次編輯成本中位數為
    0.01 美元；在 Multi Image Edit 則排名第四、獲 1,476 分。Artificial Analysis 的榜單則將它列為圖像編輯第五、文字生成圖像第八。素材未提供評測樣本數或完整測試條件。
    報導列出的圖像定價為：輸入圖像每張 0.008 美元；輸出圖像每張 1K 為 0.012 美元、2K 為 0.024 美元。
  analysis: 統一圖像模型可簡化選型，仍須納入平臺依賴 如果團隊同時需要生成與多輪編輯，單一模型可能有助於整合工作流程。不過，實際成本仍取決於輸入圖數、輸出解析度與編輯次數；語音模型也須考量目前僅有
    Aliyun API 的使用前提。
  limitations: 缺少訓練細節，無法解釋排名成因 素材沒有提供模型架構、訓練資料或完整評測方法，也未逐一確認這兩個模型的權重釋出狀態。因此，無法據此判斷技術優勢從何而來，或確認能否自行部署；排行榜結果也不能直接保證符合特定產品需求。
  validation: 建議用自身任務比較品質與總成本 導入前可選取代表性的圖像與語音任務，在相同輸入與評估條件下，與現有方案比較輸出品質、可接受的修改次數及每次任務總成本。圖像測試可特別納入多輪編輯、參考圖融合與透明背景需求；語音測試則應區分英文與中文。
title_zh: 阿里通義圖像語音登榜，開放性待釐清
tldr: Qwen 圖像與語音模型排名亮眼，但導入前須確認權重與使用成本。
evidence:
- claim: Arena 的評測中，Qwen-Image-3.5 在 Image Edit 並列第三、獲 1,481 分，單次編輯成本中位數為 0.01 美元；在
    Multi Image Edit 則排名第四、獲 1,476 分。Artificial Analysis 的榜單則將它列為圖像編輯第五、文字生成圖像第八。素材未提供評測樣本數或完整測試條件。
  excerpt: ''
- claim: 報導列出的圖像定價為：輸入圖像每張 0.008 美元；輸出圖像每張 1K 為 0.012 美元、2K 為 0.024 美元。
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-31T22:48:26.754353'
score: 74
---

📌 **阿里通義圖像語音登榜，開放性待釐清**

TL;DR：Qwen 圖像與語音模型排名亮眼，但導入前須確認權重與使用成本。

🎣 圖像編輯可以反覆修改百次，語音合成也登上排行榜第一，但高排名不代表工程師能自行部署或了解模型如何訓練。

Latent Space 報導，阿里巴巴推出 Qwen-Image-3.5 與 Qwen-Audio-4-TTS；報導同時指出，團隊不再預設釋出開放權重，且未公布訓練細節。

🧩 **圖像生成、編輯與多輪修改整合在同一模型**

Qwen-Image-3.5 統一支援文字生成圖像、圖像轉圖像，以及多輪編輯。相較需要分別處理這些任務的工作流程，它提供單一模型選項，但素材未說明其內部架構。

報導列出的功能包括：

- 宣稱超過 100 輪編輯仍能維持像素級穩定。
- 最多融合 10 張參考圖。
- 原生支援四通道 RGBA 透明度與多語言文字呈現。
- 輸出最高 420 萬像素，長寬比介於 1:8 至 8:1。

模型目前可透過 QwenCloud 與 fal 使用。素材未提供程式碼範例，也未說明各功能之間是否有使用限制。

🧩 **語音合成英文排名第一，API 僅限 Aliyun**

Qwen-Audio-4-TTS 在 Artificial Analysis 的兩項英文文字轉語音（text-to-speech, TTS）排行榜均名列第一；中文則排名第三。這些結果顯示它值得納入語音應用的候選名單，但素材未提供語音模型的架構或訓練方法。

報導指出，該模型的 API 目前僅能透過 Aliyun 使用。

📊 **圖像編輯榜第三，不等於所有任務都第三**

Arena 的評測中，Qwen-Image-3.5 在 Image Edit 並列第三、獲 1,481 分，單次編輯成本中位數為 0.01 美元；在 Multi Image Edit 則排名第四、獲 1,476 分。Artificial Analysis 的榜單則將它列為圖像編輯第五、文字生成圖像第八。素材未提供評測樣本數或完整測試條件。

報導列出的圖像定價為：輸入圖像每張 0.008 美元；輸出圖像每張 1K 為 0.012 美元、2K 為 0.024 美元。

💡 **統一圖像模型可簡化選型，仍須納入平臺依賴**

如果團隊同時需要生成與多輪編輯，單一模型可能有助於整合工作流程。不過，實際成本仍取決於輸入圖數、輸出解析度與編輯次數；語音模型也須考量目前僅有 Aliyun API 的使用前提。

⚠️ **缺少訓練細節，無法解釋排名成因**

素材沒有提供模型架構、訓練資料或完整評測方法，也未逐一確認這兩個模型的權重釋出狀態。因此，無法據此判斷技術優勢從何而來，或確認能否自行部署；排行榜結果也不能直接保證符合特定產品需求。

🎯 **建議用自身任務比較品質與總成本**

導入前可選取代表性的圖像與語音任務，在相同輸入與評估條件下，與現有方案比較輸出品質、可接受的修改次數及每次任務總成本。圖像測試可特別納入多輪編輯、參考圖融合與透明背景需求；語音測試則應區分英文與中文。

🔗 **來源**
- 標題：[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open
- 作者／機構：Latent Space
- 連結：https://latent.space/p/ainews-alibaba-ships-the-3-image-model-and-the-1-tts-model-qwen-image-3-5-and-qwen-audio-4-but-no-lo/

#Qwen #Alibaba #ImageGeneration #ImageEditing #TextToSpeech #SpeechSynthesis #MultimodalAI #AIModels #ModelEvaluation #GenerativeAI
