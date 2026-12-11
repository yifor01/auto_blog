---
title: New updates to SynthID Detector
source: Google AI Blog
url: https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/
model: gpt-6.1-terra
generated_at: '2026-12-11T08:46:24.575446'
pinned: true
---

📌 Google 整合 AI 內容驗證

TL;DR：Google 更新 SynthID Detector，並開放圖片驗證 API，整合更多 AI 內容線索。

判斷一張圖片或一段影片是否涉及 AI 生成，不一定只有一種線索。Google 這次更新，將內容憑證與浮水印檢查集中到同一個工具。

🧩 **上傳內容可同時檢查憑證與浮水印**

SynthID Detector 現在會檢查使用者上傳的圖片、影片與音訊，尋找 C2PA 內容憑證（Content Credentials），以及 Google 和合作夥伴提供的不易察覺 SynthID 浮水印（watermark）。

Google 列出的合作夥伴包括 OpenAI、NVIDIA、Kakao、Apple，以及新加入的 HeyGen。這項更新讓使用者能在同一處取得更多內容相關資訊。

💡 **圖片驗證 API 正式開放**

Google Cloud 也宣布，Verify AI API 的圖片功能已正式開放使用。該 API 將 C2PA 內容憑證與更廣泛的 AI 圖片偵測整合在單一 API 中。

🎯 **依內容類型選擇檢查方式**

需要檢查圖片、影片或音訊的使用者，可透過 SynthID Detector 查看憑證與浮水印資訊。對工程師而言，若要整合圖片驗證功能，Verify AI API 提供了單一 API 選項；現有資訊未說明 API 的使用方式或限制。

🔗 **來源**
- 標題：New updates to SynthID Detector
- 作者／機構：Google
- 連結：https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/

#Google #SynthID #SynthIDDetector #C2PA #ContentCredentials #AIWatermarking #AIImageDetection #VerifyAI #GoogleCloud #ContentVerification
