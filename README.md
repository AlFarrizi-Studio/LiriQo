<a id="top"></a>

<div align="center">

<img src="https://raw.githubusercontent.com/AlFarrizi-Studio/LiriQo/refs/heads/main/public/liriqo_circle.png" alt="LiriQo logo" width="140" />

<h1>🎧 LiriQo Lyrics API</h1>

<p><strong>One API. Nineteen lyric providers. Native karaoke timing.</strong></p>
<p>Get <strong>syllable</strong>, <strong>word</strong>, <strong>character</strong>, <strong>line</strong>, or <strong>plain</strong> lyrics in a normalized format — with accurate timing, complete metadata (year / album / duration / ISRC), and upstream attribution when available.</p>

<p>
  <a href="https://status.liriqo-alfarrizi.my.id/"><img alt="Official Status Dashboard" src="https://img.shields.io/badge/Official_Status-Dashboard-16a34a?style=for-the-badge" /></a>
  <a href="https://api.liriqo-alfarrizi.my.id/v1"><img alt="API v1" src="https://img.shields.io/badge/API-v1-0ea5e9?style=for-the-badge" /></a>
  <a href="#providers"><img alt="19 Providers" src="https://img.shields.io/badge/Providers-19-22c55e?style=for-the-badge" /></a>
  <a href="lyrics-parser/README.md"><img alt="Client Parser 1.2.2" src="https://img.shields.io/badge/Client_Parser-1.2.2-f59e0b?style=for-the-badge" /></a>
  <a href="TERMS_OF_SERVICE.md"><img alt="Terms of Service" src="https://img.shields.io/badge/Service_Policy-Terms_of_Service-7c3aed?style=for-the-badge" /></a>
</p>
<p>
  <a href="https://github.com/AlFarrizi-Studio/LiriQo/releases"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AlFarrizi-Studio/LiriQo?style=flat-square&logo=github&label=release" /></a>
  <a href="https://github.com/AlFarrizi-Studio/LiriQo/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AlFarrizi-Studio/LiriQo?style=flat-square&logo=github&label=stars" /></a>
  <a href="https://github.com/AlFarrizi-Studio/LiriQo/issues"><img alt="GitHub issues" src="https://img.shields.io/github/issues/AlFarrizi-Studio/LiriQo?style=flat-square&logo=github&label=issues" /></a>
</p>

<p><strong>
  <a href="#service-status-and-uptime-monitoring">📡 Service Status</a> ·
  <a href="#quick-start">🚀 Quick Start</a> ·
  <a href="#providers">🎼 Providers</a> ·
  <a href="#api-reference">📡 API Reference</a> ·
  <a href="#lyrics-parser">🧩 Parser</a> ·
  <a href="TERMS_OF_SERVICE.md">📜 Terms of Service</a> ·
  <a href="#star-history">⭐ Star History</a>
</strong></p>

</div>

---

> [!WARNING]
> **📜 Mandatory API Client Identification — Effective January 7, 2027**
>
> Starting **January 7, 2027**, every request sent to the LiriQo API must include both a valid `User-Agent` and a valid `X-Client-ID` header. Requests with missing, empty, or invalid required headers may be rejected as **unauthorized or invalid requests**. A header mistake or omission alone will **not automatically result in a permanent IP ban**.
>
> Permanent IP bans remain in effect for serious abuse, such as spambot activity, request flooding, malicious traffic, or deliberate attempts to bypass service protections. Permanent IP bans are not eligible for appeal or removal. Read the complete **[LiriQo Terms of Service](TERMS_OF_SERVICE.md)** for the full requirements and enforcement rules.

## ✨ Overview

LiriQo brings lyrics from multiple music sources together through a single, developer-friendly API. Get normalized lyrics, timestamped lines, complete song metadata, and native karaoke timing where available — with source attribution so your application can display the right credits.

| 🎤 Karaoke-ready | 🧭 Smart selection | 🔎 Flexible search | 🧩 Easy integration |
| :--- | :--- | :--- | :--- |
| Syllable/character/word timing, synced lines, and plain text | Prefers richer synchronization when available | Video ID, song metadata, ISRC, and supported URLs | JSON responses, format exports, and a client parser |

- 🎶 **Multiple lyric formats:** Apple Music TTML, Musixmatch richsync, NetEase YRC, KuGou KRC, QQ Music QRC, Kuwo LRCX, Migu MRC, PetitLyrics WSY, plus LRC and plain text.
- 🏆 **Quality-aware results:** Native syllable/character/word timing, line-synced lyrics, and plain lyrics, with graceful fallback when a richer format is unavailable.
- 🎚️ **Complete metadata:** Release **year**, **album**, **duration**, and **ISRC** are filled in when available (layered iTunes → Deezer → YouTube Music enrichment), selecting the original studio recording over remixes/live/covers.
- 🌐 **One public API:** Use the same endpoint for search-based lyrics retrieval and normalized responses.
- 🎙️ **Rich lyric metadata:** Singer agents, background vocals, translations, romanization, and source details where provided.
- 🧩 **Client parser:** Integrate ready-to-render lyrics into JavaScript applications.

> [!NOTE]
> Format support varies by song and provider. Public API behavior may evolve with future releases; always handle missing optional fields gracefully.

## 🧭 Table of contents

| Get started | Documentation |
| :--- | :--- |
| [📡 Service status](#service-status-and-uptime-monitoring) | [📦 Response format](#response-format) |
| [🚀 Quick start](#quick-start) | [🧩 Lyrics parser](#lyrics-parser) |
| [🎼 Providers](#providers) | [🔄 How LiriQo works](#how-liriqo-works) |
| [🏆 Sync levels](#sync-levels) | [💡 Usage guidelines](#usage-guidelines) |
| [📡 API reference](#api-reference) | [📜 Terms of Service](TERMS_OF_SERVICE.md) |
| [🎶 Lyrics inputs](#lyrics-inputs) | [🔗 Project links](#project-links) |
| [🚨 Errors & retries](#errors-and-retries) | [📢 Releases](https://github.com/AlFarrizi-Studio/LiriQo/releases) |
| [🙌 Credits](#credits) · [📄 License](#license) · [⭐ Star History](#star-history) | |

## 📡 Service status and uptime monitoring

Use the **official LiriQo Status Dashboard** to check live availability, provider integrations, incident history, and recent API activity:

**Official status page:** [https://status.liriqo-alfarrizi.my.id/](https://status.liriqo-alfarrizi.my.id/)

| Resource | Status / purpose |
| --- | --- |
| **Status dashboard** | [status.liriqo-alfarrizi.my.id](https://status.liriqo-alfarrizi.my.id/) - live operational status for the LiriQo API and all 19 lyric provider integrations |
| **Incidents** | [status.liriqo-alfarrizi.my.id/incidents](https://status.liriqo-alfarrizi.my.id/incidents) - per-service incident timeline, recovery history, and evidence-grounded AI Assistant analyses |
| **Activity** | [status.liriqo-alfarrizi.my.id/activity](https://status.liriqo-alfarrizi.my.id/activity) - Overview cards (Total Requests, Success Rate with HTTP status breakdown, Avg Latency, Uptime) and Recent Activity for the latest 100 requests (Status, Time, Lyrics Provider, Latency, masked Client IP, User Agent), auto-refreshed every 5 seconds |
| **LiriQo API** | [api.liriqo-alfarrizi.my.id/v1](https://api.liriqo-alfarrizi.my.id/v1) - existing API base URL, unchanged |

LiriQo Status runs on Cloudflare Pages, Workers, Cron Triggers, Durable Objects and D1 with **20 monitors** (the LiriQo API plus all 19 provider integrations). Monitoring uses debounced confirmation thresholds to suppress transient false positives, provider health probes via `/v1/providers/health`, and a public Activity view that masks client IP suffixes. Incident analysis is generated by AI Assistant from monitoring evidence, validated before storage, and may be incomplete; uptime, latency and recovery confirmation remain determined by LiriQo monitoring results. AI Assistant uses Kilo AI Gateway as primary with Cloudflare Workers AI as automatic fallback, and never determines uptime.

For release announcements, see [LiriQo GitHub Releases](https://github.com/AlFarrizi-Studio/LiriQo/releases).

## 📜 Terms of Service and API usage policy

Use of the hosted LiriQo API is subject to the **[LiriQo Terms of Service](TERMS_OF_SERVICE.md)**. These rules apply to individual developers, application owners, organizations, third-party integrations, automated clients, and anyone whose software sends requests to the public API.

> [!IMPORTANT]
> **Mandatory client identification begins January 7, 2027.** Every API request must include both `User-Agent` and `X-Client-ID`. Missing or invalid headers will cause the request to be rejected as unauthorized or invalid; they will not, by themselves, trigger a permanent IP ban. Permanent IP bans remain reserved for serious service abuse and deliberate attempts to bypass protective controls.

### 🔐 Mandatory HTTP headers

Both headers must be present and valid on every API request:

| Header | Requirement |
| --- | --- |
| `User-Agent` | Must truthfully identify the application or client making the request. Include the application name and version where practical. |
| `X-Client-ID` | Must provide a non-empty, unique, stable identifier for the relevant client installation or integration. |

Example request:

```http
GET /v1/health HTTP/1.1
Host: api.liriqo-alfarrizi.my.id
User-Agent: YourApp/1.0.0
X-Client-ID: your-unique-client-id
```

```sh
curl "https://api.liriqo-alfarrizi.my.id/v1/health" \
  -H "User-Agent: YourApp/1.0.0" \
  -H "X-Client-ID: your-unique-client-id"
```

**Implementation requirements:**

- Include both headers in every request, including retries, background jobs, scheduled tasks, and requests forwarded through proxies or gateways.
- Use a truthful `User-Agent` that identifies your application; do not impersonate another client.
- Keep `X-Client-ID` stable across requests from the same client installation. Do not generate a new value for every request.
- Do not leave either header empty, omit it, or rotate identifiers to evade restrictions.
- Ensure that your backend, proxy, worker, or gateway forwards the headers to the LiriQo API.

> [!NOTE]
> Browsers automatically generate the `User-Agent` header, and browser JavaScript generally cannot override it. Browser-based clients should retain the browser-generated `User-Agent` and send `X-Client-ID`. Server-side clients should explicitly set both headers. See [Terms of Service §4](TERMS_OF_SERVICE.md#4-mandatory-client-identification-headers).

### 🚫 Unauthorized requests and permanent IP bans

These are two separate enforcement outcomes:

1. **Missing or invalid client headers:** If either required header is missing, empty, malformed, or otherwise invalid, the affected request may be rejected as unauthorized or invalid. Correct the client configuration and send a properly formed request. This type of mistake alone does not automatically cause a permanent IP ban.
2. **Serious abuse or deliberate evasion:** Permanent IP blocking remains available for serious or repeated abuse, including spambot activity, request flooding, malicious automated traffic, attempts to bypass rate limits or access restrictions, and deliberate evasion of LiriQo's protective controls.

Permanent IP bans imposed for abuse or deliberate evasion are final. **Unban requests, appeals, reconsideration requests, and blacklist-removal requests will not be accepted.** This no-appeal rule applies to permanent IP bans; it does not turn an ordinary missing-header response into a permanent ban.

### 🎯 Why this policy is being introduced

- Reduce spambot activity and automated request abuse.
- Improve client identification and request traceability.
- Protect API infrastructure and server resources.
- Improve service stability and availability.
- Maintain a more controlled and reliable public API environment.

### Other important usage rules

- Use the API only for lawful and legitimate application features.
- Do not operate spambots, request floods, uncontrolled polling, or unnecessary parallel duplicate lookups.
- Do not bypass rate limits, IP restrictions, client identification, or other protective controls.
- Respect `429` responses and the `Retry-After` header when provided. Use bounded retries with backoff for temporary failures.
- Preserve available upstream source attribution and respect applicable third-party rights.
- Do not assume that public access means unlimited traffic or guaranteed availability.

> [!WARNING]
> This README section is a summary for convenience and does not replace the full policy. **Read [TERMS_OF_SERVICE.md](TERMS_OF_SERVICE.md)** before integrating the API. If this summary and the full Terms differ, consult the full Terms and applicable official release announcements; applicable law remains controlling.
## 🚀 Quick start

**🌐 Public API base URL:** [`https://api.liriqo-alfarrizi.my.id/v1`](https://api.liriqo-alfarrizi.my.id/v1)

> [!IMPORTANT]
> The examples below include the required client-identification headers. From **January 7, 2027**, every request must include both `User-Agent` and `X-Client-ID`. Requests with missing or invalid headers may be rejected as unauthorized or invalid; correct the request and retry responsibly. Keep the `X-Client-ID` stable for your application or installation. Replace the example values with identifiers for your own client.

> [!TIP]
> Standard public requests do not require an API key. If you receive `429`, follow the `Retry-After` header when available.

### 💻 cURL

Fetch normalized lyrics and all returned provider candidates:

```sh
curl "https://api.liriqo-alfarrizi.my.id/v1/lyrics?v=HaEYUJ2aRHs" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id"
```

Search by title and artist, or pass explicit metadata:

```sh
curl --get "https://api.liriqo-alfarrizi.my.id/v1/lyrics" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id" \
  --data-urlencode "Q=Dynamite BTS"

curl --get "https://api.liriqo-alfarrizi.my.id/v1/lyrics" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id" \
  --data-urlencode "title=Dynamite" \
  --data-urlencode "artist=BTS" \
  --data-urlencode "duration=199"
```

Request a specific output format using a video ID:

```sh
curl "https://api.liriqo-alfarrizi.my.id/v1/lrc?v=HaEYUJ2aRHs" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id"

curl "https://api.liriqo-alfarrizi.my.id/v1/plain?v=HaEYUJ2aRHs" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id"

curl "https://api.liriqo-alfarrizi.my.id/v1/ttml?v=HaEYUJ2aRHs" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id"
```

### 🟨 JavaScript

```js
const url = new URL('https://api.liriqo-alfarrizi.my.id/v1/lyrics');
url.searchParams.set('v', 'HaEYUJ2aRHs');

const response = await fetch(url, {
  signal: AbortSignal.timeout(30000),
  headers: {
    // In a browser, User-Agent is automatically supplied by the browser
    // and cannot normally be overridden by page JavaScript.
    'X-Client-ID': 'your-stable-client-installation-id',
  },
});

if (!response.ok) throw new Error(`LiriQo HTTP ${response.status}`);

const data = await response.json();
if (data.error) throw new Error(data.error);

const primary = data.primary;
for (const line of primary?.timed ?? []) {
  console.log(line.start, line.end, line.text);
  const words = line.words ?? primary.words?.[line.id] ?? [];
  for (const word of words) {
    console.log(word.start, word.end, word.text);
  }
}
```

For server-side JavaScript, explicitly set both headers:

```js
const url = new URL('https://api.liriqo-alfarrizi.my.id/v1/lyrics');
url.searchParams.set('v', 'HaEYUJ2aRHs');

const response = await fetch(url, {
  signal: AbortSignal.timeout(30000),
  headers: {
    'User-Agent': 'YourApplication/1.0.0',
    'X-Client-ID': 'your-stable-client-installation-id',
  },
});

if (!response.ok) throw new Error(`LiriQo HTTP ${response.status}`);
const data = await response.json();
```

> [!NOTE]
> Browsers control the `User-Agent` header and generally prevent web-page JavaScript from setting or overriding it. A browser request should retain the browser-generated `User-Agent` and include `X-Client-ID`. For server-side requests, set both headers explicitly. Verify that any proxy, gateway, worker, or backend forwards the headers to LiriQo. See [Terms of Service §4](TERMS_OF_SERVICE.md#4-mandatory-client-identification-headers) for details.

Use embedded `timed[].words` first, with top-level `words[line.id]` as a compatibility fallback. A missing word array means that line must be rendered without word-level highlighting.

## 🎼 Providers

LiriQo integrates **19 lyric providers**: ten core integrations plus eight newer direct providers (Spotify, Deezer, JOOX, TIDAL, Soda Music, JioSaavn, Genius, Megalobiz) and a feature-gated direct Musixmatch provider. LyricFind and Musixmatch can also appear as attributed lyric sources through YouTube Music.

| Provider | `provider` ID | Available lyric types | Notes |
| --- | --- | --- | --- |
| 🍎 **Apple Music** | `apple_music_liriqo` | `syllable`, `word`, `line`, `plain` | TTML lyrics with singer and background-vocal details where available. |
| 🤝 **Unison** | `unison_community` | `syllable`, `line`, `plain` | Community-contributed TTML, LRC, or plain lyrics; availability depends on the submission. |
| ☁️ **NetEase Cloud Music** | `netease` | `word`, `line`, `plain` | Native YRC timing when available; LRC/plain alternatives. |
| 🌸 **PetitLyrics** | `petitlyrics` | `character`, `word`, `line`, `plain` | WSY/XML per-character timing decoded server-side; Japanese and Latin lyrics preserved without forcing word segmentation. |
| 🎶 **KuGou** | `kugou_legato` | `word`, `line` | KRC-based word timing and synced lyrics. |
| 🐺 **Kuwo** | `kuwo` | `character`, `word`, `line`, `plain` | LRCX decoded server-side into native per-character/word timing; CJK text and punctuation preserved; LRC/plain fallback. |
| 🎵 **Migu** | `migu` | `character`, `word`, `line`, `plain` | MRC timing decoded server-side; translation attached only when line counts match. |
| 🎧 **QQ Music** | `qq_portato` | `word`, `line`, `plain` | QRC word timing (primary WebAPI base64 LRC path, no 3DES) + translation/romanization where available. |
| 📚 **LRCLib** | `lrclib` | `line`, `plain` | LRC synced lyrics and plain text; no native word timing. |
| ▶️ **YouTube Music** | `ytm_line` | `line`, `plain` | Synced or plain lyrics with upstream source attribution (LyricFind / Musixmatch) where available. |
| 🟢 **Spotify** | `spotify` | `line`, `plain` | Native Color Lyrics with line and plain output; automatic access with optional private account-session support. |
| 💜 **Deezer** | `deezer` | `word`, `line`, `plain` | Native word-by-word rich sync, line and plain lyrics; automatic access with optional private account-session support. |
| 📻 **JOOX** | `joox` | `line`, `plain` | Native LRC and plain lyrics; no account required, with optional private session support. |
| 🌊 **TIDAL** | `tidal` | `line`, `plain` | Native `subtitles` LRC and plain lyrics; OAuth2 device authorization with private server-side session storage. |
| 🐞 **Soda Music** | `soda_music` | `word`, `line`, `plain` | Native YRC/KRC word timing with LRC/plain fallback. |
| 🎼 **JioSaavn** | `jiosaavn` | `line`, `plain` | Native synced lyrics and plain text from JioSaavn. |
| 🧠 **Genius** | `genius` | `plain` | Plain lyrics scraped from genius.com with BitChord-style query cleanup, best-match scoring, and artifact-free extraction. |
| 🌍 **Megalobiz** | `megalobiz` | `line`, `plain` | Native LRC timestamps when real timestamps exist, plain otherwise. |
| 🎤 **Musixmatch** | `musixmatch_richsync` | `word`, `phrase`, `line`, `plain` | Native word/phrase timing via macro API; feature-gated and disabled by default. |

> [!IMPORTANT]
> **Supported formats are not guaranteed for every song.** Results depend on music catalog matching and source availability. Always check `syncLevel` and confirm that timing data is usable before enabling synchronized highlighting.

A response can contain fewer than nineteen tracks, and some queries may return no usable lyric results.

## 🏆 Sync levels

LiriQo groups lyrics into three quality levels:

| Tier | `syncLevel` | Best for |
| --- | --- | --- |
| 🥇 **Jagorawi** | `syllable` or `word` | Karaoke-style word, syllable, and character highlighting |
| 🥈 **Cipali** | `line` | Highlighting the current lyric line |
| 🥉 **Bocimi** | `plain` | Lyrics display without playback synchronization |

When multiple results are available, LiriQo generally prefers more detailed synchronization while maintaining a fallback to line-based or plain lyrics. Word, syllable, and character tracks share the same top tier; the exact provider selected can depend on the song.

By default LiriQo uses **quality-aware retrieval**: Quality mode runs syllable/word-capable providers first and only falls back to line/plain providers when no syllable/word result is available (bounded at 2.8s). Fast mode returns the first provider to respond regardless of sync tier (bounded at 2.4s), and Full mode gathers results from every eligible provider up to the global deadline. Two optional query parameters let you tune this behavior:

| Parameter | Effect |
| --- | --- |
| `fast=1` | Optimize for latency: return the best verified result within a short budget. May include fewer provider candidates; check the optional `partial` field. |
| `full=1` | Optimize for completeness: gather results from every eligible provider within the global deadline before responding. |

For synchronized karaoke effects, use the `/lyrics` JSON response so your app can access native word timing. The `/lrc` endpoint is intended for line-synced lyric export, while `/ttml` returns an existing TTML representation when one is available.

## 📡 API reference

**Base URL:** `https://api.liriqo-alfarrizi.my.id/v1`

The following endpoints are intended for client integrations. All paths are relative to the base URL. From **January 7, 2027**, every request to every endpoint must include both mandatory client-identification headers described in the [Terms of Service](TERMS_OF_SERVICE.md). Requests with missing or invalid headers may be rejected as unauthorized or invalid.

| Endpoint | Response | Purpose |
| --- | --- | --- |
| `GET /lyrics` | JSON | Find lyrics and return the selected track plus other available candidates. |
| `GET /lrc` | Text | Export line-synced LRC using `v` or `videoId`. |
| `GET /plain` | JSON | Return plain lyric text using `v` or `videoId`. |
| `GET /ttml` | Text | Return an available TTML lyric document using `v` or `videoId`; `404` if unavailable. |
| `GET /search` | JSON | Find song metadata using a video ID, query, or ISRC. |
| `GET /stats` | JSON | Request log, provider stats, latency percentiles, tier distribution, cache hit ratio, and embedded-source counters. |
| `GET /health` | JSON | Health check (`?upstream=1` for upstream connectivity test). |

### 🎶 Lyrics inputs

These parameters apply to **`/lyrics`**; other endpoints can accept a smaller subset.

| Parameter | Example | Purpose |
| --- | --- | --- |
| `v` / `videoId` | `HaEYUJ2aRHs` | YouTube video ID; song information can be resolved automatically. |
| `Q` / `q` / `query` | `Dynamite BTS` | Search by song name and artist together. |
| `title` + `artist` | `Dynamite` + `BTS` | Explicit song metadata. |
| `duration` | `199` | Track duration in **seconds** to help find a matching recording. |
| `album` | `BE` | Optional album information. |
| `isrc` | `QM7282022872` | Recording identifier for additional matching. |
| `url` / `link` | YouTube or Spotify track URL | Supported music link resolution; coverage varies. |
| `fast` | `1` | Latency-first mode: first provider to return lyrics wins, regardless of sync tier (bounded at 2.4s). |
| `full` | `1` | Completeness-first mode: gather results from all eligible providers (syllable, word, line, plain) within the global deadline. |

```sh
curl --get "https://api.liriqo-alfarrizi.my.id/v1/lyrics" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id" \
  --data-urlencode "isrc=QM7282022872"

curl --get "https://api.liriqo-alfarrizi.my.id/v1/lyrics" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id" \
  --data-urlencode "url=https://open.spotify.com/track/3a1lNhkSLSkpJE4MSHpDu9"

curl --get "https://api.liriqo-alfarrizi.my.id/v1/search" \
  -H "User-Agent: YourApplication/1.0.0" \
  -H "X-Client-ID: your-stable-client-installation-id" \
  --data-urlencode "Q=Dynamite BTS"
```

> [!TIP]
> Not all music-service URLs are supported. For best compatibility, provide a YouTube video ID, an ISRC, or a song-and-artist query.

### 🚨 Errors and retries

Check the HTTP status and, for JSON responses, the optional `error` field. Some lookup failures may be returned in an error object even when HTTP status is `200`.

| Status / result | Recommended client behavior |
| --- | --- |
| `400` | Check for missing or invalid inputs. |
| `403` | Request not permitted; do not repeat unchanged requests. |
| `404` | Requested resource or lyric format is unavailable. |
| `429` | Too many requests; respect `Retry-After` if supplied. |
| `503` | Temporary service unavailability; retry later with backoff. |
| `tracks: []`, `primary: null`, `count: 0` | No matching lyrics; try another query or show a graceful fallback. |

> [!WARNING]
> Avoid frequent polling or parallel duplicate requests. Use exponential backoff when retrying temporary errors.

## 📦 Response format

The `/lyrics` endpoint returns a ranked provider list and a selected `primary` track.

> [!NOTE]
> The JSON below is **illustrative**. It does not promise that this text or provider will be returned for every lookup.

```json
{
  "videoId": "HaEYUJ2aRHs",
  "metadata": {
    "title": "Dynamite",
    "artist": "BTS",
    "album": "BE",
    "duration": 199,
    "isrc": "QM7282022872",
    "year": "2020"
  },
  "count": 1,
  "tookMs": 1200,
  "tier": "Jagorawi",
  "mode": "full",
  "partial": false,
  "primary": {
    "provider": "netease",
    "syncLevel": "word",
    "tier": "Jagorawi"
  },
  "tracks": [
    {
      "provider": "netease",
      "upstreamProvider": "NetEase Cloud Music",
      "syncLevel": "word",
      "tier": "Jagorawi",
      "nativeWordTiming": true,
      "plain": "Hello world",
      "timed": [
        {
          "id": 0,
          "text": "Hello world",
          "start": 1000,
          "end": 3000,
          "granularity": "word",
          "words": [
            { "text": "Hello ", "start": 1000, "end": 1800 },
            { "text": "world", "start": 1900, "end": 3000 }
          ]
        }
      ]
    }
  ]
}
```

The example abbreviates `primary`; actual responses include the full selected track there. Additional optional response fields may be present. `tookMs` reports processing time and is not the complete client round-trip latency.

The optional `mode` field reports which fetching strategy produced the response (`fast`, `quality`, or `full`), and `partial` is `true` only when the result may be a subset of what a full run could find (possible with `fast=1`). Handle both fields gracefully — they are informational and may be absent in cached responses.

### ⏱️ Timing units

| Value | Unit |
| --- | --- |
| Request `duration`, numeric metadata duration | **Seconds**; some search metadata can contain an `mm:ss` string |
| `timed[].start` / `end` | **Absolute milliseconds** |
| Word `start` / `end` | **Absolute milliseconds** |
| Parsed `startTimeMs` / `durationMs` | **Milliseconds** |
| Raw Musixmatch richsync `ts`, `te`, word offset `o` | Seconds; `o` is relative to its line start |
| Raw NetEase YRC line/word timestamps | Milliseconds; word timestamps are absolute |

Keep native word ends and gaps intact. Do not multiply normalized timestamps by 1000, redistribute words evenly, or assume every line ends exactly when the next begins. Some line-only LRC routes use estimated line ends; those are not native word windows.

### 🧬 Track fields

| Field | Meaning |
| --- | --- |
| `provider` | LiriQo adapter ID from the provider table. |
| `upstreamProvider`, `lyricsSource` | Actual upstream attribution when supplied; especially important for YouTube Music. |
| `syncLevel`, `tier` | Timing granularity and quality tier. |
| `granularity` | Optional per-line timing granularity where native unit evidence exists: `character`, `word`, or `phrase` (coarse multi-token units, such as some Musixmatch richsync chunks). |
| `plain` | Plain lyric text. |
| `timed[]` | Lines with `text`, `id`, `start`, `end` and optional embedded `words`. |
| `words[]` | Optional top-level per-line word arrays, addressed by line ID. |
| `agent`, `songPart`, `isCue`, `isInstrumental` | Optional normalized line annotations; not guaranteed for every provider. Background information retained in raw TTML becomes `parts[].isBackground` in the client parser. |
| `ttml`, `lrc`, `qrc`, `krc` | Optional raw, decoded or generated representations. Some representations may be generated from normalized lyric data. |
| `nativeWordTiming`, `nativeRichsync` | Provider-specific evidence of native timing. |
| `translation`, `romanization` | Optional supplementary text; availability and alignment vary. |

Raw `yrc`/`richsync` are accepted by the client parser when provided, but a response may include only normalized `timed[].words`. Do not require raw fields for karaoke playback.

## 🧩 Lyrics parser

The [client parser documentation](lyrics-parser/README.md) covers the complete API. It supports all nineteen adapter IDs and can also parse an already-fetched response offline.

> [!IMPORTANT]
> The parser example below demonstrates result parsing and rendering. Before January 7, 2027, verify that the parser's network transport sends both required headers on every API request. Missing or invalid headers should be handled as an unauthorized or invalid request, not as an automatic permanent IP ban. Do not assume that importing the parser automatically configures `User-Agent` or `X-Client-ID`; consult the [parser documentation](lyrics-parser/README.md) for the supported request configuration, or route requests through a backend that adds the required headers.

```js
import { getLiriQoLyrics, ApiError } from './lyrics-parser/src/index.js';

try {
  const result = await getLiriQoLyrics('HaEYUJ2aRHs', {
    duration: 199,
    song: 'Dynamite',
    artist: 'BTS',
    timeout: 30000,
  });
  const selected = result.richsynced ?? result.synced ?? result.plain;
  for (const line of selected?.lyrics ?? []) {
    if (line.isInstrumental) continue;
    console.log(selected.source, line.startTimeMs, line.words);
    for (const part of line.parts ?? []) {
      console.log(part.startTimeMs, part.durationMs, part.words, part.isBackground);
    }
  }
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.code, error.status, error.retryAfter);
  } else {
    throw error;
  }
}
```

| Result | Content |
| --- | --- |
| `richsynced` | Native word/syllable/character `parts[]`, or `null`. |
| `synced` | Line-synced lyrics without word parts, or `null`. |
| `plain` | Unsynced text, or `null`. |
| `provider`, `syncedProvider`, `plainProvider` | Selected adapter for each result slot. |
| `route` | Parsed representation: `ttml`, `qrc`, `yrc`, `krc`, `lrcx`, `mrc`, `wsy`, `richsync`, `words`, `timed`, `lrc` or `plain`. |

The parser supports TTML, QRC, YRC, KRC, Kuwo LRCX, Migu MRC, PetitLyrics WSY, richsync, normalized word timing, LRC, and plain text. It checks for usable timing information and selects an appropriate representation for playback, labelling per-line `granularity` and derived timing honestly (for example, Musixmatch richsync unit ends are marked `derivedEnd: true`).

Pass numeric seconds to the parser's `duration` option. The parser preserves native word boundaries and supports annotations such as background vocals and singer agents when the source provides them. Translation and romanization coverage depends on each provider.

**Requirements:** Node.js 20.3+ or a compatible browser bundler. See the [parser documentation](lyrics-parser/README.md) for setup, dependencies, and examples.

## 🔄 How LiriQo works

LiriQo gives different lyric sources a consistent shape that applications can render without implementing a separate parser for every service.

```mermaid
flowchart LR
    A["🎵 Song information"] --> B["🔎 Find matching lyrics"]
    B --> C["🎼 Available providers"]
    C --> D["🧩 Normalize formats"]
    D --> E["🏆 Select best available sync"]
    E --> F["📦 Lyrics API response"]
```

Whether you're building a music player, browser extension, or companion lyrics display, the same response model supports karaoke timing, line highlighting, and unsynchronized text.

## 💡 Usage guidelines

- 🎯 **Prefer precise song metadata:** Include the song title and artist, and provide the duration or ISRC when available.
- 🕒 **Respect timestamps:** Normalized line and word times are in milliseconds; request duration is in seconds.
- 🎤 **Check the sync level:** Enable karaoke word highlighting only when native word data exists. Line-only or plain text needs a different display style.
- 🔁 **Handle unavailable results:** A missing lyric is different from an HTTP error; offer an alternate search or a plain-text fallback.
- ⏳ **Retry responsibly:** Honor `Retry-After` and use backoff for temporary errors instead of rapid repeat requests.
- 🪪 **Identify your client:** From January 7, 2027, send both `User-Agent` and a stable `X-Client-ID` with every API request. For browser clients, retain the browser-generated `User-Agent` and send `X-Client-ID`.
- 📝 **Keep attribution:** Display available source and provider information in your app when applicable.
- 📜 **Follow the service policy:** Read and comply with the [Terms of Service](TERMS_OF_SERVICE.md). Missing or invalid headers may cause a request to be rejected; permanent IP bans remain reserved for serious abuse or deliberate evasion of service protections.

> [!NOTE]
> Public access is designed for reasonable application use. Availability and usage limits may change over time.

## 🔗 Project links

| Resource | Link |
| --- | --- |
| 🌐 **API** | [LiriQo v1](https://api.liriqo-alfarrizi.my.id/v1) |
| 📡 **Official uptime status** | [LiriQo Status Dashboard](https://status.liriqo-alfarrizi.my.id/) |
| 📜 **Terms of Service** | [TERMS_OF_SERVICE.md](TERMS_OF_SERVICE.md) — official hosted API usage rules |
| 🧩 **Client parser** | [Parser documentation](lyrics-parser/README.md) |
| 📢 **Releases** | [GitHub Releases](https://github.com/AlFarrizi-Studio/LiriQo/releases) |
| 🐛 **Issues & feedback** | [GitHub Issues](https://github.com/AlFarrizi-Studio/LiriQo/issues) |

Contributions, bug reports, and integration feedback are welcome via GitHub Issues. Please do not use GitHub Issues to appeal or request removal of a permanent IP ban imposed for serious abuse or deliberate evasion; such bans are not subject to appeal under the Terms of Service.

## 🙌 Credits

| Project | Contribution |
| --- | --- |
| [LDDC](https://github.com/chenmozhijin/LDDC) | Lyrics format compatibility reference (including Kuwo LRCX and Migu MRC decoding research). |
| [qrc-decoder](https://github.com/apoint123/qrc-decoder) | QRC format research reference. |
| [LRCLib](https://lrclib.net) | Open synced/plain lyrics database. |
| [Unison](https://unison.boidu.dev) | Community lyric database. |
| [Better Lyrics / @braccato](https://github.com/better-lyrics) | Lyrics parser inspiration and research. |
| [fast-xml-parser](https://github.com/NaturalIntelligence/fast-xml-parser) | XML parsing library. |

## 📄 License

The repository includes a root `LICENSE` file; consult that file for the repository's licensing terms. The client parser package also declares **MIT**. Vendored dependencies retain their respective licenses and notices. Do not treat package metadata as a replacement for the repository's root license text or upstream terms.

## ⭐ Star History

Follow the repository's growth on GitHub. If LiriQo helps your project, consider leaving a ⭐!

<a href="https://www.star-history.com/?repos=alfarrizi-studio%2Fliriqo&type=date&legend=bottom-right">

 <picture>

   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=alfarrizi-studio/liriqo&type=date&legend=bottom-right" />

   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=alfarrizi-studio/liriqo&type=date&legend=bottom-right" />

   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=alfarrizi-studio/liriqo&type=date&legend=bottom-right" />

 </picture>

</a>

---

<div align="center">

<p><strong>Made for developers building better lyric experiences. 🎶</strong></p>
<p><a href="https://api.liriqo-alfarrizi.my.id/v1">🌐 API</a> · <a href="https://status.liriqo-alfarrizi.my.id/">📡 Status Dashboard</a> · <a href="TERMS_OF_SERVICE.md">📜 Terms of Service</a> · <a href="https://github.com/AlFarrizi-Studio/LiriQo/issues">🐛 Report an issue</a> · <a href="#top">⬆️ Back to top</a></p>

</div>
