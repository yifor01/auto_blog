---
title: AgentCore payments now supports agentic commerce, with Stripe, PayPal and Amazon
  Pay
source: AWS ML
url: https://aws.amazon.com/blogs/machine-learning/agentcore-payments-now-supports-agentic-commerce-with-stripe-paypal-and-amazon-pay/
model: gpt-6.1-terra
generated_at: '2026-12-10T07:13:18.364657'
score: 70
---

📌 AWS AgentCore 打通對話內支付

TL;DR：AgentCore payments 支援對話內結帳，讓開發者整合支付與買家授權。

🎣 購物代理能推薦商品，卻不一定能完成交易：到了付款階段，買家往往還得離開對話、重新輸入資料。

AWS 擴充 Amazon Bedrock AgentCore 的支付功能，讓購物代理可以在對話中協助結帳，同時由買家核准每筆付款。首批支援 Stripe、PayPal 與 Amazon Pay。

🤔 **支付擴充讓代理不只推薦商品**

AgentCore payments 自 8 月起已正式提供，原本支援代理支付 API、Model Context Protocol（MCP）伺服器與內容的費用。這次擴充後，商家、軟體公司及其合作夥伴也能用它建立購物代理，讓買家從挑選商品到確認訂單都留在同一段對話中。

AWS 指出，代理收款需要處理的不只是串接支付業者，還包括確認買家同意收費、避免代理接觸支付憑證，以及限制代理的支出。

🧩 **支付意圖串起購物車、授權與收款**

開發者可透過 AgentCore Python SDK、CLI 或主控臺，以自己的憑證連接所需的支付業者。代理與結帳流程可以執行在開發者自己的環境或 AWS 上。

結帳流程如下：

1. 代理協助買家尋找商品並建立購物車。
2. 買家準備購買時，代理呼叫結帳工具；工具在內部建立支付意圖（payment intent），追蹤從購物車到收款的購買流程。
3. 買家在託管的核準步驟中檢視並核准購物車，再透過支付業者的安全表單付款。
4. 代理在同一段對話中確認訂單。

AWS 表示，卡片資料不會經過代理或商家系統。商家也可選擇立即收款、預購履約時收款，或儲存買家的付款方式供日後扣款；總金額不得超過買家核准的金額。

🔐 **買家核准與政策規則限制代理權限**

每筆收費都需要買家核准，AgentCore payments 會防止代理更改已核准的收費，並保留買家同意內容的簽署紀錄。

商家也可以搭配 AgentCore policy，檢查代理透過 AgentCore gateway 呼叫工具的請求。例如，設定規則阻擋超過指定金額的購物車結帳。AWS 表示，每筆交易也受到平臺的身分、政策與可觀測性控制。

🎯 **用共同 API 串接支付業者**

對開發購物代理的團隊而言，主要價值是把結帳、買家授權與支付控制納入現有代理工作流程。各支援業者使用相同的 AgentCore payments API，因此增加支付業者時可沿用既有整合。

AWS 也表示，商家可保留既有支付業者關係、登記商戶安排，以及詐欺、退款與爭議處理流程，並將買家簽署的核準紀錄作為佐證。

🔗 **來源**
- 標題：AgentCore payments now supports agentic commerce, with Stripe, PayPal and Amazon Pay
- 作者／機構：Preethi C N／AWS
- 連結：https://aws.amazon.com/blogs/machine-learning/agentcore-payments-now-supports-agentic-commerce-with-stripe-paypal-and-amazon-pay/

#AgentCore #AgenticCommerce #AIAgents #Payments #AWS #AmazonBedrock #Stripe #PayPal #AmazonPay #Checkout
