---
title: 'Show HN: Picgrep – ripgrep for images: cat{2} on sofa -dog, OCR, CLIP'
source: Hacker News
url: https://github.com/sunmodza/picgrep
evidence_grade: A
insights:
  validation: 可從終端機查詢，也能接入 AI 代理 README 提供 macOS、Linux 與 Windows 的安裝方式，並表示安裝流程會準備
    ONNX Runtime 與入門模型。以下是使用 Homebrew 的範例： ```bash brew tap sunmodza/picgrep brew
    install sunmodza/picgrep/picgrep ``` 安裝後可遞迴搜尋照片： ```bash picgrep -r "cat{2} on
    sofa -dog" .
  facts: 專案測試中，結構化查詢表現較佳，但 CLIP 不一定較快 以下是 README 提供的專案方基準，測試環境為僅使用 CPU 的 Intel Core
    Ultra 7 270K Plus。表中為 picgrep v0.2.1 與 rclip v5.1.6 的比較；README 將 rclip 條件標為 top-K，並將表中所列
    Picgrep 結構化查詢時間標為快取結果。 | 查詢任務 | Picgrep：F1／時間 | rclip：F1／時間 | |---|---:|---:|
    | 人物計數 `person{2}` | 0.667／34 ms | 0.300／245 ms | | 人物及車輛排除 | 0.946／57 ms | 0.630／267
    ms | | 截圖 OCR 與位置 | 1.
  analysis: 條件可明確表達時，本機篩選較值得考慮 如果團隊經常處理截圖、照片或文件圖片，而且需求能表達為物件、位置、OCR 或排除條件，Picgrep
    可作為交給代理前的篩選步驟。相對地，若主要需求是開放式語意搜尋，README 的 CLIP 比較顯示，應同時考量速度與記憶體，而非假設 Picgrep 在所有情境都較快。
  limitations: 資料集差異與離線準備仍是適用邊界 README 未提供足夠資訊，讓上述結果代表所有實際圖片分布；代理測試每個組合也只有一次執行。物件偵測與
    OCR 的結果是否符合特定資料，仍須自行確認。此外，離線使用前要先準備需要的模型，不能將「支援離線」等同於完全不需事前設定。
title_zh: Picgrep：用終端機搜尋本機圖片
tldr: Picgrep 結合物件、OCR 與語意搜尋，讓工程師先在本機篩選圖片，再交給 AI 代理處理。
evidence:
- claim: 以下是 README 提供的專案方基準，測試環境為僅使用 CPU 的 Intel Core Ultra 7 270K Plus。表中為 picgrep
    v0.2.1 與 rclip v5.1.6 的比較；README 將 rclip 條件標為 top-K，並將表中所列 Picgrep 結構化查詢時間標為快取結果。
  excerpt: 'Benchmarks Tested on CPU-only Intel Core Ultra 7 270K Plus : head-to-head
    comparison vs rclip v5.1.6 & czkawka 12.0.2 measured with picgrep v0.2.1 ( docs/COMPARISON.md
    ); 5,000-image cache scaling and short-circuit speed tables measured with picgrep
    v0.1.0 ( docs/BENCHMARKS.md — same-model YOLOX-S short-circuit yields 1.54× –
    2.81× , while 4.51× / 11.36× swap to smaller YOLOX-Nano, and 72 of 120 street
    frames are blurry/dark).'
- claim: '| 人物計數 `person{2}` | 0.667／34 ms | 0.300／245 ms |'
  excerpt: Benchmark picgrep rclip (top-K) czkawka Highlights Object Counting ( person{2}
    ) F1 0.667 · 34 ms cached F1 0.300 · 245 ms — 2.2× higher F1 , 7.2× faster cached
    Exclusion Filtering ( person -car -bus -truck ) F1 0.946 · 57 ms cached F1 0.630
    · 267 ms — +50% F1 , 4.7× faster cached UI Screenshot OCR + Position ( -dark text:/Error
    500/ @top ) F1 1.000 · 54 ms cached F1 0.500 · 244 ms — F1 1.000 (ignores @bottom
    decoys) Invoice Regex + Object QA ( -blur person text:/INV-\d+/ ) F1 1.000 · 54
    ms cached F1 0.417 · 243 ms — 2.4× higher F1 (skips 50% YOLO & 75% OCR) Similar
    / Near-Duplicate Photos ( --similar ) F1 1.000 · 55 ms ( 29 MB ) F1 0.833 · 1.16
    s ( 414 MB ) F1 0.800 · 137 ms 21× faster & 14× less RAM than rclip Open-Concept
    CLIP ( clip:"wild animals..." ) F1 1.000 · 3.09 s ( 259 MB ) F1 0.909 · 2.97 s
    ( 492 MB ) — 1.9× less RAM ; rclip is faster on warm CLIP ( 240 ms vs 508 ms )
    1,000 Images (CLIP vs CLIP) 15.54 s cold ( 263 MB ) 14.41 s cold ( 490 MB ) —
    rclip ~7% faster cold; picgrep uses 1.9× less RAM 1,000 Images (Fast Pre-Filter
    / YOLO-Nano) 336 ms blur/dark · 14.36 s YOLO-Nano ( 76 MB ) 14.41 s ( 490 MB )
    340 ms ( 50 MB ) 6.5× less RAM than rclip at same 1K speed 5,000 Images (Cached
    Re-Query) 174 ms ( 28,700 img/s , 18 MB RAM) — — Constant low memory + corrupt
    files skipped safely Query Syntax Feature Examples Object counts cat?
- claim: '| 人物及車輛排除 | 0.946／57 ms | 0.630／267 ms |'
  excerpt: Benchmark picgrep rclip (top-K) czkawka Highlights Object Counting ( person{2}
    ) F1 0.667 · 34 ms cached F1 0.300 · 245 ms — 2.2× higher F1 , 7.2× faster cached
    Exclusion Filtering ( person -car -bus -truck ) F1 0.946 · 57 ms cached F1 0.630
    · 267 ms — +50% F1 , 4.7× faster cached UI Screenshot OCR + Position ( -dark text:/Error
    500/ @top ) F1 1.000 · 54 ms cached F1 0.500 · 244 ms — F1 1.000 (ignores @bottom
    decoys) Invoice Regex + Object QA ( -blur person text:/INV-\d+/ ) F1 1.000 · 54
    ms cached F1 0.417 · 243 ms — 2.4× higher F1 (skips 50% YOLO & 75% OCR) Similar
    / Near-Duplicate Photos ( --similar ) F1 1.000 · 55 ms ( 29 MB ) F1 0.833 · 1.16
    s ( 414 MB ) F1 0.800 · 137 ms 21× faster & 14× less RAM than rclip Open-Concept
    CLIP ( clip:"wild animals..." ) F1 1.000 · 3.09 s ( 259 MB ) F1 0.909 · 2.97 s
    ( 492 MB ) — 1.9× less RAM ; rclip is faster on warm CLIP ( 240 ms vs 508 ms )
    1,000 Images (CLIP vs CLIP) 15.54 s cold ( 263 MB ) 14.41 s cold ( 490 MB ) —
    rclip ~7% faster cold; picgrep uses 1.9× less RAM 1,000 Images (Fast Pre-Filter
    / YOLO-Nano) 336 ms blur/dark · 14.36 s YOLO-Nano ( 76 MB ) 14.41 s ( 490 MB )
    340 ms ( 50 MB ) 6.5× less RAM than rclip at same 1K speed 5,000 Images (Cached
    Re-Query) 174 ms ( 28,700 img/s , 18 MB RAM) — — Constant low memory + corrupt
    files skipped safely Query Syntax Feature Examples Object counts cat?
- claim: '| 截圖 OCR 與位置 | 1.000／54 ms | 0.500／244 ms |'
  excerpt: Benchmark picgrep rclip (top-K) czkawka Highlights Object Counting ( person{2}
    ) F1 0.667 · 34 ms cached F1 0.300 · 245 ms — 2.2× higher F1 , 7.2× faster cached
    Exclusion Filtering ( person -car -bus -truck ) F1 0.946 · 57 ms cached F1 0.630
    · 267 ms — +50% F1 , 4.7× faster cached UI Screenshot OCR + Position ( -dark text:/Error
    500/ @top ) F1 1.000 · 54 ms cached F1 0.500 · 244 ms — F1 1.000 (ignores @bottom
    decoys) Invoice Regex + Object QA ( -blur person text:/INV-\d+/ ) F1 1.000 · 54
    ms cached F1 0.417 · 243 ms — 2.4× higher F1 (skips 50% YOLO & 75% OCR) Similar
    / Near-Duplicate Photos ( --similar ) F1 1.000 · 55 ms ( 29 MB ) F1 0.833 · 1.16
    s ( 414 MB ) F1 0.800 · 137 ms 21× faster & 14× less RAM than rclip Open-Concept
    CLIP ( clip:"wild animals..." ) F1 1.000 · 3.09 s ( 259 MB ) F1 0.909 · 2.97 s
    ( 492 MB ) — 1.9× less RAM ; rclip is faster on warm CLIP ( 240 ms vs 508 ms )
    1,000 Images (CLIP vs CLIP) 15.54 s cold ( 263 MB ) 14.41 s cold ( 490 MB ) —
    rclip ~7% faster cold; picgrep uses 1.9× less RAM 1,000 Images (Fast Pre-Filter
    / YOLO-Nano) 336 ms blur/dark · 14.36 s YOLO-Nano ( 76 MB ) 14.41 s ( 490 MB )
    340 ms ( 50 MB ) 6.5× less RAM than rclip at same 1K speed 5,000 Images (Cached
    Re-Query) 174 ms ( 28,700 img/s , 18 MB RAM) — — Constant low memory + corrupt
    files skipped safely Query Syntax Feature Examples Object counts cat?
- claim: '| 發票正規表示式與人物 | 1.000／54 ms | 0.417／243 ms |'
  excerpt: Benchmark picgrep rclip (top-K) czkawka Highlights Object Counting ( person{2}
    ) F1 0.667 · 34 ms cached F1 0.300 · 245 ms — 2.2× higher F1 , 7.2× faster cached
    Exclusion Filtering ( person -car -bus -truck ) F1 0.946 · 57 ms cached F1 0.630
    · 267 ms — +50% F1 , 4.7× faster cached UI Screenshot OCR + Position ( -dark text:/Error
    500/ @top ) F1 1.000 · 54 ms cached F1 0.500 · 244 ms — F1 1.000 (ignores @bottom
    decoys) Invoice Regex + Object QA ( -blur person text:/INV-\d+/ ) F1 1.000 · 54
    ms cached F1 0.417 · 243 ms — 2.4× higher F1 (skips 50% YOLO & 75% OCR) Similar
    / Near-Duplicate Photos ( --similar ) F1 1.000 · 55 ms ( 29 MB ) F1 0.833 · 1.16
    s ( 414 MB ) F1 0.800 · 137 ms 21× faster & 14× less RAM than rclip Open-Concept
    CLIP ( clip:"wild animals..." ) F1 1.000 · 3.09 s ( 259 MB ) F1 0.909 · 2.97 s
    ( 492 MB ) — 1.9× less RAM ; rclip is faster on warm CLIP ( 240 ms vs 508 ms )
    1,000 Images (CLIP vs CLIP) 15.54 s cold ( 263 MB ) 14.41 s cold ( 490 MB ) —
    rclip ~7% faster cold; picgrep uses 1.9× less RAM 1,000 Images (Fast Pre-Filter
    / YOLO-Nano) 336 ms blur/dark · 14.36 s YOLO-Nano ( 76 MB ) 14.41 s ( 490 MB )
    340 ms ( 50 MB ) 6.5× less RAM than rclip at same 1K speed 5,000 Images (Cached
    Re-Query) 174 ms ( 28,700 img/s , 18 MB RAM) — — Constant low memory + corrupt
    files skipped safely Query Syntax Feature Examples Object counts cat?
- claim: '| 代理 + Picgrep Skill | 0.953 | 100% | 1.61M | 50 | 0.087 美元 | 45.2 秒 |'
  excerpt: ''
- claim: '| 代理 + rclip Skill | 0.918 | 100% | 3.93M | 270 | 0.128 美元 | 66.5 秒 |'
  excerpt: ''
- claim: '| 原生代理 | 0.787 | 86.7% | 5.09M | 390 | 0.154 美元 | 83.6 秒 |'
  excerpt: ''
model: gpt-6.1-terra
generated_at: '2026-12-31T22:47:08.469874'
score: 87
---

📌 Picgrep：用終端機搜尋本機圖片

TL;DR：Picgrep 結合物件、OCR 與語意搜尋，讓工程師先在本機篩選圖片，再交給 AI 代理處理。

🎣 **搜尋圖片，不一定要逐張交給視覺模型**

當任務是找出「沙發上有兩隻貓，但沒有狗」的照片，單靠檔名搜尋幫不上忙；逐張開啟圖片交給視覺模型，又可能增加處理成本。

Picgrep 將物件數量、空間關係、文字辨識與排除條件放進同一個查詢語法，讓終端機、CI 與 AI coding agent 都能使用。

🧩 **用一行查詢組合數量、位置與排除條件**

Picgrep 是面向本機圖片的命令列專案。README 提供的查詢範例包括：

- `cat{2} on sofa -dog`：尋找偵測到兩隻貓在沙發上、且沒有狗的圖片。
- `-dark text:/Error 500/ @top`：篩選非暗色圖片，並尋找頂部含有指定文字的畫面。
- `-blur person text:/INV-\d+/`：結合清晰度、人物偵測與 OCR 正規表示式，篩選收據或發票圖片。
- `--similar ./ref.jpg`：尋找與參考圖片相似或近似重複的照片。

除了物件偵測與 OCR，Picgrep 也支援用 CLIP 查詢開放式概念，以及將結果輸出為檔案路徑、JSON 或附標籤的圖片索引表（contact sheet）。README 表示，近似圖片搜尋可離線執行，且不需要模型。

🧩 **先執行低成本檢查，未通過就停止**

Picgrep 的查詢流程按成本由低到高執行檢查：一張圖片一旦足以判定不符合條件，就不再對它執行後續檢查。偵測結果也會在本機快取，供重複查詢與調整門檻時使用。

這項設計的取捨是：**能否省下後續運算，取決於查詢條件與圖片內容**。例如，若模糊或暗色檢查能先排除圖片，就可能減少後續物件偵測或 OCR 的工作量；但並非所有查詢都會得到相同幅度的加速。

README 宣稱專案可完全在本機執行、支援離線使用、不修改原始圖片且沒有遙測。離線環境仍須先備妥所需模型；若要使用 CLIP，README 建議先在沙箱外執行 `picgrep setup --with-clip`，離線執行時再加上 `--no-auto-install`。

🎯 **可從終端機查詢，也能接入 AI 代理**

README 提供 macOS、Linux 與 Windows 的安裝方式，並表示安裝流程會準備 ONNX Runtime 與入門模型。以下是使用 Homebrew 的範例：

```bash
brew tap sunmodza/picgrep
brew install sunmodza/picgrep/picgrep
```

安裝後可遞迴搜尋照片：

```bash
picgrep -r "cat{2} on sofa -dog" ./photos
```

若要讓 AI coding agent 使用，README 提供 Agent Skill：

```bash
npx skills add sunmodza/picgrep
```

專案也提供透過本機 stdio 運作的 MCP server，暴露搜尋、產生 contact sheet、模型與查詢規劃等工具。這讓代理可以先取得篩選結果，而不必一開始就開啟整個資料夾的圖片。

📊 **專案測試中，結構化查詢表現較佳，但 CLIP 不一定較快**

以下是 README 提供的專案方基準，測試環境為僅使用 CPU 的 Intel Core Ultra 7 270K Plus。表中為 picgrep v0.2.1 與 rclip v5.1.6 的比較；README 將 rclip 條件標為 top-K，並將表中所列 Picgrep 結構化查詢時間標為快取結果。

| 查詢任務 | Picgrep：F1／時間 | rclip：F1／時間 |
|---|---:|---:|
| 人物計數 `person{2}` | 0.667／34 ms | 0.300／245 ms |
| 人物及車輛排除 | 0.946／57 ms | 0.630／267 ms |
| 截圖 OCR 與位置 | 1.000／54 ms | 0.500／244 ms |
| 發票正規表示式與人物 | 1.000／54 ms | 0.417／243 ms |

這些結果支持 Picgrep 在**測試所選的結構化條件**下有優勢，但不能直接推廣到所有資料集。相對地，開放式 CLIP 查詢的測試中，Picgrep 為 3.09 秒、rclip 為 2.97 秒；README 也指出，暖機後的 CLIP 查詢是 rclip 較快。兩者的查詢能力與測試條件都應納入比較，而不只看單一速度數字。

📊 **代理測試的 F1 較高，但每個組合僅執行一次**

README 的 AgenticBench-V1 比較三種設定：代理加 Picgrep Skill、代理加 rclip Skill，以及使用 Python/PIL 的原生代理。測試涵蓋三個模型，共 45 次試驗，每個模型、設定與任務的組合執行一次；各組均使用相同的 Python/PIL 工具。

| 設定 | 平均 F1 | 通過率 | 總 Token | 開啟圖片數 | API 總成本 | 平均時間 |
|---|---:|---:|---:|---:|---:|---:|
| 代理 + Picgrep Skill | 0.953 | 100% | 1.61M | 50 | 0.087 美元 | 45.2 秒 |
| 代理 + rclip Skill | 0.918 | 100% | 3.93M | 270 | 0.128 美元 | 66.5 秒 |
| 原生代理 | 0.787 | 86.7% | 5.09M | 390 | 0.154 美元 | 83.6 秒 |

這是專案方提供的結果：每組有 15 次試驗，不能據此判定不同任務、模型或資料夾下都會得到相同比例的節省。

💡 **條件可明確表達時，本機篩選較值得考慮**

如果團隊經常處理截圖、照片或文件圖片，而且需求能表達為物件、位置、OCR 或排除條件，Picgrep 可作為交給代理前的篩選步驟。相對地，若主要需求是開放式語意搜尋，README 的 CLIP 比較顯示，應同時考量速度與記憶體，而非假設 Picgrep 在所有情境都較快。

⚠️ **資料集差異與離線準備仍是適用邊界**

README 未提供足夠資訊，讓上述結果代表所有實際圖片分布；代理測試每個組合也只有一次執行。物件偵測與 OCR 的結果是否符合特定資料，仍須自行確認。此外，離線使用前要先準備需要的模型，不能將「支援離線」等同於完全不需事前設定。

🎯 **建議用自有圖片比較正確率與端到端成本**

實務驗證可選一批已知答案的圖片，以相同查詢分別測試 Picgrep 與現有流程。建議分開記錄冷啟動和快取後時間，並比較 F1、漏選與誤選；若涉及 AI 代理，再記錄開啟圖片數、Token 用量與 API 成本。是否採用，應以實際任務的正確率需求與總處理成本共同決定。

🔗 **來源**
- 標題：Show HN: Picgrep – ripgrep for images: cat{2} on sofa -dog, OCR, CLIP
- 作者／機構：sunmodza
- 連結：https://github.com/sunmodza/picgrep

#Picgrep #ImageSearch #ComputerVision #OCR #CLIP #ObjectDetection #AIAgents #MCP #CommandLine #LocalAI
