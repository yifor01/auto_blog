---
title: Repository Is Maintained by the New Official Heretic Community
source: Hacker News
url: https://github.com/Vinay-Umrethe/heretic
model: gpt-6.1-terra
generated_at: '2026-12-02T14:52:52.175059'
score: 91
---

📌 Heretic 免訓練修改模型行為

TL;DR：Heretic 用評分器與參數搜尋修改 LLM 行為，不需重新訓練模型。

🎣 **不重新訓練，也能修改模型**

想調整語言模型的回答方式，不一定要投入昂貴的訓練。Heretic 提供另一條路：透過對照提示詞、評分器與模型修改方法，調整模型的拒答率、回應長度等行為。

專案 README 指出，Heretic 可處理硬體能執行的 LLM，支援多數稠密模型（dense model）、許多多模態模型，以及部分混合專家（MoE）與混合架構模型。

🧩 **用修改器與評分器搜尋模型行為**

Heretic 的處理流程結合可替換的修改器（modifier）與評分器外掛（scorer plugin）：

1. 根據對照範例提示詞及對應評分器，評估模型行為。
2. 使用 Optuna 的樹狀 Parzen 估計器（TPE）進行超參數搜尋。
3. 將搜尋得到的參數傳給修改器，修改模型。
4. 依設定最小化或最大化修改後模型的評分，可同時最佳化多個評分。

預設評分包含**拒答率**與 KL 散度（KL divergence）。開發者也能實作自訂評分器，透過設定檔指定外掛，無須修改 Heretic 套件程式碼。

專案內建兩種修改器：預設的 Arbitrary-Rank Ablation（ARA），以及用於抑制拒答的方向性消融（directional ablation，也稱 abliteration）。目前每次處理只能使用一個修改器。

💡 **預設抑制拒答，也可切換其他目標**

除了預設的拒答抑制，README 列出的設定檔還包括降低無意義內容、幽默或逢迎傾向，調整情緒對齊，以及縮短回應長度。使用者也可以自行編寫設定。

程式啟動時會先測試系統，以決定批次大小。README 提供的參考條件是：在 RTX 3090 上以預設設定處理 Qwen3-4B-Instruct-2507，約需 30 至 40 分鐘。實際時間取決於硬體、模型與設定。

🎯 **從安裝到處理模型**

先準備 Python 3.10 以上環境，並依硬體安裝 PyTorch 2.6 以上版本，再執行：

```bash
pip install -U heretic-llm
heretic Qwen/Qwen3-4B-Instruct-2507
```

可將範例模型名稱替換成要處理的模型。Heretic 預設讀取工作目錄下的 `config.toml`，也可透過 `HERETIC_CONFIG_FILE` 環境變數指定設定檔。處理完成後，可選擇儲存、上傳、對話測試或執行標準基準測試。

⚠️ **重現結果與版本相容性需要留意**

Heretic 1.x 的設定檔與 2.x 不相容。若有舊設定，需要依專案的遷移指南調整。

上傳處理後的模型時，也可選擇附上重現資訊。Heretic 能利用其中的 `reproduce.json` 檢查環境並重現模型，不必重新執行原本的耗時計算。不過，要得到位元組完全相同的模型，硬體、驅動程式、作業系統與整個軟體環境都必須一致。

README 提及，社群模型曾以 MMLU、GSM8K 等指標進行獨立評測；但所提供內容沒有具體分數，因此無法從中判斷不同設定對模型能力的影響。

🔗 **來源**
- 標題：Repository Is Maintained by the New Official Heretic Community
- 作者／機構：jacquesm
- 連結：https://github.com/Vinay-Umrethe/heretic

#Heretic #LLM #ModelModification #TrainingFree #Abliteration #ModelSteering #HyperparameterOptimization #ScorerPlugins #Reproducibility #OpenSource
