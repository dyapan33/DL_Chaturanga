# Valex Chess — HTTP API Reference

* **Production Base URL:** `https://valexchess.dletten.com`
* **Local Development:** `http://localhost:3000` (via `vercel dev`)
* **Privacy & Logging:** All serverless endpoints are stateless and log **zero** user prompts, voice text, or personal data.

---

## 1. Public Puzzle API (`GET /api/puzzles`)

A public, **read-only** HTTP API that serves Valex Chess's Elo-tiered tactical puzzle bank as JSON.

* **Endpoint:** `GET https://valexchess.dletten.com/api/puzzles`
* **Methods:** `GET` (plus `OPTIONS` for CORS preflight)
* **Authentication:** None
* **Rate Limit:** `65 requests / 60 seconds` per IP (HTTP `429` with `Retry-After` header when exceeded)

### Query Parameters

| Param | Values | Default | Description |
| --- | --- | --- | --- |
| `mode` | `all`, `daily`, `random` | `all` | Response strategy. |
| `tier` | `auto`, `800`, `1300`, `1800`, `2300` | `auto` | Difficulty pool to select from. |
| `elo` | Number (clamped to `400`–`2700`) | `1000` | Player rating, used **only** when `tier=auto`. |

### `auto` Tier Resolution

When `tier=auto` (default), the tier is derived from `elo`:

| `elo` | Resolved Tier |
| --- | --- |
| `≤ 1050` | `800` (Beginner) |
| `≤ 1550` | `1300` (Intermediate) |
| `≤ 2050` | `1800` (Advanced) |
| `> 2050` | `2300` (Master) |

> **Note:** In the web app, `auto` resolves from the player's local Puzzle Elo in `localStorage`. Pass `elo` explicitly to reproduce a specific band via the API.

### Caching Behaviour

| `mode` | `Cache-Control` / `Vercel-CDN-Cache-Control` |
| --- | --- |
| `all` | `public, s-maxage=3600, stale-while-revalidate=86400` |
| `daily` | `public, s-maxage=300, stale-while-revalidate=3600` |
| `random` | `no-store` |

If a tier pool is empty, the full bank is used as a fallback and `Count` reflects the active pool size.

### Examples

#### Fetch all puzzles in the Intermediate (`1300`) tier
```bash
curl "https://valexchess.dletten.com/api/puzzles?mode=all&tier=1300"
```

#### Fetch today's Daily Puzzle for a `1650` Elo player
```bash
curl "https://valexchess.dletten.com/api/puzzles?mode=daily&tier=auto&elo=1650"
```

#### Fetch a single random Master (`2300`) puzzle
```bash
curl "https://valexchess.dletten.com/api/puzzles?mode=random&tier=2300"
```

---

## 2. AI Coach Proxy (`POST /api/Coach`)

Stateless serverless proxy powering optional chess move explanations, custom lessons, mastery drill evaluation, archive search, game naming, and display-name sanitisation.

* **Endpoint:** `POST https://valexchess.dletten.com/api/Coach`
* **Methods:** `POST` (plus `OPTIONS`)
* **Caching:** `Cache-Control: no-store, no-cache, must-revalidate`
* **Privacy:** Strictly allowlists chess/coaching fields, strips session identifiers, runs server-side PII redaction (`RedactPersonalData`), and logs zero prompts or responses.
* **Server Configuration:** Configured via `OPENROUTER_API_KEY`, `DEFAULT_MODEL`, and optional `AI_BASE_URL` (e.g., Ollama `http://localhost:11434/v1/chat/completions`). Returns HTTP `503` if unset.

### Request Body (`application/json`)

| Field | Required | Description |
| --- | --- | --- |
| `Mode` | No (default `review_move`) | One of: `review_move`, `ask_why`, `lesson_coach`, `adapt_lesson`, `idea_hint`, `generate_lesson`, `review_to_lesson`, `evaluate_drill`, `name_game`, `search_games`, `sanitize_name`. |
| `Fen` | Mode-dependent | Position FEN string. |
| `PlayedSan` / `BestMoveSan` | Mode-dependent | Played move and Stockfish best move in SAN. |
| `Question` | For `ask_why` | Free-text coaching question (max `350` chars, PII-redacted). |
| `CoachName` / `CoachTrait` | No | Persona name and style trait (e.g., `Ella`, `Chaotic`). |

### Example

```bash
curl -X POST "https://valexchess.dletten.com/api/Coach" \
  -H "Content-Type: application/json" \
  -d '{
    "Mode": "ask_why",
    "Fen": "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3",
    "PlayedSan": "Bc4",
    "BestMoveSan": "Bc4",
    "Question": "Why is developing the bishop to c4 strong here?"
  }'
```

### Response (`200 OK`)

```json
{
  "Ok": true,
  "Text": "Developing your bishop to c4 eyes the weak **f7** square..."
}
```

---

## 3. Expressive Voice TTS Proxy (`POST /api/Tts`)

Stateless serverless proxy that synthesises bot and coach dialogue into `audio/wav` via Hugging Face Spaces, supporting both **hexgrad/Kokoro-82M** (fast CPU synthesis) and **Qwen3-TTS 1.7B**.

* **Endpoint:** `POST https://valexchess.dletten.com/api/Tts` (or `POST https://valexchess.dletten.com/api/Tts?engine=kokoro`)
* **Methods:** `POST` (plus `OPTIONS`)
* **Caching:** `Cache-Control: no-store, no-cache, must-revalidate`
* **Rate Limit:** `35 requests / 60 seconds` per IP (HTTP `429`)
* **Privacy:** Runs server-side PII redaction (`RedactTtsText`, max `350` chars) and logs zero dialogue text.
* **Server Configuration:** `HF_TOKEN` (optional), `HF_TTS_SPACE_URL` (default `https://dyapan7-dyausgpt-qwen3-tts.hf.space`), and optional `HF_TTS_ENGINE=kokoro`.

### Request Body (`application/json`)

| Field | Default | Description |
| --- | --- | --- |
| `Text` | *(required)* | Dialogue text to speak (max `350` chars). |
| `Engine` | `qwen` (or `kokoro` via `?engine=kokoro`) | Selects `kokoro` (`/synthesize_kokoro` on CPU) or `qwen` (`/synthesize` on ZeroGPU). |
| `Voice` | `af_heart` | Kokoro-82M voice ID (e.g., `af_bella`, `af_heart`, `af_sky`, `bf_emma`, `bf_isabella`, `am_puck`, `am_adam`, `bm_george`, `bm_lewis`). |
| `Speed` | `1` | Kokoro-82M speech speed multiplier (clamped to `0.7`–`1.5`). |
| `Speaker` | `Ryan` | Qwen3-TTS speaker (`Ryan`, `Aiden`, `Vivian`, `Serena`, `Uncle_Fu`, `Dylan`, `Eric`, `Ono_Anna`, `Sohee`). |
| `StylePreset` | `Natural` | Qwen3-TTS tone (`Natural`, `Energetic`, `Cheerful`, `Excited`, `Dramatic`, `Calm`, `Warm`). |

### Example (Kokoro-82M)

```bash
curl -X POST "https://valexchess.dletten.com/api/Tts?engine=kokoro" \
  -H "Content-Type: application/json" \
  -d '{
    "Text": "Checkmate! Ready for a rematch?",
    "Engine": "kokoro",
    "Voice": "af_bella",
    "Speed": 1.09
  }' \
  --output ella.wav
```

### Response
* **`200 OK`**: Binary `audio/wav` stream.
* **`400` / `429` / `503`**: JSON error object (`{ "Error": "..." }`).
