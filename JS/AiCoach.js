// Defines client endpoint and cache limit for the OpenRouter AI Coach proxy.
const AiCoachApiPath = '/api/Coach';
const AiCoachMaxCacheEntries = 95;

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

    // Sends a POST request to /api/Coach and returns the reply string or empty string on fallback.
    async PostCoachRequest(Body) {
        // Exits gracefully in offline or non-HTTP environments.
        if (typeof fetch !== 'function' || typeof window === 'undefined' || !window.location) {
            return '';
        }
        const Proto = window.location.protocol;
        if (Proto !== 'http:' && Proto !== 'https:') {
            return '';
        }
        try {
            const Response = await fetch(AiCoachApiPath, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Body)
            });
            if (!Response.ok) {
                return '';
            }
            const Data = await Response.json();
            return (Data && Data.Ok && typeof Data.Text === 'string') ? Data.Text.trim() : '';
        } catch (Error) {
            return '';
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
