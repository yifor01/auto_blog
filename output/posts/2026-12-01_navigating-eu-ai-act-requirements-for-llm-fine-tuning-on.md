---
title: Navigating EU AI Act requirements for LLM fine-tuning on Amazon SageMaker AI
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/
model: gpt-6.1-terra
generated_at: '2026-12-01T07:59:53.661230'
score: 86
---

📌 AWS 用 FLOPs 追蹤微調法規門檻

TL;DR：AWS 開源工具追蹤微調運算量，協助評估歐盟 AI 法規義務。

🎣 **微調模型，也可能改變你的法規角色**

使用既有 LLM 不一定只是下游使用者的事。根據歐盟執委會指引，對模型的修改若顯著改變其通用性、能力或系統性風險，修改者可能成為修改後模型的提供者，並承擔相應義務。

如何初步判斷？AWS 介紹的 Fine-Tuning FLOPs Meter，將微調運算量追蹤整合進 Amazon SageMaker AI 訓練流程，協助團隊保留評估依據。

🤔 **三分之一規則是指引，不是法律本身的門檻**

歐盟執委會於 2025 年 7 月發布的指引，以修改所花費的運算量作為指標之一：若超過原始模型訓練運算量的三分之一，可能表示修改者成為模型提供者。指引本身不具法律約束力，但執委會表示會依據指引執法。

若沒有模型提供者記錄的預訓練運算量，指引提供的預設門檻為 **3.3e22 浮點運算次數（FLOPs）**。門檻是判斷依據，而非取代對修改影響及法規角色的完整評估。

通用型 AI（GPAI）模型提供者的義務已於 2025 年 8 月 2 日適用，歐盟執委會可自 2026 年 8 月 2 日起執法。對於 2025 年 8 月 2 日前已上市的模型，其提供者須在 2027 年 8 月 2 日前符合規定。

🧩 **從訓練前估算到訓練後留存紀錄**

Fine-Tuning FLOPs Meter 是開源工具，可整合 Amazon SageMaker AI 上的 Hugging Face 訓練工作流程，涵蓋三個階段：

1. **訓練前估算**：選擇性比較 LoRA、Spectrum 與完整微調等方法的預期 FLOPs。
2. **訓練中追蹤**：透過 Hugging Face 的 `TrainerCallback`，結合模型架構分析與 NVIDIA Management Library（NVML）GPU 監測，即時計算 FLOPs。
3. **訓練後稽核**：將運算指標寫入 JSON，並可將結果保存至 Amazon S3 或 Amazon DynamoDB。

工具會根據是否提供 `PRETRAIN_FLOPS` 環境變數，判斷適用的門檻路徑；它也會自動比較結果，標示微調工作是否超過門檻。

💡 **一行設定啟用追蹤，訓練基礎設施由 SageMaker 管理**

在支援的訓練設定中，可透過以下設定啟用 FLOPs 追蹤：

```yaml
compute_flops: true
```

SageMaker Training jobs 負責資源配置、擴展與叢集管理，並支援分散式訓練。訓練完成後，運算資源會自動解除配置；AWS CloudTrail 與 Amazon CloudWatch 的整合則可支援治理需求。

AWS 的範例需要至少一臺 `ml.g5.4xlarge` 訓練執行個體及相應配額。範例使用的 IAM 受管政策授予廣泛存取權限，文章明確指出不建議直接用於正式環境。

🎯 **把運算量紀錄納入微調流程**

對準備在 SageMaker AI 上微調 LLM 的團隊，具體做法是：先確認是否取得有文件佐證的預訓練 FLOPs，再啟用追蹤並保存 JSON 結果，作為檢視門檻的依據。

若結果超過適用門檻，應進一步評估模型修改是否顯著影響通用性、能力或系統性風險，以及組織的法規角色；工具的門檻提示不等同於最終法律判定。

🔗 **來源**
- 標題：Navigating EU AI Act requirements for LLM fine-tuning on Amazon SageMaker AI
- 作者／機構：Shukhrat Khodjaev／AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/navigating-eu-ai-act-requirements-for-llm-fine-tuning-on-amazon-sagemaker-ai/

#AI #LLM #FineTuning #FLOPs #EUAIAct #GPAI #AmazonSageMaker #MachineLearning #Compliance #HuggingFace
