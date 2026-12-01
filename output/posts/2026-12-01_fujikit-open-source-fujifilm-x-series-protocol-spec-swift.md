---
title: FujiKit – Open-source Fujifilm X-series protocol spec, Swift SDK, and CLI
source: Hacker News
url: https://github.com/maam00/fujikit
model: gpt-6.1-terra
generated_at: '2026-12-01T08:04:54.234410'
score: 70
---

📌 FujiKit：安全操作富士相機的開源工具

TL;DR：FujiKit 提供 Swift SDK、CLI 與協定文件，協助開發相機整合工具。

🎣 相機工具不只要能寫入設定，還得確保寫錯時能還原。FujiKit 將備份、寫入後讀回驗證與協定文件放在同一個開源專案中，讓開發者能操作 Fujifilm X 系列相機，同時留意硬體安全。

🧩 **從自訂槽位到相機內 RAW 轉檔**

FujiKit 包含 Swift SDK、macOS 命令列工具 `fuji`，以及相機通訊協定參考文件。README 列出的功能包括：

- 透過 USB 備份及寫入 C1–C7 自訂底片模擬槽位。
- 調整相機目前的影像風格，不修改已儲存的槽位。
- 透過相機 Wi-Fi 取得完整尺寸照片，不需使用 Fujifilm XApp。
- 離線檢視 `.dat` 設定備份。
- 透過 USB 驅動相機內建的 X-Processor，進行相機內 RAW 轉檔。

專案使用 Swift 6，沒有第三方依賴，支援 iOS 18 以上與 macOS 15 以上。SDK 可透過 Swift Package Manager 整合；在預覽、模擬器或單元測試中，也可用 `MockCameraLink()` 取代 USB 連線，無須相機硬體。

💡 **協定文件標示證據層級，避免把推測當事實**

專案附帶的 `docs/FUJIFILM-PROTOCOL.md` 涵蓋 USB PTP、Bluetooth LE 配對、設定備份格式與 Wi-Fi PTP/IP。文件對各項資訊標記證據層級，包括 `VERIFIED-HW`、`CODE`、`CITED` 和 `HYPOTHESIS`。

對自行開發相機工具的工程師而言，這個區分有助於判斷某項協定資訊是經過硬體驗證，還是仍屬推測。

🧩 **寫入前備份，寫入後逐項讀回**

README 指出，FujiKit 在程式碼中實施多項安全措施：

- **照片匯入使用唯讀 PTP 操作碼允許清單**：傳輸層會在送出刪除、格式化等破壞性操作前拒絕執行。
- **寫入前建立新備份**：`load` 和 `qualify-usb` 會先備份全部七個槽位；若任何槽位讀取失敗，就不繼續。
- **RestoreGuard 檢查位元組差異**：還原設定檔時，比對同一相機序號的新備份，確認只有選定槽位的位元組與 16 位元校驗和發生變化。
- **寫入後讀回驗證**：不只依賴相機回傳成功狀態，也會讀回並驗證每個寫入屬性。

⚠️ **槽位寫入依相機型號與韌體版本限制**

FujiKit 對已驗證的槽位寫入採用精確的型號與韌體允許清單，不會猜測未測試機身的編碼。

README 列出 X100VI 韌體 1.10 已驗證 USB 槽位寫入、讀回與還原；X100VI 1.30 以上則可進行 USB 寫入資格驗證，其安全 Bluetooth LE 與 Wi-Fi 功能雖已實作，但尚未在硬體上測試。其他列出的機身可進行唯讀探測，槽位寫入仍需社群協助驗證。

🎯 **先從唯讀指令與備份開始**

在 macOS 上取得專案原始碼後，可執行 `make install`。透過 USB 連線時，README 指示將相機連線模式設為 `USB RAW CONV./BACKUP RESTORE`，再使用：

```bash
fuji info
fuji show
fuji backup
```

這些指令可用來檢視機身、韌體及槽位，並備份七個自訂槽位。若要進一步寫入，應先查閱專案的相容性與安全文件，確認自己的機身和韌體是否已獲驗證。

🔗 **來源**
- 標題：FujiKit – Open-source Fujifilm X-series protocol spec, Swift SDK, and CLI
- 作者／機構：maam00
- 連結：https://github.com/maam00/fujikit

#FujiKit #Fujifilm #OpenSource #Swift #SDK #CLI #CameraProtocol #PTP #BluetoothLE #RAWConversion
