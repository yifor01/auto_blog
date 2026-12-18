---
title: Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation
source: Apple ML
url: https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding
evidence_grade: A
insights:
  facts: 相較 MoE 基準，吞吐量提高 21% 作者報告，探索所得模型的整體執行吞吐量比 MoE 基準模型提高 21%，準確度與基準 MoE 相當。 這項數字的比較基準是
    MoE 模型；測試使用數十億參數的 Transformer，但摘要未提供具體模型、工作負載、驗證 token 數量、吞吐量單位或準確度評估方式。因此，無法從現有資訊判斷提升幅度是否適用於其他設定，也無法拆分四項路由設計各自帶來多少改善。
  analysis: 訓練時的路由選擇，也可能是推論效能取捨 這項研究的重點不只是增加或減少推測解碼的驗證 token，而是將訓練時的路由設計納入考量。如果團隊能調整
    MoE 訓練流程，且推論確實受專家傳輸成本限制，專家共激活值得作為評估方向。 取捨在於，這些設計需要納入訓練；摘要未提供其訓練成本，因此目前無法判斷推論吞吐量的收益是否足以抵銷額外投入。
  limitations: 21% 並不代表所有 MoE 部署都能受益 摘要將問題描述為 DRAM 到 NPU 的專家傳輸成本，但沒有提供不同硬體、工作負載或驗證
    token 數量下的完整比較。對不以記憶體傳輸為主要瓶頸的部署，現有資訊也不足以推定同樣的加速效果。
  validation: 建議控制驗證 token 數量，逐項比較路由設計 實務驗證可先在相同硬體、模型規模與工作負載下，比較原有 MoE 路由設計與研究提出的設計組合，並分別測試不同驗證
    token 數量。決策時至少同時觀察推論吞吐量與任務準確度；若要了解各設計的貢獻，還需逐項比較，並衡量訓練成本。這些都是建議的驗證方式，並非摘要中已報告的測試。
title_zh: Apple 用專家共激活加速推測解碼
tldr: Apple 從訓練時的路由設計著手，讓 MoE 搭配推測解碼時提高吞吐量。
evidence:
- claim: 📊 相較 MoE 基準，吞吐量提高 21%
  excerpt: 'This increased coactivation translates into higher overall runtime throughput:
    our exploration yields a model that improves throughput by 21% over MoE baselines,
    while maintaining on-par accuracy with the baseline MoE.'
- claim: 作者報告，探索所得模型的整體執行吞吐量比 MoE 基準模型提高 21%，準確度與基準 MoE 相當。
  excerpt: 'This increased coactivation translates into higher overall runtime throughput:
    our exploration yields a model that improves throughput by 21% over MoE baselines,
    while maintaining on-par accuracy with the baseline MoE.'
- claim: ⚠️ 21% 並不代表所有 MoE 部署都能受益
  excerpt: 'This increased coactivation translates into higher overall runtime throughput:
    our exploration yields a model that improves throughput by 21% over MoE baselines,
    while maintaining on-par accuracy with the baseline MoE.'
model: gpt-6.1-terra
generated_at: '2026-12-18T21:26:24.919365'
score: 97
---

📌 Apple 用專家共激活加速推測解碼

TL;DR：Apple 從訓練時的路由設計著手，讓 MoE 搭配推測解碼時提高吞吐量。

🎣 推測解碼能平行驗證多個 token，但在混合專家模型中，驗證更多 token 不一定更快：更多專家可能需要從記憶體搬到運算裝置，抵銷加速效果。

Apple 的研究將焦點放在訓練階段的路由器設計，探討能否透過提高專家共激活程度，降低這項效能取捨的影響。

🤔 **驗證 token 越多，專家搬運成本可能越高**

推測解碼（Speculative Decoding，SD）可透過平行驗證一組 token，加速稠密模型的推論。不過，摘要指出，SD 用於混合專家模型（Mixture-of-Experts，MoE）時，加速效果高度依賴驗證的 token 數量。

驗證 token 增加，可能使更多專家需要從 DRAM 傳輸至神經處理器（Neural Processing Unit，NPU）。由於記憶體傳輸通常是推論瓶頸，這項成本會影響模型執行時間。

🧩 **路由器設計影響專家共激活與執行時間**

研究使用數十億參數的 Transformer 模型，評估訓練時不同路由器設計對專家共激活（expert coactivation）及執行時間的影響。作者發現，較高程度的專家共激活對應更快的執行時間，並能緩解增加驗證 token 數量帶來的影響。

研究組合了四項訓練設計：

- 全域負載平衡損失（global load-balancing loss）
- 共享專家（shared experts）
- 一致性損失（consistency loss）
- 自回歸專家選擇機制（autoregressive expert selection mechanism）

作者指出，這些設計組合能顯著增強專家共激活。不過，摘要沒有說明共激活的精確定義、各項設計的實作方式，或各自的效能貢獻。

📊 **相較 MoE 基準，吞吐量提高 21%**

作者報告，探索所得模型的整體執行吞吐量比 MoE 基準模型提高 21%，準確度與基準 MoE 相當。

這項數字的比較基準是 MoE 模型；測試使用數十億參數的 Transformer，但摘要未提供具體模型、工作負載、驗證 token 數量、吞吐量單位或準確度評估方式。因此，無法從現有資訊判斷提升幅度是否適用於其他設定，也無法拆分四項路由設計各自帶來多少改善。

💡 **訓練時的路由選擇，也可能是推論效能取捨**

這項研究的重點不只是增加或減少推測解碼的驗證 token，而是將訓練時的路由設計納入考量。如果團隊能調整 MoE 訓練流程，且推論確實受專家傳輸成本限制，專家共激活值得作為評估方向。

取捨在於，這些設計需要納入訓練；摘要未提供其訓練成本，因此目前無法判斷推論吞吐量的收益是否足以抵銷額外投入。

⚠️ **21% 並不代表所有 MoE 部署都能受益**

摘要將問題描述為 DRAM 到 NPU 的專家傳輸成本，但沒有提供不同硬體、工作負載或驗證 token 數量下的完整比較。對不以記憶體傳輸為主要瓶頸的部署，現有資訊也不足以推定同樣的加速效果。

🎯 **建議控制驗證 token 數量，逐項比較路由設計**

實務驗證可先在相同硬體、模型規模與工作負載下，比較原有 MoE 路由設計與研究提出的設計組合，並分別測試不同驗證 token 數量。決策時至少同時觀察推論吞吐量與任務準確度；若要了解各設計的貢獻，還需逐項比較，並衡量訓練成本。這些都是建議的驗證方式，並非摘要中已報告的測試。

🔗 **來源**
- 標題：Efficient Mixture-of-Experts with Speculative Decoding via Expert Coactivation
- 作者／機構：Kumari Nishu 等／Apple ML
- 連結：https://machinelearning.apple.com/research/efficient-mixture-experts-speculative-decoding

#AppleML #MixtureOfExperts #SpeculativeDecoding #ExpertCoactivation #Inference #ModelRouting #Transformer #Throughput #MemoryBandwidth #NPU
