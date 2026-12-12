---
title: Lean is cool, but have you heard of Dafny?
source: Hacker News
url: https://gavinray97.github.io/blog/lean-is-cool-but-have-you-heard-of-dafny
model: gpt-6.1-terra
generated_at: '2026-12-12T08:54:45.550860'
score: 85
---

📌 Dafny 與 Lean：誰來負責證明？

TL;DR：Dafny 結合程式契約與自動驗證，協助檢查 AI 產生的程式碼。

🎣 AI 代理程式可以快速寫出實作，但程式碼「看起來正確」不代表符合預期。作者認為，比起只關注 AI 與數學證明，也值得關注如何驗證代理程式寫出的程式碼。

文章以 **Dafny** 與 **Lean** 實作同一個搜尋範例，呈現兩者在證明工作分配上的差異。

🧩 **Dafny 將契約寫進方法，交由求解器驗證**

Dafny 是一種具備驗證能力的程式語言，由 Microsoft Research 的 Rustan Leino 建立，目前主要由 AWS 開發。它支援類別、泛型、可變陣列和迴圈等程式結構；方法可以搭配契約，描述程式應遵守的條件：

- `requires`：執行前必須滿足的前置條件。
- `ensures`：執行後必須滿足的後置條件。
- `invariant`：迴圈不變量。
- `decreases`：用於證明程式會終止的度量。
- `modifies`／`reads`：描述方法可修改或讀取哪些堆積狀態。

Dafny 透過中介語言 Boogie，將程式和契約轉換成驗證條件，再交給 Z3 這個 SMT 求解器。如果無法證明某個條件，驗證器會回報對應子句的錯誤。

驗證通過後，Dafny 可編譯至 C#、Java、JavaScript、Go 或 Python。

💡 **排序陣列範例：用規格界定搜尋結果**

文章示範的 lower bound 搜尋，目的是在排序陣列中找出一個位置，讓該位置之前的元素都小於指定的 key，而從該位置開始的元素都大於或等於 key。

作者用前置條件要求輸入已排序，再用後置條件描述回傳位置的範圍與兩側元素的性質。搜尋過程中，迴圈不變量則記錄尚未排除的區間，以及區間外已知的性質。

這裡的重點不是只檢查幾筆輸入，而是讓驗證器嘗試證明：程式是否符合寫下的條件。

⚠️ **錯誤更新邊界與溢位都會產生驗證錯誤**

作者在範例中模擬代理程式寫錯搜尋邊界：

- 把 `hi := mid` 寫成 `hi := mid - 1`，驗證器回報無法證明迴圈不變量持續成立。
- 把 `lo := mid + 1` 寫成 `lo := mid`，驗證器回報無法證明迴圈會終止。

文章也用有範圍限制的整數型別示範中點計算：若使用 `(lo + hi) / 2`，驗證器會指出加法結果可能違反型別限制。作者將其連結到 Java 二分搜尋曾出現的整數溢位問題。

這些回報可作為代理程式修改程式碼的訊號，但「無法證明」本身不等於驗證器已證明程式一定有錯。

🤔 **Lean 讓程式與證明更明確地分開**

作者也用 Lean 實作相同功能。Lean 是具備相依型別的函數式語言與互動式定理證明工具：開發者可以撰寫程式、陳述關於程式的定理，再撰寫定理的證明。

在文章範例中，Dafny 主要由開發者撰寫程式、契約與迴圈不變量，再讓 SMT 求解器搜尋證明；Lean 則需要撰寫證明的推理結構，並可運用 tactics 輔助。

作者同時指出 Lean 的優點：證明由較小的可信核心檢查。兩者的差異並非誰完全取代誰，而是證明工作由誰承擔。

🎯 **讓驗證器進入代理程式的修正迴圈**

對工程師而言，文章提出的實務流程是：撰寫程式與契約 → 執行 `dafny verify` → 閱讀錯誤 → 修正並重新驗證。

不過，驗證結果仍須對照規格理解：契約描述了什麼，驗證就針對什麼。因此，除了檢查代理程式的實作，也應審視它寫下的前置與後置條件，確認這些條件是否表達了真正的需求。

🔗 **來源**
- 標題：Lean is cool, but have you heard of Dafny?
- 作者／機構：gavinray
- 連結：https://gavinray97.github.io/blog/lean-is-cool-but-have-you-heard-of-dafny

#Dafny #Lean #FormalVerification #AIAgents #SMT #Z3 #DesignByContract #ProgramVerification #LoopInvariants #SoftwareCorrectness
