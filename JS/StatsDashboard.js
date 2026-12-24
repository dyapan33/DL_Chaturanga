// Defines rating, streak, and display constants for the Personal Stats Dashboard.
const StatsBaseElo = 100;
const StatsMultiplayerElo = 1200;
const StatsEloKFactor = 25;
const StatsEloScale = 400;
const StatsEloExpBase = 10;
const StatsMinElo = 100;
const StatsRecentFormLimit = 15;
const StatsTopOpeningsLimit = 5;
const StatsMsPerDay = 86400000;
const StatsPercentFull = 100;
const StatsDrawScore = 0.5;
const FideBaseElo = 100;
const FideDiffCap = 400;
const FidePerfMaxOffset = 400;
const FideProvisionalGames = 5;
const FideMinRatedPlies = 5;
const FideKNew = 40;
const FideKStandard = 20;
const FideKMaster = 10;
const FideNewGamesLimit = 30;
const FideKNewCeiling = 2300;
const FideMasterThreshold = 2400;
const EnginePerfSlope = 25;
const EnginePerfOffset = 150;
const InsightsStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Insights : 'ValexChessInsights_v1';
const EloResetStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.EloReset : 'ValexChessEloReset_v1';
const DailyStreakStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.DailyStreak : 'ValexChessDailyStreak_v1';

// Renders the Personal Elo, Streak, Win-Rate, and Opening Stats Dashboard from localStorage.
class StatsDashboardView {
    Initialize(MountId, OnResetElo) {
        // Stores the dashboard mount element reference and optional Reset Elo callback.
        this.Root = document.getElementById(MountId);
        this.OnResetElo = OnResetElo || null;
    }

    // Reads the timestamp of the last Elo reset (0 if never reset).
    GetEloResetTimestamp() {
        // Safely parses the stored epoch timestamp from localStorage.
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return Zero;
        }
        const Raw = localStorage.getItem(EloResetStorageKey);
        return Raw ? (Number(Raw) || Zero) : Zero;
    }

    // Records a fresh Elo reset timestamp so Valex Elo and FIDE Elo restart from baseline.
    ResetEloBaseline() {
        // Persists the current timestamp into localStorage without deleting saved games.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(EloResetStorageKey, String(Date.now()));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    // Loads persisted Deep Insights (phase accuracy sums and blundered piece counts).
    LoadInsights() {
        // Safely reads and parses the insights JSON object from localStorage.
        const Empty = {
            ReviewsCount: Zero,
            ReviewAccSum: Zero,
            ReviewAccCount: Zero,
            OpeningSum: Zero,
            OpeningCount: Zero,
            MiddlegameSum: Zero,
            MiddlegameCount: Zero,
            EndgameSum: Zero,
            EndgameCount: Zero,
            BlunderedPieces: {}
        };
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return Empty;
        }
        try {
            const Raw = localStorage.getItem(InsightsStorageKey);
            if (!Raw) {
                return Empty;
            }
            const Parsed = JSON.parse(Raw);
            return Object.assign(Empty, Parsed || {});
        } catch (Error) {
            return Empty;
        }
    }

    // Records a completed Game Review's phase accuracies and blundered piece counts.
    RecordReviewInsights(Report) {
        // Merges new review metrics into localStorage for the Deep Insights panel.
        if (!Report || typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        const Current = this.LoadInsights();
        Current.ReviewsCount += One;
        if (typeof Report.PlayerAccuracy === 'number' && !Number.isNaN(Report.PlayerAccuracy)) {
            Current.ReviewAccSum += Report.PlayerAccuracy;
            Current.ReviewAccCount += One;
        }
        if (Report.PhaseAccuracy) {
            if (Report.PhaseAccuracy.Opening !== null) {
                Current.OpeningSum += Report.PhaseAccuracy.Opening;
                Current.OpeningCount += One;
            }
            if (Report.PhaseAccuracy.Middlegame !== null) {
                Current.MiddlegameSum += Report.PhaseAccuracy.Middlegame;
                Current.MiddlegameCount += One;
            }
            if (Report.PhaseAccuracy.Endgame !== null) {
                Current.EndgameSum += Report.PhaseAccuracy.Endgame;
                Current.EndgameCount += One;
            }
        }
        if (Report.BlunderedPieces) {
            const Keys = Object.keys(Report.BlunderedPieces);
            for (let Index = Zero; Index < Keys.length; Index += One) {
                const Piece = Keys[Index];
                Current.BlunderedPieces[Piece] = (Current.BlunderedPieces[Piece] || Zero) + Report.BlunderedPieces[Piece];
            }
        }
        try {
            localStorage.setItem(InsightsStorageKey, JSON.stringify(Current));
        } catch (Error) {
            // Ignores storage quota failures cleanly.
        }
    }

    // Classifies a saved game record from the local player's perspective ('win', 'loss', 'draw', or '').
    ClassifyRecordOutcome(Record) {
        // Parses the saved result text for wins, draws, and losses.
        if (!Record || !Record.GameOver) {
            return '';
        }
        const Lower = String(Record.Result || '').toLowerCase();
        if (Lower.includes('draw') || Lower.includes('stalemate') || Lower.includes('repetition') || Lower.includes('insufficient') || Lower.includes('fifty')) {
            return 'draw';
        }
        if (Lower.includes('you win')) {
            return 'win';
        }
        const PlayerSide = Record.PlayerColor === 'b' ? 'black' : 'white';
        if (Lower.includes(`${PlayerSide} wins`)) {
            return 'win';
        }
        return 'loss';
    }

    // Checks whether a saved game qualifies for standard FIDE-formula rating calculation.
    IsFideQualifyingRecord(Record) {
        // Excludes sandbox games, non-standard variants, handicap odds games, and short non-mate aborts.
        if (!Record || Record.IsSandbox) {
            return false;
        }
        if (Record.Variant && Record.Variant !== 'standard') {
            return false;
        }
        if (Record.OddsPieces) {
            return false;
        }
        if ((Number(Record.OddsTimes) || One) > One) {
            return false;
        }
        const PlyCount = Array.isArray(Record.History) ? Record.History.length : Zero;
        const LowerResult = String(Record.Result || '').toLowerCase();
        if (PlyCount < FideMinRatedPlies && !LowerResult.includes('checkmate')) {
            return false;
        }
        return true;
    }

    // Computes the FIDE Article 8.2 performance rating offset (dp) for a fractional score ratio.
    ComputeFidePerformanceOffset(ScoreRatio) {
        // Maps fractional score p in [0, 1] onto the standard FIDE [-400, +400] dp offset curve.
        if (ScoreRatio >= One) {
            return FidePerfMaxOffset;
        }
        if (ScoreRatio <= Zero) {
            return -FidePerfMaxOffset;
        }
        const RawOffset = -FideDiffCap * Math.log10((One / ScoreRatio) - One);
        return Math.round(Math.max(-FidePerfMaxOffset, Math.min(FidePerfMaxOffset, RawOffset)));
    }

    // Reads the persisted Daily Streak record from localStorage.
    LoadDailyStreakState() {
        // Safely parses { Days, LastDay } or returns a zeroed baseline.
        const Empty = { Days: Zero, LastDay: Zero };
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return Empty;
        }
        try {
            const Raw = localStorage.getItem(DailyStreakStorageKey);
            if (!Raw) {
                return Empty;
            }
            const Parsed = JSON.parse(Raw);
            return {
                Days: Number(Parsed && Parsed.Days) || Zero,
                LastDay: Number(Parsed && Parsed.LastDay) || Zero
            };
        } catch (Error) {
            return Empty;
        }
    }

    // Returns current Daily Streak days and status ('active', 'frozen' after 1 missed day, 'none' after 2+ missed days).
    GetDailyStreakInfo(Games) {
        // Evaluates stored daily activity alongside saved games so existing streaks carry over seamlessly.
        const Saved = this.LoadDailyStreakState();
        const TodayNum = Math.floor(Date.now() / StatsMsPerDay);
        let BestDays = Zero;
        let BestStatus = 'none';
        if (Saved.Days > Zero && Saved.LastDay > Zero) {
            const Gap = TodayNum - Saved.LastDay;
            if (Gap <= One) {
                BestDays = Saved.Days;
                BestStatus = 'active';
            } else if (Gap === Two) {
                BestDays = Saved.Days;
                BestStatus = 'frozen';
            }
        }
        const FromGames = this.ComputeDailyStreakInfo(Games || []);
        if (FromGames.Days > BestDays) {
            return FromGames;
        }
        return { Days: BestDays, Status: BestStatus };
    }

    // Records daily activity (game, puzzle, or lesson) and returns streak change metadata for swipe-up celebration.
    TouchDailyStreak() {
        // Extends or unfreezes Daily Streak if within 1 missed day, or restarts at 1 after 2+ missed days.
        const TodayNum = Math.floor(Date.now() / StatsMsPerDay);
        const Saved = this.LoadDailyStreakState();
        if (Saved.LastDay === TodayNum && Saved.Days > Zero) {
            return { Changed: false, WasFrozen: false, PrevDays: Saved.Days, NewDays: Saved.Days };
        }
        const Gap = Saved.LastDay > Zero ? (TodayNum - Saved.LastDay) : Zero;
        const WasFrozen = Saved.LastDay > Zero && Gap === Two;
        const PrevDays = (Saved.LastDay > Zero && Gap <= Two) ? Saved.Days : Zero;
        const NewDays = PrevDays + One;
        if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
            try {
                localStorage.setItem(DailyStreakStorageKey, JSON.stringify({ Days: NewDays, LastDay: TodayNum }));
            } catch (Error) {
                // Ignores storage quota errors cleanly.
            }
        }
        return { Changed: true, WasFrozen: WasFrozen, PrevDays: PrevDays, NewDays: NewDays };
    }

    // Computes current consecutive Game Win Streak from the most recent finished games.
    ComputeGameWinStreak(FinishedChronological) {
        // Counts trailing consecutive wins from newest to oldest, resetting on any loss or draw.
        let WinStreak = Zero;
        for (let Index = FinishedChronological.length - One; Index >= Zero; Index -= One) {
            const Outcome = this.ClassifyRecordOutcome(FinishedChronological[Index]);
            if (Outcome === 'win') {
                WinStreak += One;
            } else if (Outcome === 'loss' || Outcome === 'draw') {
                break;
            }
        }
        return WinStreak;
    }

    // Reads the user's selected rating system ('elo', 'glicko1', or 'glicko2') from ValexChessSettings_v1.
    GetActiveRatingSystem() {
        const SettingsKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Settings : 'ValexChessSettings_v1';
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return 'elo';
        }
        try {
            const Raw = localStorage.getItem(SettingsKey);
            const Parsed = Raw ? JSON.parse(Raw) : null;
            if (Parsed && (Parsed.RatingSystem === 'glicko1' || Parsed.RatingSystem === 'glicko2')) {
                return Parsed.RatingSystem;
            }
        } catch (Error) {
            // Defaults cleanly to standard Elo when settings are unavailable.
        }
        return 'elo';
    }

    // Updates a Glicko-1 { Rating, Rd } state after a single game against (OppRating, OppRd) with Score in {0, 0.5, 1}.
    StepGlicko1(State, OppRating, OppRd, Score) {
        const Q = Math.LN10 / 400;
        const MinRd = 30;
        const MaxRd = 350;
        const CurR = Number(State.Rating) || StatsBaseElo;
        const CurRd = Math.max(MinRd, Math.min(MaxRd, Number(State.Rd) || MaxRd));
        const G = One / Math.sqrt(One + (Three * Q * Q * OppRd * OppRd) / (Math.PI * Math.PI));
        const Exp = One / (One + Math.pow(StatsEloExpBase, (-G * (CurR - OppRating)) / StatsEloScale));
        const D2Inv = Q * Q * G * G * Exp * (One - Exp);
        const InvRd2 = One / (CurRd * CurRd);
        const NextRd = Math.max(MinRd, Math.min(MaxRd, Math.sqrt(One / (InvRd2 + D2Inv))));
        const NextR = Math.max(StatsMinElo, Math.round(CurR + (Q / (InvRd2 + D2Inv)) * G * (Score - Exp)));
        return { Rating: NextR, Rd: NextRd, Vol: State.Vol || 0.06 };
    }

    // Updates a Glicko-2 { Rating, Rd, Vol } state after a single game using Mark Glickman's Illinois algorithm.
    StepGlicko2(State, OppRating, OppRd, Score) {
        const Scale = 173.7178;
        const Tau = 0.5;
        const Eps = 0.000001;
        const MinRd = 30;
        const MaxRd = 350;
        const CurR = Number(State.Rating) || StatsBaseElo;
        const CurRd = Math.max(MinRd, Math.min(MaxRd, Number(State.Rd) || MaxRd));
        const Sigma = Number(State.Vol) || 0.06;

        const Mu = (CurR - 1500) / Scale;
        const Phi = CurRd / Scale;
        const MuJ = (OppRating - 1500) / Scale;
        const PhiJ = OppRd / Scale;

        const G = One / Math.sqrt(One + (Three * PhiJ * PhiJ) / (Math.PI * Math.PI));
        const E = One / (One + Math.exp(-G * (Mu - MuJ)));
        const V = One / (G * G * E * (One - E));
        const Delta = V * G * (Score - E);

        const A0 = Math.log(Sigma * Sigma);
        const F = (X) => {
            const Ex = Math.exp(X);
            const Num = Ex * (Delta * Delta - Phi * Phi - V - Ex);
            const Den = (One + One) * Math.pow(Phi * Phi + V + Ex, One + One);
            return (Num / Den) - ((X - A0) / (Tau * Tau));
        };

        let A = A0;
        let B = Zero;
        if (Delta * Delta > Phi * Phi + V) {
            B = Math.log(Delta * Delta - Phi * Phi - V);
        } else {
            let K = One;
            while (F(A0 - K * Tau) < Zero && K < 35) {
                K += One;
            }
            B = A0 - K * Tau;
        }
        let Fa = F(A);
        let Fb = F(B);
        let Iter = Zero;
        while (Math.abs(B - A) > Eps && Iter < 45) {
            Iter += One;
            const C = A + ((A - B) * Fa) / (Fb - Fa);
            const Fc = F(C);
            if (Fc * Fb <= Zero) {
                A = B;
                Fa = Fb;
            } else {
                Fa = Fa / (One + One);
            }
            B = C;
            Fb = Fc;
        }
        const NextSigma = Math.exp(A / (One + One));
        const PhiStar = Math.sqrt(Phi * Phi + NextSigma * NextSigma);
        const NextPhi = One / Math.sqrt((One / (PhiStar * PhiStar)) + (One / V));
        const NextMu = Mu + NextPhi * NextPhi * G * (Score - E);
        const NextR = Math.max(StatsMinElo, Math.round(NextMu * Scale + 1500));
        const NextRd = Math.max(MinRd, Math.min(MaxRd, NextPhi * Scale));
        return { Rating: NextR, Rd: NextRd, Vol: NextSigma };
    }

    // Applies one game outcome to a rating tracker under the active RatingSystem ('elo', 'glicko1', or 'glicko2').
    StepValexRating(State, OppElo, ActualScore, RatingSystem) {
        const OppRd = 75;
        if (RatingSystem === 'glicko1') {
            return this.StepGlicko1(State, OppElo, OppRd, ActualScore);
        }
        if (RatingSystem === 'glicko2') {
            return this.StepGlicko2(State, OppElo, OppRd, ActualScore);
        }
        const CurR = Number(State.Rating) || StatsBaseElo;
        const Expected = One / (One + Math.pow(StatsEloExpBase, (OppElo - CurR) / StatsEloScale));
        const NextR = Math.max(StatsMinElo, Math.round(CurR + StatsEloKFactor * (ActualScore - Expected)));
        return { Rating: NextR, Rd: State.Rd || 350, Vol: State.Vol || 0.06 };
    }

    // Classifies a saved game record into 'bullet', 'blitz', 'rapid', or 'classical' (unlimited time).
    ClassifyTimeControl(Record) {
        const BaseSec = Number(Record && Record.TimeControlSeconds) || Zero;
        const IncSec = Number(Record && Record.IncrementSeconds) || Zero;
        if (BaseSec <= Zero) {
            return 'classical';
        }
        const EstMoves = 40;
        const EstTotal = BaseSec + (EstMoves * IncSec);
        if (EstTotal < 180) {
            return 'bullet';
        }
        if (EstTotal < 600) {
            return 'blitz';
        }
        if (EstTotal < 1800) {
            return 'rapid';
        }
        return 'classical';
    }

    // Builds an initial per-time-control rating tracker for Bullet, Blitz, Rapid, and Classical.
    CreateTimeSplitTrackers() {
        const MakeBucket = () => ({
            ValexElo: StatsBaseElo,
            ValexRd: 350,
            ValexVol: 0.06,
            ValexGames: Zero,
            FideElo: FideBaseElo,
            FideGames: Zero,
            FideProvOppSum: Zero,
            FideProvScoreSum: Zero,
            FideReachedMaster: false
        });
        return {
            bullet: MakeBucket(),
            blitz: MakeBucket(),
            rapid: MakeBucket(),
            classical: MakeBucket()
        };
    }

    // Computes estimated local Elo/Glicko, W/L/D splits, time-control splits, daily streak, game win streak, recent form, and top openings.
    ComputeStats(Games, PuzzleStats) {
        // Filters finished non-sandbox games in chronological order for rating progression.
        const Finished = (Games || [])
            .filter((Item) => Item && Item.GameOver && !Item.IsSandbox)
            .slice()
            .sort((A, B) => (A.CreatedAt || Zero) - (B.CreatedAt || Zero));
        const RatingSystem = this.GetActiveRatingSystem();
        let OverallState = { Rating: StatsBaseElo, Rd: 350, Vol: 0.06 };
        let Rating = StatsBaseElo;
        let FideRating = FideBaseElo;
        let FideGamesPlayed = Zero;
        let FideProvisionalOppSum = Zero;
        let FideProvisionalScoreSum = Zero;
        let FideReachedMaster = false;
        const TimeSplits = this.CreateTimeSplitTrackers();
        let VoidedGamesCount = Zero;
        let Wins = Zero;
        let Losses = Zero;
        let Draws = Zero;
        let WhiteGames = Zero;
        let WhiteWins = Zero;
        let BlackGames = Zero;
        let BlackWins = Zero;
        const RecentForm = [];
        const OpeningMap = {};

        // Accumulates Elo delta (after last Elo reset), side win rates, and opening performance.
        const ResetTs = this.GetEloResetTimestamp();
        for (let Index = Zero; Index < Finished.length; Index += One) {
            const Record = Finished[Index];
            const Outcome = this.ClassifyRecordOutcome(Record);
            if (!Outcome) {
                continue;
            }
            const GameTs = Record.UpdatedAt || Record.CreatedAt || Zero;
            const IsTampered = typeof FairPlayMonitor === 'function' && FairPlayMonitor.IsRecordTampered(Record);
            const IsFairPlayVoided = Boolean(Record.FairPlayFlagged) || IsTampered;
            if (IsFairPlayVoided) {
                VoidedGamesCount += One;
            }
            if (GameTs > ResetTs && !IsFairPlayVoided) {
                const ActualScore = Outcome === 'win' ? One : (Outcome === 'draw' ? StatsDrawScore : Zero);
                const OppElo = Record.IsMultiplayer ? StatsMultiplayerElo : (Number(Record.BotElo) || DefaultBotElo);
                OverallState = this.StepValexRating(OverallState, OppElo, ActualScore, RatingSystem);
                Rating = OverallState.Rating;

                // Updates per-time-control rating bucket (Bullet, Blitz, Rapid, Classical) using the active RatingSystem.
                const TcKey = this.ClassifyTimeControl(Record);
                const Bucket = TimeSplits[TcKey] || TimeSplits.classical;
                const NextBucket = this.StepValexRating(
                    { Rating: Bucket.ValexElo, Rd: Bucket.ValexRd, Vol: Bucket.ValexVol },
                    OppElo,
                    ActualScore,
                    RatingSystem
                );
                Bucket.ValexElo = NextBucket.Rating;
                Bucket.ValexRd = NextBucket.Rd;
                Bucket.ValexVol = NextBucket.Vol;
                Bucket.ValexGames += One;

                // Updates FIDE Elo (overall + per-time-control) on qualifying standard games.
                if (this.IsFideQualifyingRecord(Record)) {
                    const RawFideOpp = Record.IsMultiplayer
                        ? (FideGamesPlayed >= FideProvisionalGames ? FideRating : StatsMultiplayerElo)
                        : (Number(Record.BotElo) || DefaultBotElo);
                    const FideOppElo = Math.max(StatsMinElo, RawFideOpp);
                    FideGamesPlayed += One;
                    if (FideGamesPlayed <= FideProvisionalGames) {
                        FideProvisionalOppSum += FideOppElo;
                        FideProvisionalScoreSum += ActualScore;
                        const AvgOpp = FideProvisionalOppSum / FideGamesPlayed;
                        const ScoreRatio = FideProvisionalScoreSum / FideGamesPlayed;
                        const PerfOffset = this.ComputeFidePerformanceOffset(ScoreRatio);
                        FideRating = Math.max(StatsMinElo, Math.round(AvgOpp + PerfOffset));
                    } else {
                        const CappedDiff = Math.max(-FideDiffCap, Math.min(FideDiffCap, FideOppElo - FideRating));
                        const FideExpected = One / (One + Math.pow(StatsEloExpBase, CappedDiff / StatsEloScale));
                        let FideK = FideKStandard;
                        if (FideReachedMaster) {
                            FideK = FideKMaster;
                        } else if (FideGamesPlayed <= FideNewGamesLimit && FideRating < FideKNewCeiling) {
                            FideK = FideKNew;
                        }
                        FideRating = Math.max(StatsMinElo, Math.round(FideRating + FideK * (ActualScore - FideExpected)));
                    }
                    if (FideRating >= FideMasterThreshold) {
                        FideReachedMaster = true;
                    }

                    Bucket.FideGames += One;
                    if (Bucket.FideGames <= FideProvisionalGames) {
                        Bucket.FideProvOppSum += FideOppElo;
                        Bucket.FideProvScoreSum += ActualScore;
                        const BAvgOpp = Bucket.FideProvOppSum / Bucket.FideGames;
                        const BScoreRatio = Bucket.FideProvScoreSum / Bucket.FideGames;
                        const BPerfOffset = this.ComputeFidePerformanceOffset(BScoreRatio);
                        Bucket.FideElo = Math.max(StatsMinElo, Math.round(BAvgOpp + BPerfOffset));
                    } else {
                        const BCapped = Math.max(-FideDiffCap, Math.min(FideDiffCap, FideOppElo - Bucket.FideElo));
                        const BExp = One / (One + Math.pow(StatsEloExpBase, BCapped / StatsEloScale));
                        let BK = FideKStandard;
                        if (Bucket.FideReachedMaster) {
                            BK = FideKMaster;
                        } else if (Bucket.FideGames <= FideNewGamesLimit && Bucket.FideElo < FideKNewCeiling) {
                            BK = FideKNew;
                        }
                        Bucket.FideElo = Math.max(StatsMinElo, Math.round(Bucket.FideElo + BK * (ActualScore - BExp)));
                    }
                    if (Bucket.FideElo >= FideMasterThreshold) {
                        Bucket.FideReachedMaster = true;
                    }
                }
            }
            if (Outcome === 'win') {
                Wins += One;
            } else if (Outcome === 'draw') {
                Draws += One;
            } else {
                Losses += One;
            }
            if (Record.PlayerColor === 'b') {
                BlackGames += One;
                if (Outcome === 'win') {
                    BlackWins += One;
                }
            } else {
                WhiteGames += One;
                if (Outcome === 'win') {
                    WhiteWins += One;
                }
            }
            RecentForm.push(Outcome);
            const OpeningName = Record.OpeningName ? String(Record.OpeningName).trim() : '';
            if (OpeningName) {
                if (!OpeningMap[OpeningName]) {
                    OpeningMap[OpeningName] = { Name: OpeningName, Games: Zero, Wins: Zero, Draws: Zero };
                }
                OpeningMap[OpeningName].Games += One;
                if (Outcome === 'win') {
                    OpeningMap[OpeningName].Wins += One;
                } else if (Outcome === 'draw') {
                    OpeningMap[OpeningName].Draws += One;
                }
            }
        }

        // Computes top played openings and current consecutive daily play streak.
        const TopOpenings = Object.values(OpeningMap)
            .sort((A, B) => B.Games - A.Games || (B.Wins / B.Games) - (A.Wins / A.Games))
            .slice(Zero, StatsTopOpeningsLimit);
        const StreakInfo = this.GetDailyStreakInfo(Games || []);
        const GameStreak = this.ComputeGameWinStreak(Finished);
        const Total = Wins + Losses + Draws;
        const PuzzleSolved = PuzzleStats ? PuzzleStats.Solved : Zero;
        return {
            MergedElo: Rating,
            RatingSystem: RatingSystem,
            RatingRd: Math.round(OverallState.Rd),
            FideElo: FideRating,
            FideGamesPlayed: FideGamesPlayed,
            FideProvisional: FideGamesPlayed < FideProvisionalGames,
            TimeSplits: TimeSplits,
            VoidedGamesCount: VoidedGamesCount,
            TotalGames: Total,
            Wins: Wins,
            Draws: Draws,
            Losses: Losses,
            WinPercent: Total > Zero ? Math.round((Wins / Total) * StatsPercentFull) : Zero,
            WhiteWinPercent: WhiteGames > Zero ? Math.round((WhiteWins / WhiteGames) * StatsPercentFull) : Zero,
            BlackWinPercent: BlackGames > Zero ? Math.round((BlackWins / BlackGames) * StatsPercentFull) : Zero,
            WhiteGames: WhiteGames,
            BlackGames: BlackGames,
            RecentForm: RecentForm.slice(-StatsRecentFormLimit),
            TopOpenings: TopOpenings,
            StreakDays: StreakInfo.Days,
            StreakStatus: StreakInfo.Status,
            GameStreak: GameStreak,
            PuzzleSolved: PuzzleSolved,
            BestRushScore: PuzzleStats ? PuzzleStats.BestRush : Zero
        };
    }

    // Computes daily play streak and status ('active', 'frozen' after 1 missed day, or 'none' after 2+ missed days).
    ComputeDailyStreakInfo(Games) {
        // Collects unique UTC day indices across all saved games and checks gap from today.
        const DaySet = new Set();
        for (let Index = Zero; Index < Games.length; Index += One) {
            const Stamp = Games[Index] ? (Games[Index].UpdatedAt || Games[Index].CreatedAt || Zero) : Zero;
            if (Stamp > Zero) {
                DaySet.add(Math.floor(Stamp / StatsMsPerDay));
            }
        }
        if (DaySet.size === Zero) {
            return { Days: Zero, Status: 'none' };
        }
        const TodayIndex = Math.floor(Date.now() / StatsMsPerDay);
        let Cursor = Zero;
        let Status = 'none';
        if (DaySet.has(TodayIndex)) {
            Cursor = TodayIndex;
            Status = 'active';
        } else if (DaySet.has(TodayIndex - One)) {
            Cursor = TodayIndex - One;
            Status = 'active';
        } else if (DaySet.has(TodayIndex - Two)) {
            Cursor = TodayIndex - Two;
            Status = 'frozen';
        } else {
            return { Days: Zero, Status: 'none' };
        }
        let Streak = Zero;
        while (DaySet.has(Cursor)) {
            Streak += One;
            Cursor -= One;
        }
        return { Days: Streak, Status: Streak > Zero ? Status : 'none' };
    }

    // Counts consecutive calendar days with at least one recorded game (legacy compatibility wrapper).
    ComputeDailyStreak(Games) {
        // Delegates to ComputeDailyStreakInfo and returns the streak day count.
        return this.ComputeDailyStreakInfo(Games).Days;
    }

    // Renders the complete Personal Stats & Elo Dashboard inside the mount element.
    Render(Games, PuzzleStats, Gamify, GamifyMetrics) {
        // Clears the container and computes fresh local stats.
        if (!this.Root) {
            return;
        }
        const Data = this.ComputeStats(Games, PuzzleStats);
        this.Root.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';

        // Builds the dashboard title header.
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'bar-chart-3');
        const TitleText = document.createElement('span');
        TitleText.textContent = 'Your Stats & Elo';
        Title.appendChild(Icon);
        Title.appendChild(TitleText);
        Panel.appendChild(Title);

        // Renders the full local Profile Card (Banner, Avatar, You, Awards, Bio, Disclaimer, XP) at the top of Stats.
        Panel.appendChild(this.BuildProfileCard(Gamify, Games || [], () => {
            this.Render(Games, PuzzleStats, Gamify, GamifyMetrics);
        }));

        // Builds the top 2-column Elo showcase row (Valex Elo on the left, FIDE Formula Elo on the right).
        const EloDuoGrid = document.createElement('div');
        EloDuoGrid.className = 'StatsEloDuoGrid';
        const ValexLabel = Data.RatingSystem === 'glicko2'
            ? 'Valex Rating (Glicko-2)'
            : (Data.RatingSystem === 'glicko1' ? 'Valex Rating (Glicko-1)' : 'Valex Elo');
        const ValexNote = Data.RatingSystem === 'elo' ? '' : `RD ±${Data.RatingRd}`;
        EloDuoGrid.appendChild(this.BuildMetricCard(ValexLabel, String(Data.MergedElo), ValexNote, 'StatsEloCard StatsEloHeroCard'));
        const FideNote = Data.FideProvisional
            ? `Provisional (${Data.FideGamesPlayed}/${FideProvisionalGames}) · Unofficial`
            : 'Unofficial';
        EloDuoGrid.appendChild(this.BuildMetricCard('Elo (FIDE Formula)', String(Data.FideElo), FideNote, 'StatsEloCard StatsEloHeroCard'));
        Panel.appendChild(EloDuoGrid);

        // Renders per-time-control Elo breakdown (Bullet, Blitz, Rapid, Classical) right below the Elo showcase.
        if (Data.TimeSplits) {
            const TcSection = document.createElement('div');
            TcSection.className = 'StatsSectionBox';
            const TcTitle = document.createElement('div');
            TcTitle.className = 'StatsSectionTitle';
            TcTitle.textContent = 'Elo by Time Control (Valex Elo · FIDE Formula)';
            TcSection.appendChild(TcTitle);

            const TcGrid = document.createElement('div');
            TcGrid.className = 'StatsTimeGrid';
            const TcDefs = [
                { Key: 'bullet', Label: 'Bullet' },
                { Key: 'blitz', Label: 'Blitz' },
                { Key: 'rapid', Label: 'Rapid' },
                { Key: 'classical', Label: 'Classical (Unlimited)' }
            ];
            for (let Idx = Zero; Idx < TcDefs.length; Idx += One) {
                const Def = TcDefs[Idx];
                const Bucket = Data.TimeSplits[Def.Key];
                const ValexStr = Bucket && Bucket.ValexGames > Zero ? String(Bucket.ValexElo) : '—';
                const FideStr = Bucket && Bucket.FideGames > Zero ? String(Bucket.FideElo) : '—';
                const SubStr = `FIDE: ${FideStr} · ${Bucket ? Bucket.ValexGames : Zero}g`;
                TcGrid.appendChild(this.BuildMetricCard(Def.Label, ValexStr, SubStr, 'StatsEloCard'));
            }
            TcSection.appendChild(TcGrid);
            Panel.appendChild(TcSection);
        }

        // Builds the 5 activity & progression stat cards underneath the Elo information.
        const ActivityGrid = document.createElement('div');
        ActivityGrid.className = 'StatsActivityGrid';
        ActivityGrid.appendChild(this.BuildMetricCard('Games Played', String(Data.TotalGames), '', 'StatsArtCard', ['Assets/StatArt/ChessKingWhite.svg', 'Assets/StatArt/ChessKingBlack.svg']));
        const StreakArt = Data.StreakStatus === 'frozen'
            ? 'Assets/Icons/StreakFrozen.svg'
            : (Data.StreakStatus === 'active' ? 'Assets/StatArt/PlayStreak.svg' : 'Assets/Icons/StreakNone.svg');
        const StreakClass = Data.StreakStatus === 'frozen'
            ? 'StatsArtCard StatsStreakFrozenCard'
            : (Data.StreakStatus === 'active' ? 'StatsArtCard StatsStreakActiveCard' : 'StatsArtCard');
        const StreakNote = Data.StreakStatus === 'frozen' ? 'Frozen — play today!' : '';
        ActivityGrid.appendChild(this.BuildMetricCard('Daily Streak', `${Data.StreakDays}d`, StreakNote, StreakClass, StreakArt));
        const GameStreakArt = Data.GameStreak > Zero ? 'Assets/StatArt/PlayStreak.svg' : 'Assets/Icons/StreakNone.svg';
        const GameStreakClass = Data.GameStreak > Zero ? 'StatsArtCard StatsStreakActiveCard' : 'StatsArtCard';
        ActivityGrid.appendChild(this.BuildMetricCard('Game Streak', `${Data.GameStreak}W`, 'Consecutive wins', GameStreakClass, GameStreakArt));
        ActivityGrid.appendChild(this.BuildMetricCard('Puzzles Solved', String(Data.PuzzleSolved), '', 'StatsArtCard', 'Assets/StatArt/PuzzlesSolved.svg'));
        ActivityGrid.appendChild(this.BuildMetricCard('Best Rush', String(Data.BestRushScore), '', 'StatsArtCard', 'Assets/StatArt/BestRush.svg'));
        Panel.appendChild(ActivityGrid);

        // Renders the 4 Bot Kingdoms campaign progress and Kingdom Slayer scythe trophies.
        const KingdomsSection = this.BuildKingdomsSection(Games || []);
        if (KingdomsSection) {
            Panel.appendChild(KingdomsSection);
        }

        // Builds the Win/Draw/Loss summary and White vs Black split.
        const RecordBox = document.createElement('div');
        RecordBox.className = 'StatsSectionBox';
        const RecordTitle = document.createElement('div');
        RecordTitle.className = 'StatsSectionTitle';
        RecordTitle.textContent = Data.TotalGames > Zero
            ? `Record: ${Data.Wins}W · ${Data.Draws}D · ${Data.Losses}L (${Data.WinPercent}% win rate)`
            : 'No finished games recorded yet — play a match to track your stats!';
        RecordBox.appendChild(RecordTitle);
        if (Data.TotalGames > Zero) {
            const SideRow = document.createElement('div');
            SideRow.className = 'StatsSideSplit';
            SideRow.textContent = `As White: ${Data.WhiteWinPercent}% (${Data.WhiteGames}g) · As Black: ${Data.BlackWinPercent}% (${Data.BlackGames}g)`;
            RecordBox.appendChild(SideRow);
        }
        Panel.appendChild(RecordBox);

        // Builds the recent form W/D/L pill strip when finished games exist.
        if (Data.RecentForm.length > Zero) {
            const FormBox = document.createElement('div');
            FormBox.className = 'StatsSectionBox';
            const FormLabel = document.createElement('div');
            FormLabel.className = 'StatsSectionTitle';
            FormLabel.textContent = `Recent Form (Last ${Data.RecentForm.length})`;
            const Strip = document.createElement('div');
            Strip.className = 'StatsFormStrip';
            for (let Index = Zero; Index < Data.RecentForm.length; Index += One) {
                const Outcome = Data.RecentForm[Index];
                const Pill = document.createElement('span');
                Pill.className = `StatsFormPill StatsForm_${Outcome}`;
                Pill.textContent = Outcome === 'win' ? 'W' : (Outcome === 'draw' ? 'D' : 'L');
                Strip.appendChild(Pill);
            }
            FormBox.appendChild(FormLabel);
            FormBox.appendChild(Strip);
            Panel.appendChild(FormBox);
        }

        // Builds the top openings win-rate breakdown.
        if (Data.TopOpenings.length > Zero) {
            const OpenBox = document.createElement('div');
            OpenBox.className = 'StatsSectionBox';
            const OpenLabel = document.createElement('div');
            OpenLabel.className = 'StatsSectionTitle';
            OpenLabel.textContent = 'Most Played Openings';
            OpenBox.appendChild(OpenLabel);
            for (let Index = Zero; Index < Data.TopOpenings.length; Index += One) {
                const Entry = Data.TopOpenings[Index];
                const Row = document.createElement('div');
                Row.className = 'StatsOpeningRow';
                const NameSpan = document.createElement('span');
                NameSpan.textContent = Entry.Name;
                const ScoreSpan = document.createElement('span');
                const WinPct = Math.round((Entry.Wins / Entry.Games) * StatsPercentFull);
                ScoreSpan.className = 'StatsOpeningMeta';
                ScoreSpan.textContent = `${Entry.Games}g · ${WinPct}% W`;
                Row.appendChild(NameSpan);
                Row.appendChild(ScoreSpan);
                OpenBox.appendChild(Row);
            }
            Panel.appendChild(OpenBox);
        }

        // Builds the Deep Insights section and Reset Elo action button.
        Panel.appendChild(this.BuildDeepInsightsBox(Games || [], Data.VoidedGamesCount));
        if (typeof this.OnResetElo === 'function') {
            const ActionRow = document.createElement('div');
            ActionRow.className = 'Controls';
            const ResetBtn = document.createElement('button');
            ResetBtn.type = 'button';
            ResetBtn.className = 'DangerButton';
            const ResetIcon = document.createElement('i');
            ResetIcon.setAttribute('data-lucide', 'rotate-ccw');
            const ResetLabel = document.createElement('span');
            ResetLabel.textContent = 'Reset Elo';
            ResetBtn.appendChild(ResetIcon);
            ResetBtn.appendChild(ResetLabel);
            ResetBtn.addEventListener('click', () => this.OnResetElo());
            ActionRow.appendChild(ResetBtn);
            Panel.appendChild(ActionRow);
        }
        this.Root.appendChild(Panel);
        if (window.lucide && window.lucide.createIcons) {
            window.lucide.createIcons();
        }
    }

    // Resizes and compresses a user-selected image File into a lightweight data URL for localStorage.
    CompressProfileImageFile(FileObj, MaxW, MaxH, OnDone) {
        if (!FileObj || typeof FileReader !== 'function') {
            OnDone('');
            return;
        }
        const Reader = new FileReader();
        Reader.onload = () => {
            const Img = new Image();
            Img.onload = () => {
                const Canvas = document.createElement('canvas');
                const Scale = Math.min(One, MaxW / Math.max(One, Img.width), MaxH / Math.max(One, Img.height));
                Canvas.width = Math.max(One, Math.round(Img.width * Scale));
                Canvas.height = Math.max(One, Math.round(Img.height * Scale));
                const Ctx = Canvas.getContext('2d');
                if (Ctx) {
                    Ctx.drawImage(Img, Zero, Zero, Canvas.width, Canvas.height);
                    try {
                        OnDone(Canvas.toDataURL('image/jpeg', 0.85));
                        return;
                    } catch (Error) {
                        // Falls back to original data URL if canvas export fails.
                    }
                }
                OnDone(String(Reader.result || ''));
            };
            Img.onerror = () => OnDone('');
            Img.src = String(Reader.result || '');
        };
        Reader.onerror = () => OnDone('');
        Reader.readAsDataURL(FileObj);
    }

    // Builds the default SVG profile avatar used when no custom profile picture is set.
    BuildDefaultAvatarSvg() {
        return '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
            + '<circle cx="32" cy="23" r="11" fill="currentColor" opacity="0.9"/>'
            + '<path d="M13 55C13 43.5 21.5 37 32 37C42.5 37 51 43.5 51 55" fill="currentColor" opacity="0.9"/>'
            + '</svg>';
    }

    // Builds the wide Profile Card at the top of Stats with Banner, Avatar, You, Awards, Bio, Editor, and Privacy Disclaimer.
    BuildProfileCard(Gamify, Games, OnRefresh) {
        const Profile = typeof ValexLoadLocalProfile === 'function'
            ? ValexLoadLocalProfile()
            : { Bio: '', AvatarDataUrl: '', BannerDataUrl: '' };
        const Card = document.createElement('div');
        Card.className = 'ProfileCard';

        // Builds the top banner area (custom image or default accent gradient).
        const Banner = document.createElement('div');
        Banner.className = 'ProfileCardBanner';
        if (Profile.BannerDataUrl) {
            Banner.style.backgroundImage = `url("${Profile.BannerDataUrl}")`;
            Banner.classList.add('HasCustomBanner');
        }
        Card.appendChild(Banner);

        // Builds the main profile card body.
        const Body = document.createElement('div');
        Body.className = 'ProfileCardBody';
        const Header = document.createElement('div');
        Header.className = 'ProfileCardHeader';

        // Builds the default or custom profile picture.
        const AvatarWrap = document.createElement('div');
        AvatarWrap.className = 'ProfileCardAvatarWrap';
        if (Profile.AvatarDataUrl) {
            const Img = document.createElement('img');
            Img.className = 'ProfileCardAvatarImg';
            Img.src = Profile.AvatarDataUrl;
            Img.alt = 'Your profile picture';
            AvatarWrap.appendChild(Img);
        } else {
            AvatarWrap.innerHTML = this.BuildDefaultAvatarSvg();
        }
        Header.appendChild(AvatarWrap);

        // Builds the identity block ("You", Rank Emblem, Level, Awards, and Edit Profile button).
        const Identity = document.createElement('div');
        Identity.className = 'ProfileCardIdentity';
        const TopLine = document.createElement('div');
        TopLine.className = 'ProfileCardTopLine';

        const NameGroup = document.createElement('div');
        NameGroup.className = 'NameWithBadgesRow';
        const Info = Gamify ? Gamify.GetLevelInfo() : { Level: One, Rank: 'Novice', TotalXp: Zero, CurrentLevelXp: Zero, NextLevelXp: 100, ProgressPct: Zero };
        const RankSlug = String(Info.Rank || 'Novice').replace(/\s+/g, '');
        const EmblemImg = document.createElement('img');
        EmblemImg.className = 'AcademyRankEmblem';
        EmblemImg.src = `Assets/AcademyRankEmblems/${RankSlug}.svg`;
        EmblemImg.alt = Info.Rank;
        EmblemImg.addEventListener('error', () => {
            EmblemImg.style.display = 'none';
        });
        NameGroup.appendChild(EmblemImg);
        const NameEl = document.createElement('span');
        NameEl.className = 'PlayerDisplayName ProfileCardName';
        NameEl.textContent = 'You';
        NameGroup.appendChild(NameEl);
        const LevelBadge = document.createElement('span');
        LevelBadge.className = 'Badge';
        LevelBadge.textContent = `Lv ${Info.Level} · ${Info.Rank}`;
        NameGroup.appendChild(LevelBadge);
        TopLine.appendChild(NameGroup);

        const EditBtn = document.createElement('button');
        EditBtn.type = 'button';
        EditBtn.className = 'SecondaryButton ProfileEditToggleBtn';
        const EditIcon = document.createElement('i');
        EditIcon.setAttribute('data-lucide', 'pencil');
        const EditTxt = document.createElement('span');
        EditTxt.textContent = 'Edit Profile';
        EditBtn.appendChild(EditIcon);
        EditBtn.appendChild(EditTxt);
        TopLine.appendChild(EditBtn);
        Identity.appendChild(TopLine);

        // Builds the Awards row (pinned badges + unlocked Kingdom Slayer scythes + unlocked achievement count).
        const AwardsRow = document.createElement('div');
        AwardsRow.className = 'ProfileCardAwardsRow';
        const Pinned = Gamify ? Gamify.GetPinnedBadgeObjects() : [];
        for (let Idx = Zero; Idx < Pinned.length; Idx += One) {
            const B = Pinned[Idx];
            const Chip = document.createElement('span');
            Chip.className = `PlayerBadgeChip Rarity_${B.Rarity}`;
            Chip.title = `${B.Name}: ${B.Desc}`;
            const BIcon = document.createElement('i');
            BIcon.setAttribute('data-lucide', B.Icon);
            const BTxt = document.createElement('span');
            BTxt.textContent = B.Badge;
            Chip.appendChild(BIcon);
            Chip.appendChild(BTxt);
            AwardsRow.appendChild(Chip);
        }
        const KingdomState = typeof ComputeValexKingdomProgress === 'function' ? ComputeValexKingdomProgress(Games) : null;
        if (KingdomState && Array.isArray(KingdomState.Kingdoms)) {
            for (let Idx = Zero; Idx < KingdomState.Kingdoms.length; Idx += One) {
                const K = KingdomState.Kingdoms[Idx];
                if (K.Cleared) {
                    const ScytheChip = document.createElement('span');
                    ScytheChip.className = 'PlayerBadgeChip Rarity_Epic';
                    ScytheChip.title = `${K.SlayerName} — Conquered ${K.Name}`;
                    const ScytheImg = document.createElement('img');
                    ScytheImg.className = 'ProfileAwardScytheIcon';
                    ScytheImg.src = K.ScytheSrc;
                    ScytheImg.alt = K.SlayerName;
                    const ScytheTxt = document.createElement('span');
                    ScytheTxt.textContent = K.SlayerName;
                    ScytheChip.appendChild(ScytheImg);
                    ScytheChip.appendChild(ScytheTxt);
                    AwardsRow.appendChild(ScytheChip);
                }
            }
        }
        const UnlockedCount = Gamify && Gamify.State && Array.isArray(Gamify.State.UnlockedIds) ? Gamify.State.UnlockedIds.length : Zero;
        const TotalCount = typeof GamifyAchievements !== 'undefined' ? GamifyAchievements.length : 20;
        const AwardCountChip = document.createElement('span');
        AwardCountChip.className = 'BotTraitBadge';
        AwardCountChip.textContent = `${UnlockedCount}/${TotalCount} Awards`;
        AwardsRow.appendChild(AwardCountChip);
        Identity.appendChild(AwardsRow);

        // Builds the Bio paragraph.
        const BioEl = document.createElement('div');
        BioEl.className = Profile.Bio ? 'ProfileCardBio' : 'ProfileCardBio ProfileCardBioEmpty';
        BioEl.textContent = Profile.Bio || 'No bio yet — click Edit Profile to add a bio, profile picture, or banner.';
        Identity.appendChild(BioEl);
        Header.appendChild(Identity);
        Body.appendChild(Header);

        // Builds the local-only privacy disclaimer.
        const Disclaimer = document.createElement('div');
        Disclaimer.className = 'ProfilePrivacyDisclaimer';
        const LockIcon = document.createElement('i');
        LockIcon.setAttribute('data-lucide', 'lock');
        const DiscText = document.createElement('span');
        DiscText.textContent = 'Private Local Profile: Your profile picture, banner, bio, and stats are stored strictly on your device and are only viewable by you.';
        Disclaimer.appendChild(LockIcon);
        Disclaimer.appendChild(DiscText);
        Body.appendChild(Disclaimer);

        // Builds the collapsible Edit Profile panel (Bio, Profile Picture, Banner).
        const Editor = document.createElement('div');
        Editor.className = 'ProfileEditorBox Hidden';
        const BioLabel = document.createElement('label');
        BioLabel.className = 'ProfileEditorLabel';
        BioLabel.textContent = 'Bio (max 160 characters)';
        const BioInput = document.createElement('textarea');
        BioInput.className = 'TextInput ProfileBioTextarea';
        BioInput.maxLength = 160;
        BioInput.rows = Three;
        BioInput.placeholder = 'Write a short note about your chess goals or favourite opening...';
        BioInput.value = Profile.Bio || '';
        Editor.appendChild(BioLabel);
        Editor.appendChild(BioInput);

        const MediaRow = document.createElement('div');
        MediaRow.className = 'ProfileEditorMediaRow';

        const AvatarInput = document.createElement('input');
        AvatarInput.type = 'file';
        AvatarInput.accept = 'image/*';
        AvatarInput.className = 'Hidden';
        AvatarInput.addEventListener('change', () => {
            const FileObj = AvatarInput.files && AvatarInput.files[Zero];
            if (!FileObj) {
                return;
            }
            this.CompressProfileImageFile(FileObj, 255, 255, (DataUrl) => {
                if (DataUrl && typeof ValexSaveLocalProfile === 'function') {
                    ValexSaveLocalProfile({ AvatarDataUrl: DataUrl });
                    if (typeof OnRefresh === 'function') {
                        OnRefresh();
                    }
                }
            });
        });

        const BannerInput = document.createElement('input');
        BannerInput.type = 'file';
        BannerInput.accept = 'image/*';
        BannerInput.className = 'Hidden';
        BannerInput.addEventListener('change', () => {
            const FileObj = BannerInput.files && BannerInput.files[Zero];
            if (!FileObj) {
                return;
            }
            this.CompressProfileImageFile(FileObj, 950, 270, (DataUrl) => {
                if (DataUrl && typeof ValexSaveLocalProfile === 'function') {
                    ValexSaveLocalProfile({ BannerDataUrl: DataUrl });
                    if (typeof OnRefresh === 'function') {
                        OnRefresh();
                    }
                }
            });
        });

        const SaveBioBtn = document.createElement('button');
        SaveBioBtn.type = 'button';
        SaveBioBtn.className = 'PrimaryButton';
        SaveBioBtn.textContent = 'Save Bio';
        SaveBioBtn.addEventListener('click', () => {
            if (typeof ValexSaveLocalProfile === 'function') {
                ValexSaveLocalProfile({ Bio: BioInput.value });
            }
            if (typeof OnRefresh === 'function') {
                OnRefresh();
            }
        });

        const UploadAvatarBtn = document.createElement('button');
        UploadAvatarBtn.type = 'button';
        UploadAvatarBtn.className = 'SecondaryButton';
        UploadAvatarBtn.textContent = Profile.AvatarDataUrl ? 'Change Profile Picture' : 'Upload Profile Picture';
        UploadAvatarBtn.addEventListener('click', () => AvatarInput.click());

        const UploadBannerBtn = document.createElement('button');
        UploadBannerBtn.type = 'button';
        UploadBannerBtn.className = 'SecondaryButton';
        UploadBannerBtn.textContent = Profile.BannerDataUrl ? 'Change Banner' : 'Upload Banner';
        UploadBannerBtn.addEventListener('click', () => BannerInput.click());

        MediaRow.appendChild(SaveBioBtn);
        MediaRow.appendChild(UploadAvatarBtn);
        MediaRow.appendChild(UploadBannerBtn);
        if (Profile.AvatarDataUrl) {
            const ClearAvatarBtn = document.createElement('button');
            ClearAvatarBtn.type = 'button';
            ClearAvatarBtn.className = 'DangerButton';
            ClearAvatarBtn.textContent = 'Remove Picture';
            ClearAvatarBtn.addEventListener('click', () => {
                if (typeof ValexSaveLocalProfile === 'function') {
                    ValexSaveLocalProfile({ AvatarDataUrl: '' });
                }
                if (typeof OnRefresh === 'function') {
                    OnRefresh();
                }
            });
            MediaRow.appendChild(ClearAvatarBtn);
        }
        if (Profile.BannerDataUrl) {
            const ClearBannerBtn = document.createElement('button');
            ClearBannerBtn.type = 'button';
            ClearBannerBtn.className = 'DangerButton';
            ClearBannerBtn.textContent = 'Remove Banner';
            ClearBannerBtn.addEventListener('click', () => {
                if (typeof ValexSaveLocalProfile === 'function') {
                    ValexSaveLocalProfile({ BannerDataUrl: '' });
                }
                if (typeof OnRefresh === 'function') {
                    OnRefresh();
                }
            });
            MediaRow.appendChild(ClearBannerBtn);
        }
        Editor.appendChild(MediaRow);
        Editor.appendChild(AvatarInput);
        Editor.appendChild(BannerInput);
        Body.appendChild(Editor);

        EditBtn.addEventListener('click', () => {
            Editor.classList.toggle('Hidden');
        });

        // Builds the Valex XP progress bar inside the Profile Card footer.
        const XpMeta = document.createElement('div');
        XpMeta.className = 'XpMetaRow';
        const LeftXp = document.createElement('span');
        LeftXp.className = 'InlineStreakBadge';
        const XpImg = document.createElement('img');
        XpImg.className = 'InlineStreakIcon';
        XpImg.src = 'Assets/Icons/XpFlask.svg';
        XpImg.alt = '';
        const XpTxt = document.createElement('span');
        XpTxt.textContent = `${Info.TotalXp} Valex XP`;
        LeftXp.appendChild(XpImg);
        LeftXp.appendChild(XpTxt);
        const RightXp = document.createElement('span');
        RightXp.textContent = `${Info.CurrentLevelXp} / ${Info.NextLevelXp} XP to Lv ${Info.Level + One}`;
        XpMeta.appendChild(LeftXp);
        XpMeta.appendChild(RightXp);
        const Bar = document.createElement('div');
        Bar.className = 'XpProgressBar';
        const Fill = document.createElement('div');
        Fill.className = 'XpProgressFill';
        Fill.style.width = `${Info.ProgressPct}%`;
        Bar.appendChild(Fill);
        Body.appendChild(XpMeta);
        Body.appendChild(Bar);

        Card.appendChild(Body);
        return Card;
    }

    // Builds the Kingdoms Campaign section listing all 4 Kingdoms, progress bars, bots defeated, and Slayer Scythes.
    BuildKingdomsSection(Games) {
        const KingdomState = typeof ComputeValexKingdomProgress === 'function' ? ComputeValexKingdomProgress(Games) : null;
        if (!KingdomState || !Array.isArray(KingdomState.Kingdoms)) {
            return null;
        }
        const Section = document.createElement('div');
        Section.className = 'StatsSectionBox';
        const Title = document.createElement('div');
        Title.className = 'StatsSectionTitle';
        Title.textContent = 'Bot Kingdoms Campaign';
        Section.appendChild(Title);

        const Grid = document.createElement('div');
        Grid.className = 'StatsKingdomsGrid';
        for (let Idx = Zero; Idx < KingdomState.Kingdoms.length; Idx += One) {
            const K = KingdomState.Kingdoms[Idx];
            const Card = document.createElement('div');
            Card.className = K.Cleared ? 'StatsKingdomCard KingdomCleared' : 'StatsKingdomCard';

            const Top = document.createElement('div');
            Top.className = 'StatsKingdomTop';
            const FlagImg = document.createElement('img');
            FlagImg.className = 'KingdomFlagImg';
            FlagImg.src = K.FlagSrc;
            FlagImg.alt = K.Name;
            const Info = document.createElement('div');
            Info.className = 'StatsKingdomInfo';
            const Name = document.createElement('div');
            Name.className = 'StatsKingdomName';
            Name.textContent = K.Name;
            const Band = document.createElement('div');
            Band.className = 'StatsKingdomBand';
            Band.textContent = `${K.EloLabel} · ${K.Cleared ? `${K.SlayerName} ✓` : `${K.DefeatedCount}/${K.TotalCount} defeated`}`;
            Info.appendChild(Name);
            Info.appendChild(Band);

            const ScytheImg = document.createElement('img');
            ScytheImg.className = K.Cleared ? 'StatsKingdomScythe' : 'StatsKingdomScythe LockedScythe';
            ScytheImg.src = K.ScytheSrc;
            ScytheImg.alt = K.SlayerName;
            ScytheImg.title = K.Cleared ? `${K.SlayerName} Unlocked` : `Defeat all 7 bots to unlock ${K.SlayerName}`;

            Top.appendChild(FlagImg);
            Top.appendChild(Info);
            Top.appendChild(ScytheImg);
            Card.appendChild(Top);

            const BarWrap = document.createElement('div');
            BarWrap.className = 'StatsKingdomBarWrap';
            const BarFill = document.createElement('div');
            BarFill.className = 'StatsKingdomBarFill';
            const Pct = K.TotalCount > Zero ? Math.round((K.DefeatedCount / K.TotalCount) * StatsPercentFull) : Zero;
            BarFill.style.width = `${Pct}%`;
            BarWrap.appendChild(BarFill);
            Card.appendChild(BarWrap);

            const BotsRow = document.createElement('div');
            BotsRow.className = 'StatsKingdomBotsRow';
            for (let BIdx = Zero; BIdx < K.Elos.length; BIdx += One) {
                const BotElo = K.Elos[BIdx];
                const Defeated = KingdomState.DefeatedSet.has(BotElo);
                const Pill = document.createElement('span');
                Pill.className = Defeated ? 'StatsKingdomBotChip BotDefeated' : 'StatsKingdomBotChip';
                const BotLabel = typeof GetBotName === 'function' ? GetBotName(BotElo) : String(BotElo);
                Pill.textContent = Defeated ? `${BotLabel} ✓` : BotLabel;
                BotsRow.appendChild(Pill);
            }
            Card.appendChild(BotsRow);
            Grid.appendChild(Card);
        }
        Section.appendChild(Grid);
        return Section;
    }

    // Builds the reusable "You [BADGE][BADGE]" Profile & XP banner used in Settings and Stats.
    static BuildProfileIdentityBanner(Gamify, OnRefresh, ShowBadgePicker) {
        // Renders player name, pinned rarity badges, rank, level, XP bar, and optional 1-click badge pinning row.
        const Banner = document.createElement('div');
        Banner.className = 'ProfileIdentityBanner';
        const Info = Gamify.GetLevelInfo();
        const Pinned = Gamify.GetPinnedBadgeObjects();
        const Top = document.createElement('div');
        Top.className = 'ProfileIdentityTop';

        const NameRow = document.createElement('div');
        NameRow.className = 'NameWithBadgesRow';
        const RankSlug = String(Info.Rank || 'Novice').replace(/\s+/g, '');
        const EmblemImg = document.createElement('img');
        EmblemImg.className = 'AcademyRankEmblem';
        EmblemImg.src = `Assets/AcademyRankEmblems/${RankSlug}.svg`;
        EmblemImg.alt = Info.Rank;
        EmblemImg.addEventListener('error', () => {
            EmblemImg.style.display = 'none';
        });
        NameRow.appendChild(EmblemImg);
        const NameEl = document.createElement('span');
        NameEl.className = 'PlayerDisplayName';
        NameEl.textContent = 'You';
        NameRow.appendChild(NameEl);
        for (let Index = Zero; Index < Pinned.length; Index += One) {
            const B = Pinned[Index];
            const Chip = document.createElement('span');
            Chip.className = `PlayerBadgeChip Rarity_${B.Rarity}`;
            Chip.title = `${B.Name}: ${B.Desc}`;
            const BIcon = document.createElement('i');
            BIcon.setAttribute('data-lucide', B.Icon);
            const BTxt = document.createElement('span');
            BTxt.textContent = B.Badge;
            Chip.appendChild(BIcon);
            Chip.appendChild(BTxt);
            NameRow.appendChild(Chip);
        }
        if (Gamify.State && Gamify.State.EquippedTitle) {
            const TitleTag = document.createElement('span');
            TitleTag.className = 'PlayerTitleTag';
            TitleTag.textContent = `· ${Gamify.State.EquippedTitle}`;
            NameRow.appendChild(TitleTag);
        }

        const RankBadge = document.createElement('span');
        RankBadge.className = 'Badge';
        RankBadge.textContent = `Lv ${Info.Level} · ${Info.Rank}`;
        Top.appendChild(NameRow);
        Top.appendChild(RankBadge);
        Banner.appendChild(Top);

        const XpMeta = document.createElement('div');
        XpMeta.className = 'XpMetaRow';
        const LeftXp = document.createElement('span');
        LeftXp.className = 'InlineStreakBadge';
        const XpImg = document.createElement('img');
        XpImg.className = 'InlineStreakIcon';
        XpImg.src = 'Assets/Icons/XpFlask.svg';
        XpImg.alt = '';
        const XpTxt = document.createElement('span');
        XpTxt.textContent = `${Info.TotalXp} Valex XP`;
        LeftXp.appendChild(XpImg);
        LeftXp.appendChild(XpTxt);
        const RightXp = document.createElement('span');
        RightXp.textContent = `${Info.CurrentLevelXp} / ${Info.NextLevelXp} XP to Lv ${Info.Level + One}`;
        XpMeta.appendChild(LeftXp);
        XpMeta.appendChild(RightXp);
        const Bar = document.createElement('div');
        Bar.className = 'XpProgressBar';
        const Fill = document.createElement('div');
        Fill.className = 'XpProgressFill';
        Fill.style.width = `${Info.ProgressPct}%`;
        Bar.appendChild(Fill);
        Banner.appendChild(XpMeta);
        Banner.appendChild(Bar);

        if (ShowBadgePicker) {
            const UnlockedList = Gamify.GetAchievementProgressList({}).filter((Item) => Item.Unlocked);
            if (UnlockedList.length > Zero) {
                const PickerRow = document.createElement('div');
                PickerRow.className = 'BadgePickerRow';
                const Hint = document.createElement('span');
                Hint.className = 'SettingsBgStatus';
                Hint.textContent = `Pin up to ${GamifyMaxPinnedBadges} badges:`;
                PickerRow.appendChild(Hint);
                for (let Index = Zero; Index < UnlockedList.length; Index += One) {
                    const Ach = UnlockedList[Index];
                    const PBtn = document.createElement('button');
                    PBtn.type = 'button';
                    PBtn.className = Ach.Pinned
                        ? `PlayerBadgeChip BadgePickerBtn PinnedBadge Rarity_${Ach.Rarity}`
                        : `PlayerBadgeChip BadgePickerBtn Rarity_${Ach.Rarity}`;
                    const PIcon = document.createElement('i');
                    PIcon.setAttribute('data-lucide', Ach.Icon);
                    const PTxt = document.createElement('span');
                    PTxt.textContent = Ach.Badge;
                    PBtn.appendChild(PIcon);
                    PBtn.appendChild(PTxt);
                    PBtn.addEventListener('click', () => {
                        Gamify.TogglePinnedBadge(Ach.Id);
                        if (typeof OnRefresh === 'function') {
                            OnRefresh();
                        }
                    });
                    PickerRow.appendChild(PBtn);
                }
                Banner.appendChild(PickerRow);
            }
        }
        return Banner;
    }

    // Builds the filterable Achievements & Trophies Wall card inside Stats.
    BuildTrophyWallBox(Gamify, GamifyMetrics, OnRefresh) {
        // Lists all 16 achievements with rarity borders, progress bars, and 1-click badge pinning.
        const Box = document.createElement('div');
        Box.className = 'StatsSectionBox';
        const List = Gamify.GetAchievementProgressList(GamifyMetrics || {});
        const UnlockedCount = List.filter((Item) => Item.Unlocked).length;
        const Head = document.createElement('div');
        Head.className = 'LessonCourseHeader';
        const Title = document.createElement('div');
        Title.className = 'StatsSectionTitle';
        Title.textContent = `Achievements & Trophies (${UnlockedCount}/${List.length})`;
        const FilterPills = document.createElement('div');
        FilterPills.className = 'GamesFilterPills';
        this.TrophyFilter = this.TrophyFilter || 'all';
        const Filters = [
            { Key: 'all', Label: 'All' },
            { Key: 'unlocked', Label: 'Unlocked' },
            { Key: 'locked', Label: 'Locked' }
        ];
        for (let Index = Zero; Index < Filters.length; Index += One) {
            const F = Filters[Index];
            const FBtn = document.createElement('button');
            FBtn.type = 'button';
            FBtn.className = this.TrophyFilter === F.Key ? 'PrimaryButton' : 'SecondaryButton';
            FBtn.textContent = F.Label;
            FBtn.addEventListener('click', () => {
                this.TrophyFilter = F.Key;
                if (typeof OnRefresh === 'function') {
                    OnRefresh();
                }
            });
            FilterPills.appendChild(FBtn);
        }
        Head.appendChild(Title);
        Head.appendChild(FilterPills);
        Box.appendChild(Head);

        const Filtered = List.filter((Item) => {
            if (this.TrophyFilter === 'unlocked') {
                return Item.Unlocked;
            }
            if (this.TrophyFilter === 'locked') {
                return !Item.Unlocked;
            }
            return true;
        });

        const Grid = document.createElement('div');
        Grid.className = 'TrophyWallGrid';
        for (let Index = Zero; Index < Filtered.length; Index += One) {
            const Ach = Filtered[Index];
            const Card = document.createElement('div');
            Card.className = Ach.Unlocked
                ? `TrophyCard TrophyUnlocked Rarity_${Ach.Rarity}`
                : 'TrophyCard TrophyCardLocked';
            const CardTop = document.createElement('div');
            CardTop.className = 'TrophyCardTop';
            const TWrap = document.createElement('div');
            TWrap.className = 'TrophyTitleWrap';
            const RarityCap = Ach.Rarity.charAt(Zero).toUpperCase() + Ach.Rarity.slice(One);
            const TrophyImg = document.createElement('img');
            TrophyImg.className = 'InlineStreakIcon';
            TrophyImg.src = `Assets/Trophies/Trophy${RarityCap}.svg`;
            TrophyImg.alt = '';
            const TName = document.createElement('span');
            TName.textContent = Ach.Name;
            TWrap.appendChild(TrophyImg);
            TWrap.appendChild(TName);
            const XpTag = document.createElement('span');
            XpTag.className = 'SettingsRangeValue';
            XpTag.textContent = `+${Ach.Xp} XP`;
            CardTop.appendChild(TWrap);
            CardTop.appendChild(XpTag);

            const Desc = document.createElement('div');
            Desc.className = 'SettingsBgStatus';
            Desc.textContent = Ach.Desc;

            const Bar = document.createElement('div');
            Bar.className = 'XpProgressBar';
            const Fill = document.createElement('div');
            Fill.className = 'XpProgressFill';
            Fill.style.width = `${Ach.Percent}%`;
            Bar.appendChild(Fill);

            const Foot = document.createElement('div');
            Foot.className = 'TrophyMetaRow';
            const Prog = document.createElement('span');
            Prog.textContent = Ach.Unlocked ? `Unlocked · ${Ach.Rarity}` : `${Ach.Current} / ${Ach.Target}`;
            Foot.appendChild(Prog);
            if (Ach.Unlocked) {
                const PinBtn = document.createElement('button');
                PinBtn.type = 'button';
                PinBtn.className = Ach.Pinned ? 'PrimaryButton' : 'SecondaryButton';
                PinBtn.textContent = Ach.Pinned ? 'Pinned' : 'Pin Badge';
                PinBtn.addEventListener('click', () => {
                    Gamify.TogglePinnedBadge(Ach.Id);
                    if (typeof OnRefresh === 'function') {
                        OnRefresh();
                    }
                });
                Foot.appendChild(PinBtn);
            }

            Card.appendChild(CardTop);
            Card.appendChild(Desc);
            Card.appendChild(Bar);
            Card.appendChild(Foot);
            Grid.appendChild(Card);
        }
        Box.appendChild(Grid);
        return Box;
    }

    // Builds the Deep Insights card summarizing phase accuracy, blundered pieces, and game length.
    BuildDeepInsightsBox(Games, VoidedGamesCount) {
        // Computes average move length and aggregates persisted Game Review insights.
        const Box = document.createElement('div');
        Box.className = 'StatsSectionBox';
        const Title = document.createElement('div');
        Title.className = 'StatsSectionTitle';
        Title.textContent = 'Deep Insights';
        Box.appendChild(Title);
        const Insights = this.LoadInsights();
        let TotalPlies = Zero;
        let CountedGames = Zero;
        for (let Index = Zero; Index < Games.length; Index += One) {
            const Hist = Games[Index] && Games[Index].History ? Games[Index].History : [];
            if (Hist.length > Zero) {
                TotalPlies += Hist.length;
                CountedGames += One;
            }
        }
        const AvgMoves = CountedGames > Zero ? Math.round(TotalPlies / (CountedGames * Two)) : Zero;
        const LengthRow = document.createElement('div');
        LengthRow.className = 'StatsOpeningRow';
        const LenLabel = document.createElement('span');
        LenLabel.textContent = 'Average Game Length';
        const LenVal = document.createElement('span');
        LenVal.className = 'StatsOpeningMeta';
        LenVal.textContent = CountedGames > Zero ? `${AvgMoves} moves` : '—';
        LengthRow.appendChild(LenLabel);
        LengthRow.appendChild(LenVal);
        Box.appendChild(LengthRow);

        // Estimates engine performance Elo from average Stockfish Game Review accuracy.
        const PerfRow = document.createElement('div');
        PerfRow.className = 'StatsOpeningRow';
        const PerfLabel = document.createElement('span');
        PerfLabel.textContent = 'Engine Performance Est.';
        const PerfVal = document.createElement('span');
        PerfVal.className = 'StatsOpeningMeta';
        if (Insights.ReviewAccCount > Zero) {
            const AvgAcc = Math.round(Insights.ReviewAccSum / Insights.ReviewAccCount);
            const EstPerfElo = Math.max(StatsMinElo, Math.round(AvgAcc * EnginePerfSlope - EnginePerfOffset));
            PerfVal.textContent = `~${EstPerfElo} Elo (${AvgAcc}% avg acc.)`;
        } else {
            PerfVal.textContent = 'Run a Game Review';
        }
        PerfRow.appendChild(PerfLabel);
        PerfRow.appendChild(PerfVal);
        Box.appendChild(PerfRow);

        // Displays Opening, Middlegame, and Endgame accuracy from reviewed games.
        const Phases = [
            { Label: 'Opening Accuracy', Sum: Insights.OpeningSum, Count: Insights.OpeningCount },
            { Label: 'Middlegame Accuracy', Sum: Insights.MiddlegameSum, Count: Insights.MiddlegameCount },
            { Label: 'Endgame Accuracy', Sum: Insights.EndgameSum, Count: Insights.EndgameCount }
        ];
        for (let Index = Zero; Index < Phases.length; Index += One) {
            const Phase = Phases[Index];
            const Row = document.createElement('div');
            Row.className = 'StatsOpeningRow';
            const Left = document.createElement('span');
            Left.textContent = Phase.Label;
            const Right = document.createElement('span');
            Right.className = 'StatsOpeningMeta';
            Right.textContent = Phase.Count > Zero ? `${Math.round(Phase.Sum / Phase.Count)}%` : 'Run a Game Review';
            Row.appendChild(Left);
            Row.appendChild(Right);
            Box.appendChild(Row);
        }

        // Identifies the piece type most frequently involved in player mistakes and blunders.
        const PieceEntries = Object.entries(Insights.BlunderedPieces || {}).sort((A, B) => B[One] - A[One]);
        const BlunderRow = document.createElement('div');
        BlunderRow.className = 'StatsOpeningRow';
        const BlunderLabel = document.createElement('span');
        BlunderLabel.textContent = 'Most Blundered Piece';
        const BlunderVal = document.createElement('span');
        BlunderVal.className = 'StatsOpeningMeta';
        if (PieceEntries.length > Zero) {
            const TopPiece = PieceEntries[Zero][Zero];
            const TopCount = PieceEntries[Zero][One];
            const PrettyName = TopPiece.charAt(Zero).toUpperCase() + TopPiece.slice(One);
            BlunderVal.textContent = `${PrettyName} (${TopCount})`;
        } else {
            BlunderVal.textContent = 'None yet';
        }
        BlunderRow.appendChild(BlunderLabel);
        BlunderRow.appendChild(BlunderVal);
        Box.appendChild(BlunderRow);
        if ((Number(VoidedGamesCount) || Zero) > Zero) {
            const FairRow = document.createElement('div');
            FairRow.className = 'StatsOpeningRow';
            const FairLabel = document.createElement('span');
            FairLabel.textContent = 'Fair Play Voided / Tampered';
            const FairVal = document.createElement('span');
            FairVal.className = 'StatsOpeningMeta';
            FairVal.textContent = `${VoidedGamesCount} excluded from Elo`;
            FairRow.appendChild(FairLabel);
            FairRow.appendChild(FairVal);
            Box.appendChild(FairRow);
        }
        return Box;
    }

    // Builds an individual hero metric card for the Stats Dashboard.
    BuildMetricCard(LabelText, ValueText, NoteText, ExtraClass, ArtPath) {
        // Creates a compact bordered card with label, prominent value, optional note, and right-side art.
        const Card = document.createElement('div');
        Card.className = ExtraClass ? `ReviewAccuracyCard ${ExtraClass}` : 'ReviewAccuracyCard';
        if (Array.isArray(ArtPath)) {
            for (let Index = Zero; Index < ArtPath.length; Index += One) {
                const ArtImg = document.createElement('img');
                ArtImg.className = Index === Zero ? 'StatsKpiArt StatsKpiArtBack' : 'StatsKpiArt StatsKpiArtFront';
                ArtImg.src = ArtPath[Index];
                ArtImg.alt = '';
                ArtImg.setAttribute('aria-hidden', 'true');
                Card.appendChild(ArtImg);
            }
        } else if (ArtPath) {
            const ArtImg = document.createElement('img');
            ArtImg.className = 'StatsKpiArt';
            ArtImg.src = ArtPath;
            ArtImg.alt = '';
            ArtImg.setAttribute('aria-hidden', 'true');
            Card.appendChild(ArtImg);
        }
        const Label = document.createElement('span');
        Label.className = 'ReviewAccuracySide';
        Label.textContent = LabelText;
        const Value = document.createElement('span');
        Value.className = 'ReviewAccuracyValue';
        Value.textContent = ValueText;
        Card.appendChild(Label);
        Card.appendChild(Value);
        if (NoteText) {
            const Note = document.createElement('span');
            Note.className = 'StatsSideSplit';
            Note.textContent = NoteText;
            Card.appendChild(Note);
        }
        return Card;
    }
}
