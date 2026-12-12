---
title: 'Serve More Shoppers at Once: Scale Your Retail AI Assistant with NVIDIA Nemotron'
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/serve-more-shoppers-at-once-scale-your-retail-ai-assistant-with-nvidia-nemotron/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:53:48.888562'
score: 87
---

📌 NVIDIA 零售助手：用流量重播評估推論成本

TL;DR：NVIDIA 以購物流量重播，協助工程師評估零售助手的推論效能與成本。

🎣 購物助手回答得快，還不夠。當每位顧客的每一輪對話都產生推論成本，零售商需要知道：在尖峰流量下，既有 GPU 能同時服務多少人？

NVIDIA 的做法不是只看通用基準測試，而是記錄購物流程中的模型呼叫，再用相同工作負載比較不同推論設定。

🧩 **五個元件組成可追蹤的購物助手**

NVIDIA AI Blueprint for retail shopping assistants 是開放的參考代理（reference agent），基於 LangChain Deep Agents 與 NVIDIA Nemotron 3.5 Super VL。其設計讓零售商以自有商品目錄、作業流程與品牌語氣服務顧客。

參考架構包含：

- **Nemotron 3.5 Super VL**：負責推理及圖片、影片理解。
- **Nemotron 3.5 Embed**：用於商品目錄搜尋。
- **向量資料庫**：可選擇透過 NVIDIA cuVS 加速。
- **NVIDIA NeMo Guardrails**：提供安全防護。
- **Deep Agents**：執行代理迴圈。

每則顧客訊息依序經過技能啟用、工具操作與答案依據檢查。模型先選出所需技能，再決定工具呼叫；商品目錄搜尋本身則是確定性程式碼，不會在搜尋內部呼叫模型。最後，系統會根據工具結果檢查停用工具後產生的回答草稿。

技能以 Markdown 檔案定義可使用的工具。檔案中的權限宣告若與程式碼內的工具政策不符，服務就會拒絕啟動。

零售商可提供 JSONL 商品目錄與對應 schema，將欄位標記為硬性篩選條件、語意屬性，或依要求顯示的詳細資訊。

💡 **先看模型實際收到什麼，再開始最佳化**

每輪對話都使用 OpenTelemetry 追蹤，並可在 Arize Phoenix 檢視：載入了哪些技能、執行了哪些工具，以及對話如何結束。LangChain 的追蹤功能也會記錄實際送出的模型呼叫，協助工程師區分「模型忽略規則」與「模型根本沒收到規則」。

Blueprint 同時提供品質評估：重播固定購物對話，檢查購物車、展示商品和工具使用等結果；另由 Challenger 模型扮演顧客，Judge 模型評分回答的清晰度及依據。

這個順序很重要：如果回答錯誤導致重試，額外的模型呼叫也會增加推論成本。

📊 **25 條購物流程重播出 880 次模型呼叫**

NVIDIA 使用 25 條腳本化購物流程執行完整助手，再從追蹤紀錄重建模型呼叫，供開源基準測試工具 AIPerf 重播。重播負載包含訊息、工具定義與記錄的回覆長度，可在不同並行程度及快取設定下重複使用。

| 參考工作負載指標 | 數值 |
|---|---:|
| 每次重播的模型呼叫 | 880 次 |
| 每次重播的提示 token | 約 930 萬 |
| 每次重播的回覆 token | 約 12.6 萬 |
| 提示與回覆 token 比例 | 約 74:1 |
| 平均提示長度 | 10,608 token |
| 平均回覆長度 | 144 token |

這份負載的提示遠長於回覆，也包含重複文字，因此適合用來觀察前綴快取（prefix caching）的影響。這些數字是文章的參考工作負載，不代表所有零售情境。

🧩 **快取前綴時，也要保存 Mamba 狀態**

文章以 vLLM 在四張 NVIDIA H100 GPU 上執行 Nemotron 3.5 Super VL，重播相同負載，比較前綴快取開啟與關閉的差異。

Nemotron 3.5 Super VL 混合 Mamba 與注意力（attention）層。文章指出，要讓前綴快取節省時間，除了快取 attention 區塊，也必須快取 Mamba 狀態。參考設定包含：

```text
--enable-prefix-caching
--block-size 64
--prefix-match-unit 64
--mamba-cache-mode align
```

這些是與快取相關的設定片段，並非完整啟動指令。關閉快取的測試則使用 `--no-enable-prefix-caching`。

📊 **關閉前綴快取後，首 token 時間約增為兩倍**

在上述四張 H100、vLLM 與記錄購物流量的測試條件下，NVIDIA 表示：

- 關閉前綴快取，首 token 時間（TTFT）約增為兩倍。
- 吞吐量最多下降 40%。
- 換個比較方向，開啟快取可使吞吐量最高提升至約 1.7 倍。

文章強調這些數字用來示範測量方法，而非通用基準；實際結果會受商品目錄、購物流程、模型與硬體影響。

🎯 **用自己的流量決定下一步最佳化**

工程師可以先透過 NVIDIA 託管端點執行助手與檢視追蹤，不必一開始就準備本機 GPU。若要依文章設定自架模型伺服器並重播負載，則需要四張 H100；素材中的工具設定包含 AIPerf 與 vLLM v0.32.0。

實作時，可依序建立商品目錄、檢查模型呼叫與回答品質，接著擷取可重播負載，對照快取設定下的 TTFT 和吞吐量，再以實測結果估算所需 GPU。關鍵是使用自己的購物流程與硬體測量，而不是直接套用文章中的提升幅度。

🔗 **來源**
- 標題：Serve More Shoppers at Once: Scale Your Retail AI Assistant with NVIDIA Nemotron
- 作者／機構：Ruchika Kharwar／NVIDIA
- 連結：https://developer.nvidia.com/blog/serve-more-shoppers-at-once-scale-your-retail-ai-assistant-with-nvidia-nemotron/

#RetailAI #AIAgents #NVIDIA #Nemotron #LLMInference #PrefixCaching #Benchmarking #Observability #vLLM #GPUInference
