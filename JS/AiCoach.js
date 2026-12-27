// Defines client endpoint and cache limit for the OpenRouter AI Coach proxy.
const AiCoachApiPath = '/api/Coach';
const AiCoachMaxCacheEntries = 95;
const AiCoachRequestTimeoutMs = 15500;
const AiGuidanceDisclaimerText = 'Automated AI guidance only — may be inaccurate and is not professional advice or a definitive ruling.';

// Communicates with the serverless /api/Coach endpoint with response caching and offline fallback.
class AiCoachClient {
    Initialize() {
        // Initializes the in-memory response cache map and safe markdown-it renderer.
        this.Cache = {};
        this.CacheKeys = [];
        this.Markdown = (typeof window !== 'undefined' && typeof window.markdownit === 'function')
            ? window.markdownit({ html: false, linkify: false, breaks: true })
            : null;
    }

    // Safely renders Markdown AI output into TargetEl using markdown-it with plain-text fallback.
    RenderMarkdownInto(TargetEl, RawText) {
        // Uses markdown-it (html disabled for XSS safety) when loaded, otherwise sets textContent.
        if (!TargetEl) {
            return;
        }
        const RawStr = String(RawText || '');
        const SafeText = (typeof GameReviewEngine === 'function' && typeof GameReviewEngine.HumanizeChessText === 'function')
            ? GameReviewEngine.HumanizeChessText(RawStr)
            : RawStr;
        if (!this.Markdown && typeof window !== 'undefined' && typeof window.markdownit === 'function') {
            this.Markdown = window.markdownit({ html: false, linkify: false, breaks: true });
        }
        if (this.Markdown) {
            TargetEl.classList.add('MarkdownBody');
            TargetEl.innerHTML = this.Markdown.render(SafeText);
        } else {
            TargetEl.textContent = SafeText;
        }
        if (SafeText.trim() && typeof document !== 'undefined' && typeof TargetEl.appendChild === 'function') {
            const Note = document.createElement('div');
            Note.className = 'AiGuidanceNote';
            Note.textContent = AiGuidanceDisclaimerText;
            TargetEl.appendChild(Note);
        }
    }

    // Fetches a rich AI Coach explanation for a Game Review move, caching by position and move.
    async ExplainReviewMove(Params) {
        // Checks cache before calling /api/Coach.
        const CacheKey = `rev|${Params.Fen}|${Params.PlayedSan}|${Params.CoachName}`;
        if (this.Cache[CacheKey]) {
            return this.Cache[CacheKey];
        }
        const Reply = await this.PostCoachRequest(Object.assign({ Mode: 'review_move' }, Params));
        if (Reply) {
            this.StoreCache(CacheKey, Reply);
        }
        return Reply;
    }

    // Answers a player's free-text "Ask Coach Why?" question grounded in Stockfish's analysis.
    async AskCoachWhy(Params) {
        // Sends the question and Stockfish lines directly to /api/Coach.
        return await this.PostCoachRequest(Object.assign({ Mode: 'ask_why' }, Params));
    }

    // Fetches a deep AI Coach tip for a lesson step or wrong-move punishment.
    async ExplainLessonMoment(Params) {
        // Checks cache before calling /api/Coach for lesson feedback.
        const CacheKey = `les|${Params.LessonTitle}|${Params.Fen}|${Params.PlayedSan}|${Params.Question || ''}`;
        if (!Params.Question && this.Cache[CacheKey]) {
            return this.Cache[CacheKey];
        }
        const Reply = await this.PostCoachRequest(Object.assign({ Mode: 'lesson_coach' }, Params));
        if (Reply && !Params.Question) {
            this.StoreCache(CacheKey, Reply);
        }
        return Reply;
    }

    // Dynamically adapts a lesson's coaching briefing to the player's past 10 games and habits.
    async AdaptLessonToPlayer(Params) {
        // Sends lesson context and the past-10-games digest to /api/Coach.
        const CacheKey = `adp|${Params.LessonTitle}|${(Params.PlayerHistoryDigest || '').length}`;
        if (this.Cache[CacheKey]) {
            return this.Cache[CacheKey];
        }
        const Reply = await this.PostCoachRequest(Object.assign({ Mode: 'adapt_lesson' }, Params));
        if (Reply) {
            this.StoreCache(CacheKey, Reply);
        }
        return Reply;
    }

    // Requests a conceptual Stockfish-grounded Idea Hint without spoiling the exact move.
    async RequestIdeaHint(Params) {
        // Sends the position and secret Stockfish best line to /api/Coach in idea_hint mode.
        const CacheKey = `hint|${Params.Fen}|${Params.BestMoveSan}`;
        if (this.Cache[CacheKey]) {
            return this.Cache[CacheKey];
        }
        const Reply = await this.PostCoachRequest(Object.assign({ Mode: 'idea_hint' }, Params));
        if (Reply) {
            this.StoreCache(CacheKey, Reply);
        }
        return Reply;
    }

    // Asks DeepSeek v4.1 Flash to author a complete structured lesson grounded in a verified FEN.
    async GenerateCustomLesson(Params) {
        // Calls /api/Coach in generate_lesson mode and safely parses the returned JSON payload.
        const RawText = await this.PostCoachRequest(Object.assign({ Mode: 'generate_lesson' }, Params));
        if (!RawText) {
            return null;
        }
        try {
            const StartIdx = RawText.indexOf('{');
            const EndIdx = RawText.lastIndexOf('}');
            if (StartIdx < Zero || EndIdx <= StartIdx) {
                return null;
            }
            const Parsed = JSON.parse(RawText.slice(StartIdx, EndIdx + One));
            return (Parsed && typeof Parsed.Title === 'string') ? Parsed : null;
        } catch (Error) {
            return null;
        }
    }

    // Asks DeepSeek v4.1 Flash to author a lesson + mental trick directly from a completed Game Review.
    async BuildLessonFromReview(Params) {
        // Calls /api/Coach in review_to_lesson mode and safely parses the returned JSON payload.
        const RawText = await this.PostCoachRequest(Object.assign({ Mode: 'review_to_lesson' }, Params));
        if (!RawText) {
            return null;
        }
        try {
            const StartIdx = RawText.indexOf('{');
            const EndIdx = RawText.lastIndexOf('}');
            if (StartIdx < Zero || EndIdx <= StartIdx) {
                return null;
            }
            const Parsed = JSON.parse(RawText.slice(StartIdx, EndIdx + One));
            return (Parsed && typeof Parsed.Title === 'string') ? Parsed : null;
        } catch (Error) {
            return null;
        }
    }

    // Generates a short, memorable 3-to-5 word title for a completed chess game.
    async NameCompletedGame(Params) {
        // Calls /api/Coach in name_game mode and returns a clean plain-text title or empty string.
        const RawText = await this.PostCoachRequest(Object.assign({ Mode: 'name_game' }, Params));
        if (!RawText) {
            return '';
        }
        return RawText.replace(/["'`*#]+/g, '').replace(/[.!?]+$/g, '').trim().slice(Zero, 55);
    }

    // Performs silent semantic search over saved game metadata and returns matching IDs or null on fallback.
    async SearchSavedGames(QueryText, GameSummaries) {
        // Calls /api/Coach in search_games mode and safely parses a JSON array of matching game IDs.
        const CleanQuery = String(QueryText || '').trim();
        if (!CleanQuery || !Array.isArray(GameSummaries) || GameSummaries.length === Zero) {
            return null;
        }
        const CacheKey = `srch|${CleanQuery.toLowerCase()}|${GameSummaries.length}`;
        if (this.Cache[CacheKey]) {
            return this.Cache[CacheKey];
        }
        const Catalog = GameSummaries.map((G) => `${G.Id} | ${G.Opponent} | ${G.Mode} | ${G.Color} | ${G.Outcome} | ${G.Result} | ${G.Opening} | ${G.Moves}m | ${G.Variant} | ${G.Date}`).join('\n');
        const RawText = await this.PostCoachRequest({
            Mode: 'search_games',
            Query: CleanQuery,
            GamesCatalog: Catalog
        });
        if (!RawText) {
            return null;
        }
        try {
            const StartIdx = RawText.indexOf('[');
            const EndIdx = RawText.lastIndexOf(']');
            if (StartIdx < Zero || EndIdx <= StartIdx) {
                return null;
            }
            const Parsed = JSON.parse(RawText.slice(StartIdx, EndIdx + One));
            if (!Array.isArray(Parsed)) {
                return null;
            }
            const Ids = Parsed.filter((Item) => typeof Item === 'string');
            this.StoreCache(CacheKey, Ids);
            return Ids;
        } catch (Error) {
            return null;
        }
    }

    // Asks DeepSeek v4.1 Flash + Stockfish whether the student has completed the Mastery Drill goal.
    async EvaluateDrillGoal(Params) {
        // Calls /api/Coach in evaluate_drill mode and parses { Achieved, Feedback }.
        const RawText = await this.PostCoachRequest(Object.assign({ Mode: 'evaluate_drill' }, Params));
        if (!RawText) {
            return null;
        }
        try {
            const StartIdx = RawText.indexOf('{');
            const EndIdx = RawText.lastIndexOf('}');
            if (StartIdx < Zero || EndIdx <= StartIdx) {
                return null;
            }
            const Parsed = JSON.parse(RawText.slice(StartIdx, EndIdx + One));
            return (Parsed && typeof Parsed.Achieved === 'boolean') ? Parsed : null;
        } catch (Error) {
            return null;
        }
    }

    // Sanitises a multiplayer or tournament display name via AI (when opted in) with strict local fallback.
    async SanitizeDisplayName(RawName) {
        // Strips emails, URLs, and unsafe characters locally, then asks /api/Coach when AI opt-in is enabled.
        const LocalCleaned = String(RawName || '')
            .replace(/\S+@\S+\.\S+/g, '')
            .replace(/https?:\/\/\S+/gi, '')
            .replace(/[^a-zA-Z0-9 _-]/g, '')
            .replace(/\s+/g, ' ')
            .trim()
            .slice(Zero, 20);
        if (!LocalCleaned) {
            return 'Player';
        }
        if (typeof ValexIsAiCoachOptedIn === 'function' && !ValexIsAiCoachOptedIn()) {
            return LocalCleaned;
        }
        // Caps AI display-name moderation at 1200ms so room creation and matchmaking clicks never stall.
        const TimeoutMs = 1200;
        const AiResult = await Promise.race([
            this.PostCoachRequest({
                Mode: 'sanitize_name',
                DisplayName: LocalCleaned
            }).catch(() => null),
            new Promise((Resolve) => setTimeout(() => Resolve(null), TimeoutMs))
        ]);
        if (!AiResult) {
            return LocalCleaned;
        }
        const CleanAi = AiResult.replace(/["'`*#<>]+/g, '').replace(/\s+/g, ' ').trim().slice(Zero, 20);
        return CleanAi || LocalCleaned;
    }

    // Redacts personal data (emails, phones, URLs, IPs, cards, SSNs, tokens, handles, personal phrases) from free-text input.
    static RedactPersonalData(RawText) {
        // Applies deterministic PII redaction patterns while preserving chess terms and move descriptions.
        if (typeof RawText !== 'string' || !RawText) {
            return '';
        }
        return RawText
            .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '[REDACTED_EMAIL]')
            .replace(/\b(?:https?:\/\/|www\.)[^\s]+/gi, '[REDACTED_URL]')
            .replace(/\b(?:sk-[a-zA-Z0-9_-]{10,}|ghp_[a-zA-Z0-9]{15,}|Bearer\s+[A-Za-z0-9._-]{15,})\b/gi, '[REDACTED_SECRET]')
            .replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED_ID]')
            .replace(/\b(?:\d[ -]*?){13,19}\b/g, '[REDACTED_CARD]')
            .replace(/\b(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]\d{3,4}[\s.-]\d{3,4}\b/g, '[REDACTED_PHONE]')
            .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, '[REDACTED_IP]')
            .replace(/(^|\s)@[A-Za-z0-9_]{2,30}\b/g, '$1[REDACTED_HANDLE]')
            .replace(/\b(my\s+(?:real\s+)?name\s+is|i\s+live\s+at|my\s+address\s+is|my\s+password\s+is|i\s+go\s+to\s+school\s+at|my\s+school\s+is|my\s+birthday\s+is)\s+[^.!?\n]{2,60}/gi, '$1 [REDACTED_PII]')
            .replace(/\b(i\s+am|i'm)\s+\d{1,2}\s*(?:years?\s*old|yo)\b/gi, '$1 [REDACTED_AGE]');
    }

    // Returns a shallow copy of Body with all free-text fields passed through RedactPersonalData.
    static RedactRequestPayload(Body) {
        // Preserves structured chess fields (FEN, SAN, Mode) while redacting any user-supplied text fields.
        if (!Body || typeof Body !== 'object') {
            return Body;
        }
        const ExemptKeys = ['Mode', 'Fen', 'PlayedSan', 'BestMoveSan', 'BestLine', 'RefutationLine', 'CoachName', 'CoachTrait', 'Variant', 'PlayerSide', 'Classification'];
        const Clean = {};
        const Keys = Object.keys(Body);
        for (let Index = Zero; Index < Keys.length; Index += One) {
            const Key = Keys[Index];
            const Val = Body[Key];
            if (typeof Val === 'string' && !ExemptKeys.includes(Key)) {
                Clean[Key] = AiCoachClient.RedactPersonalData(Val);
            } else {
                Clean[Key] = Val;
            }
        }
        return Clean;
    }

    // Sends a POST request to /api/Coach (strictly gated by AI Coach opt-in, PII-redacted, zero prompt logging).
    async PostCoachRequest(Body) {
        // Blocks all external AI requests unless the user explicitly opted in, redacts PII, and exits gracefully offline.
        if (typeof ValexIsAiCoachOptedIn === 'function' && !ValexIsAiCoachOptedIn()) {
            return '';
        }
        if (typeof fetch !== 'function' || typeof window === 'undefined' || !window.location) {
            return '';
        }
        const Proto = window.location.protocol;
        if (Proto !== 'http:' && Proto !== 'https:') {
            return '';
        }
        const SafeBody = AiCoachClient.RedactRequestPayload(Body);
        const Controller = typeof AbortController === 'function' ? new AbortController() : null;
        const TimeoutId = Controller ? setTimeout(() => Controller.abort(), AiCoachRequestTimeoutMs) : null;
        try {
            const FetchOpts = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(SafeBody)
            };
            if (Controller) {
                FetchOpts.signal = Controller.signal;
            }
            const Response = await fetch(AiCoachApiPath, FetchOpts);
            if (!Response.ok) {
                return '';
            }
            const Data = await Response.json();
            return (Data && Data.Ok && typeof Data.Text === 'string') ? Data.Text.trim() : '';
        } catch (Error) {
            return '';
        } finally {
            if (TimeoutId !== null) {
                clearTimeout(TimeoutId);
            }
        }
    }

    // Stores a cached coach reply with bounded FIFO eviction.
    StoreCache(Key, Value) {
        // Saves the reply and evicts the oldest key if the cache exceeds AiCoachMaxCacheEntries.
        if (!this.Cache[Key]) {
            this.CacheKeys.push(Key);
        }
        this.Cache[Key] = Value;
        if (this.CacheKeys.length > AiCoachMaxCacheEntries) {
            const Oldest = this.CacheKeys.shift();
            delete this.Cache[Oldest];
        }
    }
}
