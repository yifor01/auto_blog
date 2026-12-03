---
title: Voice Code Bench joins the Open ASR Leaderboard
source: HuggingFace Blog
url: https://huggingface.co/blog/voice-code-bench
model: gpt-6.1-terra
generated_at: '2026-12-03T19:13:53.984400'
score: 86
---

📌 語音轉寫評測：WER 相近，關鍵值卻差很多

TL;DR：Voice Code Bench 衡量語音轉寫能否保留關鍵值，補足 WER 的評估盲點。

🎣 **轉寫大致正確，不代表工作流程能正確執行**

語音助理聽錯一個普通詞，可能不影響理解；聽錯電子郵件地址或帳號識別碼，後續系統拿到的值就可能完全不同。

詞錯誤率（Word Error Rate，WER）衡量轉寫與參考文字的差異，卻將每個詞視為同等重要。Voice Code Bench 則把焦點放在工作流程依賴的關鍵值。

🧩 **300 段職場語音，評估關鍵值能否還原**

Besimple 建立的 Voice Code Bench 已納入 Hugging Face Open ASR Leaderboard 的英文短語音評測。資料集包含 **300 段由真人錄製的英文職場語音**，共標註 1,482 個值，其中包括命令列旗標、檔案路徑與電話號碼。

排行榜除了呈現 WER，也提供關鍵 Token 實體匹配（Critical Token Entity Match），讓使用者觀察轉寫結果保留關鍵值的情況。

評分不要求轉寫文字與目標值完全同形：只要能從轉寫結果還原該值，就可得分。例如，命令列旗標 `--dry-run` 可以直接寫出，也可以用沒有歧義的方式拼讀出來。

📊 **WER 同樣接近 10%，實體匹配相差 8.5 個百分點**

在同一批 Voice Code Bench 錄音上，兩個模型的 WER 都接近 10%，但實體匹配分數不同：

| 模型 | WER | Entity Match |
|---|---:|---:|
| Whisper large-v3 | 接近 10% | 87.31% |
| NVIDIA Parakeet TDT 0.6B v3 | 接近 10% | 78.81% |

這項結果顯示，**整體轉寫錯誤率相近，不代表兩個模型保留關鍵值的能力也相近**。對需要將語音內容交給後續系統處理的應用，單看 WER 可能不足以選出合適的模型。

💡 **用固定模型檢查轉寫能否還原實體**

Voice Code Bench 使用固定檢查點的開放權重模型 Qwen3.8-27B 作為評分判斷者。模型權重、資料集版本與評分程式碼皆已公開，供使用者檢視評分規則、重新執行評測或提出改進。

⚠️ **評測結果仍須放在資料範圍內解讀**

這份基準使用 300 段英文職場短語音。排行榜結果可作為比較模型的起點，但不宜直接視為模型在所有語音場景下的表現。

🎯 **依應用需要辨識的值選擇評測方式**

如果語音應用會根據使用者說出的內容執行後續操作，可以同時檢查 WER 與 Entity Match，並特別測試應用依賴的值，例如帳號識別碼、網址或檔案路徑。排行榜使用者也可先依 VoiceCodeBench Entity Match 排序，比較英文短語音結果。

🔗 **來源**
- 標題：Voice Code Bench joins the Open ASR Leaderboard
- 作者／機構：HuggingFace
- 連結：https://huggingface.co/blog/voice-code-bench

#VoiceCodeBench #ASR #SpeechRecognition #WordErrorRate #EntityMatch #VoiceAgents #SpeechBenchmark #HuggingFace #OpenASRLeaderboard #Qwen
