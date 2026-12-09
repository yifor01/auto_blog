---
title: A new dwarf planet, hidden in public data
source: Anthropic Research
url: https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data
model: gpt-6.1-terra
generated_at: '2026-12-09T02:46:23.214324'
pinned: true
---

📌 Anthropic：公開影像尋獲矮行星候選體

TL;DR：Claude 從公開天文影像找到矮行星候選體，展示 AI 協助資料搜尋與驗證的流程。

🎣 **被密集星光掩蓋的天體，可能早已拍進公開影像**

太陽系外已有超過 6,000 顆行星獲得確認，但在海王星以外找到大型天體仍然罕見。原因之一是銀河帶的星光過於密集，微弱天體的移動容易被掩蓋。

Anthropic 報導，天文物理學博士生 Nolan Koblischke 讓 Claude 搜尋公開望遠鏡資料，不到五小時就找到一顆明亮的矮行星候選體。MIT 科學家團隊也在平行搜尋中發現了它。

🤔 **搜尋難點是從密集星光中找出移動訊號**

這類遙遠天體可透過相對於背景恆星的移動被偵測，但銀河帶上密集的恆星會遮掩微弱訊號。因此，大型搜尋通常集中在較空曠的天空區域。

Koblischke 原本要求 Claude Fable 5.2 在公開資料中尋找尚未被觀測到的「第九行星」，並設定同時使用的儲存空間不得超過 100 GB。模型沒有找到第九行星，而是找到了矮行星候選體。

🧩 **先扣除星光，再沿可能路徑疊合影像**

Claude 自行撰寫了位移疊合（shift and stack）軟體。這項方法的關鍵不是直接把影像相加，而是先沿著假設的天體移動路徑調整影像位置：

1. 扣除背景恆星的光，降低殘留星光在疊合後偽裝成移動天體的風險。
2. 依照假設的速度與方向位移每張影像，讓目標可能出現的位置對齊。
3. 疊合影像，使目標的微弱光線集中在相同像素。
4. 因為未知天體的速度與方向尚不確定，對每片天空嘗試最多 25,000 條可能路徑。

扣除星光是最棘手的步驟之一。Claude 在這部分投入最多工作，並在真實影像中植入模擬天體，測試多種處理方式。

📊 **多次觀測與獨立影像提高候選體可信度**

嘗試大量路徑可能產生看似可信的偶然訊號，因此單次偵測不足以確認天體。候選體首先出現在 2019 年 12 月的 TESS 影像中，之後又在 2022、2023 年的 TESS 影像及 Zwicky Transient Facility 的巡天資料中出現。

Claude 接著在 2010 至 2014 年的 Pan-STARRS 影像中，於預測位置找到同一個天體。經專家建議，研究者又查找 Subaru 望遠鏡的封存影像，發現天體恰好位於預測位置。

Subaru 影像是重要證據：它沒有被用來計算軌道，且確認位置的精確度遠高於 TESS。隨後，Koblischke 將測量資料提交至 Minor Planet Center。

⚠️ **目前仍是候選體，而非正式認定的矮行星**

報導估計，這個天體在已知矮行星及候選體中，按尺寸約排名第 20。素材將它稱為「矮行星候選體」，並未表示它已正式獲得矮行星認定。

🎯 **讓 AI 搜尋，也要保留獨立驗證**

這個案例展示了可供工程師參考的工作分工：讓 AI 撰寫搜尋程式、測試處理方法並掃描大量可能路徑，再用多次觀測與未參與軌道計算的影像檢查結果。**搜尋到訊號只是起點；在大量候選路徑中，獨立證據對排除偶然結果尤其重要。**

🔗 **來源**
- 標題：A new dwarf planet, hidden in public data
- 作者／機構：Anthropic
- 連結：https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data

#Anthropic #Claude #AIResearch #Astronomy #DwarfPlanet #PublicData #ImageProcessing #ShiftAndStack #ScientificDiscovery #DataValidation
