---
title: 'Artex: AI autonomous penetration testing system'
source: Hacker News
url: https://github.com/BaaRai/ARTEX
model: gpt-6.1-terra
generated_at: '2026-12-11T08:51:53.173192'
score: 90
---

📌 ARTEX：雙圖追蹤自主滲透測試

TL;DR：ARTEX 用多代理與雙圖架構，讓滲透測試結果能追溯至資產和流量證據。

🎣 自主測試不只要能找到問題，還要能回答：測了哪個資產、做過哪些嘗試，又憑什麼判定有漏洞？

ARTEX 是一套自行託管、由 LLM 驅動的滲透測試平臺。它讓規劃者拆解目標、工作代理執行實際工具，並將探索過程與證據持續寫回系統。

🧩 **用兩張圖串起資產與測試脈絡**

ARTEX 將測試資訊分成兩張圖，透過錨點連結：

- **資產圖（asset graph）**跨任務共用，記錄根網域、子網域、IP、服務、應用程式與端點。父子關係和去重鍵由程式計算，代理只提交原始觀察。
- **探索圖（exploration graph）**屬於單一任務，記錄目標、意圖、事實、發現與提示，以及它們之間的衍生關係。

錨點將意圖、事實與發現連到具體資產，因此可以追蹤某個方向碰觸了哪些資產，以及哪些意圖測試過某個資產，也能用於呈現資產測試覆蓋情況。

🧩 **圖的變化會喚醒規劃者，推動下一輪測試**

README 描述的執行流程如下：

1. 圖發生變化後，規劃者讀取探索圖、覆蓋情況與測試範圍，判斷是否有尚未探索的方向。
2. 規劃者派發意圖；工作代理領取其中一項，取得相關資產資料並執行工具。
3. 工作代理將資產、事實、發現與執行活動寫回系統。
4. 寫回造成的圖變化再次喚醒規劃者，循環持續至目標被證明並關閉任務。

對於需要依序執行的攻擊鏈，規劃者會保留每個任務的待辦清單，等前置條件由事實滿足後，才派發下一步。

💡 **每項發現可連回實際請求與回應**

ARTEX 使用流量記錄式中間人代理（MITM proxy）和瀏覽器擴充功能擷取實際流量。發現、證據引文與重新測試可綁定至對應的 HTTP 請求與回應，讓工程師能回頭檢查判定依據，而不只看到一段結論。

平臺也提供人員介入審核、命令列參數前綴規則、範圍與拒絕規則、token 和回合預算、目標噪音控制，以及針對工具輸出的提示注入防護機制。這些是 README 列出的控制設計，素材未提供其實測成效。

🧩 **以 Docker 啟動，並先建置工作代理映像檔**

ARTEX 使用內嵌 Next.js 介面的 Go 執行檔與 PostgreSQL，可連接相容 Anthropic／OpenAI 的端點或本機 Ollama。

複製來源儲存庫後，可依 README 執行：

```bash
cd ARTEX
cp .env.example .env
# 設定 POSTGRES_PASSWORD、ARTEX_RUNNER_TOKEN，必要時設定 LLM 金鑰

docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose up -d
```

`artex-worker` 與 `artex-egress-proxy` 是僅供建置的服務，runner 會在每個任務中建立它們。README 特別提醒，單用一般的 `docker compose up -d --build` 不會建置這兩個映像檔，新安裝後的第一個任務可能因此失敗。

啟動後開啟本機 8787 連接埠；首次設定需要啟動日誌中的一次性 setup token：

```bash
docker compose logs artex | grep " Setup token "
```

Windows 或 macOS 的 Docker Desktop 使用者，建置後需改用 Desktop overlay 啟動，以通過代理隔離自我測試：

```bash
docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d
```

🎯 **部署前先規劃範圍與審核流程**

ARTEX 的雙圖與流量證據適合用來追查「測過什麼、發現由何而來」；啟用自主任務前，工程師也應先設定測試範圍、審核關卡與預算。

若要讓工作代理輪流使用不同 LLM，README 指出可設定多個模型設定檔、將並行工作代理數設為至少 2，並在任務中啟用輪替。固定的 Worker 模型設定會優先於輪替，因此設定時需留意。

🔗 **來源**
- 標題：Artex: AI autonomous penetration testing system
- 作者／機構：lobo_tuerto
- 連結：https://github.com/BaaRai/ARTEX

#ARTEX #PenetrationTesting #AISecurity #MultiAgent #LLM #OffensiveSecurity #SecurityAutomation #AssetGraph #TrafficAnalysis #SelfHosted
