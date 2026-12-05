---
title: 'Points That Matter: Informative Point Selection for Training-Free Referring
  Segmentation'
source: Apple ML
url: https://machinelearning.apple.com/research/informative-point-selection
model: gpt-6.1-terra
generated_at: '2026-12-05T00:17:34.973585'
score: 78
---

📌 Apple ML 論文：選對提示點改善分割

TL;DR：PinPoint 無須任務專屬訓練，透過選點改善文字指涉分割。

🎣 給分割模型更多提示，不代表它就能找到正確物件。當文字定位產生的邊界框包含背景或干擾物時，選錯提示點反而可能讓分割結果偏離目標。

Apple ML 刊登的論文提出 PinPoint：在有限的點數預算下，結合視覺線索與語意驗證，挑選更有資訊量的提示點。

🤔 **邊界框不夠精確，選點會影響分割結果**

文字指涉分割（referring segmentation）需要根據語言描述，產生目標物件的像素級遮罩。點提示（point prompts）可以連接語言定位與分割模型，但粗略的邊界框可能同時框住目標、背景和其他物件。

因此，問題不只是「有沒有提供點」，而是**在少量點的預算下，哪些位置值得提供給分割模型**。

🧩 **先用視覺線索選點，再驗證語意**

PinPoint 的流程可整理為：

1. 融合四種傳統視覺線索，選出在空間上分散的內部點。
2. 使用凍結的視覺語言模型（vision-language model，VLM），驗證這些點的正向或負向語意標籤。
3. 過濾信心度低的標籤，再將提示提供給 SAM 進行分割。

摘要沒有列出四種視覺線索的具體內容。PinPoint 不需要任務專屬訓練，VLM 與分割模型皆維持凍結；論文將效益歸因於改善點提示。

📊 **相同點數預算下，cIoU 提升 5.2 至 10.1 個百分點**

在五個點的相同預算下，研究固定邊界框、驗證器、過濾器與分割模型，比較不同選點方法：

- 在 RefCOCO 各資料分割上，PinPoint 相較五種非均勻啟發式選點方法中最強者，累積交並比（cumulative Intersection-over-Union，cIoU）提升 **5.2 至 10.1 個百分點**。
- 在 RefCOCO、RefCOCO+ 與 RefCOCOg 上，相較均勻取樣，cIoU 提升 **11.9 至 18.2 個百分點**。
- 在 gRefCOCO 上，PinPoint 改善了已回傳邊界框的遮罩，但「無目標」準確率維持不變。

🎯 **提示點選擇值得納入分割流程評估**

對使用點提示的分割流程而言，這項研究顯示：即使不重新訓練 VLM 或分割模型，選點方式仍可能影響遮罩品質。評估流程時，可以將提示點選擇與模型本身分開比較，而不只檢查最終遮罩。

同時，gRefCOCO 的結果也提醒讀者：改善已回傳邊界框的遮罩，不等同於改善無目標情況的判斷。

🔗 **來源**
- 標題：Points That Matter: Informative Point Selection for Training-Free Referring Segmentation
- 作者／機構：Pouya Sadeghi、Shawn (Data) He、Pablo Guerrero Vela、C Thomas、Alex Wong、Sirisha Rambhatla
- 連結：https://machinelearning.apple.com/research/informative-point-selection

#ComputerVision #ReferringSegmentation #PinPoint #PointPrompts #VisionLanguageModel #ImageSegmentation #SAM #TrainingFree #PromptSelection #NeurIPS
