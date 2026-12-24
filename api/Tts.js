// Stateless Vercel proxy for optional Hugging Face Space TTS (Dyapan7/dyausgpt-qwen3-tts) with zero logging.
const DefaultHfSpaceUrl = 'https://dyapan7-dyausgpt-qwen3-tts.hf.space';
const TtsRateWindowMs = 60000;
const TtsMaxReqPerWindow = 35;
const TtsMaxTextLen = 350;
const TtsTimeoutMs = 25000;
const Zero = 0;
const One = 1;
const StatusOk = 200;
const StatusNoContent = 204;
const StatusBadRequest = 400;
const StatusMethodNotAllowed = 405;
const StatusTooMany = 429;
const StatusUnavailable = 503;
const TtsRateBuckets = new Map();

const AllowedSpeakers = new Set([
    'Ryan', 'Aiden', 'Vivian', 'Serena', 'Uncle_Fu', 'Dylan', 'Eric', 'Ono_Anna', 'Sohee'
]);
const AllowedStyles = new Set([
    'Natural', 'Energetic', 'Cheerful', 'Excited', 'Dramatic', 'Calm', 'Warm'
]);

// Strips obvious personal data patterns before forwarding text to Hugging Face TTS.
function RedactTtsText(RawText) {
    let Clean = String(RawText || '').replace(/[*_`#>]+/g, ' ').replace(/\s+/g, ' ').trim();
    Clean = Clean.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, 'redacted');
    Clean = Clean.replace(/https?:\/\/\S+/gi, '');
    Clean = Clean.replace(/\b(?:\+?\d[\d\s\-().]{7,}\d)\b/g, 'redacted');
    return Clean.slice(Zero, TtsMaxTextLen).trim();
}

// Applies per-IP sliding-window rate limiting to prevent ZeroGPU quota abuse.
function CheckTtsRateLimit(Req) {
    const Forwarded = Req && Req.headers ? String(Req.headers['x-forwarded-for'] || '') : '';
    const ClientIp = Forwarded.split(',')[Zero].trim() || 'unknown';
    const Now = Date.now();
    const Prev = TtsRateBuckets.get(ClientIp) || [];
    const Recent = Prev.filter((Stamp) => (Now - Stamp) < TtsRateWindowMs);
    if (Recent.length >= TtsMaxReqPerWindow) {
        TtsRateBuckets.set(ClientIp, Recent);
        return false;
    }
    Recent.push(Now);
    TtsRateBuckets.set(ClientIp, Recent);
    return true;
}

// Resolves the Gradio fn_index for the /synthesize API endpoint from Space /config.
async function ResolveSynthesizeFnIndex(SpaceUrl, AuthHeaders) {
    try {
        const Res = await fetch(`${SpaceUrl}/config`, { headers: AuthHeaders });
        if (!Res.ok) {
            return Zero;
        }
        const Config = await Res.json();
        const Deps = Array.isArray(Config && Config.dependencies) ? Config.dependencies : [];
        for (let Idx = Zero; Idx < Deps.length; Idx += One) {
            if (Deps[Idx] && Deps[Idx].api_name === 'synthesize') {
                return typeof Deps[Idx].id === 'number' ? Deps[Idx].id : Idx;
            }
        }
    } catch (Error) {
        // Falls back to fn_index 0 when /config is unavailable.
    }
    return Zero;
}

// Parses a Gradio SSE stream for process_completed and returns the generated audio URL.
function ExtractAudioUrlFromSse(SseText, SpaceUrl) {
    const Lines = String(SseText || '').split(/\r?\n/);
    for (let Idx = Zero; Idx < Lines.length; Idx += One) {
        const Line = Lines[Idx].trim();
        if (!Line.startsWith('data:')) {
            continue;
        }
        try {
            const Payload = JSON.parse(Line.slice(5).trim());
            if (Payload && Payload.msg === 'process_completed' && Payload.success && Payload.output && Array.isArray(Payload.output.data)) {
                const AudioItem = Payload.output.data[Zero];
                if (AudioItem && typeof AudioItem === 'object') {
                    if (AudioItem.url) {
                        return String(AudioItem.url);
                    }
                    if (AudioItem.path) {
                        return `${SpaceUrl}/gradio_api/file=${encodeURIComponent(String(AudioItem.path))}`;
                    }
                }
            }
        } catch (Error) {
            // Skips malformed SSE chunks cleanly.
        }
    }
    return '';
}

// Handles POST /api/Tts requests and streams synthesized WAV audio back to the browser.
module.exports = async function Handler(Req, Res) {
    Res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    Res.setHeader('X-Content-Type-Options', 'nosniff');

    if (Req.method === 'OPTIONS') {
        Res.status(StatusNoContent).end();
        return;
    }
    if (Req.method !== 'POST') {
        Res.status(StatusMethodNotAllowed).json({ Error: 'Method not allowed.' });
        return;
    }
    if (!CheckTtsRateLimit(Req)) {
        Res.status(StatusTooMany).json({ Error: 'Too many voice requests. Please try again shortly.' });
        return;
    }

    const HfToken = String(process.env.HF_TOKEN || '').trim();
    const SpaceUrl = String(process.env.HF_TTS_SPACE_URL || DefaultHfSpaceUrl).replace(/\/+$/, '');

    const Body = (Req.body && typeof Req.body === 'object') ? Req.body : {};
    const CleanText = RedactTtsText(Body.Text);
    if (!CleanText) {
        Res.status(StatusBadRequest).json({ Error: 'Text is required.' });
        return;
    }
    const Speaker = AllowedSpeakers.has(Body.Speaker) ? Body.Speaker : 'Ryan';
    const StylePreset = AllowedStyles.has(Body.StylePreset) ? Body.StylePreset : 'Natural';

    const AuthHeaders = HfToken ? { 'X-HF-Authorization': `Bearer ${HfToken}` } : {};
    const Controller = new AbortController();
    const TimeoutId = setTimeout(() => Controller.abort(), TtsTimeoutMs);

    try {
        const FnIndex = await ResolveSynthesizeFnIndex(SpaceUrl, AuthHeaders);
        const SessionHash = `vc${Date.now().toString(36)}${Math.random().toString(36).slice(2, 9)}`;

        const JoinHeaders = Object.assign({ 'Content-Type': 'application/json' }, AuthHeaders);
        const JoinRes = await fetch(`${SpaceUrl}/gradio_api/queue/join`, {
            method: 'POST',
            headers: JoinHeaders,
            body: JSON.stringify({
                data: [CleanText, Speaker, 'English', StylePreset, ''],
                fn_index: FnIndex,
                session_hash: SessionHash
            }),
            signal: Controller.signal
        });
        if (!JoinRes.ok) {
            Res.status(StatusUnavailable).json({ Error: 'Voice space unavailable.' });
            return;
        }

        const StreamRes = await fetch(`${SpaceUrl}/gradio_api/queue/data?session_hash=${encodeURIComponent(SessionHash)}`, {
            headers: AuthHeaders,
            signal: Controller.signal
        });
        if (!StreamRes.ok) {
            Res.status(StatusUnavailable).json({ Error: 'Voice stream unavailable.' });
            return;
        }

        const SseText = await StreamRes.text();
        const AudioUrl = ExtractAudioUrlFromSse(SseText, SpaceUrl);
        if (!AudioUrl) {
            Res.status(StatusUnavailable).json({ Error: 'No audio returned by voice space.' });
            return;
        }

        const AudioRes = await fetch(AudioUrl, {
            headers: AuthHeaders,
            signal: Controller.signal
        });
        if (!AudioRes.ok) {
            Res.status(StatusUnavailable).json({ Error: 'Failed to fetch generated audio.' });
            return;
        }

        const AudioBuf = Buffer.from(await AudioRes.arrayBuffer());
        const UpstreamType = String(AudioRes.headers.get('content-type') || '').toLowerCase();
        const SafeAudioType = UpstreamType.startsWith('audio/') ? UpstreamType : 'audio/wav';
        Res.setHeader('Content-Type', SafeAudioType);
        Res.status(StatusOk).send(AudioBuf);
    } catch (Error) {
        Res.status(StatusUnavailable).json({ Error: 'Voice synthesis timed out or failed.' });
    } finally {
        clearTimeout(TimeoutId);
    }
};
