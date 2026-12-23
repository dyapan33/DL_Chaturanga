'use strict';

// Public read-only puzzle API. Serves the Elo-tiered puzzle bank as JSON.
// Mirror of PuzzleManager.FetchPuzzle / ResolveAutoTier in JS/Puzzles.js.
const PuzzleBank = require('../Data/PuzzleBank.json');

const MsPerDay = 86400000;
const DefaultTier = 'auto';
const DefaultPlayerPuzzleElo = 1000;
const MinPlayerPuzzleElo = 400;
const MaxPlayerPuzzleElo = 2700;
const TierBeginnerMax = 1050;
const TierIntermediateMax = 1550;
const TierAdvancedMax = 2050;

const ValidModes = ['all', 'daily', 'random'];
const ValidTiers = ['auto', '800', '1300', '1800', '2300'];
const RateLimitWindowMs = 60000;
const RateLimitMaxRequests = 65;
const RateLimitMaxBuckets = 500;
const RateLimitBuckets = new Map();

// Resolves a best-effort client IP address from Vercel proxy headers.
function ResolveClientIp(Request) {
    const Forwarded = Request && Request.headers ? Request.headers['x-forwarded-for'] : '';
    if (typeof Forwarded === 'string' && Forwarded.trim()) {
        return Forwarded.split(',')[0].trim();
    }
    const RealIp = Request && Request.headers ? Request.headers['x-real-ip'] : '';
    if (typeof RealIp === 'string' && RealIp.trim()) {
        return RealIp.trim();
    }
    return 'unknown';
}

// Applies a sliding-window per-IP rate limit to protect the public Puzzle API.
function CheckPuzzleRateLimit(Request) {
    const Now = Date.now();
    if (RateLimitBuckets.size > RateLimitMaxBuckets) {
        for (const [Key, Entry] of RateLimitBuckets.entries()) {
            if (Now > Entry.ResetAt) {
                RateLimitBuckets.delete(Key);
            }
        }
    }
    const Ip = ResolveClientIp(Request);
    const Existing = RateLimitBuckets.get(Ip);
    if (!Existing || Now > Existing.ResetAt) {
        const Fresh = { Count: 1, ResetAt: Now + RateLimitWindowMs };
        RateLimitBuckets.set(Ip, Fresh);
        return { Allowed: true, Remaining: RateLimitMaxRequests - 1, RetryAfterSec: 0 };
    }
    Existing.Count += 1;
    const Remaining = Math.max(0, RateLimitMaxRequests - Existing.Count);
    const RetryAfterSec = Math.max(1, Math.ceil((Existing.ResetAt - Now) / 1000));
    return { Allowed: Existing.Count <= RateLimitMaxRequests, Remaining: Remaining, RetryAfterSec: RetryAfterSec };
}

// Maps a player Elo to the closest puzzle tier key (port of ResolveAutoTier).
function ResolveAutoTier(Rating) {
    const Value = Number(Rating) || DefaultPlayerPuzzleElo;
    if (Value <= TierBeginnerMax) {
        return '800';
    }
    if (Value <= TierIntermediateMax) {
        return '1300';
    }
    if (Value <= TierAdvancedMax) {
        return '1800';
    }
    return '2300';
}

// Returns the puzzles for a tier, falling back to the full bank when empty.
function SelectActivePool(TierKey) {
    const Pool = PuzzleBank.filter((Item) => Item.Tier === TierKey);
    return Pool.length > 0 ? Pool : PuzzleBank;
}

// Maps a response mode to its cache policy (random must never be cached).
function CachePolicyForMode(Mode) {
    if (Mode === 'all') {
        return 'public, s-maxage=3600, stale-while-revalidate=86400';
    }
    if (Mode === 'daily') {
        return 'public, s-maxage=300, stale-while-revalidate=3600';
    }
    return 'no-store';
}

// Applies shared CORS and JSON response headers.
function ApplyCommonHeaders(Response, CacheControl) {
    Response.setHeader('Access-Control-Allow-Origin', '*');
    Response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    Response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    Response.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (CacheControl) {
        Response.setHeader('Cache-Control', CacheControl);
        Response.setHeader('Vercel-CDN-Cache-Control', CacheControl);
    }
}

// Reads the first value for a repeated query parameter.
function ReadParam(Query, Key) {
    const Value = Query[Key];
    if (Array.isArray(Value)) {
        return Value[0];
    }
    return Value;
}

module.exports = function Handler(Request, Response) {
    const Method = (Request.method || 'GET').toUpperCase();

    // Answers CORS preflight without touching puzzle data.
    if (Method === 'OPTIONS') {
        ApplyCommonHeaders(Response, 'public, s-maxage=86400');
        Response.status(204).end();
        return;
    }

    // The API is strictly read-only.
    if (Method !== 'GET') {
        ApplyCommonHeaders(Response, 'no-store');
        Response.status(405).json({ error: 'Method not allowed. This API is read-only.', allowed: ['GET', 'OPTIONS'] });
        return;
    }

    // Enforces per-IP sliding-window rate limiting on all GET requests.
    const RateInfo = CheckPuzzleRateLimit(Request);
    Response.setHeader('X-RateLimit-Limit', String(RateLimitMaxRequests));
    Response.setHeader('X-RateLimit-Remaining', String(RateInfo.Remaining));
    if (!RateInfo.Allowed) {
        ApplyCommonHeaders(Response, 'no-store');
        Response.setHeader('Retry-After', String(RateInfo.RetryAfterSec));
        Response.status(429).json({ error: 'Too many requests. Please try again shortly.' });
        return;
    }

    const Query = Request.query || {};
    const RawMode = ReadParam(Query, 'mode');
    const RawTier = ReadParam(Query, 'tier');
    const RawElo = ReadParam(Query, 'elo');

    const Mode = RawMode === undefined || RawMode === '' ? 'all' : String(RawMode);
    if (!ValidModes.includes(Mode)) {
        ApplyCommonHeaders(Response, 'no-store');
        Response.status(400).json({ error: `Invalid mode '${Mode}'.`, allowed: ValidModes });
        return;
    }

    const TierParam = RawTier === undefined || RawTier === '' ? DefaultTier : String(RawTier);
    if (!ValidTiers.includes(TierParam)) {
        ApplyCommonHeaders(Response, 'no-store');
        Response.status(400).json({ error: `Invalid tier '${TierParam}'.`, allowed: ValidTiers });
        return;
    }

    let PlayerElo = DefaultPlayerPuzzleElo;
    if (RawElo !== undefined && RawElo !== '') {
        PlayerElo = Number(RawElo);
        if (Number.isNaN(PlayerElo)) {
            ApplyCommonHeaders(Response, 'no-store');
            Response.status(400).json({ error: `Invalid elo '${RawElo}'. Expected a number.` });
            return;
        }
        PlayerElo = Math.max(MinPlayerPuzzleElo, Math.min(MaxPlayerPuzzleElo, PlayerElo));
    }

    const Tier = TierParam === 'auto' ? ResolveAutoTier(PlayerElo) : TierParam;
    const ActivePool = SelectActivePool(Tier);
    const CacheControl = CachePolicyForMode(Mode);
    ApplyCommonHeaders(Response, CacheControl);

    if (Mode === 'all') {
        Response.status(200).json({ Mode: 'all', Tier: Tier, Count: ActivePool.length, Puzzles: ActivePool });
        return;
    }

    let Index = 0;
    if (Mode === 'daily') {
        Index = Math.floor(Date.now() / MsPerDay) % ActivePool.length;
    } else {
        Index = Math.floor(Math.random() * ActivePool.length);
    }
    Response.status(200).json({ Mode: Mode, Tier: Tier, IsDaily: Mode === 'daily', Puzzle: ActivePool[Index] });
};
