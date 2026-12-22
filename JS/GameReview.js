// Defines evaluation, accuracy, and move classification constants for Game Reviews.
const ReviewFullPercent = 100;
const ReviewHalfPercent = 50;
const ReviewEvalClampCp = 1500;
const ReviewWinCurveScale = 0.00368209;
const ReviewAccuracyScale = 103.17;
const ReviewAccuracyDecay = 0.0435;
const ReviewAccuracyOffset = 3.17;
const ReviewBookMaxPly = 10;
const ReviewBookMaxDrop = 5;
const ReviewBestMaxDrop = 1.5;
const ReviewGoodMaxDrop = 5;
const ReviewInaccuracyMaxDrop = 10;
const ReviewMistakeMaxDrop = 19;
const ReviewBrilliantMinSacCp = 190;
const ReviewBrilliantMaxDrop = 3;
const ReviewBrilliantMinWin = 45;
const ReviewGreatMinWin = 55;
const ReviewGreatMaxBeforeWin = 65;
const ReviewMissMinBeforeWin = 65;
const ReviewMissMinAfterWin = 45;
const ReviewCpPerPawn = 100;
const ReviewDecimalScale = 10;
const ReviewMateCpMagnitude = 9500;
const ReviewMinEvalBarPercent = 5;
const ReviewMaxEvalBarPercent = 95;
const ReviewStepYieldMs = 15;
const GameReviewGuidanceNote = 'Automated coaching guidance only — evaluations and explanations may be inaccurate and are not professional advice or a definitive ruling.';
const ReviewPvMaxPlies = 3;
const ReviewOpeningMaxPly = 15;
const ReviewMiddlegameMaxPly = 49;
const ReviewCenterSquares = ['d4', 'e4', 'd5', 'e5'];
const ReviewPieceNames = {
    P: 'pawn',
    N: 'knight',
    B: 'bishop',
    R: 'rook',
    Q: 'queen',
    K: 'king'
};
const ReviewClassMeta = {
    book: { Key: 'book', Label: 'Book', Symbol: 'B', Short: 'Book' },
    brilliant: { Key: 'brilliant', Label: 'Brilliant', Symbol: '!!', Short: 'Brilliant' },
    great: { Key: 'great', Label: 'Great', Symbol: '!', Short: 'Great' },
    best: { Key: 'best', Label: 'Best', Symbol: '★', Short: 'Best' },
    good: { Key: 'good', Label: 'Good', Symbol: '✓', Short: 'Good' },
    inaccuracy: { Key: 'inaccuracy', Label: 'Inaccuracy', Symbol: '?!', Short: 'Inaccuracy' },
    mistake: { Key: 'mistake', Label: 'Mistake', Symbol: '?', Short: 'Mistake' },
    miss: { Key: 'miss', Label: 'Miss', Symbol: '×', Short: 'Miss' },
    blunder: { Key: 'blunder', Label: 'Blunder', Symbol: '??', Short: 'Blunder' }
};

// Runs a full-game Stockfish analysis pass to compute accuracy, evals, badges, and coach notes.
class GameReviewEngine {
    Initialize() {
        // Initializes active scan cancellation tracking.
        this.ActiveRunId = Zero;
        this.IsAnalyzing = false;
    }

    // Cancels any in-progress Stockfish game review pass.
    Cancel() {
        // Increments ActiveRunId so pending asynchronous callbacks exit cleanly.
        this.ActiveRunId += One;
        this.IsAnalyzing = false;
    }

    // Converts a White-perspective centipawn score into White's expected Win% (0 to 100).
    ComputeWinPercent(WhiteCp) {
        // Applies a logistic win-probability curve clamped to sensible evaluation bounds.
        const Clamped = Math.max(-ReviewEvalClampCp, Math.min(ReviewEvalClampCp, WhiteCp || Zero));
        const ExpTerm = Math.exp(-ReviewWinCurveScale * Clamped);
        const Logistic = (One + One) / (One + ExpTerm) - One;
        return ReviewHalfPercent + ReviewHalfPercent * Logistic;
    }

    // Converts a per-move Win% drop into a 0 to 100 move accuracy score.
    ComputeMoveAccuracy(WinDrop) {
        // Applies an exponential accuracy curve matching standard chess review scoring.
        const SafeDrop = Math.max(Zero, WinDrop);
        const Raw = ReviewAccuracyScale * Math.exp(-ReviewAccuracyDecay * SafeDrop) - ReviewAccuracyOffset;
        return Math.max(Zero, Math.min(ReviewFullPercent, Raw));
    }

    // Formats a White-perspective evaluation into a compact label (+1.4, -0.8, +M3, 0.0).
    FormatEvalLabel(WhiteCp, WhiteMatePlies) {
        // Formats forced mate counts first, then centipawns in pawn units.
        if (WhiteMatePlies !== null && WhiteMatePlies !== undefined && WhiteMatePlies !== Zero) {
            const Sign = WhiteMatePlies > Zero ? '+' : '-';
            return `${Sign}M${Math.abs(WhiteMatePlies)}`;
        }
        const Pawns = Math.round(((WhiteCp || Zero) / ReviewCpPerPawn) * ReviewDecimalScale) / ReviewDecimalScale;
        if (Pawns === Zero) {
            return '0.0';
        }
        const Prefix = Pawns > Zero ? '+' : '';
        return `${Prefix}${Pawns.toFixed(One)}`;
    }

    // Computes the White fill percentage (5 to 95) for the vertical live eval bar.
    ComputeEvalBarPercent(WhiteCp, WhiteMatePlies) {
        // Pins forced mates to the bar extremes and maps centipawns via Win%.
        if (WhiteMatePlies !== null && WhiteMatePlies !== undefined && WhiteMatePlies !== Zero) {
            return WhiteMatePlies > Zero ? ReviewFullPercent : Zero;
        }
        const WinPct = this.ComputeWinPercent(WhiteCp);
        return Math.max(ReviewMinEvalBarPercent, Math.min(ReviewMaxEvalBarPercent, WinPct));
    }

    // Reads whether it is White's turn from a FEN string.
    IsWhiteTurnFromFen(FenString) {
        // Checks the second space-delimited FEN field for 'w'.
        if (!FenString || typeof FenString !== 'string') {
            return true;
        }
        const Parts = FenString.split(' ');
        return Parts.length > One ? Parts[One] === 'w' : true;
    }

    // Computes total material in centipawns for White minus Black from a FEN string.
    ComputeFenMaterialBalance(FenString) {
        // Sums standard piece values from the FEN placement field.
        if (!FenString || typeof FenString !== 'string') {
            return Zero;
        }
        const Placement = FenString.split(' ')[Zero] || '';
        let Balance = Zero;
        for (let Index = Zero; Index < Placement.length; Index += One) {
            const Char = Placement[Index];
            const Upper = Char.toUpperCase();
            if (Upper === 'K' || !PieceMaterialMap[Upper]) {
                continue;
            }
            const Value = PieceMaterialMap[Upper];
            Balance += (Char === Upper) ? Value : -Value;
        }
        return Balance;
    }

    // Converts a UCI move on a given FEN into clean SAN notation using a scratch ChessGame.
    UciToSan(FenString, UciMove) {
        // Validates inputs and formats the legal move on a temporary game instance.
        if (!FenString || !UciMove || UciMove.length < Four) {
            return UciMove || '';
        }
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(FenString)) {
            return UciMove;
        }
        const Legal = Scratch.GenerateLegalMoves(Scratch.WhiteTurn);
        if (!Legal.includes(UciMove)) {
            return UciMove;
        }
        return Scratch.FormatMoveAsSan(UciMove) || UciMove;
    }

    // Converts up to MaxPlies UCI PV moves from FenString into a readable SAN continuation.
    PvToSanLine(FenString, PvMoves, MaxPlies) {
        // Plays each PV move sequentially on a scratch board to collect SAN tokens.
        if (!FenString || !Array.isArray(PvMoves) || PvMoves.length === Zero) {
            return '';
        }
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(FenString)) {
            return '';
        }
        const Limit = Math.min(MaxPlies || ReviewPvMaxPlies, PvMoves.length);
        const Tokens = [];
        for (let Index = Zero; Index < Limit; Index += One) {
            const MoveUci = PvMoves[Index];
            if (!MoveUci || MoveUci.length < Four) {
                break;
            }
            const Legal = Scratch.GenerateLegalMoves(Scratch.WhiteTurn);
            if (!Legal.includes(MoveUci)) {
                break;
            }
            const San = Scratch.FormatMoveAsSan(MoveUci);
            if (!Scratch.PlayerMove(MoveUci)) {
                break;
            }
            Tokens.push(San || MoveUci);
        }
        return Tokens.join(' → ');
    }

    // Reads the piece name at a square in a FEN string.
    GetPieceNameAtSquare(FenString, SquareName) {
        // Loads the FEN into a scratch game and looks up the piece at SquareName.
        if (!FenString || !SquareName || SquareName.length < Two) {
            return '';
        }
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(FenString)) {
            return '';
        }
        const Col = FileLetters.indexOf(SquareName[Zero]);
        const Row = Eight - Number(SquareName[One]);
        if (!Scratch.IsInsideBoard(Row, Col)) {
            return '';
        }
        const Piece = Scratch.Board[Row][Col];
        if (!Piece) {
            return '';
        }
        return ReviewPieceNames[Piece.toUpperCase()] || '';
    }

    // Evaluates a single frame via Stockfish and normalizes the score to White's perspective.
    EvaluateFrameAsync(Frame, BotEngine, OnDone) {
        // Handles terminal checkmate and stalemate frames without querying Stockfish.
        const Fen = Frame && Frame.Fen ? Frame.Fen : '';
        const WhiteToMove = this.IsWhiteTurnFromFen(Fen);
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(Fen)) {
            OnDone({
                WhiteCp: Zero,
                WhiteMatePlies: null,
                WinPercent: ReviewHalfPercent,
                BestMoveUci: '',
                BestMoveSan: '',
                PvMoves: []
            });
            return;
        }
        const LegalMoves = Scratch.GenerateLegalMoves(Scratch.WhiteTurn);
        if (LegalMoves.length === Zero) {
            const InCheck = Scratch.IsKingInCheck(Scratch.Board, Scratch.WhiteTurn);
            const WhiteCp = InCheck ? (WhiteToMove ? -ReviewMateCpMagnitude : ReviewMateCpMagnitude) : Zero;
            const WhiteMate = InCheck ? (WhiteToMove ? -One : One) : null;
            OnDone({
                WhiteCp: WhiteCp,
                WhiteMatePlies: WhiteMate,
                WinPercent: InCheck ? (WhiteToMove ? Zero : ReviewFullPercent) : ReviewHalfPercent,
                BestMoveUci: '',
                BestMoveSan: '',
                PvMoves: []
            });
            return;
        }

        // Queries Stockfish at review depth and normalizes the score to White's perspective.
        BotEngine.AnalyzePositionAsync(Fen, (Analysis) => {
            if (!Analysis) {
                OnDone({
                    WhiteCp: Zero,
                    WhiteMatePlies: null,
                    WinPercent: ReviewHalfPercent,
                    BestMoveUci: '',
                    BestMoveSan: '',
                    PvMoves: []
                });
                return;
            }
            const Sign = WhiteToMove ? One : -One;
            const WhiteCp = (Analysis.ScoreCp || Zero) * Sign;
            const WhiteMate = (Analysis.MatePlies !== null && Analysis.MatePlies !== undefined)
                ? Analysis.MatePlies * Sign
                : null;
            const BestUci = Analysis.BestMove || '';
            const BestSan = BestUci ? this.UciToSan(Fen, BestUci) : '';
            OnDone({
                WhiteCp: WhiteCp,
                WhiteMatePlies: WhiteMate,
                WinPercent: this.ComputeWinPercent(WhiteCp),
                BestMoveUci: BestUci,
                BestMoveSan: BestSan,
                PvMoves: Analysis.PvMoves || []
            });
        }, ReviewAnalysisDepth, ReviewAnalysisTimeMs);
    }

    // Classifies a played move from Win% drop, material sacrifice, opening book, and engine best move.
    ClassifyMove(Params) {
        // Classifies checkmate delivery as Best immediately.
        if (Params.IsCheckmate) {
            return ReviewClassMeta.best;
        }
        if (Params.IsBookMove && Params.WinDrop <= ReviewBookMaxDrop) {
            return ReviewClassMeta.book;
        }
        if (Params.IsSacrifice && Params.WinDrop <= ReviewBrilliantMaxDrop && Params.WinAfter >= ReviewBrilliantMinWin) {
            return ReviewClassMeta.brilliant;
        }
        if (Params.MatchesBest && Params.WinAfter >= ReviewGreatMinWin && Params.WinBefore <= ReviewGreatMaxBeforeWin && !Params.IsBookMove) {
            return ReviewClassMeta.great;
        }
        if (Params.MatchesBest || Params.WinDrop <= ReviewBestMaxDrop) {
            return ReviewClassMeta.best;
        }
        if (Params.WinDrop <= ReviewGoodMaxDrop) {
            return ReviewClassMeta.good;
        }
        if (Params.WinDrop <= ReviewInaccuracyMaxDrop) {
            return ReviewClassMeta.inaccuracy;
        }
        if (Params.WinDrop <= ReviewMistakeMaxDrop) {
            return ReviewClassMeta.mistake;
        }
        if (Params.WinBefore >= ReviewMissMinBeforeWin && Params.WinAfter >= ReviewMissMinAfterWin) {
            return ReviewClassMeta.miss;
        }
        return ReviewClassMeta.blunder;
    }

    // Describes what a recommended best move tactically or positionally accomplishes.
    DescribeBestMovePurpose(BeforeFen, BestUci, BestSan) {
        // Checks captures, checks, castling, promotions, center control, and piece development.
        if (!BestUci || BestUci.length < Four || !BestSan) {
            return '';
        }
        const TargetSq = BestUci.slice(Two, Four);
        if (BestSan.includes('#')) {
            return 'delivering checkmate';
        }
        if (BestSan.startsWith('O-O')) {
            return 'getting the king to safety and connecting the rooks';
        }
        if (BestSan.includes('=')) {
            return 'promoting the pawn';
        }
        if (BestSan.includes('x')) {
            const CapturedName = this.GetPieceNameAtSquare(BeforeFen, TargetSq);
            return CapturedName ? `capturing the ${CapturedName} on ${TargetSq}` : `winning material on ${TargetSq}`;
        }
        if (BestSan.includes('+')) {
            return 'forcing the king to respond with check';
        }
        if (ReviewCenterSquares.includes(TargetSq)) {
            return `fighting for central control on ${TargetSq}`;
        }
        const MovingName = this.GetPieceNameAtSquare(BeforeFen, BestUci.slice(Zero, Two));
        if (MovingName === 'knight' || MovingName === 'bishop') {
            return `activating the ${MovingName} to ${TargetSq}`;
        }
        if (MovingName === 'rook' || MovingName === 'queen') {
            return `bringing the ${MovingName} into the fight on ${TargetSq}`;
        }
        return `improving piece coordination on ${TargetSq}`;
    }

    // Builds perspective-correct pronouns and actor names for the player vs opponent.
    BuildActorContext(MoverIsWhite, PlayerIsWhite, IsSandbox, OpponentShortName) {
        // Uses side names in Sandbox, 'You' for the player, and OpponentShortName for the opponent.
        const SideName = MoverIsWhite ? 'White' : 'Black';
        const OtherSide = MoverIsWhite ? 'Black' : 'White';
        if (IsSandbox) {
            return {
                MoverIsPlayer: false,
                Subject: SideName,
                Possessive: `${SideName}'s`,
                Opponent: OtherSide,
                HeaderLabel: SideName,
                IsThirdPerson: true
            };
        }
        const MoverIsPlayer = MoverIsWhite === PlayerIsWhite;
        if (MoverIsPlayer) {
            return {
                MoverIsPlayer: true,
                Subject: 'You',
                Possessive: 'your',
                Opponent: OpponentShortName || OtherSide,
                HeaderLabel: `You (${SideName})`,
                IsThirdPerson: false
            };
        }
        const OppName = OpponentShortName || SideName;
        return {
            MoverIsPlayer: false,
            Subject: OppName,
            Possessive: 'their',
            Opponent: 'you',
            HeaderLabel: `${OppName} (${SideName})`,
            IsThirdPerson: true
        };
    }

    // Converts a single SAN move token (e.g. Nf3, Bxh7+, O-O, cxd4, b8=Q#) into plain English.
    static DescribeSanMove(SanText) {
        // Translates castling, piece moves, captures, promotions, checks, and checkmates into natural phrasing.
        const Raw = String(SanText || '').replace(/[`!?]+/g, '').trim();
        if (!Raw) {
            return 'that move';
        }
        const PieceNames = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' };
        const Suffix = Raw.includes('#') ? ' for checkmate' : (Raw.includes('+') ? ' with check' : '');
        const Core = Raw.replace(/[+#]+/g, '');
        if (Core === 'O-O-O' || Core === '0-0-0') {
            return `castle queenside${Suffix}`;
        }
        if (Core === 'O-O' || Core === '0-0') {
            return `castle kingside${Suffix}`;
        }
        const PromoMatch = Core.match(/^([a-h])?(x?)([a-h][1-8])=([QRBN])$/);
        if (PromoMatch) {
            const PromoPiece = PieceNames[PromoMatch[Four]] || 'queen';
            const FromFile = PromoMatch[One] ? `${PromoMatch[One]}-pawn` : 'pawn';
            const Action = PromoMatch[Two] === 'x' ? 'captures and promotes' : 'promotes';
            return `${FromFile} ${Action} to a ${PromoPiece} on ${PromoMatch[Three]}${Suffix}`;
        }
        const PieceMatch = Core.match(/^([KQRBN])([a-h1-8]?)(x?)([a-h][1-8])$/);
        if (PieceMatch) {
            const Name = PieceNames[PieceMatch[One]] || 'piece';
            const Verb = PieceMatch[Three] === 'x' ? 'captures on' : 'to';
            return `${Name} ${Verb} ${PieceMatch[Four]}${Suffix}`;
        }
        const PawnCapMatch = Core.match(/^([a-h])x([a-h][1-8])$/);
        if (PawnCapMatch) {
            return `${PawnCapMatch[One]}-pawn captures on ${PawnCapMatch[Two]}${Suffix}`;
        }
        const PawnPushMatch = Core.match(/^([a-h][1-8])$/);
        if (PawnPushMatch) {
            return `pawn to ${PawnPushMatch[One]}${Suffix}`;
        }
        return Raw;
    }

    // Replaces chess algebraic notation inside prose/Markdown with easy-to-follow plain English descriptions.
    static HumanizeChessText(RawText) {
        // Converts castling, piece moves, pawn captures, promotions, and backticked moves cleanly.
        let Out = String(RawText || '');
        if (!Out) {
            return '';
        }
        Out = Out.replace(/`([^`]+)`/g, (Full, Inner) => {
            const Clean = Inner.trim();
            if (/^(O-O-O|O-O|[KQRBN][a-h1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8]|[a-h][1-8]=[QRBN])[+#!?]*$/.test(Clean)) {
                return `**${GameReviewEngine.DescribeSanMove(Clean)}**`;
            }
            if (/^[a-h][1-8][+#!?]*$/.test(Clean)) {
                return Clean.replace(/[+#!?]+/g, '');
            }
            return Full;
        });
        Out = Out.replace(/\bO-O-O([+#!?]*)(?![A-Za-z0-9])/g, (M) => GameReviewEngine.DescribeSanMove(M));
        Out = Out.replace(/\bO-O([+#!?]*)(?![A-Za-z0-9])/g, (M) => GameReviewEngine.DescribeSanMove(M));
        Out = Out.replace(/\b([a-h]?x?[a-h][1-8]=[QRBN][+#!?]*)(?![A-Za-z0-9])/g, (M) => GameReviewEngine.DescribeSanMove(M));
        Out = Out.replace(/\b([KQRBN][a-h1-8]?x?[a-h][1-8][+#!?]*)(?![A-Za-z0-9])/g, (M) => GameReviewEngine.DescribeSanMove(M));
        Out = Out.replace(/\b([a-h]x[a-h][1-8][+#!?]*)(?![A-Za-z0-9])/g, (M) => GameReviewEngine.DescribeSanMove(M));
        return Out;
    }

    // Converts a PV array of UCI moves into a plain-English move sequence description.
    PvToPlainLine(StartFen, PvMoves, MaxPlies) {
        // Formats each PV move with DescribeSanMove joined by arrows.
        const SanStr = this.PvToSanLine(StartFen, PvMoves, MaxPlies);
        if (!SanStr) {
            return '';
        }
        return SanStr.split(/\s+/).map((Tok) => GameReviewEngine.DescribeSanMove(Tok)).join(' → ');
    }

    // Generates a detailed, perspective-aware coach explanation in plain English (no chess notation).
    BuildCoachExplanation(Params) {
        // Prepares actor pronouns, plain-English move descriptions, purpose, and tactical context.
        const Actor = Params.Actor;
        const PlayedRaw = Params.PlayedSan || Params.PlayedUci || 'That move';
        const Played = GameReviewEngine.DescribeSanMove(PlayedRaw);
        const PlayedCap = Played.charAt(Zero).toUpperCase() + Played.slice(One);
        const BestRaw = Params.BestMoveSan || '';
        const BestDesc = BestRaw ? GameReviewEngine.DescribeSanMove(BestRaw) : '';
        const RefutDesc = Params.RefutationSan ? GameReviewEngine.DescribeSanMove(Params.RefutationSan) : '';
        const ClassKey = Params.Classification.Key;
        const MateBefore = Params.MoverMateBefore;
        const MateAfter = Params.MoverMateAfter;
        const OppMateAfter = Params.OpponentMateAfter;
        const BestPurpose = Params.BestPurpose ? ` (${Params.BestPurpose})` : '';
        const Verb = (Plural, Singular) => (Actor.IsThirdPerson ? Singular : Plural);

        // Handles checkmate, opening book, brilliant, great, best, and good moves.
        if (PlayedRaw.includes('#')) {
            return Actor.MoverIsPlayer
                ? `${PlayedCap}! Clean, decisive finish.`
                : `${Actor.Subject} plays ${Played}, sealing the game.`;
        }
        if (ClassKey === 'book') {
            return Params.OpeningName
                ? `${PlayedCap} follows established theory in the ${Params.OpeningName}.`
                : `${PlayedCap} stays inside standard opening theory.`;
        }
        if (ClassKey === 'brilliant') {
            return `${Actor.Subject} ${Verb('find', 'finds')} a brilliant sacrifice with ${Played} — giving up material for a concrete tactical advantage.`;
        }
        if (ClassKey === 'great') {
            return `${PlayedCap} is a great find by ${Actor.MoverIsPlayer ? 'you' : Actor.Subject}, seizing the critical moment in a sharp position.`;
        }
        if (ClassKey === 'best') {
            if (PlayedRaw.startsWith('O-O')) {
                return `${PlayedCap} is the top move, tucking ${Actor.Possessive} king to safety and activating the rook.`;
            }
            if (PlayedRaw.includes('x')) {
                return `${PlayedCap} is the strongest capture, keeping full initiative and punishing loose pieces.`;
            }
            if (PlayedRaw.includes('+')) {
                return `${PlayedCap} is the best move, maintaining pressure with a forcing check.`;
            }
            return `${PlayedCap} is the strongest move here, keeping ${Actor.Possessive} position rock-solid.`;
        }
        if (ClassKey === 'good') {
            if (BestRaw && BestRaw !== PlayedRaw) {
                return `${PlayedCap} is solid, though ${BestDesc}${BestPurpose} kept slightly more pressure.`;
            }
            return `${PlayedCap} maintains a healthy, balanced position.`;
        }

        // Diagnoses mate swings, hanging pieces, missed captures, and concrete refutations in plain English.
        const BetterPart = (BestRaw && BestRaw !== PlayedRaw) ? ` Better was ${BestDesc}${BestPurpose}.` : '';
        const PunishNote = (!Actor.MoverIsPlayer && !Params.IsSandbox && RefutDesc)
            ? ` You could punish this with ${RefutDesc}.`
            : '';
        if (MateBefore > Zero && (MateAfter === null || MateAfter <= Zero)) {
            return `${Actor.Subject} ${Verb('miss', 'misses')} a forced checkmate in ${MateBefore} with ${Played}.${BetterPart} **Mental Trick:** Use backwards thinking — picture the enemy king's escape squares first, then work backwards to see which check or defender-removal seals the net.`;
        }
        if (OppMateAfter > Zero) {
            return `${PlayedCap} walks straight into a forced checkmate in ${OppMateAfter}!${BetterPart}${PunishNote} **Mental Trick:** Always ask "What does my opponent want to do next?" before locking in your move.`;
        }
        if (Params.HungPieceName && Params.HungPieceSquare) {
            const ReplyHint = RefutDesc ? ` to ${RefutDesc}` : '';
            return `${PlayedCap} leaves ${Actor.Possessive} ${Params.HungPieceName} on ${Params.HungPieceSquare} vulnerable${ReplyHint}.${BetterPart} **Mental Trick:** Before letting go of a piece, scan for undefended pieces, forks, and whether you have a counter-attack or escape check.`;
        }
        if (BestRaw && BestRaw.includes('x') && BestRaw !== PlayedRaw) {
            return `${Actor.Subject} ${Verb('overlook', 'overlooks')} a strong capture (${BestDesc}${BestPurpose}) by playing ${Played}.${PunishNote} **Mental Trick:** Run the Checks, Captures, Attacks checklist on every turn so free material and counter-attacks never slip past you.`;
        }
        if (ClassKey === 'miss') {
            return `${Actor.Subject} ${Verb('miss', 'misses')} a winning tactical chance with ${Played}.${BetterPart} **Mental Trick:** Use backwards thinking — ask what winning target you want to hit, then look for a forcing counter-attack or in-between move.`;
        }
        if (ClassKey === 'blunder') {
            return `${PlayedCap} is a major blunder that swings the game sharply.${BetterPart}${PunishNote} **Mental Trick:** Pause and ask "What is my opponent's sharpest reply?" — look for forks, pins, or a counter-attack before committing.`;
        }
        if (ClassKey === 'mistake') {
            return `${PlayedCap} is a mistake that hands over the initiative.${BetterPart}${PunishNote} **Mental Trick:** Instead of playing passively, check if you can counter-attack or stop your opponent's main idea first.`;
        }
        return `${PlayedCap} is a slight inaccuracy.${BetterPart} **Mental Trick:** Ask what your opponent wants next and compare one active counter-attacking move before deciding.`;
    }

    // Detects whether the opponent's best reply immediately captures one of the mover's pieces.
    DetectHungPiece(AfterFen, ReplyUci) {
        // Checks if the reply destination square holds a non-pawn piece in AfterFen.
        if (!AfterFen || !ReplyUci || ReplyUci.length < Four) {
            return null;
        }
        const TargetSq = ReplyUci.slice(Two, Four);
        const Name = this.GetPieceNameAtSquare(AfterFen, TargetSq);
        if (!Name || Name === 'pawn') {
            return null;
        }
        return { Name: Name, Square: TargetSq };
    }

    // Extracts a clean short opponent name for third-person coach commentary.
    ResolveOpponentShortName(GameRecord) {
        // Strips Elo parentheticals from bot labels or falls back to side name.
        if (GameRecord && !GameRecord.IsMultiplayer && !GameRecord.IsSandbox && GameRecord.BotElo) {
            return GetBotName(GameRecord.BotElo);
        }
        if (GameRecord && GameRecord.OpponentLabel) {
            return String(GameRecord.OpponentLabel).replace(/\s*\([^)]*\)\s*/g, '').trim() || 'Opponent';
        }
        return 'Opponent';
    }

    // Runs the full Stockfish analysis pass over all recorded frames of a game.
    AnalyzeGame(GameRecord, OpeningDetectorInstance, BotEngine, CoachName, OnProgress, OnComplete) {
        // Cancels any previous scan and validates the game frames.
        this.Cancel();
        const RunId = this.ActiveRunId;
        const Frames = (GameRecord && GameRecord.Frames) ? GameRecord.Frames : [];
        if (Frames.length <= One || !BotEngine) {
            OnComplete(null);
            return;
        }
        this.IsAnalyzing = true;
        const FrameEvals = new Array(Frames.length);
        let Cursor = Zero;

        // Steps through each frame asynchronously so the browser UI stays responsive.
        const StepNext = () => {
            if (RunId !== this.ActiveRunId) {
                return;
            }
            if (Cursor >= Frames.length) {
                this.IsAnalyzing = false;
                const Summary = this.BuildReviewReport(GameRecord, FrameEvals, OpeningDetectorInstance, CoachName);
                OnComplete(Summary);
                return;
            }
            if (typeof OnProgress === 'function') {
                OnProgress(Cursor, Frames.length);
            }
            const CurrentIndex = Cursor;
            Cursor += One;
            this.EvaluateFrameAsync(Frames[CurrentIndex], BotEngine, (EvalResult) => {
                if (RunId !== this.ActiveRunId) {
                    return;
                }
                FrameEvals[CurrentIndex] = EvalResult;
                setTimeout(StepNext, ReviewStepYieldMs);
            });
        };
        StepNext();
    }

    // Compiles frame evaluations into accuracy scores, move classifications, and coach notes.
    BuildReviewReport(GameRecord, FrameEvals, OpeningDetectorInstance, CoachName) {
        // Initializes accuracy accumulators, perspective info, and classification counters.
        const Frames = GameRecord.Frames || [];
        const History = GameRecord.History || [];
        const SanHistory = GameRecord.SanHistory || [];
        const PlayerIsWhite = (GameRecord.PlayerColor || 'w') !== 'b';
        const IsSandbox = Boolean(GameRecord.IsSandbox);
        const OpponentShortName = this.ResolveOpponentShortName(GameRecord);
        const MoveReviews = new Array(Frames.length).fill(null);
        const WhiteCounts = this.CreateEmptyCountMap();
        const BlackCounts = this.CreateEmptyCountMap();
        let WhiteAccSum = Zero;
        let WhiteMoveCount = Zero;
        let BlackAccSum = Zero;
        let BlackMoveCount = Zero;
        const PhaseSums = { opening: Zero, middlegame: Zero, endgame: Zero };
        const PhaseCounts = { opening: Zero, middlegame: Zero, endgame: Zero };
        const BlunderedPieces = {};

        // Scores and classifies each played move transition from Frame[i] to Frame[i + 1].
        for (let PlyIndex = Zero; PlyIndex < Frames.length - One; PlyIndex += One) {
            const BeforeFrame = Frames[PlyIndex];
            const AfterFrame = Frames[PlyIndex + One];
            const EvalBefore = FrameEvals[PlyIndex];
            const EvalAfter = FrameEvals[PlyIndex + One];
            const MoverIsWhite = this.IsWhiteTurnFromFen(BeforeFrame.Fen);
            const PlayedUci = History[PlyIndex] || AfterFrame.LastMove || '';
            const PlayedSan = SanHistory[PlyIndex] || PlayedUci;

            // Calculates mover-perspective Win% drop and move accuracy.
            const WinBefore = MoverIsWhite ? EvalBefore.WinPercent : (ReviewFullPercent - EvalBefore.WinPercent);
            const WinAfter = MoverIsWhite ? EvalAfter.WinPercent : (ReviewFullPercent - EvalAfter.WinPercent);
            const WinDrop = Math.max(Zero, WinBefore - WinAfter);
            const MoveAcc = this.ComputeMoveAccuracy(WinDrop);
            if (MoverIsWhite) {
                WhiteAccSum += MoveAcc;
                WhiteMoveCount += One;
            } else {
                BlackAccSum += MoveAcc;
                BlackMoveCount += One;
            }

            // Detects opening book status, material sacrifice, mate swings, and hung pieces.
            const PrefixSan = SanHistory.slice(Zero, PlyIndex + One);
            const OpeningName = OpeningDetectorInstance ? OpeningDetectorInstance.DetectOpening(PrefixSan) : '';
            const IsBookMove = (PlyIndex < ReviewBookMaxPly) && Boolean(OpeningName);
            const MatBefore = this.ComputeFenMaterialBalance(BeforeFrame.Fen);
            const MatAfter = this.ComputeFenMaterialBalance(AfterFrame.Fen);
            const MoverMatDelta = MoverIsWhite ? (MatAfter - MatBefore) : (MatBefore - MatAfter);
            const IsSacrifice = MoverMatDelta <= -ReviewBrilliantMinSacCp;
            const MatchesBest = Boolean(PlayedUci && EvalBefore.BestMoveUci && PlayedUci === EvalBefore.BestMoveUci);
            const Classification = this.ClassifyMove({
                IsCheckmate: PlayedSan.includes('#'),
                IsBookMove: IsBookMove,
                IsSacrifice: IsSacrifice,
                MatchesBest: MatchesBest,
                WinBefore: WinBefore,
                WinAfter: WinAfter,
                WinDrop: WinDrop
            });
            if (MoverIsWhite) {
                WhiteCounts[Classification.Key] += One;
            } else {
                BlackCounts[Classification.Key] += One;
            }

            // Builds perspective-aware coach explanation, eval swing, and PV continuations.
            const Actor = this.BuildActorContext(MoverIsWhite, PlayerIsWhite, IsSandbox, OpponentShortName);
            const EvalBeforeLabel = this.FormatEvalLabel(EvalBefore.WhiteCp, EvalBefore.WhiteMatePlies);
            const EvalAfterLabel = this.FormatEvalLabel(EvalAfter.WhiteCp, EvalAfter.WhiteMatePlies);
            const MoverMateBefore = (EvalBefore.WhiteMatePlies !== null && EvalBefore.WhiteMatePlies !== undefined)
                ? (MoverIsWhite ? EvalBefore.WhiteMatePlies : -EvalBefore.WhiteMatePlies)
                : null;
            const MoverMateAfter = (EvalAfter.WhiteMatePlies !== null && EvalAfter.WhiteMatePlies !== undefined)
                ? (MoverIsWhite ? EvalAfter.WhiteMatePlies : -EvalAfter.WhiteMatePlies)
                : null;
            const OppMateAfter = (MoverMateAfter !== null && MoverMateAfter < Zero) ? Math.abs(MoverMateAfter) : Zero;
            const IsErrorClass = Classification.Key === 'inaccuracy'
                || Classification.Key === 'mistake'
                || Classification.Key === 'miss'
                || Classification.Key === 'blunder';
            const HungPiece = IsErrorClass ? this.DetectHungPiece(AfterFrame.Fen, EvalAfter.BestMoveUci) : null;
            if (Actor.MoverIsPlayer) {
                const PhaseKey = PlyIndex <= ReviewOpeningMaxPly
                    ? 'opening'
                    : (PlyIndex <= ReviewMiddlegameMaxPly ? 'middlegame' : 'endgame');
                PhaseSums[PhaseKey] += MoveAcc;
                PhaseCounts[PhaseKey] += One;
                if (IsErrorClass && PlayedUci.length >= Two) {
                    const MovedPieceName = this.GetPieceNameAtSquare(BeforeFrame.Fen, PlayedUci.slice(Zero, Two)) || 'piece';
                    BlunderedPieces[MovedPieceName] = (BlunderedPieces[MovedPieceName] || Zero) + One;
                }
            }
            const BestPurpose = this.DescribeBestMovePurpose(BeforeFrame.Fen, EvalBefore.BestMoveUci, EvalBefore.BestMoveSan);
            const BestLineText = IsErrorClass
                ? this.PvToPlainLine(BeforeFrame.Fen, EvalBefore.PvMoves, ReviewPvMaxPlies)
                : '';
            const RefutationLineText = IsErrorClass
                ? this.PvToPlainLine(AfterFrame.Fen, EvalAfter.PvMoves, ReviewPvMaxPlies)
                : '';
            const CoachText = this.BuildCoachExplanation({
                Actor: Actor,
                IsSandbox: IsSandbox,
                PlayedSan: PlayedSan,
                PlayedUci: PlayedUci,
                BestMoveSan: EvalBefore.BestMoveSan,
                BestPurpose: BestPurpose,
                RefutationSan: EvalAfter.BestMoveSan,
                EvalBeforeLabel: EvalBeforeLabel,
                EvalAfterLabel: EvalAfterLabel,
                Classification: Classification,
                OpeningName: OpeningName,
                MoverMateBefore: MoverMateBefore > Zero ? MoverMateBefore : Zero,
                MoverMateAfter: MoverMateAfter,
                OpponentMateAfter: OppMateAfter,
                HungPieceName: HungPiece ? HungPiece.Name : '',
                HungPieceSquare: HungPiece ? HungPiece.Square : ''
            });
            MoveReviews[PlyIndex + One] = {
                FrameIndex: PlyIndex + One,
                MoverIsWhite: MoverIsWhite,
                MoverIsPlayer: Actor.MoverIsPlayer,
                HeaderLabel: Actor.HeaderLabel,
                BeforeFen: BeforeFrame.Fen,
                AfterFen: AfterFrame.Fen,
                PlayedSan: PlayedSan,
                PlayedPlain: GameReviewEngine.DescribeSanMove(PlayedSan),
                PlayedUci: PlayedUci,
                Classification: Classification,
                Accuracy: Math.round(MoveAcc),
                EvalBeforeLabel: EvalBeforeLabel,
                EvalLabel: EvalAfterLabel,
                BestMoveUci: (IsErrorClass && EvalBefore.BestMoveUci) ? EvalBefore.BestMoveUci : '',
                BestMoveSan: EvalBefore.BestMoveSan || '',
                BestMovePlain: EvalBefore.BestMoveSan ? GameReviewEngine.DescribeSanMove(EvalBefore.BestMoveSan) : '',
                BestPvMoves: (EvalBefore.PvMoves || []).slice(Zero, ReviewPvMaxPlies),
                RefutationPvMoves: (EvalAfter.PvMoves || []).slice(Zero, ReviewPvMaxPlies),
                BestLineText: BestLineText,
                RefutationLineText: RefutationLineText,
                CoachText: CoachText,
                AiCoachText: ''
            };
        }

        // Returns the completed Game Review report with perspective labels for both sides.
        const WhiteAccuracy = WhiteMoveCount > Zero ? Math.round((WhiteAccSum / WhiteMoveCount) * ReviewDecimalScale) / ReviewDecimalScale : ReviewFullPercent;
        const BlackAccuracy = BlackMoveCount > Zero ? Math.round((BlackAccSum / BlackMoveCount) * ReviewDecimalScale) / ReviewDecimalScale : ReviewFullPercent;
        const PlayerAccuracy = IsSandbox ? null : (PlayerIsWhite ? WhiteAccuracy : BlackAccuracy);
        const WhiteLabel = IsSandbox ? 'White Accuracy' : (PlayerIsWhite ? 'You (White)' : `${OpponentShortName} (White)`);
        const BlackLabel = IsSandbox ? 'Black Accuracy' : (PlayerIsWhite ? `${OpponentShortName} (Black)` : 'You (Black)');
        const PhaseAccuracy = {
            Opening: PhaseCounts.opening > Zero ? Math.round(PhaseSums.opening / PhaseCounts.opening) : null,
            Middlegame: PhaseCounts.middlegame > Zero ? Math.round(PhaseSums.middlegame / PhaseCounts.middlegame) : null,
            Endgame: PhaseCounts.endgame > Zero ? Math.round(PhaseSums.endgame / PhaseCounts.endgame) : null
        };
        return {
            CoachName: CoachName || 'Coach Rowan (1000 Elo)',
            WhiteLabel: WhiteLabel,
            BlackLabel: BlackLabel,
            WhiteAccuracy: WhiteAccuracy,
            BlackAccuracy: BlackAccuracy,
            PlayerAccuracy: PlayerAccuracy,
            GuidanceDisclaimer: GameReviewGuidanceNote,
            WhiteCounts: WhiteCounts,
            BlackCounts: BlackCounts,
            PhaseAccuracy: PhaseAccuracy,
            BlunderedPieces: BlunderedPieces,
            FrameEvals: FrameEvals,
            MoveReviews: MoveReviews
        };
    }

    // Creates a zeroed move-classification counter object.
    CreateEmptyCountMap() {
        // Returns an object with all nine classification keys initialized to zero.
        return {
            book: Zero,
            brilliant: Zero,
            great: Zero,
            best: Zero,
            good: Zero,
            inaccuracy: Zero,
            mistake: Zero,
            miss: Zero,
            blunder: Zero
        };
    }
}
