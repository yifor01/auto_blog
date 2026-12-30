---
title: Beating Neural Nets with Code
source: Hacker News
url: https://trinkle23897.github.io/beating-neural-nets/
evidence_grade: B
insights:
  facts: ImageNet 驗證集 top-1 準確率為 66.0% 作者報告，最終分類器在 ImageNet 官方驗證集上的 top-1 準確率為 66.0%。素材列出的
    AlexNet 與 ResNet-18 數值分別為 56.5% 與 69.8%；但未完整交代這些比較結果的測試條件，因此不能據此判定三者是在完全一致的條件下比較。
    作者也報告了遊戲與控制任務結果。例如，在 11 個 MuJoCo 任務中，啟發式策略與神經網路策略從每項任務相同的 256 個起始狀態評估；依平均回報比較，前者取得
    7 勝、1 平、3 負。這些任務各有獨立策略，不能直接視為單一通用策略的表現。
  analysis: 代理負責開發，最終分類器採用非神經方法 這個案例的重點不是證明神經網路完全無用，而是把角色分開：程式撰寫代理用來產生和修改程式；最終的 ImageNet
    分類器則使用費雪向量與嶺迴歸。 若團隊想探索特定任務是否能由非神經方法處理，這種「代理產生程式 → 以開發資料篩選 → 重新訓練」流程可作為參考。不過，素材沒有提供完整的開發成本與運算需求，無法判斷這種做法是否較經濟。
  limitations: 準確率之外，成本與比較公平性仍缺證據 素材未提供分類器的訓練時間、推論速度、記憶體需求，也未完整說明 AlexNet 與 ResNet-18
    比較數值的測試設定。Atari 比較中，作者亦註明不同欄位的起始條件與前處理不同。 作者進一步猜測，未來可能以啟發式學習建立不依賴神經網路的 AGI；這是作者的推測，現有結果不足以證實。
  validation: 建議先在相同條件下比較，再評估部署 若要評估這種方法是否適用，建議先以相同資料切分與評估流程，比較非神經分類器和既有模型的 top-1
    準確率，並記錄訓練時間、推論延遲與記憶體需求，再依任務需求決定取捨。
title_zh: 不用神經網路，ImageNet 達 66%
tldr: AI 撰寫的非神經網路分類器達 66% 準確率，但比較條件仍待釐清。
evidence:
- claim: 📌 不用神經網路，ImageNet 達 66%
  excerpt: It got 66.0% top-1 accuracy on ImageNet, ahead of AlexNet at 56.5% and
    less than four percentage points shy of ResNet-18 at 69.8%.
- claim: TL;DR：AI 撰寫的非神經網路分類器達 66% 準確率，但比較條件仍待釐清。
  excerpt: It got 66.0% top-1 accuracy on ImageNet, ahead of AlexNet at 56.5% and
    less than four percentage points shy of ResNet-18 at 69.8%.
- claim: 作者 piyh 宣稱，由程式撰寫代理產生的 ImageNet 分類器，在訓練到推論的過程中都沒有使用神經網路或梯度下降，卻取得 66.0% top-1
    準確率。
  excerpt: It got 66.0% top-1 accuracy on ImageNet, ahead of AlexNet at 56.5% and
    less than four percentage points shy of ResNet-18 at 69.8%.
- claim: 在 ImageNet-1K 分類任務中，作者要求兩個代理從頭開始，禁止使用神經網路、預訓練特徵或梯度下降，演算法則由代理自行選擇。兩者都採用相同的組合：
  excerpt: I asked them to start from scratch on ImageNet-1K and get the highest top-1
    accuracy they could.
- claim: 📊 ImageNet 驗證集 top-1 準確率為 66.0%
  excerpt: It got 66.0% top-1 accuracy on ImageNet, ahead of AlexNet at 56.5% and
    less than four percentage points shy of ResNet-18 at 69.8%.
- claim: 作者報告，最終分類器在 ImageNet 官方驗證集上的 top-1 準確率為 66.0%。素材列出的 AlexNet 與 ResNet-18 數值分別為
    56.5% 與 69.8%；但未完整交代這些比較結果的測試條件，因此不能據此判定三者是在完全一致的條件下比較。
  excerpt: It got 66.0% top-1 accuracy on ImageNet, ahead of AlexNet at 56.5% and
    less than four percentage points shy of ResNet-18 at 69.8%.
model: gpt-6.1-terra
generated_at: '2026-12-30T22:55:22.063363'
score: 89
---

📌 不用神經網路，ImageNet 達 66%

TL;DR：AI 撰寫的非神經網路分類器達 66% 準確率，但比較條件仍待釐清。

🎣 **沒有神經網路，仍能贏過 AlexNet？**

作者 piyh 宣稱，由程式撰寫代理產生的 ImageNet 分類器，在訓練到推論的過程中都沒有使用神經網路或梯度下降，卻取得 66.0% top-1 準確率。

這不代表整個開發過程排除了神經網路：程式本身仍是由 6.2 Astra 與 6.3 Astra 撰寫。值得關注的問題是，當代理負責修改程式碼時，非神經網路方法能做到什麼程度？

🧩 **用回饋修改程式碼，而非更新網路權重**

作者將這種做法稱為啟發式學習（Heuristic Learning，HL）：根據回饋直接修改策略的程式碼。相較之下，梯度下降會透過更新神經網路權重來改變模型。

在 ImageNet-1K 分類任務中，作者要求兩個代理從頭開始，禁止使用神經網路、預訓練特徵或梯度下降，演算法則由代理自行選擇。兩者都採用相同的組合：

1. 使用費雪向量（Fisher vectors）擷取影像特徵。
2. 使用嶺迴歸（ridge regression）進行分類。

作者接著從 6.3 Astra 的早期程式碼版本進行兩輪篩選：每輪讓四個新工作階段修改程式，依 16,000 張開發影像的 top-1 準確率選出優勝版本；第二輪勝出的版本再用完整訓練集重新訓練。

📊 **ImageNet 驗證集 top-1 準確率為 66.0%**

作者報告，最終分類器在 ImageNet 官方驗證集上的 top-1 準確率為 **66.0%**。素材列出的 AlexNet 與 ResNet-18 數值分別為 56.5% 與 69.8%；但未完整交代這些比較結果的測試條件，因此不能據此判定三者是在完全一致的條件下比較。

作者也報告了遊戲與控制任務結果。例如，在 11 個 MuJoCo 任務中，啟發式策略與神經網路策略從每項任務相同的 256 個起始狀態評估；依平均回報比較，前者取得 7 勝、1 平、3 負。這些任務各有獨立策略，不能直接視為單一通用策略的表現。

💡 **代理負責開發，最終分類器採用非神經方法**

這個案例的重點不是證明神經網路完全無用，而是把角色分開：程式撰寫代理用來產生和修改程式；最終的 ImageNet 分類器則使用費雪向量與嶺迴歸。

若團隊想探索特定任務是否能由非神經方法處理，這種「代理產生程式 → 以開發資料篩選 → 重新訓練」流程可作為參考。不過，素材沒有提供完整的開發成本與運算需求，無法判斷這種做法是否較經濟。

⚠️ **準確率之外，成本與比較公平性仍缺證據**

素材未提供分類器的訓練時間、推論速度、記憶體需求，也未完整說明 AlexNet 與 ResNet-18 比較數值的測試設定。Atari 比較中，作者亦註明不同欄位的起始條件與前處理不同。

作者進一步猜測，未來可能以啟發式學習建立不依賴神經網路的 AGI；這是作者的推測，現有結果不足以證實。

🎯 **建議先在相同條件下比較，再評估部署**

若要評估這種方法是否適用，建議先以相同資料切分與評估流程，比較非神經分類器和既有模型的 top-1 準確率，並記錄訓練時間、推論延遲與記憶體需求，再依任務需求決定取捨。

🔗 **來源**
- 標題：Beating Neural Nets with Code
- 作者／機構：piyh
- 連結：https://trinkle23897.github.io/beating-neural-nets/

#HeuristicLearning #ImageNet #ComputerVision #FisherVectors #RidgeRegression #CodingAgents #MachineLearning #NeuralNetworks #ImageClassification #AIResearch
