---
title: 'NoModem – LTE on a $5 ESP32-S3: no modem chip, no SIM card'
source: Hacker News
url: https://github.com/jonathanmuller/NoModem
evidence_grade: B
insights:
  validation: 先用純接收掃描器確認周圍訊號 README 提供不需 SoftSIM 的掃描器；其建置會檢查程式不含發射程式碼。使用 ESP32-S3
    與 USB 連線後，可依素材提供的方式建置： ```bash cd apps/cell_scan idf.py set-target esp32s3 idf.py
    build flash monitor ``` 接著在裝置介面執行： ```text lte> selftest lte> scan 1 ``` 掃描結果可顯示頻段、小區識別碼、訊號強度等資訊，並測量及儲存晶體校準值。README
    也提醒，掃描資料可能透露周圍基地臺資訊，公開前應移除可辨識的位置線索。 接收廣播訊號在多數國家可能允許，但仍應確認當地規定。
  facts: 最新測試 24 次均完成註冊與資料交換 依專案 README，最新一輪板上測試中，24 次皆使用 SoftSIM 註冊、取得 IP 位址，並透過營運商網路交換
    DNS、UDP 與 TCP 流量。無線電端使用的是連接營運商核心網路的實驗室基地臺，不是公共基地臺。 素材未提供與外接數據機的效能、功耗或成本比較數據。
  analysis: 標準介面有助整合，底層環境仍需自行準備 若團隊已有使用 lwIP socket 的應用，專案提供的標準網路介面可能有助於整合；但若要重現完整連線，仍須準備
    SoftSIM，以及獲授權使用的實驗室 LTE 小區。README 的連線設定指定 band 1、10 MHz 小區；20 MHz 路徑仍屬實驗性功能。
  limitations: 實驗室連線結果不能推論為公共網路可用 24 次成功結果不足以證明不同環境、板子或網路條件下的穩定性。發射使用受許可頻率，未經授權可能違法並干擾其他裝置；專案要求使用屏蔽或纜線連接的受控實驗室、獲授權的測試小區及頻率發射許可。所有建置預設關閉發射。
title_zh: 用 ESP32-S3 軟體實現 LTE 連網
tldr: NoModem 將 Wi-Fi 無線電用作 LTE 數據連線，提供標準網路介面供開發者使用。
model: gpt-6.1-terra
generated_at: '2026-12-18T21:33:20.920391'
score: 73
---

📌 用 ESP32-S3 軟體實現 LTE 連網

TL;DR：NoModem 將 Wi-Fi 無線電用作 LTE 數據連線，提供標準網路介面供開發者使用。

🎣 **沒有數據機晶片，也能連上行動網路？**

一般手機仰賴專用數據機處理 LTE；NoModem 則嘗試讓 ESP32-S3 的 Wi-Fi 無線電與處理器，以軟體完成這項工作。

專案宣稱已透過實驗室基地臺完成網路註冊與資料交換。不過，接收掃描與主動發射是兩件事：**連線測試僅支援在獲授權的受控實驗室進行。**

🧩 **從原始無線電訊號到一般 socket**

NoModem 的做法不是外接 LTE 數據機，而是把原本用於 Wi-Fi 的無線電，當作軟體定義無線電（software-defined radio，SDR）使用：

1. **收發訊號**：基於 esp-sdr 讀取原始 I/Q 取樣，並由專案加入輸出計算後 I/Q 取樣的能力。
2. **處理 LTE 協定**：在 ESP32-S3 上執行 LTE 訊號處理與協定堆疊，使用開源 LTE 軟體 srsRAN 的部分元件。
3. **進行身分驗證**：用 SoftSIM 設定檔取代實體 SIM 卡，並透過 onomondo-uicc 執行。
4. **提供網路介面**：連線成功後取得 IP 位址，透過標準 ESP-IDF 網路介面使用 UDP、TCP socket。

對應用程式而言，README 指出既有的 lwIP 程式碼可使用標準 `esp_netif` 介面。但底層仍須完成 LTE 訊號處理、協定與驗證，不能只靠一般 Wi-Fi 連線流程。

🤔 **以軟體取代專用硬體，時間與時脈是關鍵**

README 描述，ESP32-S3 的兩個 240 MHz 核心與 512 KB 內部記憶體，要處理快速傅立葉轉換（FFT）、通道估計、解碼及上行訊號產生。

LTE 以 1 毫秒為時間步進；當基地臺分配上行時槽，裝置必須在 4 毫秒後準時回應。此外，板上晶體的頻率誤差對 LTE 而言過大，因此專案會利用基地臺訊號測量並修正。

🎯 **先用純接收掃描器確認周圍訊號**

README 提供不需 SoftSIM 的掃描器；其建置會檢查程式不含發射程式碼。使用 ESP32-S3 與 USB 連線後，可依素材提供的方式建置：

```bash
cd apps/cell_scan
idf.py set-target esp32s3
idf.py build flash monitor
```

接著在裝置介面執行：

```text
lte> selftest
lte> scan 1
```

掃描結果可顯示頻段、小區識別碼、訊號強度等資訊，並測量及儲存晶體校準值。README 也提醒，掃描資料可能透露周圍基地臺資訊，公開前應移除可辨識的位置線索。

接收廣播訊號在多數國家可能允許，但仍應確認當地規定。README 指出，掃描器已在實驗室小區驗證，使用天線進行純接收掃描仍是後續工作。

📊 **最新測試 24 次均完成註冊與資料交換**

依專案 README，最新一輪板上測試中，24 次皆使用 SoftSIM 註冊、取得 IP 位址，並透過營運商網路交換 DNS、UDP 與 TCP 流量。無線電端使用的是**連接營運商核心網路的實驗室基地臺**，不是公共基地臺。

素材未提供與外接數據機的效能、功耗或成本比較數據。

💡 **標準介面有助整合，底層環境仍需自行準備**

若團隊已有使用 lwIP socket 的應用，專案提供的標準網路介面可能有助於整合；但若要重現完整連線，仍須準備 SoftSIM，以及獲授權使用的實驗室 LTE 小區。README 的連線設定指定 band 1、10 MHz 小區；20 MHz 路徑仍屬實驗性功能。

⚠️ **實驗室連線結果不能推論為公共網路可用**

24 次成功結果不足以證明不同環境、板子或網路條件下的穩定性。發射使用受許可頻率，未經授權可能違法並干擾其他裝置；專案要求使用屏蔽或纜線連接的受控實驗室、獲授權的測試小區及頻率發射許可。所有建置預設關閉發射。

🎯 **建議先比較應用整合，再評估連線可靠度**

若團隊具備上述授權實驗室條件，建議先固定板子、小區與 SoftSIM 設定，重複確認註冊、取得 IP，以及既有 UDP／TCP 應用能否運作；再逐項調整環境，記錄連線成功率。若要決定是否取代既有數據機方案，還需另行量測並比較效能與功耗。

🔗 **來源**
- 標題：NoModem – LTE on a $5 ESP32-S3: no modem chip, no SIM card
- 作者／機構：goodburb
- 連結：https://github.com/jonathanmuller/NoModem

#NoModem #ESP32S3 #LTE #SDR #SoftSIM #EmbeddedSystems #WirelessCommunication #ESP_IDF #lwIP #IoT
