# Third-Party Open-Source Notices & Asset Licences

**Service:** Valex Chess (`https://valexchess.dletten.com/`) · **Last Updated:** 27th December, 2026 · **Contact:** `support@dletten.com`

Valex Chess is licensed under the **BSD 3-Clause License** (see [LICENSE](../LICENSE)). In addition, Valex Chess uses the third-party open-source libraries, engines, fonts, sounds, and assets enumerated below.

---

## 1. Valex Chess Project Licence (BSD 3-Clause)

```text
BSD 3-Clause License

Copyright (c) 2026, D Letten

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

---

## 2. Third-Party CDN Libraries & Chess Engine

### A. Stockfish.js (`10.0.2` via Cloudflare cdnjs) — GNU GPL v3.0
- **Source / CDN:** `https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js`
- **Upstream Project:** Stockfish (`https://github.com/official-stockfish/Stockfish`) & stockfish.js (`https://github.com/nmrugg/stockfish.js`)
- **Usage:** Loaded dynamically at runtime inside an isolated browser Web Worker for local bot move generation, move evaluation, and post-game review. Stockfish.js is **not** modified or bundled into Valex Chess source code; full upstream source code is publicly available under GPL-3.0.
- **Licence Notice (GPL-3.0):**
```text
Stockfish is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

Stockfish is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details:
https://www.gnu.org/licenses/gpl-3.0.en.html
```

### B. Lucide Icons (`lucide@latest` via unpkg) — ISC License
- **Source / CDN:** `https://unpkg.com/lucide@latest`
- **Upstream Project:** `https://github.com/lucide-icons/lucide`
- **Usage:** UI vector icons across navigation, buttons, and panels.
- **Licence Text (ISC):**
```text
ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT).
All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```

### C. PeerJS (`peerjs@latest` via unpkg) — MIT License
- **Source / CDN:** `https://unpkg.com/peerjs@latest/dist/peerjs.min.js`
- **Upstream Project:** `https://github.com/peers/peerjs`
- **Usage:** Peer-to-peer WebRTC multiplayer and tournament data channels.
- **Licence Text (MIT):**
```text
The MIT License (MIT)

Copyright (c) 2013 Michelle Bu and Eric Zhang, http://peerjs.com

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

### D. markdown-it (`14.1.0` via jsDelivr) — MIT License
- **Source / CDN:** `https://cdn.jsdelivr.net/npm/markdown-it@14.1.0/dist/markdown-it.min.js`
- **Upstream Project:** `https://github.com/markdown-it/markdown-it`
- **Usage:** Safe Markdown rendering for AI Coach responses (`html: false`) and live rendering of `Legal/PrivacyPolicy.md`.
- **Licence Text (MIT):**
```text
The MIT License (MIT)

Copyright (c) 2014 Vitaly Puzrin, Alex Kocharin.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

---

## 3. Fonts, Audio & Visual Assets

| Asset Category | Source / Implementation | Licence / Attribution |
| --- | --- | --- |
| **Fonts** | System UI font stack (`system-ui`, `-apple-system`, `Segoe UI`, `Roboto`, `sans-serif`) via `CSS/Style.css` | No third-party web font files or external font CDNs loaded; relies exclusively on the user's operating system fonts. |
| **Sound Effects (`Assets/Sounds/*.wav`)** | Pre-generated static `.wav` sound effects created with **ElevenLabs** (`https://elevenlabs.io`; zero runtime calls to ElevenLabs), with on-device **Web Audio API** fallback (`JS/Feedback.js`) | Sound effects generated with [ElevenLabs](https://elevenlabs.io) (attributed per ElevenLabs Free Plan Terms for non-commercial use); fallback synthesis code under BSD 3-Clause. |
| **Bot Voice Synthesis (`JS/KokoroTts.js`, `JS/Feedback.js`)** | Local in-browser neural TTS powered by **hexgrad/Kokoro-82M** (`onnx-community/Kokoro-82M-v1.0-ONNX` via `kokoro-js`), with optional `/api/Tts` and browser **Web Speech API** fallback | **Kokoro-82M** & `kokoro-js` under the **Apache License 2.0** (`https://www.apache.org/licenses/LICENSE-2.0`). |
| **Board Pieces, Emblems, Kingdom Flags, Trophies, Elo Banners & Icons** | Original SVG assets in `Assets/Logo/`, `Assets/ChessFigures/`, `Assets/AcademyRankEmblems/`, `Assets/EloArt/`, `Assets/Icons/`, `Assets/Kingdoms/`, `Assets/StatArt/`, and `Assets/Trophies/` | Original project artwork distributed under Valex Chess's BSD 3-Clause License (`LICENSE`). |
| **Bot Portraits (`Assets/Bots/*.svg`)** | Pre-generated static SVGs built with **Personas by Draftbit** via DiceBear (`https://personas.draftbit.com/`; zero runtime calls to DiceBear) | Creative Commons Attribution 4.0 International ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) — modified remix of "Personas by Draftbit" by Draftbit (`draftbit.com`), customised with original oval eyes and SVG animation layers. |
| **ECO Chess Openings Database (`Data/OpeningsBank.json`)** | Bundled static dataset of 3,865 standard ECO chess openings and variations (`JS/Openings.js`, `JS/DrillsAndExplorer.js`) | Creative Commons Zero v1.0 Universal ([CC0 1.0 Public Domain](https://creativecommons.org/publicdomain/zero/1.0/)); loaded statically with zero external runtime requests. |
| **Chess Rules & Puzzle Engine** | Original in-house JavaScript chess rules engine (`JS/ChessGame.js`) and server puzzle dataset (`api/puzzles.js`) | Original project code under BSD 3-Clause License (`LICENSE`). |
