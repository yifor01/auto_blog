---
title: 'Zyphra Releases ZAYA1.5-8B-Diffusion: A Self-Speculative MoE Diffusion LLM
  With 1.3B Active Parameters and Up to 2.1x Faster Decoding'
source: MarkTechPost
url: https://www.marktechpost.com/2026/12/11/zyphra-zaya1-5-8b-diffusion-release/
model: gpt-6.1-terra
generated_at: '2026-12-12T08:52:33.738765'
score: 109
---

📌 Zyphra 單模型加速擴散解碼

TL;DR：Zyphra 開放權重模型整合草稿與驗證，無須另行部署草稿模型。

🎣 推測解碼（speculative decoding）通常需要一個模型產生草稿、另一個模型驗證。Zyphra 的新模型將兩個角色放進同一個網路，試圖加速解碼，同時減少部署獨立草稿模型的需求。

🧩 **同一次前向傳遞完成草稿與驗證**

ZAYA1.5-8B-Diffusion 是面向程式開發與代理工作流程的文字模型。它使用遮罩擴散（masked diffusion）產生 token 草稿，再以自回歸（autoregressive）方式驗證；兩個步驟在同一次前向傳遞（forward pass）中完成。

模型另有一個小型馬可夫頭（Markov head），用來修正草稿的 logits。報導指出，平均每次傳遞產生的 7 個草稿中有 2.2 個獲接受，因此每次約可確定輸出 3.2 個 token，而非 1 個。

Zyphra 表示，這套方法的輸出分布與對相同權重進行自回歸解碼一致。

🧩 **8.8B 主模型採混合專家架構**

模型建立在 ZAYA1 架構及 ZAYA1-8B 基礎檢查點上，僅改變後續訓練。其混合專家（mixture-of-experts，MoE）架構共有 40 層，每層有 16 個專家，每個 token 啟用其中 1 個。

- 主模型總參數量為 8.8B，啟用參數量為 1.3B。
- 擴散草稿頭額外增加 0.67B 參數，檢查點合計為 9.5B。
- 後續訓練分為三個階段，使用開源及自行產生的合成資料；token 數量與訓練硬體未公開。

📊 **解碼最高快 2.1 倍，但並行增加時收益縮小**

Zyphra 回報，相較於對同一組權重進行自回歸解碼，新方法的解碼速度最高快 2.1 倍。測試使用單張 NVIDIA B200、FP8 精度，以及 478 筆最長 32k token 的提示，輸出上限為 4,096 token。報導也指出，隨著並行請求增加，加速幅度會縮小。

任務表現則不全面領先。在 Zyphra 的評估中，模型在 SWE-bench Pro v2 得分 58.3%，低於 Laguna XS 2.1 的 77.4%；在 AA-LCR 得分 57.7%，落後於總參數量更小的 Qwen3.5-4B 與 Ling-3.0-Tiny。

這些分數來自 Zyphra 自行執行的評估，測試時強制開啟 thinking，尚未經獨立重現。

🎯 **評估部署時，同時留意加速與任務表現**

模型權重以 Apache 2.0 授權釋出，並透過專用 Docker 映像檔提供 vLLM 支援；擴散解碼可使用 `single_forward` 推測解碼設定啟用。

對工程師而言，單網路草稿與驗證的設計，值得用於評估需要反覆模型呼叫的代理工作流程。不過，選型時仍應在自身的並行情境與任務上驗證，不能直接把最高加速倍數視為所有情況的預期收益。

🔗 **來源**
- 標題：Zyphra Releases ZAYA1.5-8B-Diffusion: A Self-Speculative MoE Diffusion LLM With 1.3B Active Parameters and Up to 2.1x Faster Decoding
- 作者／機構：Asif Razzaq
- 連結：https://www.marktechpost.com/2026/12/11/zyphra-zaya1-5-8b-diffusion-release/

#Zyphra #ZAYA #DiffusionLLM #SpeculativeDecoding #MoE #LLM #OpenWeights #Inference #CodingAgents #vLLM
