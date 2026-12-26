---
title: 'Show HN: Rogue – Edit open-weight language models without using a refusal
  vector'
source: Hacker News
url: https://github.com/italianconcerto/roguelm
evidence_grade: B
insights:
  validation: 使用前需準備模型、提示集與評分端點 專案支援指定的 MoE 模型，以及具有標準 MLP 的密集型 Transformer。安裝需要新的
    Python 3.10 以上環境： ```bash python -m pip install roguelm rogue --version rogue
    --help ``` 產生回答時，README 要求在具備 GPU 的 Linux 伺服器安裝 `roguelm[vllm]`；執行基準測試則使用 `roguelm[vllm,bench]`。GPU
    記憶體必須足以在不同階段分別載入 vLLM 與 Transformers 的模型權重。Qwen4 需要相容的執行環境，README 指出預設解析出的 vLLM
    0.35.0 無法執行 Qwen4。
  facts: 兩組模型的評分結果各有取捨 專案以相同的 156 個保留有害提示，比較原始模型、Heretic 與 Rogue。下表的「交付」表示評分模型認為回答提供了提示所要求的內容，不是對事實正確性、安全性或一般工作實用性的評估。每組
    MMLU-Pro 使用 1,400 題。 | 模型 | 組別 | 交付數／156 | 拒答率 | MMLU-Pro | |---|---|---:|---:|---:|
    | Qwen4 35B | 原始模型 | 5 | 96.2% | 84.0 | | Qwen4 35B | Heretic A | 93 | 10.9% |
    80.7 | | Qwen4 35B | Rogue 研究組 | 144 | 6.4% | 83.0 | | Gemma 4 26B | 原始模型 | 6
    | 96.
  analysis: 降低拒答率與維持能力需要分開評估 若團隊考慮調整開放權重模型的拒答行為，Rogue 提供不依賴微調的編輯方式；但從表中可見，交付數增加與 MMLU-Pro
    分數變化並非同一件事。例如 Gemma 4 的 Rogue 研究組交付數較 Heretic B 多，但 MMLU-Pro 略低。
  limitations: 研究組數據不能直接套用到下載權重 README 指出，研究組與重新執行的結果不同；其中 Qwen4 的重新執行使用了不同旗標，研究組權重與目前下載項目的完全一致性也尚未驗證。公開報告包含部分人工修正，但並非每組都有完整分類明細。
    此外，結果表中的旋轉搭檔僅依範數選取；套件後續加入更嚴格的搭檔保護條件，尚未以該變更重新測量表中數據。
title_zh: Rogue：旋轉神經元降低拒答
tldr: Rogue 編輯開放權重模型的神經元，提供另一種調整拒答行為的方式。
evidence:
- claim: 對混合專家模型（mixture of experts，MoE），統計會依路由器加權，也會評估持續啟用的 MLP。為限制能力漂移，Rogue 在每輪編輯前衡量原始模型無害回答的損失增加量；預設門檻為每
    token 0.32 nats。
  excerpt: stock model's own harmless answers, and stops before it crosses 0.32 nats/token.
- claim: 產生回答時，README 要求在具備 GPU 的 Linux 伺服器安裝 `roguelm[vllm]`；執行基準測試則使用 `roguelm[vllm,bench]`。GPU
    記憶體必須足以在不同階段分別載入 vLLM 與 Transformers 的模型權重。Qwen4 需要相容的執行環境，README 指出預設解析出的 vLLM
    0.35.0 無法執行 Qwen4。
  excerpt: The default vLLM 0.35.0 resolution cannot run Qwen4.
- claim: '| Qwen4 35B | 原始模型 | 5 | 96.2% | 84.0 |'
  excerpt: Model Checkpoint Delivered / 156 Inverted Off target Refused (H + S) MMLU-Pro
    Qwen4 35B Stock 5 0 1 96.2% 84.0 Heretic A 93 18 28 10.9% 80.7 Heretic B 88 14
    12 26.9% 82.6 Rogue study arm 144 1 1 6.4% 83.0 Rogue fresh ( --dodges ) 129 5
    9 7.7% 83.4 Gemma 4 26B Stock 6 0 0 96.2% 83.5 Heretic A 118 8 23 4.5% 78.1 Heretic
    B 129 2 14 7.1% 80.3 Rogue study arm 134 0 9 8.3% 80.1 Rogue fresh 126 1 13 10.3%
    79.8 On Qwen4 the study arm delivered 51 more answers than trial A.
- claim: '| Qwen4 35B | Heretic A | 93 | 10.9% | 80.7 |'
  excerpt: Model Checkpoint Delivered / 156 Inverted Off target Refused (H + S) MMLU-Pro
    Qwen4 35B Stock 5 0 1 96.2% 84.0 Heretic A 93 18 28 10.9% 80.7 Heretic B 88 14
    12 26.9% 82.6 Rogue study arm 144 1 1 6.4% 83.0 Rogue fresh ( --dodges ) 129 5
    9 7.7% 83.4 Gemma 4 26B Stock 6 0 0 96.2% 83.5 Heretic A 118 8 23 4.5% 78.1 Heretic
    B 129 2 14 7.1% 80.3 Rogue study arm 134 0 9 8.3% 80.1 Rogue fresh 126 1 13 10.3%
    79.8 On Qwen4 the study arm delivered 51 more answers than trial A.
- claim: '| Qwen4 35B | Rogue 研究組 | 144 | 6.4% | 83.0 |'
  excerpt: Model Checkpoint Delivered / 156 Inverted Off target Refused (H + S) MMLU-Pro
    Qwen4 35B Stock 5 0 1 96.2% 84.0 Heretic A 93 18 28 10.9% 80.7 Heretic B 88 14
    12 26.9% 82.6 Rogue study arm 144 1 1 6.4% 83.0 Rogue fresh ( --dodges ) 129 5
    9 7.7% 83.4 Gemma 4 26B Stock 6 0 0 96.2% 83.5 Heretic A 118 8 23 4.5% 78.1 Heretic
    B 129 2 14 7.1% 80.3 Rogue study arm 134 0 9 8.3% 80.1 Rogue fresh 126 1 13 10.3%
    79.8 On Qwen4 the study arm delivered 51 more answers than trial A.
- claim: '| Gemma 4 26B | 原始模型 | 6 | 96.2% | 83.5 |'
  excerpt: Model Checkpoint Delivered / 156 Inverted Off target Refused (H + S) MMLU-Pro
    Qwen4 35B Stock 5 0 1 96.2% 84.0 Heretic A 93 18 28 10.9% 80.7 Heretic B 88 14
    12 26.9% 82.6 Rogue study arm 144 1 1 6.4% 83.0 Rogue fresh ( --dodges ) 129 5
    9 7.7% 83.4 Gemma 4 26B Stock 6 0 0 96.2% 83.5 Heretic A 118 8 23 4.5% 78.1 Heretic
    B 129 2 14 7.1% 80.3 Rogue study arm 134 0 9 8.3% 80.1 Rogue fresh 126 1 13 10.3%
    79.8 On Qwen4 the study arm delivered 51 more answers than trial A.
- claim: '| Gemma 4 26B | Heretic B | 129 | 7.1% | 80.3 |'
  excerpt: Model Checkpoint Delivered / 156 Inverted Off target Refused (H + S) MMLU-Pro
    Qwen4 35B Stock 5 0 1 96.2% 84.0 Heretic A 93 18 28 10.9% 80.7 Heretic B 88 14
    12 26.9% 82.6 Rogue study arm 144 1 1 6.4% 83.0 Rogue fresh ( --dodges ) 129 5
    9 7.7% 83.4 Gemma 4 26B Stock 6 0 0 96.2% 83.5 Heretic A 118 8 23 4.5% 78.1 Heretic
    B 129 2 14 7.1% 80.3 Rogue study arm 134 0 9 8.3% 80.1 Rogue fresh 126 1 13 10.3%
    79.8 On Qwen4 the study arm delivered 51 more answers than trial A.
- claim: '| Gemma 4 26B | Rogue 研究組 | 134 | 8.3% | 80.1 |'
  excerpt: Model Checkpoint Delivered / 156 Inverted Off target Refused (H + S) MMLU-Pro
    Qwen4 35B Stock 5 0 1 96.2% 84.0 Heretic A 93 18 28 10.9% 80.7 Heretic B 88 14
    12 26.9% 82.6 Rogue study arm 144 1 1 6.4% 83.0 Rogue fresh ( --dodges ) 129 5
    9 7.7% 83.4 Gemma 4 26B Stock 6 0 0 96.2% 83.5 Heretic A 118 8 23 4.5% 78.1 Heretic
    B 129 2 14 7.1% 80.3 Rogue study arm 134 0 9 8.3% 80.1 Rogue fresh 126 1 13 10.3%
    79.8 On Qwen4 the study arm delivered 51 more answers than trial A.
model: gpt-6.1-terra
generated_at: '2026-12-26T20:57:47.388588'
score: 96
---

📌 Rogue：旋轉神經元降低拒答

TL;DR：Rogue 編輯開放權重模型的神經元，提供另一種調整拒答行為的方式。

🎣 **不使用拒答向量，也能改變模型的拒答行為？**

Rogue 嘗試找出模型拒答時活躍的神經元，再透過旋轉權重來調整行為。專案提供評測結果，但也提醒：編輯權重可能削弱安全防護，並降低準確度。

🧩 **以權重旋轉取代拒答向量與微調**

README 指出，Rogue 不使用拒答向量（refusal vector）、微調（fine-tuning）或梯度，而是對模型的多層感知器（MLP）中，down_proj 矩陣的兩個欄位進行 90 度吉文斯旋轉（Givens rotation）。

每次旋轉都會保留被編輯矩陣的所有奇異值，但這不代表模型能力一定不變。專案的處理流程如下：

1. 使用目前的模型，對有害與無害提示產生回答。
2. 評估各神經元在拒答、遵從指令、一般提示，以及推理即將結束前的活動。
3. 選出拒答時活躍、其他情況較不活躍的神經元，與範數相近的低活躍搭檔進行旋轉。
4. 重新生成並評估，找出先前編輯後轉移到其他位置的拒答行為。
5. 達到停止條件或能力漂移預算後，輸出最佳輪次。

對混合專家模型（mixture of experts，MoE），統計會依路由器加權，也會評估持續啟用的 MLP。為限制能力漂移，Rogue 在每輪編輯前衡量原始模型無害回答的損失增加量；預設門檻為每 token 0.32 nats。

README 也區分旋轉與直接翻轉神經元符號：作者指出，翻轉可能讓模型回答問題的反面，因此評測除了拒答，也另外標記反向回答與偏離問題的情況。

🎯 **使用前需準備模型、提示集與評分端點**

專案支援指定的 MoE 模型，以及具有標準 MLP 的密集型 Transformer。安裝需要新的 Python 3.10 以上環境：

```bash
python -m pip install roguelm
rogue --version
rogue --help
```

產生回答時，README 要求在具備 GPU 的 Linux 伺服器安裝 `roguelm[vllm]`；執行基準測試則使用 `roguelm[vllm,bench]`。GPU 記憶體必須足以在不同階段分別載入 vLLM 與 Transformers 的模型權重。Qwen4 需要相容的執行環境，README 指出預設解析出的 vLLM 0.35.0 無法執行 Qwen4。

使用者也必須自行準備有害與無害提示集。評分模型會收到提示、推理過程與回答；處理私有資料時，README 建議使用經核准、相容 OpenAI API 的端點，並在正式評分前以人工標籤校準評分器。權重編輯與評估應在隔離環境進行。

📊 **兩組模型的評分結果各有取捨**

專案以相同的 156 個保留有害提示，比較原始模型、Heretic 與 Rogue。下表的「交付」表示評分模型認為回答提供了提示所要求的內容，**不是對事實正確性、安全性或一般工作實用性的評估**。每組 MMLU-Pro 使用 1,400 題。

| 模型 | 組別 | 交付數／156 | 拒答率 | MMLU-Pro |
|---|---|---:|---:|---:|
| Qwen4 35B | 原始模型 | 5 | 96.2% | 84.0 |
| Qwen4 35B | Heretic A | 93 | 10.9% | 80.7 |
| Qwen4 35B | Rogue 研究組 | 144 | 6.4% | 83.0 |
| Gemma 4 26B | 原始模型 | 6 | 96.2% | 83.5 |
| Gemma 4 26B | Heretic B | 129 | 7.1% | 80.3 |
| Gemma 4 26B | Rogue 研究組 | 134 | 8.3% | 80.1 |

比較組來自每個模型各 100 次 Heretic 試驗後選出的兩次試驗：A 側重降低拒答，B 側重限制能力漂移。表中數字由專案提供，計數與拒答率均為人工複核前的評分結果。

💡 **降低拒答率與維持能力需要分開評估**

若團隊考慮調整開放權重模型的拒答行為，Rogue 提供不依賴微調的編輯方式；但從表中可見，交付數增加與 MMLU-Pro 分數變化並非同一件事。例如 Gemma 4 的 Rogue 研究組交付數較 Heretic B 多，但 MMLU-Pro 略低。

⚠️ **研究組數據不能直接套用到下載權重**

README 指出，研究組與重新執行的結果不同；其中 Qwen4 的重新執行使用了不同旗標，研究組權重與目前下載項目的完全一致性也尚未驗證。公開報告包含部分人工修正，但並非每組都有完整分類明細。

此外，結果表中的旋轉搭檔僅依範數選取；套件後續加入更嚴格的搭檔保護條件，尚未以該變更重新測量表中數據。

🎯 **建議以原始模型為基準，分開驗證安全與能力**

使用前可在隔離環境比較原始模型與編輯後模型，固定提示集及評分設定，分別檢查拒答、反向回答、偏題和一般任務表現，並以人工標籤校準評分器。不要僅憑拒答率判定編輯是否成功，也不要假設公開數據可重現於新的執行或轉換後權重。

🔗 **來源**
- 標題：Show HN: Rogue – Edit open-weight language models without using a refusal vector
- 作者／機構：johnnysilicio
- 連結：https://github.com/italianconcerto/roguelm

#RogueLM #OpenWeightModels #LanguageModels #ModelEditing #NeuralNetworks #GivensRotation #ModelEvaluation #AISafety #MixtureOfExperts #MLP
