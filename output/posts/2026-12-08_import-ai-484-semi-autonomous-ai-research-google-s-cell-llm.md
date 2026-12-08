---
title: 'Import AI 484: Semi-autonomous AI research; Google’s cell LLM; and a love
  letter for an AI'
source: Import AI
url: https://jack-clark.net/2026/12/07/import-ai-484-semi-autonomous-ai-research-googles-cell-llm-and-a-love-letter-for-an-ai/
model: gpt-6.1-terra
generated_at: '2026-12-08T06:01:51.768272'
score: 80
---

📌 110 種語言的語音複製評測

TL;DR：開源基準同時評估語音相似度與辨識準確度，幫助工程師比較多語模型。

聲音聽起來像，不代表說出的內容也準確。在 Higgs-Multilingual 的測試中，VoxCPM2 的聲音相似度名列前茅，但文字準確度僅排第九。

🤔 **語音複製需要更廣的語言評測**

BosonAI 推出的開源文字轉語音（text-to-speech，TTS）基準 Higgs-Multilingual，涵蓋 110 種語言，參考錄音來自超過 8,000 位說話者。

Import AI 指出，多數其他基準涵蓋的語言較少；語言規模相近的基準，每種語言的參考錄音則較不多樣。

🧩 **一段參考錄音，評估兩種能力**

測試時，每個系統取得一段說話者的短錄音，再以該說話者的聲音生成新句子。評估分成兩個面向：

- **詞錯誤率（word error rate，WER）**：衡量生成語音的文字準確度。
- **說話者相似度（speaker similarity）**：衡量生成聲音與參考說話者有多相似。

📊 **語言涵蓋率與聲音相似度呈現不同排名**

在詞錯誤率方面，前三名模型都支援接近全部 110 種語言：

| 模型 | 詞錯誤率 |
|---|---:|
| Higgs TTS 3.1 | 7.9% |
| OmniVoice | 9.3% |
| Higgs TTS 3 | 10.5% |

基準結果指出，所有受測模型在低資源語言上的表現都較差，無論模型是否支援該語言。非洲包含基準中多數最低資源語言，也是每個模型最難處理的兩個地區之一。

聲音相似度的排名則不同：OmniVoice 和 VoxCPM2 最接近參考說話者，但 VoxCPM2 在文字準確度上排第九。

🎯 **選模型時，分開檢查內容與聲音品質**

評估多語語音複製系統時，不宜只看聲音是否相似，也應檢查目標語言的詞錯誤率，尤其是低資源語言。

這項基準也顯示，短錄音可能被用來模仿個人聲音。對工程師而言，評估語音應用時，除了生成品質，也值得留意語音仿冒可能帶來的釣魚風險。

🔗 **來源**
- 標題：Import AI 484: Semi-autonomous AI research; Google’s cell LLM; and a love letter for an AI
- 作者／機構：Jack Clark
- 連結：https://jack-clark.net/2026/12/07/import-ai-484-semi-autonomous-ai-research-googles-cell-llm-and-a-love-letter-for-an-ai/

#AI #TextToSpeech #VoiceCloning #MultilingualAI #SpeechSynthesis #Benchmark #WordErrorRate #SpeakerSimilarity #VoiceSpoofing #Phishing
