---
title: 'Introducing Diffusers.js: local image, video and music generation in your
  browser'
source: HuggingFace Blog
url: https://huggingface.co/blog/diffusersjs
evidence_grade: B
insights:
  validation: 先檢查裝置，再載入模型產生圖像 目前可從 npm 安裝預覽版： ```bash npm install @huggingface/diffusers@preview
    ``` 以下依來源範例，先檢查瀏覽器與 GPU 是否能執行模型，再載入 Bonsai Image 並顯示結果。頁面需有一個 `img` 元素。 ```javascript
    import { DiffusionPipeline, Generator } from "@huggingface/diffusers"; const modelId
    = "prism-ml/bonsai-image-ternary-4B-mlx-2bit"; const { ok, reason } = await DiffusionPipeline.
  facts: 首次下載約數 GB，來源未提供比較效能數據 Hugging Face 列出的預設模型下載量，從 DreamLite 的 3.6 GB 到 FLUX.3
    Klein 的 13.1 GB；上述 Bonsai Image 範例為 3.9 GB。首次執行會下載權重並快取，供之後造訪使用。 作者表示，列入支援清單前，會比較瀏覽器與
    Python Diffusers pipeline 在固定種子下的執行結果；摘錄未提供比較數值，也未提供具體推論速度或效能基準數據。
  analysis: 適合探索本機生成，但需考量下載成本 若團隊希望在瀏覽器中提供本機生成，Diffusers.js 可作為評估選項：來源指出推論不需要伺服器或
    API 金鑰，提示詞與生成結果不會離開裝置。但模型首次仍須下載，使用體驗也會受到模型大小與裝置條件影響。
  limitations: 預覽版 API、瀏覽器支援與授權都要確認 Diffusers.js 目前為預覽版，API 可能變動，作者建議固定使用的套件版本。執行需要支援
    WebGPU 的瀏覽器；作者目前建議使用 Chrome、Edge 或其他 Chromium 系瀏覽器。最快的核心使用實驗性 WebGPU 功能，未啟用時仍可運作，但速度較慢。
    此外，模型授權條件不一，部分僅供研究或非商業用途。來源也未提供足夠數據，判斷不同裝置上的實際速度或記憶體需求。
title_zh: Hugging Face 讓擴散模型在瀏覽器執行
tldr: Diffusers.js 在瀏覽器本機執行擴散模型，讓工程師能開發圖像、影片與音樂生成功能。
evidence:
- claim: const modelId = "prism-ml/bonsai-image-ternary-4B-mlx-2bit";
  excerpt: 'This example generates an image with Bonsai Image and shows it on the
    page: import { DiffusionPipeline , Generator } from "@huggingface/diffusers" ;
    const model_id = "prism-ml/bonsai-image-ternary-4B-mlx-2bit" ; // Check that this
    browser and GPU can run the model, before downloading anything.'
- claim: Hugging Face 列出的預設模型下載量，從 DreamLite 的 3.6 GB 到 FLUX.3 Klein 的 13.1 GB；上述
    Bonsai Image 範例為 3.9 GB。首次執行會下載權重並快取，供之後造訪使用。
  excerpt: Model Task Default repository Format Download License Qwen-Image 2.1 Text-to-image,
    image editing unsloth/Qwen-Image-2.1-Turbo-GGUF GGUF 9.3 GB Qwen research FLUX.3
    Klein Text-to-image unsloth/flux-3-image-klein-GGUF GGUF 13.1 GB FLUX Kommunity
    License Ideogram 4.6 Text-to-image ideogram-ai/Ideogram-4.6-dev-nf4 bitsandbytes
    NF4 9.7 GB Non-commercial (gated) DreamLite Text-to-image carlofkl/DreamLite-mobile
    safetensors 3.6 GB CC BY-NC 4.0 Bonsai Image Text-to-image prism-ml/bonsai-image-ternary-4B-mlx-2bit
    MLX 2-bit 3.9 GB Apache 2.0 Kandinsky ImageSR 2.0 Upscaling (2×, 4×) kandinskylab/Kandinsky-ImageSR-2.0-GGUF
    GGUF 4.4 GB MIT Wan 2.1 1.3B Text-to-video Wan-AI/Wan2.1-T2V-1.3B-Diffusers safetensors
    + GGUF 6.7 GB Apache 2.0 ACE-Step 1.5 XL Turbo Text-to-music ACE-Music/acestep-v15-xl-turbo-diffusers
    safetensors 10.8 GB MIT SUPPORTED_MODELS , exported by the library, lists every
    supported repository, including other versions of these models (such as Qwen-Image
    2.1 base and Bonsai Image 1-bit), their LoRAs, and a tiny autoencoder for fast
    Qwen-Image previews.
model: gpt-6.1-terra
generated_at: '2026-12-16T08:23:45.984639'
score: 102
---

📌 **Hugging Face 讓擴散模型在瀏覽器執行**

TL;DR：Diffusers.js 在瀏覽器本機執行擴散模型，讓工程師能開發圖像、影片與音樂生成功能。

🎣 生成式 AI 不一定要把提示詞送到推論伺服器。Hugging Face 推出的 Diffusers.js，讓瀏覽器直接下載模型，透過本機 GPU 執行生成；代價是首次使用需要下載通常達數 GB 的權重。

🧩 **直接載入模型檔案，不必先轉換格式**

Diffusers.js 是 JavaScript 函式庫，使用 WebGPU 核心在瀏覽器中執行擴散模型（diffusion model）。相較於先前需要將模型轉換成其他格式才能在瀏覽器執行的做法，它可直接從 Hugging Face Hub 載入作者發布的模型檔案，包括 safetensors、GGUF、MLX 與 bitsandbytes NF4 格式。

文章指出，每個支援的模型都以 JavaScript 直接實作，再由 `@huggingface/kernels` 提供的 WebGPU 核心在 GPU 上執行。套件提供與 Python Diffusers 相近的介面，包括 `from_pretrained`、LoRA、排程器（scheduler）、CPU 卸載（CPU offload）與設定種子的產生器。

目前支援八個模型家族，涵蓋文字生成圖像、圖像編輯與放大、文字生成影片，以及文字生成音樂。

🎯 **先檢查裝置，再載入模型產生圖像**

目前可從 npm 安裝預覽版：

```bash
npm install @huggingface/diffusers@preview
```

以下依來源範例，先檢查瀏覽器與 GPU 是否能執行模型，再載入 Bonsai Image 並顯示結果。頁面需有一個 `img` 元素。

```javascript
import { DiffusionPipeline, Generator } from "@huggingface/diffusers";

const modelId = "prism-ml/bonsai-image-ternary-4B-mlx-2bit";

const { ok, reason } = await DiffusionPipeline.checkAvailability(modelId);
if (!ok) throw new Error(reason);

const pipe = await DiffusionPipeline.from_pretrained(modelId);

const { images } = await pipe({
  prompt: "An icy Bonsai tree in a rainy forest",
  height: 1024,
  width: 1024,
  num_inference_steps: 4,
  generator: new Generator().manual_seed(0),
});

document.querySelector("img").src =
  URL.createObjectURL(await images[0].toBlob());

await pipe.dispose();
```

每個 pipeline 一次執行一個生成任務，開始下一次呼叫前須等待前一次完成；用完後可呼叫 `dispose()` 釋放 GPU 記憶體。

📊 **首次下載約數 GB，來源未提供比較效能數據**

Hugging Face 列出的預設模型下載量，從 DreamLite 的 3.6 GB 到 FLUX.3 Klein 的 13.1 GB；上述 Bonsai Image 範例為 3.9 GB。首次執行會下載權重並快取，供之後造訪使用。

作者表示，列入支援清單前，會比較瀏覽器與 Python Diffusers pipeline 在固定種子下的執行結果；摘錄未提供比較數值，也未提供具體推論速度或效能基準數據。

💡 **適合探索本機生成，但需考量下載成本**

若團隊希望在瀏覽器中提供本機生成，Diffusers.js 可作為評估選項：來源指出推論不需要伺服器或 API 金鑰，提示詞與生成結果不會離開裝置。但模型首次仍須下載，使用體驗也會受到模型大小與裝置條件影響。

⚠️ **預覽版 API、瀏覽器支援與授權都要確認**

Diffusers.js 目前為預覽版，API 可能變動，作者建議固定使用的套件版本。執行需要支援 WebGPU 的瀏覽器；作者目前建議使用 Chrome、Edge 或其他 Chromium 系瀏覽器。最快的核心使用實驗性 WebGPU 功能，未啟用時仍可運作，但速度較慢。

此外，模型授權條件不一，部分僅供研究或非商業用途。來源也未提供足夠數據，判斷不同裝置上的實際速度或記憶體需求。

🎯 **建議用目標裝置比較首次與後續使用體驗**

導入前可選定一個符合授權需求的模型，在目標瀏覽器與 GPU 上，以相同模型、提示詞和生成設定分別測量首次及快取後的載入時間與生成時間，並記錄能否完成生成。這是建議的驗證方式，並非來源已完成的測試。

🔗 **來源**
- 標題：Introducing Diffusers.js: local image, video and music generation in your browser
- 作者／機構：Joshua Xenova／Hugging Face
- 連結：https://huggingface.co/blog/diffusersjs

#DiffusersJS #HuggingFace #WebGPU #JavaScript #DiffusionModels #LocalInference #ImageGeneration #VideoGeneration #MusicGeneration #BrowserAI
