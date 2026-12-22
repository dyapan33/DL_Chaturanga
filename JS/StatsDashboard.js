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
const InsightsStorageKey = 'ValexChessInsights_v1';
const EloResetStorageKey = 'ValexChessEloReset_v1';
const DailyStreakStorageKey = 'ValexChessDailyStreak_v1';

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

    // Computes estimated local Elo, W/L/D splits, daily streak, game win streak, recent form, and top openings.
    ComputeStats(Games, PuzzleStats) {
        // Filters finished non-sandbox games in chronological order for rating progression.
        const Finished = (Games || [])
            .filter((Item) => Item && Item.GameOver && !Item.IsSandbox)
            .slice()
            .sort((A, B) => (A.CreatedAt || Zero) - (B.CreatedAt || Zero));
        let Rating = StatsBaseElo;
        let FideRating = FideBaseElo;
        let FideGamesPlayed = Zero;
        let FideProvisionalOppSum = Zero;
        let FideProvisionalScoreSum = Zero;
        let FideReachedMaster = false;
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
                const Expected = One / (One + Math.pow(StatsEloExpBase, (OppElo - Rating) / StatsEloScale));
                Rating = Math.max(StatsMinElo, Math.round(Rating + StatsEloKFactor * (ActualScore - Expected)));

                // Updates FIDE Elo only on qualifying standard games using Article 8.2 provisional Rp then K=40/20/10.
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
            FideElo: FideRating,
            FideGamesPlayed: FideGamesPlayed,
            FideProvisional: FideGamesPlayed < FideProvisionalGames,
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

        // Renders the unified Valex XP, Level, Rank, and "You [BADGE][BADGE]" identity banner when Gamify is available.
        if (Gamify) {
            Panel.appendChild(StatsDashboardView.BuildProfileIdentityBanner(Gamify, () => {
                this.Render(Games, PuzzleStats, Gamify, GamifyMetrics);
            }, false));
        }

        // Builds the 6 hero metric cards (Valex Elo, Elo FIDE Formula, Games, Streak, Puzzles, Rush).
        const HeroGrid = document.createElement('div');
        HeroGrid.className = 'StatsHeroGrid';
        HeroGrid.appendChild(this.BuildMetricCard('Valex Elo', String(Data.MergedElo), '', 'StatsEloCard'));
        const FideNote = Data.FideProvisional
            ? `Provisional (${Data.FideGamesPlayed}/${FideProvisionalGames}) · Unofficial`
            : 'Unofficial';
        HeroGrid.appendChild(this.BuildMetricCard('Elo (FIDE Formula)', String(Data.FideElo), FideNote, 'StatsEloCard'));
        HeroGrid.appendChild(this.BuildMetricCard('Games Played', String(Data.TotalGames), '', 'StatsArtCard', ['Assets/StatArt/ChessKingWhite.svg', 'Assets/StatArt/ChessKingBlack.svg']));
        const StreakArt = Data.StreakStatus === 'frozen'
            ? 'Assets/Icons/StreakFrozen.svg'
            : (Data.StreakStatus === 'active' ? 'Assets/StatArt/PlayStreak.svg' : 'Assets/Icons/StreakNone.svg');
        const StreakClass = Data.StreakStatus === 'frozen'
            ? 'StatsArtCard StatsStreakFrozenCard'
            : (Data.StreakStatus === 'active' ? 'StatsArtCard StatsStreakActiveCard' : 'StatsArtCard');
        const StreakNote = Data.StreakStatus === 'frozen' ? 'Frozen — play today!' : '';
        HeroGrid.appendChild(this.BuildMetricCard('Daily Streak', `${Data.StreakDays}d`, StreakNote, StreakClass, StreakArt));
        const GameStreakArt = Data.GameStreak > Zero ? 'Assets/StatArt/PlayStreak.svg' : 'Assets/Icons/StreakNone.svg';
        const GameStreakClass = Data.GameStreak > Zero ? 'StatsArtCard StatsStreakActiveCard' : 'StatsArtCard';
        HeroGrid.appendChild(this.BuildMetricCard('Game Streak', `${Data.GameStreak}W`, 'Consecutive wins', GameStreakClass, GameStreakArt));
        HeroGrid.appendChild(this.BuildMetricCard('Puzzles Solved', String(Data.PuzzleSolved), '', 'StatsArtCard', 'Assets/StatArt/PuzzlesSolved.svg'));
        HeroGrid.appendChild(this.BuildMetricCard('Best Rush', String(Data.BestRushScore), '', 'StatsArtCard', 'Assets/StatArt/BestRush.svg'));
        Panel.appendChild(HeroGrid);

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

        // Builds the Achievements & Trophies Wall when Gamify is available.
        if (Gamify) {
            Panel.appendChild(this.BuildTrophyWallBox(Gamify, GamifyMetrics, () => {
                this.Render(Games, PuzzleStats, Gamify, GamifyMetrics);
            }));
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
