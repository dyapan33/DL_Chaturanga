// Defines Elo-tiered local tactical puzzles, storage keys, and reply timings.
const PuzzleStatsStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.PuzzleStats : 'ValexChessPuzzleStats_v1';
const TailoredStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.TailoredPuzzles : 'ValexChessTailoredPuzzles_v1';
const PuzzleReplyDelayMs = 450;
const MsPerDay = 86400000;
const DefaultPuzzleEloTier = 'auto';
const DefaultPlayerPuzzleElo = 1000;
const MinPlayerPuzzleElo = 400;
const MaxPlayerPuzzleElo = 2700;
const PuzzleEloKFactor = 35;
const PuzzleEloScaleDivisor = 400;
const MinPuzzleEloDelta = 5;
const TierBeginnerMax = 1050;
const TierIntermediateMax = 1550;
const TierAdvancedMax = 2050;
const TailoredBlunderThresholdCp = 150;
const TailoredMajorTacticCp = 500;
const TailoredMateThresholdCp = 9000;
const MaxTailoredScanGames = Five;
const MaxTailoredScanPositions = 25;
const MaxTailoredSolutionPlies = Three;
const MinGameFramesForTailored = Five;
const MaxTailoredCachedPuzzles = 35;
const TailoredSkipOpeningPlies = Three;
const PuzzleRushDurationSeconds = 180;
const MaxPuzzleRushStrikes = Three;
const AutoTierIntermediateSolved = Five;
const AutoTierAdvancedSolved = 15;
const AutoTierMasterSolved = 30;
const PuzzleEloTiers = [
    { Key: 'auto', Label: 'Auto (Progressive Difficulty)' },
    { Key: '800', Label: 'Beginner (600 - 1000 Elo)' },
    { Key: '1300', Label: 'Intermediate (1100 - 1500 Elo)' },
    { Key: '1800', Label: 'Advanced (1600 - 2000 Elo)' },
    { Key: '2300', Label: 'Master (2100 - 2500 Elo)' }
];
const PuzzleBank = [
    {
        Tier: '800',
        Title: 'Back Rank Mate',
        Rating: 750,
        ToDo: 'Try find mate by going to the back rank.',
        Theme: 'Mate in 1',
        Fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
        Pgn: '1. Re8#'
    },
    {
        Tier: '800',
        Title: 'Queen & King Corner Mate',
        Rating: 750,
        ToDo: 'Try find mate with your queen.',
        Theme: 'Mate in 1',
        Fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
        Pgn: '1. Qg7#'
    },
    {
        Tier: '800',
        Title: 'Black Back Rank Strike',
        Rating: 850,
        ToDo: 'Find mate with your rook.',
        Theme: 'Mate in 1',
        Fen: '4r1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1',
        Pgn: '1... Re1#'
    },
    {
        Tier: '800',
        Title: 'Black Queen Battery Mate',
        Rating: 950,
        ToDo: 'Find mate on the back rank with your queen.',
        Theme: 'Mate in 1',
        Fen: '6k1/5ppp/3q4/8/2b5/8/5PPP/6K1 b - - 1 2',
        Pgn: '1... Qd1#'
    },
    {
        Tier: '1300',
        Title: 'Opera Mate Pattern',
        Rating: 1350,
        ToDo: 'Sacrifice your queen to clear the back rank for mate.',
        Theme: 'Queen Sacrifice',
        Fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 1',
        Pgn: '1. Qb8+ Nxb8 2. Rd8#'
    },
    {
        Tier: '1300',
        Title: 'Greek Gift Sacrifice',
        Rating: 1350,
        ToDo: 'Sacrifice your bishop on h7 to expose the king.',
        Theme: 'King Attack',
        Fen: 'r1bq1rk1/ppp2ppp/2n5/3p4/3P4/2PB1N2/PP3PPP/R2Q1RK1 w - - 0 1',
        Pgn: '1. Bxh7+ Kxh7 2. Ng5+'
    },
    {
        Tier: '1300',
        Title: 'Arabian Corner Finish',
        Rating: 1250,
        ToDo: 'Deliver mate in the corner using your rook and knight.',
        Theme: 'Mate in 1',
        Fen: '7k/R7/5N2/8/8/8/6PP/6K1 w - - 0 1',
        Pgn: '1. Rh7#'
    },
    {
        Tier: '1300',
        Title: 'Knight Fork Win',
        Rating: 1150,
        ToDo: 'Win the queen with a checking knight capture.',
        Theme: 'Royal Fork',
        Fen: '6k1/5ppp/8/8/3n4/8/2Q2PPP/4K3 b - - 0 1',
        Pgn: '1... Nxc2+'
    },
    {
        Tier: '1800',
        Title: 'Philidor Smothered Mate',
        Rating: 1850,
        ToDo: 'Force a smothered checkmate with a queen sacrifice and knight.',
        Theme: 'Smothered Mate',
        Fen: 'r4rk1/ppp2Npp/8/8/8/1Q6/PPP2PPP/R5K1 w - - 0 1',
        Pgn: '1. Nh6+ Kh8 2. Qg8+ Rxg8 3. Nf7#'
    },
    {
        Tier: '1800',
        Title: 'Anastasia Mate Sacrifice',
        Rating: 1750,
        ToDo: 'Trap the king on the h-file with a knight check and queen sacrifice.',
        Theme: 'Mate in 3',
        Fen: '5rk1/1p3ppp/p7/5N2/8/7Q/PPP2PPP/2K1R3 w - - 0 1',
        Pgn: '1. Ne7+ Kh8 2. Qxh7+ Kxh7 3. Rh1#'
    },
    {
        Tier: '1800',
        Title: 'Boden Crossfire Mate',
        Rating: 1850,
        ToDo: 'Sacrifice your queen on c6 to open the diagonal for your bishop.',
        Theme: 'Queen Sacrifice',
        Fen: '2kr3r/pp1n1ppp/2p1p3/q7/1b1P4/2NB1Q2/PPP2PPP/2KR3R w - - 0 1',
        Pgn: '1. Qxc6+ bxc6 2. Ba6#'
    },
    {
        Tier: '1800',
        Title: 'Back Rank Deflection',
        Rating: 1650,
        ToDo: 'Capture on the back rank for immediate checkmate.',
        Theme: 'Deflection',
        Fen: '3r2k1/5ppp/8/8/8/8/1Q3PPP/3R2K1 w - - 0 1',
        Pgn: '1. Rxd8#'
    },
    {
        Tier: '2300',
        Title: 'Damiano Queen Sacrifice',
        Rating: 2250,
        ToDo: 'Infiltrate with your queen to force mate on g7.',
        Theme: 'Mate in 3',
        Fen: '5rk1/5p1p/5Pp1/8/8/7Q/6PP/4R1K1 w - - 0 1',
        Pgn: '1. Qh6 Kh8 2. Qg7#'
    },
    {
        Tier: '2300',
        Title: 'Double Rook Clearance',
        Rating: 2350,
        ToDo: 'Break through on e8 using your doubled rooks.',
        Theme: 'Mate in 3',
        Fen: 'r3r1k1/5ppp/8/8/8/6Q1/4RPPP/4R1K1 w - - 0 1',
        Pgn: '1. Rxe8+ Rxe8 2. Rxe8#'
    },
    {
        Tier: '2300',
        Title: 'Back Rank Queen Sacrifice',
        Rating: 2250,
        ToDo: 'Sacrifice your queen on e8 so your rook can deliver mate.',
        Theme: 'Mate in 2',
        Fen: 'r3r1k1/pp3ppp/8/8/8/4Q3/PPP2PPP/4R1K1 w - - 0 1',
        Pgn: '1. Qxe8+ Rxe8 2. Rxe8#'
    },
    {
        Tier: '2300',
        Title: 'Black Smothered Strike',
        Rating: 2450,
        ToDo: 'Shatter White\'s kingside with a forcing queen sacrifice on g2.',
        Theme: 'Mate in 3',
        Fen: '6k1/5ppp/8/8/4n3/5q2/5PPP/R4RK1 b - - 0 1',
        Pgn: '1... Qxg2+ 2. Kxg2'
    },
    {
        Tier: '800',
        Title: 'Corner Queen Mate',
        Rating: 750,
        ToDo: 'Deliver checkmate in one move with your queen protected by the bishop.',
        Theme: 'Mate in 1',
        Fen: '7k/6pp/8/8/2B5/5Q2/6PP/6K1 w - - 0 1',
        Pgn: '1. Qf8#'
    },
    {
        Tier: '800',
        Title: 'Rook Corridor Finish',
        Rating: 850,
        ToDo: 'Slide your rook to the eighth rank for an instant back-rank mate.',
        Theme: 'Back Rank Mate',
        Fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
        Pgn: '1. Ra8#'
    },
    {
        Tier: '800',
        Title: 'Black Rook Back Rank',
        Rating: 850,
        ToDo: 'Punish White\'s trapped king with a back-rank rook checkmate.',
        Theme: 'Back Rank Mate',
        Fen: '6k1/5ppp/8/8/3r4/8/5PPP/6K1 b - - 0 1',
        Pgn: '1... Rd1#'
    },
    {
        Tier: '800',
        Title: 'Simple Royal Fork',
        Rating: 950,
        ToDo: 'Jump your knight to fork the Black king and queen.',
        Theme: 'Fork',
        Fen: '4k3/8/3q4/8/4N3/8/8/4K3 w - - 0 1',
        Pgn: '1. Nxd6+'
    },
    {
        Tier: '1300',
        Title: 'Bishop Skewer Win',
        Rating: 1250,
        ToDo: 'Check the Black king along the diagonal to win the rook behind it.',
        Theme: 'Skewer',
        Fen: '6r1/8/4k3/8/8/8/2B5/7K w - - 0 1',
        Pgn: '1. Bb3+ Ke7 2. Bxg8'
    },
    {
        Tier: '1300',
        Title: 'Queen Fork on e5',
        Rating: 1350,
        ToDo: 'Check the king and attack the undefended rook on a5 at the same time.',
        Theme: 'Fork',
        Fen: '6k1/5ppp/8/r7/8/8/4QPPP/6K1 w - - 0 1',
        Pgn: '1. Qe8#'
    },
    {
        Tier: '1300',
        Title: 'Knight Smother Trap',
        Rating: 1350,
        ToDo: 'Deliver a crisp smothered mate with your knight.',
        Theme: 'Smothered Mate',
        Fen: '6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1',
        Pgn: '1. Nf7#'
    },
    {
        Tier: '1300',
        Title: 'Black Queen Infiltration',
        Rating: 1450,
        ToDo: 'Deliver checkmate on g2 with your queen supported by the knight.',
        Theme: 'Mate in 1',
        Fen: '6k1/5ppp/8/8/8/4nq2/5PPP/5RK1 b - - 0 1',
        Pgn: '1... Qxg2#'
    },
    {
        Tier: '1800',
        Title: 'Rook Clearance Mate',
        Rating: 1750,
        ToDo: 'Sacrifice your rook on e8 to clear the way for your second rook.',
        Theme: 'Mate in 2',
        Fen: '2r3k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1',
        Pgn: '1. Re8+ Rxe8 2. Rxe8#'
    },
    {
        Tier: '1800',
        Title: 'Arabian Mate Setup',
        Rating: 1850,
        ToDo: 'Coordinate your rook and knight to trap the Black king in the corner.',
        Theme: 'Mate in 1',
        Fen: '7k/7p/5N2/8/8/8/8/6RK w - - 0 1',
        Pgn: '1. Rg8#'
    },
    {
        Tier: '1800',
        Title: 'Pinned Defender Strike',
        Rating: 1850,
        ToDo: 'Coordinate your queen and long-diagonal bishop to mate on g7.',
        Theme: 'Mate in 1',
        Fen: '5rk1/5ppp/8/8/8/6Q1/1B3PPP/6K1 w - - 0 1',
        Pgn: '1. Qxg7#'
    },
    {
        Tier: '1800',
        Title: 'Black Back Rank Sacrifice',
        Rating: 1950,
        ToDo: 'Sacrifice your queen on e1 so your rook can deliver back-rank checkmate.',
        Theme: 'Back Rank Mate',
        Fen: '4r1k1/5ppp/8/8/8/8/4qPPP/4R1K1 b - - 0 1',
        Pgn: '1... Qxe1+ 2. Rxe1 Rxe1#'
    },
    {
        Tier: '2300',
        Title: 'Anastasia Mate Finish',
        Rating: 2250,
        ToDo: 'Use your knight on e7 to seal the escape squares and mate on the h-file.',
        Theme: 'Mate in 2',
        Fen: '5r2/4N1pk/7p/8/8/7Q/6PP/4R1K1 w - - 0 1',
        Pgn: '1. Qd3+ Kh8 2. Ng6+'
    },
    {
        Tier: '2300',
        Title: 'Queen Deflection Mate',
        Rating: 2350,
        ToDo: 'Deflect the defending rook with a queen sacrifice on c8.',
        Theme: 'Mate in 2',
        Fen: '2r3k1/5ppp/8/8/8/2Q5/5PPP/2R3K1 w - - 0 1',
        Pgn: '1. Qxc8+ Rxc8 2. Rxc8#'
    },
    {
        Tier: '2300',
        Title: 'Boden Bishop Criss-Cross',
        Rating: 2350,
        ToDo: 'Deliver a classic two-bishop criss-cross checkmate on a6.',
        Theme: 'Mate in 1',
        Fen: '2kr4/3p4/p7/8/5B2/8/8/5BK1 w - - 0 1',
        Pgn: '1. Bxa6#'
    },
    {
        Tier: '2300',
        Title: 'Black Rook Lift Mate',
        Rating: 2450,
        ToDo: 'Swing your queen to h2 with knight support to force mate.',
        Theme: 'Mate in 2',
        Fen: '6k1/5ppp/8/8/6n1/7q/5PPP/4RRK1 b - - 0 1',
        Pgn: '1... Qxh2#'
    }
];

// Manages Elo-tiered local tactical puzzles, daily rotation, and streak statistics.
class PuzzleManager {
    Initialize() {
        // Loads persisted puzzle streak, solved count, selected tier, and fetches Data/PuzzleBank.json.
        this.LastRandomKey = '';
        this.LastTailoredIndex = NegativeOne;
        this.ExternalBank = null;
        this.Stats = this.LoadStats();
        this.LoadExternalPuzzleBank();
    }

    // Loads the full tactical puzzle bank asynchronously from Data/PuzzleBank.json.
    LoadExternalPuzzleBank() {
        if (typeof fetch !== 'function') {
            return;
        }
        fetch('Data/PuzzleBank.json')
            .then((Res) => (Res.ok ? Res.json() : null))
            .then((List) => {
                if (Array.isArray(List) && List.length > Zero) {
                    this.ExternalBank = List;
                }
            })
            .catch(() => {
                // Keeps built-in fallback PuzzleBank when offline or unavailable.
            });
    }

    // Returns the loaded Data/PuzzleBank.json array or falls back to the built-in bank.
    GetActiveBank() {
        return Array.isArray(this.ExternalBank) && this.ExternalBank.length > Zero ? this.ExternalBank : PuzzleBank;
    }

    // Builds a fresh stats object with default Puzzle Elo and zeroed counters.
    BuildDefaultStats() {
        // Returns the baseline puzzle stats used when nothing is stored yet.
        return {
            Streak: Zero,
            BestStreak: Zero,
            Solved: Zero,
            Failed: Zero,
            PuzzleElo: DefaultPlayerPuzzleElo,
            LastEloDelta: Zero,
            BestRushScore: Zero,
            EloTier: DefaultPuzzleEloTier,
            ThemeFilter: 'all'
        };
    }

    // Reads saved puzzle stats, player Puzzle Elo, and preferred difficulty/theme filters.
    LoadStats() {
        // Safely parses stored JSON stats or returns defaults.
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return this.BuildDefaultStats();
        }
        try {
            const Raw = localStorage.getItem(PuzzleStatsStorageKey);
            if (!Raw) {
                return this.BuildDefaultStats();
            }
            const Parsed = JSON.parse(Raw);
            return {
                Streak: Number(Parsed.Streak) || Zero,
                BestStreak: Number(Parsed.BestStreak) || Zero,
                Solved: Number(Parsed.Solved) || Zero,
                Failed: Number(Parsed.Failed) || Zero,
                PuzzleElo: Number(Parsed.PuzzleElo) || DefaultPlayerPuzzleElo,
                LastEloDelta: Number(Parsed.LastEloDelta) || Zero,
                BestRushScore: Number(Parsed.BestRushScore) || Zero,
                EloTier: typeof Parsed.EloTier === 'string' ? Parsed.EloTier : DefaultPuzzleEloTier,
                ThemeFilter: typeof Parsed.ThemeFilter === 'string' ? Parsed.ThemeFilter : 'all'
            };
        } catch (Error) {
            return this.BuildDefaultStats();
        }
    }

    // Updates the stored personal best Puzzle Rush score if Score exceeds it.
    RecordRushScore(Score) {
        // Saves Score to BestRushScore in localStorage when a new record is set.
        if (Score > (this.Stats.BestRushScore || Zero)) {
            this.Stats.BestRushScore = Score;
            this.SaveStats();
        }
    }

    // Returns a Puzzle Rush puzzle scaled progressively from easier to harder tiers by Score.
    FetchRushPuzzle(Score) {
        // Steps through Beginner, Intermediate, Advanced, and Master pools as Score climbs.
        let TargetTier = '800';
        if (Score >= Nine) {
            TargetTier = '2300';
        } else if (Score >= Six) {
            TargetTier = '1800';
        } else if (Score >= Three) {
            TargetTier = '1300';
        }
        return this.FetchPuzzle(false, TargetTier, 'all');
    }

    // Persists updated puzzle statistics and Elo tier to localStorage.
    SaveStats() {
        // Writes the JSON stats object when localStorage is available.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(PuzzleStatsStorageKey, JSON.stringify(this.Stats));
        } catch (Error) {
            // Ignores storage quota errors.
        }
    }

    // Maps the player's solved puzzle count to a progressive difficulty tier key.
    ResolveAutoTier() {
        // Selects Beginner, Intermediate, Advanced, or Master based on Stats.Solved.
        const Solved = this.Stats ? (this.Stats.Solved || Zero) : Zero;
        if (Solved < AutoTierIntermediateSolved) {
            return '800';
        }
        if (Solved < AutoTierAdvancedSolved) {
            return '1300';
        }
        if (Solved < AutoTierMasterSolved) {
            return '1800';
        }
        return '2300';
    }

    // Updates and persists the selected puzzle difficulty tier key.
    SetEloTier(TierKey) {
        // Validates TierKey against PuzzleEloTiers before saving.
        const Valid = PuzzleEloTiers.some((Item) => Item.Key === TierKey);
        this.Stats.EloTier = Valid ? TierKey : DefaultPuzzleEloTier;
        this.SaveStats();
    }

    // Adjusts the player's Puzzle Elo up on a clean solve or down on a mistake/hint.
    ApplyEloResult(PuzzleRating, DidWin) {
        // Computes standard Elo delta clamped to MinPuzzleEloDelta and bounds PuzzleElo.
        const Current = this.Stats.PuzzleElo || DefaultPlayerPuzzleElo;
        const Target = Number(PuzzleRating) || DefaultPlayerPuzzleElo;
        const Expected = One / (One + Math.pow(Ten, (Target - Current) / PuzzleEloScaleDivisor));
        const Score = DidWin ? One : Zero;
        const RawDelta = Math.round(PuzzleEloKFactor * (Score - Expected));
        let Delta = RawDelta;
        if (DidWin && Delta < MinPuzzleEloDelta) {
            Delta = MinPuzzleEloDelta;
        } else if (!DidWin && Delta > -MinPuzzleEloDelta) {
            Delta = -MinPuzzleEloDelta;
        }
        const NextElo = Math.max(MinPlayerPuzzleElo, Math.min(MaxPlayerPuzzleElo, Current + Delta));
        this.Stats.LastEloDelta = NextElo - Current;
        this.Stats.PuzzleElo = NextElo;
        this.SaveStats();
        return this.Stats.LastEloDelta;
    }

    // Increments solved count, streak, and Puzzle Elo when a puzzle is completed.
    RecordSolved(UsedHintOrMistake, PuzzleRating) {
        // Awards Elo gain and streak increment when solved cleanly without hints or mistakes.
        this.Stats.Solved += One;
        if (!UsedHintOrMistake) {
            this.Stats.Streak += One;
            if (this.Stats.Streak > this.Stats.BestStreak) {
                this.Stats.BestStreak = this.Stats.Streak;
            }
            this.ApplyEloResult(PuzzleRating, true);
            return;
        }
        this.SaveStats();
    }

    // Records a failed move or hint use and lowers Puzzle Elo once per puzzle.
    RecordFailure(PuzzleRating) {
        // Counts the failure, resets Streak, and lowers PuzzleElo.
        this.Stats.Failed += One;
        this.Stats.Streak = Zero;
        return this.ApplyEloResult(PuzzleRating, false);
    }

    // Returns the sorted list of unique puzzle themes available in the active puzzle bank.
    GetAvailableThemes() {
        // Collects distinct Theme strings from GetActiveBank and prepends 'all'.
        const Bank = this.GetActiveBank();
        const Seen = {};
        const Themes = [];
        for (let Index = Zero; Index < Bank.length; Index += One) {
            const Theme = Bank[Index].Theme;
            if (Theme && !Seen[Theme]) {
                Seen[Theme] = true;
                Themes.push(Theme);
            }
        }
        Themes.sort();
        return ['all'].concat(Themes);
    }

    // Updates and persists the selected puzzle theme filter.
    SetThemeFilter(ThemeKey) {
        // Validates ThemeKey against available themes before saving.
        const Available = this.GetAvailableThemes();
        this.Stats.ThemeFilter = Available.includes(ThemeKey) ? ThemeKey : 'all';
        this.SaveStats();
    }

    // Selects and parses either today's Daily Puzzle or a Random Puzzle for EloTier and Theme.
    FetchPuzzle(IsDaily, EloTier, ThemeFilter) {
        // Resolves Auto mode and applies both Elo tier and optional theme filtering.
        const Bank = this.GetActiveBank();
        const RequestedTier = EloTier || this.Stats.EloTier || DefaultPuzzleEloTier;
        const TargetTier = RequestedTier === 'auto' ? this.ResolveAutoTier() : RequestedTier;
        const ActiveTheme = ThemeFilter || this.Stats.ThemeFilter || 'all';
        let Pool = Bank.filter((Item) => Item.Tier === TargetTier);
        if (ActiveTheme !== 'all') {
            const TierAndTheme = Pool.filter((Item) => Item.Theme === ActiveTheme);
            if (TierAndTheme.length > Zero) {
                Pool = TierAndTheme;
            } else {
                Pool = Bank.filter((Item) => Item.Theme === ActiveTheme);
            }
        }
        const ActivePool = Pool.length > Zero ? Pool : Bank;
        if (IsDaily) {
            const DayIndex = Math.floor(Date.now() / MsPerDay) % ActivePool.length;
            return this.ParsePuzzlePayload(ActivePool[DayIndex], true);
        }
        let Pick = Math.floor(Math.random() * ActivePool.length);
        const PickKey = `${TargetTier}_${ActiveTheme}_${Pick}`;
        if (ActivePool.length > One && PickKey === this.LastRandomKey) {
            Pick = (Pick + One) % ActivePool.length;
        }
        this.LastRandomKey = `${TargetTier}_${ActiveTheme}_${Pick}`;
        return this.ParsePuzzlePayload(ActivePool[Pick], false);
    }

    // Converts a puzzle entry (FEN + UCI Moves array or PGN) into validated UCI solution moves.
    ParsePuzzlePayload(RawData, IsDaily) {
        // Validates presence of FEN and either UCI Moves array or PGN string.
        if (!RawData || typeof RawData.Fen !== 'string') {
            return null;
        }
        const HasMoves = Array.isArray(RawData.Moves) && RawData.Moves.length > Zero;
        if (HasMoves) {
            const Parts = RawData.Fen.trim().split(/\s+/);
            const SideToMove = Parts[One] === 'b' ? 'b' : 'w';
            return {
                Title: String(RawData.Title || 'Tactical Puzzle').trim(),
                Rating: Number(RawData.Rating) || DefaultBotElo,
                ToDo: String(RawData.ToDo || 'Find the best winning move.').trim(),
                Theme: String(RawData.Theme || 'Tactics').trim(),
                Tier: String(RawData.Tier || DefaultPuzzleEloTier),
                Fen: RawData.Fen.trim(),
                SideToMove: SideToMove,
                SolutionUci: RawData.Moves.slice(),
                IsDaily: Boolean(IsDaily)
            };
        }
        if (typeof RawData.Pgn !== 'string') {
            return null;
        }
        const SanTokens = this.ExtractSanTokensFromPgn(RawData.Pgn);
        if (SanTokens.length === Zero) {
            return null;
        }

        // Steps through each SAN move on a scratch ChessGame to derive exact UCI moves.
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(RawData.Fen)) {
            return null;
        }
        const SideToMove = Scratch.WhiteTurn ? 'w' : 'b';
        const SolutionUci = [];
        for (let Index = Zero; Index < SanTokens.length; Index += One) {
            const MatchedUci = this.ResolveSanToUci(Scratch, SanTokens[Index]);
            if (!MatchedUci) {
                break;
            }
            SolutionUci.push(MatchedUci);
            Scratch.PlayerMove(MatchedUci);
        }
        if (SolutionUci.length === Zero) {
            return null;
        }
        return {
            Title: String(RawData.Title || 'Tactical Puzzle').trim(),
            Rating: Number(RawData.Rating) || DefaultBotElo,
            ToDo: String(RawData.ToDo || 'Find the best winning move.').trim(),
            Theme: String(RawData.Theme || 'Tactics').trim(),
            Tier: String(RawData.Tier || DefaultPuzzleEloTier),
            Fen: RawData.Fen.trim(),
            SideToMove: SideToMove,
            SolutionUci: SolutionUci,
            IsDaily: Boolean(IsDaily)
        };
    }

    // Extracts clean ordered SAN move tokens from a PGN string.
    ExtractSanTokensFromPgn(PgnText) {
        // Strips tag headers, comments, variations, NAGs, move numbers, and result markers.
        let Body = String(PgnText || '');
        Body = Body.replace(/\[[^\]]*\]/g, ' ');
        Body = Body.replace(/\{[^}]*\}/g, ' ');
        let Prev = '';
        while (Prev !== Body) {
            Prev = Body;
            Body = Body.replace(/\([^()]*\)/g, ' ');
        }
        Body = Body.replace(/\$\d+/g, ' ');
        Body = Body.replace(/\d+\.(\.\.)?/g, ' ');
        const RawTokens = Body.trim().split(/\s+/);
        const ResultTokens = ['1-0', '0-1', '1/2-1/2', '*'];
        const CleanTokens = [];
        for (let Index = Zero; Index < RawTokens.length; Index += One) {
            const Token = RawTokens[Index].trim();
            if (Token === '' || ResultTokens.includes(Token)) {
                continue;
            }
            CleanTokens.push(Token.replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O'));
        }
        return CleanTokens;
    }

    // Matches a single SAN move string against legal moves in the current Scratch position.
    ResolveSanToUci(ScratchGame, SanToken) {
        // Compares normalized SAN strings against ChessGame.FormatMoveAsSan output.
        const Wanted = SanToken.replace(/[+#!?]+$/g, '');
        const LegalMoves = ScratchGame.GetState().LegalMoves;
        for (let Index = Zero; Index < LegalMoves.length; Index += One) {
            const CandidateUci = LegalMoves[Index];
            const CandidateSan = ScratchGame.FormatMoveAsSan(CandidateUci).replace(/[+#!?]+$/g, '');
            if (CandidateSan === Wanted) {
                return CandidateUci;
            }
        }
        return '';
    }

    // Loads previously discovered tailored puzzles and scanned game signatures from localStorage.
    LoadTailoredCache() {
        // Safely parses the tailored puzzle cache or returns an empty structure.
        const EmptyCache = { ScannedKeys: {}, Puzzles: [] };
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return EmptyCache;
        }
        try {
            const Raw = localStorage.getItem(TailoredStorageKey);
            if (!Raw) {
                return EmptyCache;
            }
            const Parsed = JSON.parse(Raw);
            return {
                ScannedKeys: (Parsed && Parsed.ScannedKeys && typeof Parsed.ScannedKeys === 'object') ? Parsed.ScannedKeys : {},
                Puzzles: (Parsed && Array.isArray(Parsed.Puzzles)) ? Parsed.Puzzles : []
            };
        } catch (Error) {
            return EmptyCache;
        }
    }

    // Persists discovered tailored puzzles and scanned game keys to localStorage.
    SaveTailoredCache(CacheObj) {
        // Trims stored tailored puzzles to MaxTailoredCachedPuzzles before writing.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        const Trimmed = {
            ScannedKeys: CacheObj.ScannedKeys || {},
            Puzzles: (CacheObj.Puzzles || []).slice(Zero, MaxTailoredCachedPuzzles)
        };
        try {
            localStorage.setItem(TailoredStorageKey, JSON.stringify(Trimmed));
        } catch (Error) {
            // Ignores storage quota errors.
        }
    }

    // Wraps ChessBot.AnalyzePositionAsync in a Promise for sequential game scanning.
    AnalyzeSinglePosition(BotInstance, FenString) {
        // Resolves with Stockfish's BestMove, ScoreCp, and PvMoves for FenString.
        return new Promise((Resolve) => {
            if (!BotInstance || typeof BotInstance.AnalyzePositionAsync !== 'function') {
                Resolve(null);
                return;
            }
            BotInstance.AnalyzePositionAsync(FenString, (Result) => Resolve(Result));
        });
    }

    // Validates a Stockfish principal variation line into an odd-length legal UCI sequence.
    BuildValidatedPvLine(FenString, PvMoves, BestMove) {
        // Steps through PvMoves on a scratch ChessGame so every reply is guaranteed legal.
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(FenString)) {
            return [];
        }
        const Candidates = (Array.isArray(PvMoves) && PvMoves.length > Zero) ? PvMoves : [BestMove];
        const Validated = [];
        for (let Index = Zero; Index < Candidates.length && Validated.length < MaxTailoredSolutionPlies; Index += One) {
            const MoveUci = Candidates[Index];
            const Legal = Scratch.GetState().LegalMoves;
            if (!MoveUci || !Legal.includes(MoveUci)) {
                break;
            }
            Validated.push(MoveUci);
            Scratch.PlayerMove(MoveUci);
            if (Scratch.GetState().GameOver) {
                break;
            }
        }
        if (Validated.length > One && (Validated.length % Two) === Zero) {
            Validated.pop();
        }
        return Validated;
    }

    // Scans saved games with Stockfish to generate tailored puzzles from the player's mistakes.
    async ScanGamesForTailoredPuzzles(GamesArray, BotInstance, OnProgress, ForceRescan) {
        // Loads cached tailored puzzles and collects unanalyzed player-turn positions.
        const Cache = ForceRescan ? { ScannedKeys: {}, Puzzles: [] } : this.LoadTailoredCache();
        const EligibleGames = (GamesArray || []).filter(
            (Item) => Item && !Item.IsSandbox && Array.isArray(Item.Frames) && Item.Frames.length >= MinGameFramesForTailored
        ).slice(Zero, MaxTailoredScanGames);

        // Builds a bounded queue of unanalyzed player moves across recent saved games.
        const ScanQueue = [];
        for (let GameIdx = Zero; GameIdx < EligibleGames.length; GameIdx += One) {
            const GameRec = EligibleGames[GameIdx];
            const SigKey = `${GameRec.Id}_${GameRec.History ? GameRec.History.length : Zero}`;
            if (Cache.ScannedKeys[SigKey]) {
                continue;
            }
            const PlayerColor = GameRec.PlayerColor === 'b' ? 'b' : 'w';
            const HistoryArr = GameRec.History || [];
            const SanArr = GameRec.SanHistory || [];
            for (let MoveIdx = TailoredSkipOpeningPlies; MoveIdx < HistoryArr.length && ScanQueue.length < MaxTailoredScanPositions; MoveIdx += One) {
                const BeforeFrame = GameRec.Frames[MoveIdx];
                const AfterFrame = GameRec.Frames[MoveIdx + One];
                if (!BeforeFrame || !AfterFrame || typeof BeforeFrame.Fen !== 'string') {
                    continue;
                }
                const FenParts = BeforeFrame.Fen.split(' ');
                const SideAtFrame = FenParts.length > One ? FenParts[One] : 'w';
                if (SideAtFrame !== PlayerColor) {
                    continue;
                }
                ScanQueue.push({
                    GameRec: GameRec,
                    SigKey: SigKey,
                    BeforeFen: BeforeFrame.Fen,
                    AfterFen: AfterFrame.Fen,
                    PlayedUci: HistoryArr[MoveIdx],
                    PlayedSan: SanArr[MoveIdx] || HistoryArr[MoveIdx],
                    PlayerColor: PlayerColor
                });
            }
            Cache.ScannedKeys[SigKey] = true;
        }

        // Evaluates each candidate turn with Stockfish to find missed tactics and blunders.
        for (let Index = Zero; Index < ScanQueue.length; Index += One) {
            if (OnProgress) {
                OnProgress(Index + One, ScanQueue.length);
            }
            const Task = ScanQueue[Index];
            const BestEval = await this.AnalyzeSinglePosition(BotInstance, Task.BeforeFen);
            if (!BestEval || !BestEval.BestMove || BestEval.BestMove === Task.PlayedUci) {
                continue;
            }
            const AfterEval = await this.AnalyzeSinglePosition(BotInstance, Task.AfterFen);
            if (!AfterEval) {
                continue;
            }
            const PlayedScoreCp = -AfterEval.ScoreCp;
            const SwingCp = BestEval.ScoreCp - PlayedScoreCp;
            if (SwingCp < TailoredBlunderThresholdCp) {
                continue;
            }
            const SolutionUci = this.BuildValidatedPvLine(Task.BeforeFen, BestEval.PvMoves, BestEval.BestMove);
            if (SolutionUci.length === Zero) {
                continue;
            }
            let ThemeLabel = 'Missed Advantage';
            if (BestEval.ScoreCp >= TailoredMateThresholdCp) {
                ThemeLabel = 'Missed Checkmate';
            } else if (SwingCp >= TailoredMajorTacticCp) {
                ThemeLabel = 'Missed Winning Tactic';
            }
            const PuzzleEntry = {
                Title: `Missed Tactic vs ${Task.GameRec.OpponentLabel || 'Opponent'}`,
                Rating: Number(Task.GameRec.BotElo) || this.Stats.PuzzleElo || DefaultPlayerPuzzleElo,
                ToDo: `You played ${Task.PlayedSan} here — find the engine's stronger move.`,
                Theme: ThemeLabel,
                Tier: 'tailored',
                Fen: Task.BeforeFen,
                SideToMove: Task.PlayerColor,
                PlayedSan: Task.PlayedSan,
                SolutionUci: SolutionUci,
                IsDaily: false,
                IsTailored: true,
                SourceGameId: Task.GameRec.Id
            };
            const AlreadyExists = Cache.Puzzles.some(
                (Existing) => Existing.Fen === PuzzleEntry.Fen && Existing.SolutionUci[Zero] === PuzzleEntry.SolutionUci[Zero]
            );
            if (!AlreadyExists) {
                Cache.Puzzles.unshift(PuzzleEntry);
            }
        }
        this.SaveTailoredCache(Cache);
        return Cache.Puzzles;
    }

    // Picks the next tailored puzzle from the discovered list without immediate repeats.
    PickNextTailoredPuzzle(TailoredList) {
        // Cycles through TailoredList and returns null when empty.
        if (!Array.isArray(TailoredList) || TailoredList.length === Zero) {
            return null;
        }
        const NextIndex = (this.LastTailoredIndex + One) % TailoredList.length;
        this.LastTailoredIndex = NextIndex;
        return TailoredList[NextIndex];
    }
}
