---
title: 'Show HN: Weavon, 99.93% Pandoc in 9.3 MB of Rust, 15-50x faster, PDF without
  TeX'
source: Hacker News
url: https://github.com/weavon/weavon
model: gpt-6.1-terra
generated_at: '2026-12-05T23:22:58.289553'
score: 89
---

📌 Weavon：免 TeX 的文件轉換工具

TL;DR：Weavon 以 Rust 實作 Pandoc 替代品，提供小型執行檔與免 TeX 的 PDF 輸出。

🎣 **產生 PDF，不一定要先安裝 TeX Live**

Pandoc 能處理多種文件格式，但產生 PDF 通常需要安裝數 GB 的 TeX Live。Weavon 作者提出另一種選擇：以單一執行檔提供 Pandoc 相容模式，並內建 PDF 引擎。

🧩 **支援 Pandoc 格式，也內建 PDF 引擎**

Weavon 以安全 Rust（safe Rust）編寫，定位為 Pandoc 3.13 的直接替代品。作者表示，它支援 Pandoc 3.13 的全部 52 種輸入格式與 77 種輸出格式，也包含 Lua 5.4.8、LPeg、citeproc，以及 194 種語言的語法突顯。

在 macOS ARM64 上，移除符號資訊後的執行檔大小為 9.3 MB，執行時除 libSystem 外沒有其他相依項目。作為比較，作者指出 Pandoc 執行檔大小為 195 MB。

Weavon 的純 Rust 嵌入式 PDF 引擎支援 Unicode 字型子集化、TeX 數學式、SVG 算繪，以及 PDF/A 和 PDF/UA 標籤，因此產生 PDF 不需要 TeX Live。

📊 **基準測試宣稱速度快 15.3 至 49.7 倍**

作者以 Pandoc 3.13 為基準進行測試，並報告以下結果：

- **相符程度**：65,937 個基準測試單元中，65,891 個相符，佔 99.93%；作者表示其餘 46 個差異是刻意保留的。
- **執行速度**：在 Apple Silicon 的 1 MB 基準測試中，Weavon 比 Pandoc 3.13 快 15.3 至 49.7 倍。
- **記憶體**：相同測試中，峰值記憶體使用量低 5.6 至 19.2 倍。

這些數字是作者的測試主張。現有素材未提供完整測試方法，因此不能直接推論所有文件格式或工作負載都會有相同表現。

💡 **除了格式轉換，也提供開發工具整合**

Weavon v0.2.0 還包含 DOCX、PPTX 的無損往返轉換、沙箱化 WebAssembly 篩選器、內建 LSP 與 MCP 伺服器、即時預覽，以及供 Office 和 PDF 檔案使用的 Git diff 驅動程式。專案也提供 Python 與 Node 綁定。

🎯 **先用既有文件驗證相容性**

若正在評估縮減文件轉換工具的部署大小，或希望避免為 PDF 輸出安裝 TeX Live，Weavon 值得以實際文件測試。導入前可先比對現有 Pandoc 流程的輸出，特別留意作者所說的刻意差異；效能則應以自己的文件格式與工作負載衡量。

🔗 **來源**
- 標題：Show HN: Weavon, 99.93% Pandoc in 9.3 MB of Rust, 15-50x faster, PDF without TeX
- 作者／機構：deyvium
- 連結：https://github.com/weavon/weavon

#Weavon #Pandoc #Rust #DocumentConversion #PDF #WebAssembly #LSP #MCP #DOCX #OpenSource
