---
title: Reduce Reference Bias and Improve Splice Junction Detection with NVIDIA Parabricks
  and DeepSAP
source: NVIDIA Developer
url: https://developer.nvidia.com/blog/reduce-reference-bias-and-improve-splice-junction-detection-with-nvidia-parabricks-and-deepsap/
model: gpt-6.1-terra
generated_at: '2026-12-09T02:55:36.631838'
score: 64
---

📌 NVIDIA 加速基因體比對與剪接偵測

TL;DR：Parabricks 與 DeepSAP 結合 GPU 加速，協助改善 DNA、RNA 分析。

🎣 **同樣的 DNA 突變，不一定帶來相同的用藥反應**

兩位病人即使帶有相同的 DNA 突變，基因活性與 RNA 表現仍可能不同。而在 DNA 分析中，若定序讀段與單一參考基因組差異較大，也可能比對不佳，導致變異漏判或誤判。

NVIDIA 的做法是分別處理這兩個問題：用 minimap2 和 DeepSAP 改善 RNA 分析，再用泛基因組比對工具 Giraffe 降低對單一參考序列的依賴。

🧩 **GPU 同時加速 RNA 比對的 seeding 與 chaining**

RNA 定序（RNA-seq）可呈現細胞或組織中哪些基因處於活躍狀態。分析時，除了比對讀段，也需要準確偵測剪接接合點（splice junction）；剪接變化可能影響包括癌症在內的多種疾病。

NVIDIA Parabricks 4.8 的 minimap2 現在將種子搜尋（seeding）和鏈結（chaining）放在 GPU 上執行，以降低整體 CPU 負載。minimap2 常用於長讀段 RNA 比對，但這次更新對短讀段 RNA 比對帶來最大的加速。

在 4 張 RTX PRO 6000 GPU 上，NVIDIA 報告 minimap2 執行時間從 Parabricks 4.7 的 15.6 分鐘降至 4.8 的 10.17 分鐘，約加速 1.5 倍。

以下範例使用短讀段 RNA 剪接比對 preset，假設輸入與輸出都位於目前工作目錄：

```bash
docker run --rm --gpus all \
  --volume "$(pwd):/workdir" \
  --volume "$(pwd):/outputdir" \
  --workdir /workdir \
  nvcr.io/nvidia/clara/clara-parabricks:4.8.0-1 \
  pbrun minimap2 \
  --preset splice:sr \
  --ref /workdir/${REFERENCE_FILE} \
  --in-fq /workdir/${INPUT_FASTQ} \
  --out-bam /outputdir/${OUTPUT_BAM}
```

🧩 **DeepSAP 用剪接接合點評分過濾低信心結果**

DeepSAP 是 NVIDIA 與 Genentech 共同開發的開源模型，用來改善剪接接合點偵測、插入與缺失（indel）辨識，以及複雜剪接的解析。

開發者可將 DeepSAP 的轉錄組引導基因組比對（Transcriptome-Guided Genomic Alignment，TGGA），或 STAR 等其他比對工具，與 DeepSAP 基於 Transformer 的剪接接合點評分（Transformer-based Splice Junction Scoring，TSJS）結合。這種組合以具敏感度的比對搭配低信心接合點過濾，目標是改善準確度。

在 Baruzzo 模擬人類基準測試中，DeepSAP 的剪接接合點偵測 F1 分數達 0.971，為該測試中的最高分；NVIDIA 也指出，它在插入偵測方面優於其他 RNA-seq 比對工具。

⚠️ **DeepSAP 目前是 Parabricks 以外的獨立容器**

DeepSAP 並未包含在 Parabricks 4.8 容器中。若要使用，需另外取得獨立容器；原文提供的執行範例使用 `GSNAP+TSJS` 模式，並輸入成對 FASTQ、基因組 FASTA 與 GTF 檔案。

🤔 **Giraffe 用多個基因組降低單一參考的偏差**

許多基因組分析流程將讀段比對至單一線性參考基因組。由於單一序列無法涵蓋人類族群的變異，與參考差異較大的讀段可能比對不佳；基因組研究中代表性不足的族群尤其容易受到影響。

Giraffe 是由加州大學聖塔克魯茲分校研究人員開發的泛基因組（pangenome）比對工具，將讀段比對至數千個基因組，而非單一線性參考。Parabricks 4.8 更新至 Giraffe 1.75.1，加入 CRAM 輸入與輸出支援，方便整合至既有流程；更新也包含更完整的大型結構變異偵測，以及更快的單端與成對末端比對。

📊 **4 張 GPU 上，Giraffe 單端比對加速 1.4 倍**

NVIDIA 提供的 Parabricks 4.7 與 4.8 比較如下，測試使用 4 張 RTX PRO 6000 GPU：

| Giraffe 比對類型 | 4.7 執行時間 | 4.8 執行時間 | 加速比 |
|---|---:|---:|---:|
| 成對末端 | 30.62 分鐘 | 27.92 分鐘 | 1.1 倍 |
| 單端 | 11.3 分鐘 | 7.98 分鐘 | 1.4 倍 |

🎯 **依分析目標選擇工具與部署方式**

- **RNA 比對**：可評估 Parabricks 4.8 的 minimap2，尤其是短讀段 RNA 工作流程。
- **剪接接合點偵測**：可評估將比對工具與 DeepSAP 的 TSJS 結合，但部署時要留意 DeepSAP 是獨立容器。
- **DNA 參考偏差**：若工作流程需要泛基因組比對，可評估 Giraffe；新版 CRAM 支援也有助於整合既有流程。

上述加速比與 F1 分數來自 NVIDIA 提供的特定測試設定；導入前仍應依自己的資料與工作流程驗證。

🔗 **來源**
- 標題：Reduce Reference Bias and Improve Splice Junction Detection with NVIDIA Parabricks and DeepSAP
- 作者／機構：Chelsea Gomatam／NVIDIA
- 連結：https://developer.nvidia.com/blog/reduce-reference-bias-and-improve-splice-junction-detection-with-nvidia-parabricks-and-deepsap/

#Genomics #RNASeq #Pangenome #SpliceJunction #DeepSAP #Parabricks #Minimap2 #Giraffe #GPUAcceleration #PrecisionMedicine
