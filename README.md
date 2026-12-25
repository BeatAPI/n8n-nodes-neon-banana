<p align="center">
  <img src="assets/banner.svg" alt="n8n-nodes-neon-banana by BeatAPI" width="100%" />
</p>

# n8n-nodes-neon-banana — Live Neon Banana (Live Nano Banana 3 Beta) n8n Community Node (by BeatAPI)

[![CI](https://github.com/BeatAPI/n8n-nodes-neon-banana/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/n8n-nodes-neon-banana/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/n8n-nodes-neon-banana?style=flat-square&color=1258ff)](https://github.com/BeatAPI/n8n-nodes-neon-banana/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/nano-banana-3-api)
[![n8n Community Node](https://img.shields.io/badge/n8n-Community%20Node-ff6d5a?style=flat-square)](https://github.com/BeatAPI/n8n-nodes-neon-banana)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Live on BeatAPI:** **LIVE NOW ON BEATAPI (`nano-banana-3-beta`):** **Neon Banana** (Google Antigravity IDE codename) is live on BeatAPI as **`nano-banana-3-beta`** at **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)** — **1K/2K `$0.025/img`** (50% off 2K), **4K `$0.035/img`** (69% off), **8K `$0.05/img`** (**85% off Google’s `$0.3402` list**). Supports `background: "transparent"`, `upscale: true`, `layers: true`, 1–3 PDF `documents`, and MP4/YouTube `videos`.

Automate **live BeatAPI `nano-banana-3-beta`** image generation, native transparent PNG cutouts, 2K–8K upscaling, PNG layer splitting, and PDF/video-grounded design workflows directly inside **n8n** — includes both a compiled community node and a zero-install native HTTP workflow template.

- **Live Nano Banana 3 API Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **110+ Source-Linked Prompt Gallery (EN/ZH/JA):** [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts?utm_source=github&utm_medium=referral&utm_campaign=n8n-nodes-neon-banana) · [BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **Launch Guide & SDK Breakdown:** [What Is Nano Banana 3.0? Release Timeline, SDK 3.8.0 & Real Use Cases](https://beatapi.io/blog/what-is-nano-banana-3)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["n8n Trigger & Workflow Items"] --> B["BeatAPI Neon Banana n8n Node"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=nano-banana-3-beta"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Supported Operations (4 Operations)

| Operation | BeatAPI Endpoint | Description |
| --- | --- | --- |
| **Generate / Edit Image** (`generate`) | `POST /v1/images/tasks` | Generate 1K–8K images, `background: "transparent"` PNGs, edit up to 14 images, or ground on 1–3 PDF `documents` / 1 MP4 or YouTube `videos` link. |
| **Upscale Image (2K–8K)** (`upscale`) | `POST /v1/images/tasks` (`upscale: true`) | Enlarge 1 image to 2K ($0.025), 4K ($0.035), or 8K ($0.05) without redrawing. |
| **Split Image Layers (PNG)** (`layers`) | `POST /v1/images/tasks` (`layers: true`) | Split 1 image into a background layer + transparent PNG foreground layers at 1K/2K. |
| **Get Task Result** (`getTask`) | `GET /v1/tasks/{task_id}` | Fetch status, output URLs/layers, and usage receipt for an existing task ID. |

## Ready-to-Import n8n Workflows

1. **Zero-Install Native HTTP Workflow (Works on n8n Cloud & Self-Hosted):** Import [`workflows/neon-banana-native-http-workflow.json`](workflows/neon-banana-native-http-workflow.json) with a standard **HTTP Bearer Auth** credential and built-in bounded retry/polling logic.
2. **Community Node Quickstart:** Import [`workflows/quickstart-workflow.json`](workflows/quickstart-workflow.json) after installing the custom node below.

## Build & Install in Self-Hosted n8n

```bash
git clone https://github.com/BeatAPI/n8n-nodes-neon-banana.git
cd n8n-nodes-neon-banana
npm ci
npm run build
node tests/verify-package.mjs
node --test tests/native-workflow.test.mjs
```

## Credentials Setup

1. Create a BeatAPI API key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys).
2. In n8n, go to **Credentials → New Credential → BeatAPI API** (or **Bearer Auth** for the native HTTP workflow).
3. Paste your Bearer API key (Gateway Base URL defaults to `https://api.beatapi.io`).

## Neon Banana Is Live on BeatAPI as `nano-banana-3-beta`

**Neon Banana** (the pre-release codename spotted in Google Antigravity IDE alongside `Gempix 3 Pro` / `GEMPIX 3`) is **live in production on BeatAPI** as **`nano-banana-3-beta`** — **1K/2K `$0.025/img`** (50% off 2K), **4K `$0.035/img`** (69% off), **8K `$0.05/img`** (**85% off Google’s `$0.3402` list**). Visit **[beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)** and explore **[110+ source-linked prompts](https://beatapi.io/nano-banana-3-prompts)**.

## Production Prompt & Workflow Cookbook (`nano-banana-3-beta`)

### Recipe 1: Transparent Glass & Neon Studio Cutouts (`background: "transparent"`)
> *"Macro commercial cutout of a translucent cobalt-and-amber glass speaker with crisp #22D3EE rim glow and refraction caustics, clean transparent background."*
- Params: `model: "nano-banana-3-beta"`, `resolution: "2K"`, `output_format: "png"`, `background: "transparent"` (**$0.025/img**).

### Recipe 2: Background & Foreground PNG Layer Split (`layers: true`)
- Pass `images: [source_url]`, `layers: true`, `resolution: "2K"`, `output_format: "png"`, optional `prompt: "Separate the product, label, and studio background."`.

### Recipe 3: PDF-to-Infographic, Video-to-Poster & 8K Upscaling
- Pass 1–3 PDFs via `documents`, 1 MP4/YouTube URL via `videos`, or enlarge an approved frame to 8K with `upscale: true`, `resolution: "8K"` (**$0.05/img**, no `prompt`, no `aspect_ratio`).

## Why Use BeatAPI for Neon Banana?

| Capability | BeatAPI (`nano-banana-3-beta`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (nano-banana-3-beta): **$0.025**/img · 2K (nano-banana-3-beta): **$0.025**/img · 4K (nano-banana-3-beta): **$0.035**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | BeatAPI $0.025 (1K/2K) · $0.035 (4K) · $0.05 (8K) vs Google official $0.0336 / $0.0504 / $0.113 / $0.3402 (up to 85% off) | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing (`nano-banana-3-beta`)

| Tier | BeatAPI Rate | Savings vs Google Official List |
| --- | --- | --- |
| `1K (nano-banana-3-beta)` | **$0.025** / image | 26% off Google list ($0.0336/img) |
| `2K (nano-banana-3-beta)` | **$0.025** / image | 50% off Google list ($0.0504/img) |
| `4K (nano-banana-3-beta)` | **$0.035** / image | 69% off Google list ($0.1130/img) |
| `8K (nano-banana-3-beta)` | **$0.05** / image | 85% off Google list ($0.3402/img · defaults to jpeg) |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `nano-banana-3-beta` (selectable live models: `nano-banana-3-beta`, `nano-banana-2.1`, `nano-banana-pro`, `nano-banana-2`)
- Live BeatAPI gateway model ID: **`nano-banana-3-beta`** (`POST /v1/images/tasks`, strict OpenAPI schema `additionalProperties: false`).
- **Transparent PNG:** set `background: "transparent"` + `output_format: "png"` (cannot combine `transparent` with `jpeg`).
- **Upscale (`upscale: true`):** enlarges 1 image in `images` without redrawing — send **no `prompt`**, omit `aspect_ratio`, and set `resolution` to `2K`, `4K`, or `8K`.
- **Layer Split (`layers: true`):** splits 1 image in `images` into background + transparent PNG foreground layers (`prompt` optional, `resolution` `1K`/`2K`, `output_format: "png"`).
- **PDF & Video Grounding:** pass 1–3 PDFs (`documents`) or 1 MP4/YouTube URL (`videos`) before generating.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is Neon Banana officially launched and available on BeatAPI?
Yes! **Neon Banana** (Google Antigravity IDE’s codename for **Nano Banana 3**) is **live now on BeatAPI** as **`nano-banana-3-beta`** (`POST /v1/images/tasks`) at **1K/2K `$0.025`**, **4K `$0.035`**, and **8K `$0.05`** (up to 85% off Google official list). See [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api) and [110+ source-linked prompts](https://beatapi.io/nano-banana-3-prompts).

### 2. How much does it cost to run Neon Banana via BeatAPI?
Verified live BeatAPI `nano-banana-3-beta` rates: 1K $0.025 (26% off) · 2K $0.025 (50% off) · 4K $0.035 (69% off) · 8K $0.05 (85% off Google’s $0.3402 list). There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch between `nano-banana-3-beta`, `nano-banana-2.1`, and `nano-banana-pro`?
Pass the `model` parameter or set `BEATAPI_MODEL` (default `nano-banana-3-beta` from $0.025/img; `nano-banana-2.1` from $0.016/img; `nano-banana-pro` from $0.039/img). All variants share BeatAPI's exact same `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}` contract.

### 4. Does live `nano-banana-3-beta` support transparent PNGs, upscaling, layer splitting, PDFs, and videos?
Yes. Live BeatAPI `nano-banana-3-beta` supports **`background: "transparent"`** alpha PNGs, **`upscale: true`** (2K/4K/8K without redrawing), **`layers: true`** (background + transparent PNG foreground layers at 1K/2K), **1–3 PDF `documents`**, **1 MP4/YouTube `videos`** input, **up to 14 reference images**, and **8K output for $0.05/img** (85% off Google list).

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Does the n8n node handle asynchronous polling automatically?
Yes. Leave **Wait Until Completed** enabled to poll `GET /v1/tasks/{task_id}` respecting `poll_after_seconds` until the final media URL is ready, or disable it to return immediately with `task_id` for webhook/split-batch flows.

## Related BeatAPI Projects

- **Nano Banana 3 vs GPT Image 2.6 (4 Locales):** [beatapi.io/blog/nano-banana-3-vs-gpt-image-2-6](https://beatapi.io/blog/nano-banana-3-vs-gpt-image-2-6)
- **Live BeatAPI Model Page & Playground:** [beatapi.io/nano-banana-3-api](https://beatapi.io/nano-banana-3-api)
- **110+ Nano Banana 3 Prompt Gallery (EN/ZH/JA):** [beatapi.io/nano-banana-3-prompts](https://beatapi.io/nano-banana-3-prompts)
- **Nano Banana 3.0 Launch & Neon Banana Timeline:** [beatapi.io/blog/what-is-nano-banana-3](https://beatapi.io/blog/what-is-nano-banana-3)
- **Nano Banana 2.1 API ($0.016/img):** [beatapi.io/nano-banana-2-1-api](https://beatapi.io/nano-banana-2-1-api)
- **Nano Banana Pro API ($0.039/img):** [beatapi.io/nano-banana-pro-api](https://beatapi.io/nano-banana-pro-api)
- **BeatAPI/awesome-nano-banana-3-prompts:** [github.com/BeatAPI/awesome-nano-banana-3-prompts](https://github.com/BeatAPI/awesome-nano-banana-3-prompts)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/neon-banana-mcp](https://github.com/BeatAPI/neon-banana-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/neon-banana-comfyui](https://github.com/BeatAPI/neon-banana-comfyui)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/neon-banana-api](https://github.com/BeatAPI/neon-banana-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
