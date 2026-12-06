# Puzzle API

A public, **read-only** HTTP API that serves this site's Elo-tiered tactical puzzle bank as JSON.

- **Base URL:** `https://<your-deployment-domain>/api/puzzles`
- **Local development:** `http://localhost:3000/api/puzzles` (via `vercel dev`)
- **Authentication:** none
- **Methods:** `GET` (plus `OPTIONS` for CORS preflight)

The API is unauthenticated and has no application-level rate limiting. Abuse protection is limited to Vercel's platform-level DDoS mitigation — please cache responses on your side rather than polling aggressively.

---

## Query parameters

| Param | Values | Default | Description |
|---|---|---|---|
| `mode` | `all`, `daily`, `random` | `all` | Response strategy. |
| `tier` | `auto`, `800`, `1300`, `1800`, `2300` | `auto` | Difficulty pool to select from. |
| `elo` | number (clamped to `400`–`2700`) | `1000` | Player rating, used **only** when `tier=auto`. |

### `auto` tier resolution

When `tier=auto` (the default), the tier is derived from `elo`:

| `elo` | Resolved tier |
|---|---|
| ≤ 1050 | `800` (Beginner) |
| ≤ 1550 | `1300` (Intermediate) |
| ≤ 2050 | `1800` (Advanced) |
| > 2050 | `2300` (Master) |

> Note: on the website, `auto` resolves from the player's *locally stored* Puzzle Elo in `localStorage`. The API cannot read that, so it resolves from the `elo` query parameter instead. Pass `elo` explicitly to reproduce a specific player's band.

### Pool fallback

If a tier has no puzzles, the full bank is used instead (mirrors the client behavior). `Count` in the response always reflects the pool actually used.

---

## Examples

### All puzzles in a tier

```bash
curl 