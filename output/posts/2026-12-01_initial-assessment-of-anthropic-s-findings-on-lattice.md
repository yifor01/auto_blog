---
title: Initial Assessment of Anthropic's Findings on Lattice Cryptography
source: Hacker News
url: https://cirg.org/statements/1/
model: gpt-6.1-terra
generated_at: '2026-12-01T08:00:19.176181'
score: 86
---

📌 Anthropic 格密碼攻擊的實際影響

TL;DR：新量子攻擊具漸近意義，但目前遠不足以破解 NIST 標準。

🎣 **理論上的攻擊進展，不等於標準已被破解**

Anthropic 提出一種針對特定格密碼問題的量子演算法，但初步評估指出，將它用於現行標準時，所需運算量遠超過既有攻擊。

這項結果值得密碼學界持續追蹤，卻不是停止遷移至後量子密碼的理由。

🤔 **結構化與非結構化格，面臨的影響不同**

後量子密碼（post-quantum cryptography，PQC）旨在抵抗未來量子電腦的攻擊。評估將 Anthropic 的發現區分為兩類：

- **結構化格（structured lattices）**：其中的模組格（module lattices）是多項 NIST PQC 標準的基礎。
- **非結構化格（unstructured lattices）**：用於其他效率較低、但可能提供較少攻擊途徑的密碼系統。

Anthropic 最受關注的主張，是一種攻擊特定模組格問題的量子準多項式時間（quasi-polynomial-time）演算法，涵蓋部分版本的 Ring-LWE 與 Module-LWE。

另一方面，Anthropic 表示，沒有找到對主流格密碼系統更有效的傳統、非量子攻擊，也沒有找到對非結構化格更有效的量子攻擊。評估並指出，報告中的其他發現強化了非結構化格密碼的理論基礎。

📊 **現行標準的攻擊成本仍遠超實際可行範圍**

評估指出，當新演算法用於 NIST 的 ML-KEM 和 ML-DSA 標準時，所需運算量遠高於先前已知的最佳攻擊，而後者本身已遠超實際可行範圍。

為了說明規模，評估者表示，即使採用有利於攻擊者的假設，對最小參數集 ML-KEM-512 與 ML-DSA-44 而言，2 的 1000 次方次量子運算仍遠低於新攻擊的成本。此外，新攻擊需要大規模量子運算，其成本遠高於相近規模的傳統運算。

💡 **漸近加速取決於結構化元件如何擴大**

新攻擊的意義主要在於漸近表現：它利用標準所採用的代數結構，指出若以特定方式擴大這些系統，量子安全性可能比先前認為的增加得更慢。

這裡的關鍵是擴大的方式。評估指出，漸近加速適用於各結構化元件的次數 n 增長時；相較之下，ML-KEM 與 ML-DSA 是固定 n 為 256，透過增加元件數量，也就是秩 k，來達到更高安全等級。

評估認為，未來攻擊可能獲得改進；關鍵問題是，這些改進是否真的能降低破解現行標準或其他實用結構化格系統的成本。

🎯 **持續遷移，並保留替換密碼方案的能力**

評估建議繼續推動後量子密碼遷移，因為延遲會延長對現有系統的依賴，而破解這些系統所需的量子資源，遠少於新攻擊的需求。對工程實作而言，建議包括：

- 採用現行 NIST 標準時，選擇應用程式能支援的最高安全等級。
- 考慮混合不同數學基礎的密碼方案。
- 設計具密碼敏捷性（cryptographic agility）的系統，讓個別方案在必要時能快速替換。
- 持續關注研究人員對新技術是否威脅標準預期安全性的評估。

🔗 **來源**
- 標題：Initial Assessment of Anthropic's Findings on Lattice Cryptography
- 作者／機構：nwcs
- 連結：https://cirg.org/statements/1/

#Anthropic #PostQuantumCryptography #LatticeCryptography #QuantumComputing #Cryptanalysis #ModuleLattices #RingLWE #ModuleLWE #MLKEM #MLDSA
