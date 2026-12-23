---
title: Animating worlds
source: OpenAI Blog
url: https://openai.com/index/animating-worlds
evidence_grade: B
insights:
  facts: 示例展示模擬尺度，但沒有比較數據 OpenAI 提供了數個動畫示例，包含以下模擬細節： - 水下場景：使用 900 萬個網格單元模擬水流，以計算氣泡在升降機尾流中的移動。
    - 水滴場景：以 0.14 毫米解析度模擬重力與表面張力，並考量風吹動葉片造成的彎曲。 這些是 OpenAI 對展示案例的描述；素材未提供模擬效能、製作時間或與其他方法的比較數據。
  analysis: 可編輯的 3D 世界有機會跨專案重用 OpenAI 表示，相同的底層 3D 世界可改用於其他創作專案，並展示過將動畫世界轉為可遊玩遊戲的例子。
    如果團隊需要反覆修改場景，或讓同一個世界用於不同形式的作品，分別編輯元素與重用場景的能力可能有價值；但實際整合成本仍需評估。
  limitations: 使用資格與實際製作成本仍有限制 GPT‑Ada 是 OpenAI Voyager 計畫中的模型之一；目前計畫提供特定企業與研究機構較早取得這些
    AI 能力的機會。素材未說明一般開發者如何取得模型，也未交代使用成本、運算需求或完整製作流程。
  validation: 建議比較修改成本，而不只看成片 若團隊能取得使用資格，建議選定同一個短場景與修改需求，比較既有流程和 GPT‑Ada 輔助流程。可固定創作目標，記錄完成時間、人工修改次數，以及指定元素是否能如預期獨立調整，再決定是否適合導入。
title_zh: OpenAI 用程式碼打造可編輯動畫
tldr: GPT‑Ada 結合程式碼與 3D 工具，讓藝術家能分別調整動畫場景元素。
evidence:
- claim: '- 水滴場景：以 0.14 毫米解析度模擬重力與表面張力，並考量風吹動葉片造成的彎曲。'
  excerpt: 'Leaf blade dew / macro.py 27 hem .tailor ( leaf , mark) 28 v = Varnish
    ( leaf , mark) 29 p , rel , n , tris = blade .mesh ( leaf) Focus world / glide.py
    117 def camera ( t): 119 D = focus ( t) 123 return Camera .lens ( position ( t)
    , basis , mm=mm , focus = 1/D , fstop = mm/aperture) Droplet dew / skin.py 202
    M = poise .matrix ( poise .times) 203 for i , s in enumerate ( take): 204 s .place
    ( B , f''meniscus{i}'' , M , poise .times) Scene Materials Film Scene Materials
    Film Scene Materials Film To capture the moment a raindrop breaks free, the model
    simulated gravity and surface tension at a resolution of 0.14 millimeters, even
    accounting for how the wind impacts the leaf’s bend.'
model: gpt-6.1-terra
generated_at: '2026-12-23T22:04:22.272852'
pinned: true
---

📌 OpenAI 用程式碼打造可編輯動畫

TL;DR：GPT‑Ada 結合程式碼與 3D 工具，讓藝術家能分別調整動畫場景元素。

🎣 動畫完成後，如果想改變鏡頭運動，是否得連同整個場景一起重做？OpenAI 展示的方向是：讓 AI 協助建立可編輯的 3D 世界，而不只是呈現最終影片。

🧩 **用程式碼建立角色、環境與鏡頭**

OpenAI 介紹，GPT‑Ada 能撰寫程式碼並使用專業 3D 工具，建立動畫電影中的角色、環境與鏡頭運動。藝術家可以分別編輯這些元素，在製作過程中重新嘗試創作方向，同時保留想留下的場景細節。

素材中的創作流程可概括為：

1. **給定創作方向**：例如讓紅色圍巾從市場攤位移動到山羊角上。
2. **建立與模擬場景**：模型透過程式碼處理場景互動；在圍巾案例中，GPT‑Ada 編排作用力，再由物理模擬計算布料反應。
3. **由藝術家調整元素**：角色、環境與鏡頭可分別編輯；OpenAI 也指出，藝術家能控制場景光線與角色微笑的時機。

這項預覽的重點是**保留可調整的場景元素**，而不僅是最終影片。不過，素材沒有提供與其他動畫製作方式的直接比較，無法判斷效率或品質差異。

📊 **示例展示模擬尺度，但沒有比較數據**

OpenAI 提供了數個動畫示例，包含以下模擬細節：

- **水下場景**：使用 900 萬個網格單元模擬水流，以計算氣泡在升降機尾流中的移動。
- **水滴場景**：以 0.14 毫米解析度模擬重力與表面張力，並考量風吹動葉片造成的彎曲。

這些是 OpenAI 對展示案例的描述；素材未提供模擬效能、製作時間或與其他方法的比較數據。

💡 **可編輯的 3D 世界有機會跨專案重用**

OpenAI 表示，相同的底層 3D 世界可改用於其他創作專案，並展示過將動畫世界轉為可遊玩遊戲的例子。

如果團隊需要反覆修改場景，或讓同一個世界用於不同形式的作品，分別編輯元素與重用場景的能力可能有價值；但實際整合成本仍需評估。

⚠️ **使用資格與實際製作成本仍有限制**

GPT‑Ada 是 OpenAI Voyager 計畫中的模型之一；目前計畫提供**特定企業與研究機構**較早取得這些 AI 能力的機會。素材未說明一般開發者如何取得模型，也未交代使用成本、運算需求或完整製作流程。

🎯 **建議比較修改成本，而不只看成片**

若團隊能取得使用資格，建議選定同一個短場景與修改需求，比較既有流程和 GPT‑Ada 輔助流程。可固定創作目標，記錄完成時間、人工修改次數，以及指定元素是否能如預期獨立調整，再決定是否適合導入。

🔗 **來源**
- 標題：Animating worlds
- 作者／機構：OpenAI
- 連結：https://openai.com/index/animating-worlds

#OpenAI #GPTAda #AIAnimation #3DAnimation #GenerativeAI #CreativeTools #PhysicsSimulation #ComputerGraphics #GameDevelopment #DigitalArt
