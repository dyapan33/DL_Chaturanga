// Defines OpenRouter endpoint and request safety limits.
const OpenRouterEndpoint = 'https://openrouter.ai/api/v1/chat/completions';
const MaxQuestionChars = 350;
const MaxCoachTokens = 210;
const MaxLessonGenTokens = 550;
const CoachTemperature = 0.45;
const HttpOk = 200;
const HttpBadRequest = 400;
const HttpMethodNotAllowed = 405;
const HttpServiceUnavailable = 503;

// Builds the strict chess-grounded system prompt so the coach never hallucinates illegal moves.
function BuildSystemPrompt(CoachName, CoachTrait) {
    // Instructs the AI to speak as an engaging human chess coach grounded in verified engine facts.
    const Name = String(CoachName || 'Valex Coach').slice(0, 50);
    const Trait = String(CoachTrait || 'Tactical').slice(0, 30);
    return `You are ${Name}, a ${Trait} grandmaster chess coach inside Valex Chess. `
        + 'Format your coaching replies in clean Markdown (use **bold** for key concepts and ideas, and crisp paragraphs or bullet points). '
        + 'NEVER use chess algebraic notation (never write Nf3, Bxh7+, Qxd8#, O-O, Rxe8, cxd4, e4, etc.). '
        + 'Instead, ALWAYS describe every move in clear, natural English that anyone can follow — for example, "move your knight to f3", "capture on h7 with your bishop with check", "castle kingside", "push your center pawn to e4", or "capture on d4 with your c-pawn". '
        + 'Explain chess ideas vividly, clearly, and concisely in 2 to 3 punchy sentences. '
        + 'Teach practical chess thinking habits and mental tricks (backwards thinking from the target/checkmate, asking "what does my opponent want?", escaping forks via counter-checks or pins, spotting counter-attacks/zwischenzugs, and scanning checks-captures-attacks first) — never sound robotic or repeat raw numbers mechanically. '
        + 'CRITICAL RULES: Only reference moves, lines, and evaluations explicitly provided in the engine facts below — never invent unverified moves. Never mention any underlying AI model, engine brand, or third-party provider name.';
}

// Builds the user prompt from validated Stockfish review or lesson context.
function BuildUserPrompt(Body) {
    // Formats structured Stockfish facts based on the requested coaching mode.
    const Mode = String(Body.Mode || 'review_move');
    const HistoryBlock = Body.PlayerHistoryDigest
        ? `\nStudent's recent games & habits (last 10 games):\n${String(Body.PlayerHistoryDigest).slice(0, 950)}\n`
        : '';
    if (Mode === 'name_game') {
        return `Create a short, memorable, dramatic title (3 to 5 words max) for this finished chess game.\n`
            + `Opponent: ${Body.Opponent || 'Opponent'}\n`
            + `Player side: ${Body.PlayerSide || 'White'}\n`
            + `Opening: ${Body.Opening || 'Standard'}\n`
            + `Result: ${Body.Result || ''}\n`
            + `Total moves: ${Body.Moves || 0}\n`
            + `Variant: ${Body.Variant || 'standard'}\n`
            + 'Return ONLY the plain 3-to-5 word title text (no quotes, no punctuation at the end, no chess notation, no markdown). Example: The Italian Back-Rank Ambush';
    }
    if (Mode === 'search_games') {
        const Query = String(Body.Query || '').trim().slice(0, MaxQuestionChars);
        const Catalog = String(Body.GamesCatalog || '').slice(0, 6500);
        return `Match the user's chess game search query against their saved games list.\n`
            + `Query: "${Query}"\n`
            + `Saved Games:\n${Catalog}\n`
            + 'Return ONLY a valid raw JSON array of matching game Id strings ordered by best match (no markdown fences, no explanation, e.g. ["Game_1","Game_2"] or []). '
            + 'Understand natural filters like opponent name, opening, win/loss/draw, color (white/black), checkmate/resign/timeout, shortest/longest games, variants, or bot/multiplayer/sandbox mode.';
    }
    if (Mode === 'evaluate_drill') {
        return `Evaluate whether the student has achieved their Mastery Drill goal.\n`
            + `Lesson: ${Body.LessonTitle || ''}\n`
            + `Drill Goal: "${Body.DrillGoal || ''}"\n`
            + `Moves played in drill: ${Body.PlayedMovesSan || 'None'}\n`
            + `Current FEN: ${Body.Fen || ''}\n`
            + `Engine evaluation for student (centipawns): ${Body.StudentCp || 0}\n`
            + `Minimum moves expected: ${Body.TargetMoves || 3}\n`
            + 'Return ONLY valid raw JSON (no markdown fences): {"Achieved":true|false,"Feedback":"1 crisp coaching sentence in Markdown"}. '
            + 'Set Achieved to true as soon as the student has clearly fulfilled the Drill Goal with solid moves (do not force a full game to checkmate unless the goal explicitly asks for checkmate).';
    }
    if (Mode === 'review_to_lesson') {
        return `A student just finished a Game Review. Build a targeted lesson fixing their key mistake and teaching the exact mental trick they need to remember.\n`
            + `Key Mistake Position FEN: ${Body.Fen || ''}\n`
            + `Move played by student: ${Body.PlayedSan || ''} (${Body.Classification || ''})\n`
            + `Engine Verified Best Move (SAN): ${Body.BestMoveSan || ''}\n`
            + `Engine Verified Best Line: ${Body.BestLine || ''}\n`
            + `Opponent Threat / Refutation: ${Body.RefutationLine || 'N/A'}\n`
            + `Game Review Mistake Summary: ${Body.MistakeSummary || ''}\n`
            + `${HistoryBlock}`
            + 'Return ONLY valid raw JSON (no markdown code fences around the JSON, no extra text; clean inline Markdown like **bold** inside string values is encouraged) with this exact schema:\n'
            + '{"Title":"short punchy title","Category":"Opening|Tactics|Traps|Escapes|Predict Opponent|Checkmate|Strategy","Summary":"1 sentence overview tied to their game","MentalTrick":"1 crisp reusable mental trick (e.g. backwards thinking, asking what the opponent wants, escaping forks with a counter-check, or finding a counter-attack)","Slides":[{"Title":"1. What Happened In Your Game","Narration":"2-3 vivid coaching sentences in Markdown explaining the mistake and the mental trick"},{"Title":"2. The Winning Idea","Narration":"2-3 vivid sentences in Markdown walking through the best idea"},{"Title":"3. Mental Checklist","Narration":"2 sentences in Markdown drilling the mental trick before they play"}],"StepPrompt":"engaging prompt asking the student to find the idea using the mental trick without naming the exact move","CoachNote":"2 sentences in Markdown praising why the move works and reinforcing the mental trick","DrillGoal":"1 sentence mastery goal against the coach"}';
    }
    if (Mode === 'generate_lesson') {
        const TopicReq = String(Body.RequestedTopic || 'Player Weaknesses').trim().slice(0, 95);
        return `Create a deeply engaging, original chess lesson JSON for this student.\n`
            + `Requested topic: "${TopicReq}"\n`
            + `Verified Position FEN: ${Body.Fen || ''}\n`
            + `Engine Verified Best Move (SAN): ${Body.BestMoveSan || ''}\n`
            + `Engine Verified Best Line: ${Body.BestLine || ''}\n`
            + `${HistoryBlock}`
            + 'Return ONLY valid raw JSON (no markdown code fences around the JSON, no extra text; clean inline Markdown like **bold** inside string values is encouraged) with this exact schema:\n'
            + '{"Title":"short punchy title","Category":"Opening|Tactics|Traps|Escapes|Predict Opponent|Checkmate","Summary":"1 sentence overview","Slides":[{"Title":"1. Why This Matters","Narration":"2-3 vivid coaching sentences in Markdown"},{"Title":"2. The Hidden Idea","Narration":"2-3 vivid coaching sentences in Markdown explaining the tactical/positional motif"},{"Title":"3. Your Game Plan","Narration":"2 sentences in Markdown preparing the student to play"}],"StepPrompt":"engaging prompt asking the student to find the idea without naming the exact move","CoachNote":"2 sentences in Markdown praising why the move works","DrillGoal":"1 sentence mastery goal against the coach"}';
    }
    if (Mode === 'adapt_lesson') {
        const TricksBlock = Body.MentalTricksDigest
            ? `\nMental tricks from recent Game Reviews to reinforce:\n${String(Body.MentalTricksDigest).slice(0, 450)}\n`
            : '';
        return `Lesson: ${Body.LessonTitle || ''} (${Body.Topic || ''})\n`
            + `Current lesson summary: ${Body.ContextNote || ''}\n`
            + `Current board FEN: ${Body.Fen || ''}\n`
            + `${HistoryBlock}${TricksBlock}`
            + 'Rewrite this lesson intro in clean Markdown (2 to 3 vivid, personalized sentences) tailored directly to how this student actually plays in their past 10 games and reinforce any relevant mental trick from their recent Game Reviews. Make them excited to master this concept.';
    }
    if (Mode === 'idea_hint') {
        return `Current position FEN: ${Body.Fen || ''}\n`
            + `Secret verified best move: ${Body.BestMoveSan || ''}\n`
            + `Secret verified line: ${Body.BestLine || ''}\n`
            + `Lesson/goal context: ${Body.ContextNote || ''}\n`
            + `${HistoryBlock}`
            + 'CRITICAL RULE: NEVER name the exact move, piece destination square, or algebraic notation (do NOT say Nf3, Rxe8, e4, etc.). '
            + 'Instead, give a sharp 1-to-2 sentence conceptual IDEA hint in clean Markdown that nudges the student to discover the move themselves — for example: "**Look at that knight** — it is the only defender stopping checkmate. Can you remove or deflect it?"';
    }
    if (Mode === 'ask_why') {
        const Question = String(Body.Question || '').trim().slice(0, MaxQuestionChars);
        return `Position FEN: ${Body.Fen || ''}\n`
            + `Move played: ${Body.PlayedSan || ''} (${Body.Classification || ''})\n`
            + `Eval shift: ${Body.EvalBefore || ''} -> ${Body.EvalAfter || ''}\n`
            + `Engine best line: ${Body.BestLine || Body.BestMoveSan || 'N/A'}\n`
            + `Engine threat/refutation: ${Body.RefutationLine || 'N/A'}\n`
            + `${HistoryBlock}`
            + `Student question: "${Question}"\n`
            + 'Answer the student directly, clearly, and encouragingly in clean Markdown using the verified lines above.';
    }
    if (Mode === 'lesson_coach') {
        const StudentQ = String(Body.Question || '').trim().slice(0, MaxQuestionChars);
        if (StudentQ) {
            return `Lesson: ${Body.LessonTitle || ''} (${Body.Topic || ''})\n`
                + `Position FEN: ${Body.Fen || ''}\n`
                + `Key move(s): ${Body.ExpectedSan || 'N/A'}\n`
                + `Lesson context: ${Body.ContextNote || ''}\n`
                + `${HistoryBlock}`
                + `Student question: "${StudentQ}"\n`
                + 'Answer the student like an engaging human chess coach in clean Markdown (2 to 3 crisp, encouraging sentences).';
        }
        return `Lesson: ${Body.LessonTitle || ''} (${Body.Topic || ''})\n`
            + `Position FEN: ${Body.Fen || ''}\n`
            + `Student move: ${Body.PlayedSan || ''}\n`
            + `Expected move(s): ${Body.ExpectedSan || ''}\n`
            + `Punishment/context: ${Body.ContextNote || ''}\n`
            + `${HistoryBlock}`
            + 'Give a vivid, memorable 2-sentence coaching tip in clean Markdown explaining WHY this concept works or why the wrong move fails.';
    }
    return `Position FEN: ${Body.Fen || ''}\n`
        + `Actor: ${Body.ActorLabel || 'Player'}\n`
        + `Move played: ${Body.PlayedSan || ''} (${Body.Classification || ''})\n`
        + `Eval shift: ${Body.EvalBefore || ''} -> ${Body.EvalAfter || ''}\n`
        + `Engine best move & line: ${Body.BestLine || Body.BestMoveSan || 'N/A'}\n`
        + `Opponent threat/refutation: ${Body.RefutationLine || 'N/A'}\n`
        + `Local motif summary: ${Body.LocalSummary || ''}\n`
        + `${HistoryBlock}`
        + 'Respond in clean Markdown: give an insightful, human 2-sentence breakdown of WHY this move succeeded or failed, followed by a crisp **Mental Trick:** line teaching a practical thinking habit (such as backwards thinking from the target, asking what the opponent wants to do next, escaping forks via counter-checks/pins, or finding a counter-attack instead of passively retreating).';
}

// Handles POST /api/Coach requests securely using Vercel's OPENROUTER_API_KEY environment variable.
module.exports = async function Handler(Req, Res) {
    // Rejects non-POST requests cleanly.
    if (Req.method !== 'POST') {
        Res.status(HttpMethodNotAllowed).json({ Ok: false, Text: 'Method not allowed.' });
        return;
    }

    // Reads the API key and model strictly from server-side Vercel Environment Variables.
    const ApiKey = process.env.OPENROUTER_API_KEY || '';
    const ModelId = process.env.DEFAULT_MODEL || '';
    if (!ApiKey || !ModelId) {
        Res.status(HttpServiceUnavailable).json({ Ok: false, Text: '' });
        return;
    }
    const Body = (Req.body && typeof Req.body === 'object') ? Req.body : null;
    if (!Body) {
        Res.status(HttpBadRequest).json({ Ok: false, Text: 'Invalid request body.' });
        return;
    }

    // Forwards the engine-grounded prompt to OpenRouter using DEFAULT_MODEL.
    const ModeName = String(Body.Mode || '');
    const TokenLimit = (ModeName === 'generate_lesson' || ModeName === 'review_to_lesson')
        ? MaxLessonGenTokens
        : MaxCoachTokens;
    let SystemContent = BuildSystemPrompt(Body.CoachName, Body.CoachTrait);
    if (ModeName === 'name_game') {
        SystemContent = 'You are a concise chess game archivist. Return ONLY a short, memorable 3-to-5 word plain-text title with no quotes, no markdown, no chess notation, and no trailing punctuation.';
    } else if (ModeName === 'search_games') {
        SystemContent = 'You are a precise chess archive search matcher. Return ONLY a valid raw JSON array of matching game Id strings with no markdown fences or extra text.';
    }
    const Payload = {
        model: ModelId,
        temperature: CoachTemperature,
        max_tokens: TokenLimit,
        messages: [
            { role: 'system', content: SystemContent },
            { role: 'user', content: BuildUserPrompt(Body) }
        ]
    };
    try {
        const Upstream = await fetch(OpenRouterEndpoint, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${ApiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'https://valexchess.vercel.app',
                'X-Title': 'Valex Chess Coach'
            },
            body: JSON.stringify(Payload)
        });
        if (!Upstream.ok) {
            Res.status(HttpOk).json({ Ok: false, Text: '' });
            return;
        }
        const Data = await Upstream.json();
        const Choice = Data && Array.isArray(Data.choices) && Data.choices.length > 0 ? Data.choices[0] : null;
        const ReplyText = Choice && Choice.message && typeof Choice.message.content === 'string'
            ? Choice.message.content.trim()
            : '';
        Res.status(HttpOk).json({ Ok: Boolean(ReplyText), Text: ReplyText });
    } catch (Error) {
        Res.status(HttpOk).json({ Ok: false, Text: '' });
    }
};
