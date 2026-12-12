---
title: 'See Inside an LLM: Visualize Mixture-of-Experts Routing with Python'
source: KDnuggets
url: https://www.kdnuggets.com/see-inside-an-llm-visualize-mixture-of-experts-routing-with-python
model: gpt-6.1-terra
generated_at: '2026-12-12T08:56:28.866575'
score: 79
---

📌 用動畫看懂 MoE 專家路由

TL;DR：MoE Lightup 以互動動畫呈現路由，幫工程師觀察 token 與批次處理。

模型處理提示詞時，每個 token 究竟經過哪些專家？靜態圖表可以顯示選中了誰，卻不容易呈現 token 如何逐層移動，以及推論期間專家啟用狀態如何變化。

KDnuggets 作者 Abid Ali Awan 使用 MoE Lightup 搭配 OLMoE，在本機以互動動畫觀察這些過程，不必自行建立視覺化工具。

🧩 **每個 token 在每層只選用部分專家**

混合專家模型（Mixture-of-Experts，MoE）不會讓每個 token 啟用所有專家，而是由路由器（router）在每一層選出少數專家處理。

教學使用的開源模型 OLMoE-1B-7B-0125 約有 70 億個總參數，每個 token 約啟用 10 億個參數。模型包含 16 個 MoE 層，每層有 64 個專家；路由器在每層為每個 token 選出 8 個專家。

MoE Lightup 提供四個介面：

- **Acquisition**：輸入提示詞並記錄執行軌跡。
- **Expert Activation Map**：以動畫觀察各層專家的啟用狀態。
- **Layer Routing**：追蹤個別 token 的逐層路徑。
- **Batch Loading**：比較不同批次的處理情況。

🧩 **在本機記錄並播放提示詞軌跡**

取得 MoE Lightup 專案後，可在專案目錄使用 uv 建立 Python 3.11 環境並安裝相依套件：

```bash
uv venv --python 3.11
source .venv/bin/activate
uv pip install -r requirements.txt
uv run --no-project python serve.py
```

Windows 使用者可改用 `.venv\Scripts\activate` 啟用環境。啟動伺服器後，在瀏覽器開啟 `localhost:8000`；介面預設載入範例軌跡，第一次記錄自己的提示詞時則會下載模型權重。

工具支援 NVIDIA GPU、Apple Silicon 與 CPU，但使用 CPU 記錄可能較慢。

在 Acquisition 輸入提示詞、將 Decode Steps 設為 16 並按下 Record，完成後即可到 Expert Activation Map 播放。圖中每列代表一個層，每欄代表專家 ID 0 至 63；亮格表示目前步驟執行中的專家，啟用持續顯示時，較暗的格子則代表近期活動。

💡 **追蹤單一 token，也要注意專家 ID 的範圍**

在 Layer Routing 選擇提示詞、token 與解碼步驟，再按 Trace Path，就能查看該 token 的逐層路徑。

作者的範例中，token「prime」共有 128 次專家訪問，對應 16 層各選出 8 個專家。相鄰層之間平均只有 0.80 個專家 ID 重複，顯示路由模式會隨層改變。

解讀時有兩個重點：

- **專家 ID 只在各自的層內有效**：第 0 層的 E31 與第 1 層的 E31 不是同一個實體專家。
- **長條顯示路由閘門權重**：這不是專家學到了什麼內容的證明。

📊 **作者的批次測試中，吞吐量提升 2.75 倍**

作者比較將批次大小從 5 增加到 20 個序列的結果：

| 指標 | 批次大小 5 | 批次大小 20 |
|---|---:|---:|
| 啟用的專家槽位 | 36% | 67% |
| 平均每步時間 | 23.59 ms | 34.28 ms |
| 吞吐量 | 212 tokens/s | 583 tokens/s |

在這次實驗中，批次大小增加四倍，每步時間約增加 45%，吞吐量則提升 2.75 倍。作者指出，多個 token 可以共同分攤載入專家權重的成本；但這組數字應視為該次測試結果，不宜直接套用到其他設定。

🎯 **用自己的提示詞比較路由與批次變化**

想理解 MoE 推論時，可以先記錄單一提示詞，追蹤個別 token 的路徑；再一次輸入多個不同主題的提示詞，切換整體與個別視圖，比較專家選擇。啟用 Batch Sweep 後，還能在 Batch Loading 觀察批次大小改變時，專家啟用與處理表現如何變化。

🔗 **來源**
- 標題：See Inside an LLM: Visualize Mixture-of-Experts Routing with Python
- 作者／機構：Abid Ali Awan／KDnuggets
- 連結：https://www.kdnuggets.com/see-inside-an-llm-visualize-mixture-of-experts-routing-with-python

#LLM #MixtureOfExperts #MoE #ExpertRouting #MoELightup #OLMoE #Python #Visualization #Inference #BatchProcessing
