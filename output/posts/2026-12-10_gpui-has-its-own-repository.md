---
title: GPUI Has Its Own Repository
source: Hacker News
url: https://zed.dev/blog/gpui-own-repository
model: gpt-6.1-terra
generated_at: '2026-12-10T07:12:55.268859'
score: 71
---

📌 GPUI 獨立發布，從桌面走向瀏覽器

TL;DR：GPUI 脫離 Zed 獨立發布，為 Rust 團隊提供桌面與網頁 UI 開發框架。

🎣 Electron 讓小團隊能用熟悉的技術開發跨平臺桌面應用，但文章作者認為，它也限制了應用的操作體驗。為了讓 Zed 的每次按鍵都能在單一畫格內獲得回應，團隊選擇從頭打造 GPUI。

如今，這個原本隨 Zed 開發與發布的框架，有了自己的儲存庫。

🧩 **GPUI 以 GPU 繪圖為核心，也能編譯到網頁**

GPUI 依照類似遊戲引擎的方式組織應用，將資料送給 GPU 上執行的著色器（shader）。文章指出，Zed 從一開始就使用 GPUI 繪製所有畫面。

後來團隊開發 Delta 時，也將 GPUI 移植到網頁。用於繪製 Delta 桌面版的同一套 Rust 程式碼，可以編譯成 WebAssembly，在瀏覽器分頁中繪製介面。這讓使用者開啟分享連結時，不必先安裝應用程式。

💡 **獨立儲存庫讓框架不再依附 Zed 的發布節奏**

GPUI 過去位於 Zed 儲存庫內，開發受到 Zed 的需求與發布時程影響。文章指出，隨著更多團隊採用 GPUI，社群也開始要求獨立儲存庫，讓框架更容易採用、追蹤與貢獻。

此次調整包括：

- GPUI 改在獨立儲存庫開發，Zed 與 Delta 都從該處引入。
- 專案採用 Apache 2.0 授權，並從新儲存庫發布至 crates.io。
- 新增文件與網站，展示以 GPUI 建立的應用。
- 儲存庫提供 AGENTS.md 與一組供程式碼代理使用的 skills，協助代理取得開發所需的背景資訊。

Zed 團隊目前仍維護 GPUI 核心並保有合併權限。錯誤修正、文件、範例及附帶基準測試的效能改善可隨時貢獻；新增核心功能則應先發起討論。元件套件、圖表和主題等建立在 GPUI 之上的函式庫，則不必放進核心儲存庫。

🎯 **評估 Rust UI 框架時，可先從文件與範例著手**

對考慮使用 Rust 開發應用的團隊來說，GPUI 現在有獨立文件、套件發布管道與貢獻方式。若同時關注桌面和瀏覽器部署，Delta 所採用的 Rust → WebAssembly 路徑也提供了一個可參考的案例；但素材未提供安裝步驟或其他應用的移植細節。

🔗 **來源**
- 標題：GPUI Has Its Own Repository
- 作者／機構：vquemener
- 連結：https://zed.dev/blog/gpui-own-repository

#GPUI #Rust #GPU #WebAssembly #DesktopApps #UserInterface #GraphicsProgramming #OpenSource #Zed #CodingAgents
