---
title: 'Phonon gets smaller: open-sourcing three Text-to-Speech models from 12 MB
  to 22 MB'
source: HuggingFace Blog
url: https://huggingface.co/blog/phonon-small
evidence_grade: B
insights:
  validation: 使用 uv 產生一段 WAV 素材指出，只需準備 `uv`，即可用下列指令下載 13M 模型並輸出音訊： ```bash uvx ptts
    --lang en --model hf://gradium/phonon-13m-en "This is Phonon, Gradium's on-device
    text-to-speech model." -o out.wav ``` 輸出檔案為 `out.wav`。素材也指出，專案 README 提供 Python、瀏覽器、Swift、Android
    與 C 的整合方式。 建議在目標裝置上比較品質與延遲 建議以相同的英語句子和目標硬體，比較三款模型的下載量、首次出聲時間與產生速度，再對數字、日期及產品常見名稱進行聽測。
  facts: 13M 在指定測試中優於舊版 31M Gradium 公布的測試結果顯示： - 文字準確度：在包含數字、日期、貨幣、縮寫與姓名的困難句子測試中，使用
    LLM 評判的詞錯誤率（word error rate，WER）為 13M 的 1.83%，對比 31M 的 2.08%；各模型使用預設音色。 - 自然度：盲聽測試中，13M
    與 31M 的 152 次直接比較有 89 次偏好 13M。整體測試共使用 20 個英語句子、收到 2,851 票；這不是針對單一模型組合的票數。 - 裝置速度：在
    Pi 5 單核心 CPU 上，4.5M 達即時速度的 9.6 倍，首次出聲時間為 12 毫秒；13M 則為 8.5 倍、24 毫秒。這些是來源在指定裝置上的測量值。
  analysis: 小體積適合評估端側部署，音色需求影響選型 若團隊只需要固定的內建音色，可先評估下載量最小的 4.5M；若產品需要自訂或複製音色，則可比較 6.8M
    與 13M。取捨不只在檔案大小，還包括目標裝置上的延遲與可接受的語音品質。
  limitations: 英語測試與非商用授權是使用邊界 三款模型皆為英語模型，素材未提供其他語言的品質證據。裝置效能表也沒有列出微控制器測試，因此不能直接推定其在特定微控制器上的表現。
    模型權重採 CC BY-NC 4.0，素材說明可免費用於研究與非商業用途；計畫用於商業產品時，應先確認授權安排。
title_zh: Phonon 小型語音模型開放權重
tldr: Phonon 推出三款小型英語語音模型，供裝置端部署評估。
evidence:
- claim: 語音合成不一定得依賴伺服器或網路，但要在裝置端執行，模型大小仍可能成為限制。Gradium 這次縮小 Phonon 的骨幹與音訊解碼器，最小版本連同
    codec 的 q8 下載量為 11.5 MB。
  excerpt: Today we open-source three much smaller English models, down to an 11.5
    MB download, more than 5x smaller.
- claim: '| Phonon 4.5M | 9 種內建音色，嵌入權重 | q8：11.5 MB；完整精度：21.9 MB |'
  excerpt: ''
- claim: '| Phonon 6.8M | 內建音色，或使用自訂音色 | q8：14.6 MB；完整精度：26.2 MB |'
  excerpt: ''
- claim: '| Phonon 13M | 內建音色，或使用自訂音色 | q8：22.1 MB；完整精度：39.3 MB |'
  excerpt: ''
- claim: 6.8M 與 13M 可使用在 Gradium Studio 透過文字描述設計，或從短錄音複製後下載的音色。裝置端合成不需要伺服器或網路，但若要使用這項自訂音色流程，還需先取得相應音色。
  excerpt: 'The codec shrank too: from 10.3M parameters in the October release to
    2.7M today, almost 4x smaller, and all three models use a decoder of that size
    (Phonon 6.8M and 13M share this one ).'
- claim: 小模型的兩項主要調整，是減少並縮窄骨幹層數，再從較大的 Phonon 教師模型進行知識蒸餾（distillation）；以及將 codec 解碼器從
    10.3M 參數縮至 2.7M。以 4.5M 為例，算入 codec 後合計為 7.2M 參數。
  excerpt: ''
- claim: 素材指出，只需準備 `uv`，即可用下列指令下載 13M 模型並輸出音訊：
  excerpt: Phonon 13M with any custom cloned and generated voices.
- claim: uvx ptts --lang en --model hf://gradium/phonon-13m-en "This is Phonon, Gradium's
    on-device text-to-speech model." -o out.wav
  excerpt: Phonon 13M with any custom cloned and generated voices.
- claim: 📊 13M 在指定測試中優於舊版 31M
  excerpt: 'Smaller, and better: on our hard sentences (numbers, dates, currencies,
    names), Phonon 13M makes fewer errors than the October Phonon 31M (1.83% vs 2.08%
    word error rate), and it sounds more natural too: in our blind listening test,
    listeners preferred it over the 31M model in 89 of 152 head-to-head comparisons
    (Elo 1563 vs 1512).'
- claim: '- 文字準確度：在包含數字、日期、貨幣、縮寫與姓名的困難句子測試中，使用 LLM 評判的詞錯誤率（word error rate，WER）為 13M
    的 1.83%，對比 31M 的 2.08%；各模型使用預設音色。'
  excerpt: 'Smaller, and better: on our hard sentences (numbers, dates, currencies,
    names), Phonon 13M makes fewer errors than the October Phonon 31M (1.83% vs 2.08%
    word error rate), and it sounds more natural too: in our blind listening test,
    listeners preferred it over the 31M model in 89 of 152 head-to-head comparisons
    (Elo 1563 vs 1512).'
- claim: '- 自然度：盲聽測試中，13M 與 31M 的 152 次直接比較有 89 次偏好 13M。整體測試共使用 20 個英語句子、收到 2,851
    票；這不是針對單一模型組合的票數。'
  excerpt: 'Smaller, and better: on our hard sentences (numbers, dates, currencies,
    names), Phonon 13M makes fewer errors than the October Phonon 31M (1.83% vs 2.08%
    word error rate), and it sounds more natural too: in our blind listening test,
    listeners preferred it over the 31M model in 89 of 152 head-to-head comparisons
    (Elo 1563 vs 1512).'
- claim: '- 裝置速度：在 Pi 5 單核心 CPU 上，4.5M 達即時速度的 9.6 倍，首次出聲時間為 12 毫秒；13M 則為 8.5 倍、24
    毫秒。這些是來源在指定裝置上的測量值。'
  excerpt: Device Phonon 4.5M Phonon 6.8M Phonon 13M Mac M5 Pro, CPU 1 core + KleidiAI
    93.5x / 1 ms 88.5x / 1 ms 82.0x / 2 ms Mac M5 Pro, WebGPU 288x / 2 ms 267x / 2
    ms 238x / 2 ms iPhone 16 Pro, Core ML (ANE) 86.2x / 4 ms 81.5x / 4 ms 77.3x /
    6 ms L4, CUDA 127x / 4 ms 120x / 4 ms 114x / 4 ms VENTUNO Q, NPU 35.6x / 6 ms
    34.8x / 6 ms 30.5x / 7 ms Pi 5, CPU 1 core 9.6x / 12 ms 9.2x / 16 ms 8.5x / 24
    ms Small does not mean lower quality.
- claim: 若團隊只需要固定的內建音色，可先評估下載量最小的 4.5M；若產品需要自訂或複製音色，則可比較 6.8M 與 13M。取捨不只在檔案大小，還包括目標裝置上的延遲與可接受的語音品質。
  excerpt: 'Model Language Voices Model size MB with codec included Phonon 4.5M 9
    voices English 9 built-in voices 11.5 (q8), 21.9 (full precision) Phonon 6.8M
    English Built-in voice, or any voice designed or cloned in Gradium Studio (Download
    for Phonon) 14.6 (q8), 26.2 (full precision) Phonon 13M English same as Phonon
    6.8M 22.1 (q8), 39.3 (full precision) How the small models compare Naturalness
    Method: blind pairwise listening tests, December 2026, where every model meets
    every other: the three new models, Phonon 31M (released), Kokoro (82M) and Magpie
    (357M).'
model: gpt-6.1-terra
generated_at: '2026-12-16T08:27:53.385291'
score: 87
---

📌 Phonon 小型語音模型開放權重

TL;DR：Phonon 推出三款小型英語語音模型，供裝置端部署評估。

語音合成不一定得依賴伺服器或網路，但要在裝置端執行，模型大小仍可能成為限制。Gradium 這次縮小 Phonon 的骨幹與音訊解碼器，最小版本連同 codec 的 q8 下載量為 11.5 MB。

🤔 **更小的模型，在音色彈性上有不同取捨**

Gradium 開放三款英語文字轉語音（text-to-speech，TTS）模型。模型名稱中的參數量只計算主網路，不含音訊編解碼器（codec）。

| 模型 | 音色 | 含 codec 的模型大小 |
|---|---|---|
| Phonon 4.5M | 9 種內建音色，嵌入權重 | q8：11.5 MB；完整精度：21.9 MB |
| Phonon 6.8M | 內建音色，或使用自訂音色 | q8：14.6 MB；完整精度：26.2 MB |
| Phonon 13M | 內建音色，或使用自訂音色 | q8：22.1 MB；完整精度：39.3 MB |

6.8M 與 13M 可使用在 Gradium Studio 透過文字描述設計，或從短錄音複製後下載的音色。**裝置端合成不需要伺服器或網路**，但若要使用這項自訂音色流程，還需先取得相應音色。

🧩 **縮小骨幹，也縮小音訊解碼器**

新模型沿用較大版 Phonon 的基本流程：

1. 原始文字經 SentencePiece tokenizer 處理。
2. 因果 Transformer 骨幹為每個 80 毫秒音框產生潛在向量。
3. 透過 flow-matching head 與縮小版 Mimi 解碼器，將輸出轉成音訊。

小模型的兩項主要調整，是減少並縮窄骨幹層數，再從較大的 Phonon 教師模型進行知識蒸餾（distillation）；以及將 codec 解碼器從 10.3M 參數縮至 2.7M。以 4.5M 為例，算入 codec 後合計為 7.2M 參數。

🎯 **使用 uv 產生一段 WAV**

素材指出，只需準備 `uv`，即可用下列指令下載 13M 模型並輸出音訊：

```bash
uvx ptts --lang en --model hf://gradium/phonon-13m-en "This is Phonon, Gradium's on-device text-to-speech model." -o out.wav
```

輸出檔案為 `out.wav`。素材也指出，專案 README 提供 Python、瀏覽器、Swift、Android 與 C 的整合方式。

📊 **13M 在指定測試中優於舊版 31M**

Gradium 公布的測試結果顯示：

- **文字準確度**：在包含數字、日期、貨幣、縮寫與姓名的困難句子測試中，使用 LLM 評判的詞錯誤率（word error rate，WER）為 13M 的 1.83%，對比 31M 的 2.08%；各模型使用預設音色。
- **自然度**：盲聽測試中，13M 與 31M 的 152 次直接比較有 89 次偏好 13M。整體測試共使用 20 個英語句子、收到 2,851 票；這不是針對單一模型組合的票數。
- **裝置速度**：在 Pi 5 單核心 CPU 上，4.5M 達即時速度的 9.6 倍，首次出聲時間為 12 毫秒；13M 則為 8.5 倍、24 毫秒。這些是來源在指定裝置上的測量值。

💡 **小體積適合評估端側部署，音色需求影響選型**

若團隊只需要固定的內建音色，可先評估下載量最小的 4.5M；若產品需要自訂或複製音色，則可比較 6.8M 與 13M。取捨不只在檔案大小，還包括目標裝置上的延遲與可接受的語音品質。

⚠️ **英語測試與非商用授權是使用邊界**

三款模型皆為英語模型，素材未提供其他語言的品質證據。裝置效能表也沒有列出微控制器測試，因此不能直接推定其在特定微控制器上的表現。

模型權重採 **CC BY-NC 4.0**，素材說明可免費用於研究與非商業用途；計畫用於商業產品時，應先確認授權安排。

🎯 **建議在目標裝置上比較品質與延遲**

建議以相同的英語句子和目標硬體，比較三款模型的下載量、首次出聲時間與產生速度，再對數字、日期及產品常見名稱進行聽測。若需自訂音色，應另外納入音色取得流程與品質評估；上述測試是建議，並非已執行的結果。

🔗 **來源**
- 標題：Phonon gets smaller: open-sourcing three Text-to-Speech models from 12 MB to 22 MB
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/phonon-small

#TextToSpeech #Phonon #OnDeviceAI #SpeechSynthesis #VoiceCloning #ModelDistillation #AudioCodec #Transformer #ModelQuantization #OpenWeights
