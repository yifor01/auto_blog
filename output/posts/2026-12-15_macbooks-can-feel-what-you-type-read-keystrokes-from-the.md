---
title: 'MacBooks can feel what you type: read keystrokes from the built-in motion
  sensor'
source: Hacker News
url: https://github.com/ds-kimi/keytremor
evidence_grade: B
insights:
  facts: 加上陀螺儀後，測得 87.9% 字元還原率 作者使用一位打字者、一臺 MacBook Air M5 的資料測試。下表採用同時記錄加速度計與陀螺儀的
    7 個工作階段，共 8,212 次按鍵；每次測試都保留一整個工作階段不供模型訓練。 | 感測器 | 第一猜測正確率 | 正確按鍵出現在前 3 個猜測 | 語言模型後的字元還原率
    | |---|---:|---:|---:| | 僅加速度計 | 38.4% | 63.9% | 55.4% | | 加速度計＋陀螺儀 | 67.9% |
    88.3% | 87.9% | 兩組使用相同資料切分、隨機種子與模型。87.9% 的結果來自 42 行散文、約 2,400 個字元；評估時使用鍵盤提供的真實按鍵時間，並非端到端攻擊結果。
  analysis: 免權限取得時間的可行性已量測，但尚未接成完整測試 作者另用 macOS 的 `HIDIdleTime` 計數器推測按鍵時機。在 317 次按鍵的獨立比較中，該方法找到
    99.7% 的按鍵、精確率也為 99.7%；95% 的時間點與鍵盤記錄相差不超過 2.85 毫秒。 如果這些時間點接入辨識流程後仍維持表現，就可能不需要鍵盤權限而還原文字。不過作者強調，尚未實際測得使用
    `HIDIdleTime` 時間的端到端還原率。
  limitations: 跨裝置、跨日與較複雜情境仍缺證據 目前主要結果只來自一位打字者、一臺 MacBook Air M5，且相關工作階段在約一小時內完成。作者尚未量測跨日表現，M1
    至 M4 機型也尚未測試。因此，不能將 87.9% 直接推廣到其他使用者、裝置或長期使用情境。
  validation: 建議先比較時間來源，再評估字元還原率 若要評估自身環境，建議在相同裝置、打字者與資料切分下，先比較鍵盤真實時間與 `HIDIdleTime`
    推測時間，再分別量測漏偵測、誤偵測及最終字元還原率。若要判斷能否跨環境使用，還需另外測試不同日期、裝置與打字者；這些是驗證建議，不是專案已完成的測試。
title_zh: MacBook 感測器能讀出按鍵？
tldr: keytremor 用機身震動推測輸入文字，揭示感測器側通道風險。
evidence:
- claim: 評估時，作者以「整個打字工作階段未參與訓練」的方式測試，而非隨機切分按鍵。後者可能讓訓練與測試資料來自同一工作階段；作者在這種較容易的設定下得到
    94.0% 字元還原率，但僅供比較，並未作為主要結果。
  excerpt: In that easier setting keytremor recovers 94.0% of characters.
- claim: 📊 加上陀螺儀後，測得 87.9% 字元還原率
  excerpt: On typing sessions it never saw, it recovers 87.9% of the characters when
    it knows when each key went down.
- claim: '| 僅加速度計 | 38.4% | 63.9% | 55.4% |'
  excerpt: sensor channels right key, 1st guess in top 3 characters after the language
    model accelerometer only 38.4% 63.9% 55.4% accelerometer + gyroscope 67.9% 88.3%
    87.9% guessing blindly 3.2% 9.7% Both rows use the same folds, the same seeds
    and the same model, a residual CNN.
- claim: '| 加速度計＋陀螺儀 | 67.9% | 88.3% | 87.9% |'
  excerpt: sensor channels right key, 1st guess in top 3 characters after the language
    model accelerometer only 38.4% 63.9% 55.4% accelerometer + gyroscope 67.9% 88.3%
    87.9% guessing blindly 3.2% 9.7% Both rows use the same folds, the same seeds
    and the same model, a residual CNN.
- claim: 兩組使用相同資料切分、隨機種子與模型。87.9% 的結果來自 42 行散文、約 2,400 個字元；評估時使用鍵盤提供的真實按鍵時間，並非端到端攻擊結果。
  excerpt: On typing sessions it never saw, it recovers 87.9% of the characters when
    it knows when each key went down.
- claim: 作者另用 macOS 的 `HIDIdleTime` 計數器推測按鍵時機。在 317 次按鍵的獨立比較中，該方法找到 99.7% 的按鍵、精確率也為
    99.7%；95% 的時間點與鍵盤記錄相差不超過 2.85 毫秒。
  excerpt: Typing 317 keys with both running ( scripts/compare_onsets.py ), it found
    99.7% of the key presses with 99.7% precision, 84% of them within 1 ms of the
    keyboard's time and 95% within 2.85 ms (worst 4.4 ms).
- claim: 目前主要結果只來自一位打字者、一臺 MacBook Air M5，且相關工作階段在約一小時內完成。作者尚未量測跨日表現，M1 至 M4 機型也尚未測試。因此，不能將
    87.9% 直接推廣到其他使用者、裝置或長期使用情境。
  excerpt: On typing sessions it never saw, it recovers 87.9% of the characters when
    it knows when each key went down.
model: gpt-6.1-terra
generated_at: '2026-12-15T13:44:38.198591'
score: 81
---

📌 **MacBook 感測器能讀出按鍵？**

TL;DR：keytremor 用機身震動推測輸入文字，揭示感測器側通道風險。

🎣 讀取鍵盤輸入，一定需要麥克風、攝影機或按鍵側錄程式（keylogger）嗎？keytremor 展示了另一條路：利用 MacBook 內建感測器量測按鍵造成的機身震動。

這是對既有攻擊的實作與量測，不是可直接視為完整按鍵側錄器的成品。作者也明確指出，目前結果仍有裝置與測試條件限制。

🧩 **從 130 毫秒震動推測按鍵，再還原文字**

專案作者指出，Apple Silicon MacBook 的加速度計與陀螺儀可在 macOS 26 上由應用程式以每秒 800 次讀取，無須權限提示或顯示指示。每個按鍵的位置不同，敲擊時造成的機身震動也略有差異。

keytremor 的辨識流程是：

1. 擷取按鍵觸發後的 130 毫秒感測器訊號。
2. 使用以使用者打字資料訓練的小型殘差卷積神經網路（residual CNN），猜測按下的按鍵。
3. 由語言模型（language model）將按鍵猜測解碼成文字，包括空格與退格。

感測器與鍵盤由 Swift 輔助程式讀取，並以相同時鐘對齊；機器學習部分使用 Python、PyTorch 與 scikit-learn。

🤔 **攻擊並非首創，這個專案提供程式與量測**

作者指出，BRUTUS 已先描述這種攻擊，但沒有提供程式碼。keytremor 則實作攻擊，並提供評估與一些防禦措施。

評估時，作者以「整個打字工作階段未參與訓練」的方式測試，而非隨機切分按鍵。後者可能讓訓練與測試資料來自同一工作階段；作者在這種較容易的設定下得到 94.0% 字元還原率，但僅供比較，並未作為主要結果。

🧩 **本機遊戲需先用自己的打字資料訓練**

試用需要 Apple Silicon MacBook、Python 3.11 以上及 Xcode 命令列工具。安裝後可用 README 提供的指令啟動：

```bash
git clone https://github.com/ds-kimi/keytremor && cd keytremor
make venv helpers
.venv/bin/keytremor play
```

使用者先依畫面輸入句子，專案會據此訓練模型，再在遊戲中顯示實際按鍵與感測器猜測。預設模式從瀏覽器頁面取得按鍵時間，按鍵身分則由感測器推測；`--sensor-only` 模式也從震動尋找按鍵時機，但 README 指出這更困難，會漏掉部分按鍵。作者表示，資料與運算都留在本機，不會上傳。

📊 **加上陀螺儀後，測得 87.9% 字元還原率**

作者使用一位打字者、一臺 MacBook Air M5 的資料測試。下表採用同時記錄加速度計與陀螺儀的 7 個工作階段，共 8,212 次按鍵；每次測試都保留一整個工作階段不供模型訓練。

| 感測器 | 第一猜測正確率 | 正確按鍵出現在前 3 個猜測 | 語言模型後的字元還原率 |
|---|---:|---:|---:|
| 僅加速度計 | 38.4% | 63.9% | 55.4% |
| 加速度計＋陀螺儀 | 67.9% | 88.3% | 87.9% |

兩組使用相同資料切分、隨機種子與模型。87.9% 的結果來自 42 行散文、約 2,400 個字元；評估時使用鍵盤提供的真實按鍵時間，並非端到端攻擊結果。

💡 **免權限取得時間的可行性已量測，但尚未接成完整測試**

作者另用 macOS 的 `HIDIdleTime` 計數器推測按鍵時機。在 317 次按鍵的獨立比較中，該方法找到 99.7% 的按鍵、精確率也為 99.7%；95% 的時間點與鍵盤記錄相差不超過 2.85 毫秒。

如果這些時間點接入辨識流程後仍維持表現，就可能不需要鍵盤權限而還原文字。不過作者強調，**尚未實際測得使用 `HIDIdleTime` 時間的端到端還原率**。

⚠️ **跨裝置、跨日與較複雜情境仍缺證據**

目前主要結果只來自一位打字者、一臺 MacBook Air M5，且相關工作階段在約一小時內完成。作者尚未量測跨日表現，M1 至 M4 機型也尚未測試。因此，不能將 87.9% 直接推廣到其他使用者、裝置或長期使用情境。

🎯 **建議先比較時間來源，再評估字元還原率**

若要評估自身環境，建議在相同裝置、打字者與資料切分下，先比較鍵盤真實時間與 `HIDIdleTime` 推測時間，再分別量測漏偵測、誤偵測及最終字元還原率。若要判斷能否跨環境使用，還需另外測試不同日期、裝置與打字者；這些是驗證建議，不是專案已完成的測試。

🔗 **來源**
- 標題：MacBooks can feel what you type: read keystrokes from the built-in motion sensor
- 作者／機構：daRealDodo
- 連結：https://github.com/ds-kimi/keytremor

#SideChannel #MacBook #MotionSensor #Accelerometer #Gyroscope #KeystrokeInference #MachineLearning #ResidualCNN #Privacy #Security
