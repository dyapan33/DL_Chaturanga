// Defines storage keys, XP curves, ranks, achievements, badges, and unlockable Signature Themes.
const GamifyStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Gamify : 'ValexChessGamify_v1';
const GamifyLegacyAcademyKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Academy : 'ValexChessAcademy_v1';
const GamifyBaseLevelXp = 150;
const GamifyLevelStepXp = 75;
const GamifyMaxPinnedBadges = Three;
const GamifyGiantSlayerGap = 200;
const GamifyMinGamePlies = Five;
const GamifyXpWin = 75;
const GamifyXpDraw = 45;
const GamifyXpLoss = 25;
const GamifyXpCheckmateBonus = 25;
const GamifyXpGiantSlayer = 50;
const GamifyXpDailyPuzzle = 35;
const GamifyXpRandomPuzzle = 25;
const GamifyXpTailoredPuzzle = 30;
const GamifyXpRushPerSolve = Ten;
const GamifyXpBattleWin = 45;
const GamifyXpReviewBase = 35;
const GamifyXpReviewHighAcc = 35;
const GamifyXpReviewAccGate = 85;
const GamifyXpTournWin = 95;
const GamifyXpTournChamp = 250;
const GamifyRanks = [
    { MinLevel: One, Name: 'Novice' },
    { MinLevel: Three, Name: 'Apprentice' },
    { MinLevel: Five + One, Name: 'Club Player' },
    { MinLevel: Ten, Name: 'Tactician' },
    { MinLevel: 15, Name: 'Strategist' },
    { MinLevel: 21, Name: 'Candidate Master' },
    { MinLevel: 27 + One, Name: 'Master' },
    { MinLevel: 35, Name: 'Grandmaster' },
    { MinLevel: 45, Name: 'Valex Legend' }
];
const GamifySignatureThemes = [
    {
        Id: 'valex_classic',
        Name: 'Valex Classic',
        Subtitle: 'Signature blue & obsidian slate',
        UnlockText: 'Unlocked by default',
        RequiredLevel: One,
        RequiredAchievement: '',
        ThemeMode: 'dark',
        PrimaryHex: '#059BFA',
        BoardLightHex: '#E1EDF9',
        BoardDarkHex: '#3773A5',
        CustomPigments: {}
    },
    {
        Id: 'emerald_gm',
        Name: 'Emerald Grandmaster',
        Subtitle: 'Deep forest dark & tournament green',
        UnlockText: 'Reach Level 3 or unlock First Victory',
        RequiredLevel: Three,
        RequiredAchievement: 'first_victory',
        ThemeMode: 'dark',
        PrimaryHex: '#10B981',
        BoardLightHex: '#EEEED2',
        BoardDarkHex: '#769656',
        CustomPigments: {
            '--CanvasBg': 'rgb(11, 19, 15)',
            '--PanelBack': 'rgb(17, 29, 23)',
            '--SurfaceElevated': 'rgb(25, 41, 33)',
            '--PanelBorder': 'rgb(39, 65, 51)'
        }
    },
    {
        Id: 'obsidian_gold',
        Name: 'Obsidian Gold',
        Subtitle: 'Pitch obsidian, gilded amber & walnut',
        UnlockText: 'Reach Level 6 or unlock Checkmate Artist',
        RequiredLevel: Five + One,
        RequiredAchievement: 'checkmate_artist',
        ThemeMode: 'dark',
        PrimaryHex: '#F59E0B',
        BoardLightHex: '#F0D9B5',
        BoardDarkHex: '#B58863',
        CustomPigments: {
            '--CanvasBg': 'rgb(11, 11, 13)',
            '--PanelBack': 'rgb(21, 19, 17)',
            '--SurfaceElevated': 'rgb(33, 29, 25)',
            '--PanelBorder': 'rgb(61, 51, 39)'
        }
    },
    {
        Id: 'royal_velvet',
        Name: 'Royal Velvet',
        Subtitle: 'Midnight plum & royal purple board',
        UnlockText: 'Reach Level 10 or unlock Tactics Machine',
        RequiredLevel: Ten,
        RequiredAchievement: 'tactics_machine',
        ThemeMode: 'dark',
        PrimaryHex: '#8B5CF6',
        BoardLightHex: '#EDE9FE',
        BoardDarkHex: '#6D28D9',
        CustomPigments: {
            '--CanvasBg': 'rgb(15, 13, 25)',
            '--PanelBack': 'rgb(25, 21, 39)',
            '--SurfaceElevated': 'rgb(35, 29, 55)',
            '--PanelBorder': 'rgb(59, 49, 89)'
        }
    },
    {
        Id: 'crimson_duelist',
        Name: 'Crimson Duelist',
        Subtitle: 'Charcoal steel & sharp crimson accents',
        UnlockText: 'Reach Level 15 or unlock Giant Slayer',
        RequiredLevel: 15,
        RequiredAchievement: 'giant_slayer',
        ThemeMode: 'dark',
        PrimaryHex: '#EF4444',
        BoardLightHex: '#CBD5E1',
        BoardDarkHex: '#475569',
        CustomPigments: {
            '--CanvasBg': 'rgb(17, 13, 15)',
            '--PanelBack': 'rgb(27, 21, 23)',
            '--SurfaceElevated': 'rgb(39, 31, 33)',
            '--PanelBorder': 'rgb(69, 49, 53)'
        }
    },
    {
        Id: 'solar_daylight',
        Name: 'Solar Daylight',
        Subtitle: 'Warm ivory light mode & classic wood',
        UnlockText: 'Reach Level 20 or unlock Streak Keeper',
        RequiredLevel: 20,
        RequiredAchievement: 'streak_keeper',
        ThemeMode: 'light',
        PrimaryHex: '#D97706',
        BoardLightHex: '#F0D9B5',
        BoardDarkHex: '#B58863',
        CustomPigments: {
            '--CanvasBg': 'rgb(251, 247, 239)',
            '--PanelBack': 'rgb(255, 253, 249)',
            '--SurfaceElevated': 'rgb(245, 239, 227)',
            '--PanelBorder': 'rgb(225, 213, 193)'
        }
    },
    {
        Id: 'valex_legend',
        Name: 'Valex Legend',
        Subtitle: 'Deep sapphire & electric cyan mastery',
        UnlockText: 'Reach Level 30 or unlock Precision Engine',
        RequiredLevel: 30,
        RequiredAchievement: 'precision_engine',
        ThemeMode: 'dark',
        PrimaryHex: '#06B6D4',
        BoardLightHex: '#E0F2FE',
        BoardDarkHex: '#0369A1',
        CustomPigments: {
            '--CanvasBg': 'rgb(9, 15, 25)',
            '--PanelBack': 'rgb(15, 25, 39)',
            '--SurfaceElevated': 'rgb(23, 37, 57)',
            '--PanelBorder': 'rgb(39, 65, 95)'
        }
    }
];
const ValexKingdoms = [
    {
        Id: 'verdant',
        Name: 'Verdant Vale',
        EloLabel: '1 – 600 Elo',
        SlayerName: 'Verdant Slayer',
        FlagSrc: 'Assets/Kingdoms/FlagVerdant.svg',
        ScytheSrc: 'Assets/Trophies/ScytheGreen.svg',
        AccentHex: '#10B981',
        MetricKey: 'VerdantDefeated',
        Elos: [1, 100, 200, 300, 400, 500, 600]
    },
    {
        Id: 'azure',
        Name: 'Azure Reach',
        EloLabel: '700 – 1300 Elo',
        SlayerName: 'Azure Slayer',
        FlagSrc: 'Assets/Kingdoms/FlagAzure.svg',
        ScytheSrc: 'Assets/Trophies/ScytheBlue.svg',
        AccentHex: '#059BFA',
        MetricKey: 'AzureDefeated',
        Elos: [700, 800, 900, 1000, 1100, 1200, 1300]
    },
    {
        Id: 'sunspire',
        Name: 'Sunspire Citadel',
        EloLabel: '1400 – 2000 Elo',
        SlayerName: 'Sunspire Slayer',
        FlagSrc: 'Assets/Kingdoms/FlagSunspire.svg',
        ScytheSrc: 'Assets/Trophies/ScytheGold.svg',
        AccentHex: '#F59E0B',
        MetricKey: 'SunspireDefeated',
        Elos: [1400, 1500, 1600, 1700, 1800, 1900, 2000]
    },
    {
        Id: 'crimson',
        Name: 'Crimson Dominion',
        EloLabel: '2100 – 2700 Elo',
        SlayerName: 'Dominion Slayer',
        FlagSrc: 'Assets/Kingdoms/FlagCrimson.svg',
        ScytheSrc: 'Assets/Trophies/ScytheRed.svg',
        AccentHex: '#EF4444',
        MetricKey: 'CrimsonDefeated',
        Elos: [2100, 2200, 2300, 2400, 2500, 2600, 2700]
    }
];

// Returns the Kingdom metadata matching the given bot Elo rating.
function GetKingdomForBotElo(BotElo) {
    const Rating = Number(BotElo) || DefaultBotElo;
    for (let Idx = Zero; Idx < ValexKingdoms.length; Idx += One) {
        if (ValexKingdoms[Idx].Elos.includes(Rating)) {
            return ValexKingdoms[Idx];
        }
    }
    if (Rating <= 600) {
        return ValexKingdoms[Zero];
    }
    if (Rating <= 1300) {
        return ValexKingdoms[One];
    }
    if (Rating <= 2000) {
        return ValexKingdoms[One + One];
    }
    return ValexKingdoms[Three];
}

// Computes defeated bot Elos and per-kingdom completion progress from saved games.
function ComputeValexKingdomProgress(Games) {
    const DefeatedSet = new Set();
    const List = Array.isArray(Games) ? Games : [];
    for (let Idx = Zero; Idx < List.length; Idx += One) {
        const Rec = List[Idx];
        if (!Rec || !Rec.GameOver || Rec.IsSandbox || Rec.IsMultiplayer) {
            continue;
        }
        const Lower = String(Rec.Result || '').toLowerCase();
        const Side = Rec.PlayerColor === 'b' ? 'black' : 'white';
        const IsWin = Lower.includes('you win') || Lower.includes(`${Side} wins`);
        if (IsWin && Rec.BotElo) {
            DefeatedSet.add(Number(Rec.BotElo));
        }
    }
    const Metrics = {
        VerdantDefeated: Zero,
        AzureDefeated: Zero,
        SunspireDefeated: Zero,
        CrimsonDefeated: Zero
    };
    const Kingdoms = ValexKingdoms.map((K) => {
        let Count = Zero;
        for (let EIdx = Zero; EIdx < K.Elos.length; EIdx += One) {
            if (DefeatedSet.has(K.Elos[EIdx])) {
                Count += One;
            }
        }
        Metrics[K.MetricKey] = Count;
        return Object.assign({}, K, {
            DefeatedCount: Count,
            TotalCount: K.Elos.length,
            Cleared: Count >= K.Elos.length
        });
    });
    return { DefeatedSet: DefeatedSet, Kingdoms: Kingdoms, Metrics: Metrics };
}

const GamifyAchievements = [
    { Id: 'first_victory', Name: 'First Victory', Badge: 'Victor', Desc: 'Win your first non-sandbox game.', Icon: 'trophy', Rarity: 'common', Xp: 75, Target: One, Metric: 'Wins' },
    { Id: 'checkmate_artist', Name: 'Checkmate Artist', Badge: 'Checkmate', Desc: 'Deliver 5 checkmates in games.', Icon: 'crown', Rarity: 'rare', Xp: 150, Target: Five, Metric: 'Checkmates' },
    { Id: 'giant_slayer', Name: 'Giant Slayer', Badge: 'Giant Slayer', Desc: 'Beat an opponent 200+ Elo higher than you.', Icon: 'swords', Rarity: 'epic', Xp: 225, Target: One, Metric: 'GiantSlayers' },
    { Id: 'unstoppable', Name: 'Unstoppable', Badge: 'Unstoppable', Desc: 'Reach a 5-game win streak.', Icon: 'flame', Rarity: 'epic', Xp: 200, Target: Five, Metric: 'BestGameStreak' },
    { Id: 'centurion', Name: 'Centurion', Badge: 'Centurion', Desc: 'Complete 50 non-sandbox games.', Icon: 'shield', Rarity: 'legendary', Xp: 350, Target: 50, Metric: 'GamesPlayed' },
    { Id: 'sharp_eye', Name: 'Sharp Eye', Badge: 'Sharp Eye', Desc: 'Solve 10 tactical puzzles.', Icon: 'eye', Rarity: 'common', Xp: 75, Target: Ten, Metric: 'PuzzlesSolved' },
    { Id: 'tactics_machine', Name: 'Tactics Machine', Badge: 'Tactician', Desc: 'Solve 50 tactical puzzles.', Icon: 'zap', Rarity: 'rare', Xp: 200, Target: 50, Metric: 'PuzzlesSolved' },
    { Id: 'rush_hour', Name: 'Rush Hour', Badge: 'Speedster', Desc: 'Score 15 or more in Puzzle Rush.', Icon: 'timer', Rarity: 'rare', Xp: 175, Target: 15, Metric: 'BestRush' },
    { Id: 'battle_victor', Name: 'Battle Victor', Badge: 'Duelist', Desc: 'Win a live Puzzle Battle.', Icon: 'crosshair', Rarity: 'rare', Xp: 150, Target: One, Metric: 'BattleWins' },
    { Id: 'self_aware', Name: 'Self-Aware', Badge: 'Analyst', Desc: 'Complete 5 full Game Reviews.', Icon: 'search', Rarity: 'common', Xp: 100, Target: Five, Metric: 'ReviewsCount' },
    { Id: 'precision_engine', Name: 'Precision Engine', Badge: '90%+ Club', Desc: 'Score 90%+ accuracy in a Game Review.', Icon: 'sparkles', Rarity: 'legendary', Xp: 300, Target: 90, Metric: 'BestReviewAcc' },
    { Id: 'academy_scholar', Name: 'Academy Scholar', Badge: 'Scholar', Desc: 'Complete 10 Academy lessons.', Icon: 'graduation-cap', Rarity: 'rare', Xp: 175, Target: Ten, Metric: 'LessonsCompleted' },
    { Id: 'zero_to_hero', Name: 'Zero to Hero', Badge: 'Grandmaster', Desc: 'Complete 40 Academy lessons.', Icon: 'award', Rarity: 'legendary', Xp: 450, Target: 40, Metric: 'LessonsCompleted' },
    { Id: 'streak_keeper', Name: 'Streak Keeper', Badge: '7d Streak', Desc: 'Reach a 7-day Daily Streak.', Icon: 'calendar', Rarity: 'epic', Xp: 225, Target: Seven, Metric: 'BestDailyStreak' },
    { Id: 'tournament_champ', Name: 'Tournament Champion', Badge: 'Champion', Desc: 'Win a multiplayer tournament.', Icon: 'medal', Rarity: 'legendary', Xp: 400, Target: One, Metric: 'TournamentWins' },
    { Id: 'pigment_alchemist', Name: 'Pigment Alchemist', Badge: 'Alchemist', Desc: 'Customise your theme, board, or pieces.', Icon: 'palette', Rarity: 'common', Xp: 75, Target: One, Metric: 'CustomisedCount' },
    { Id: 'verdant_slayer', Name: 'Verdant Slayer', Badge: 'Verdant Slayer', Desc: 'Defeat all 7 bots in the Verdant Vale kingdom (1–600 Elo).', Icon: 'swords', Rarity: 'rare', Xp: 225, Target: Seven, Metric: 'VerdantDefeated', CustomArt: 'Assets/Trophies/ScytheGreen.svg' },
    { Id: 'azure_slayer', Name: 'Azure Slayer', Badge: 'Azure Slayer', Desc: 'Defeat all 7 bots in the Azure Reach kingdom (700–1300 Elo).', Icon: 'swords', Rarity: 'epic', Xp: 300, Target: Seven, Metric: 'AzureDefeated', CustomArt: 'Assets/Trophies/ScytheBlue.svg' },
    { Id: 'sunspire_slayer', Name: 'Sunspire Slayer', Badge: 'Sunspire Slayer', Desc: 'Defeat all 7 bots in the Sunspire Citadel kingdom (1400–2000 Elo).', Icon: 'swords', Rarity: 'epic', Xp: 400, Target: Seven, Metric: 'SunspireDefeated', CustomArt: 'Assets/Trophies/ScytheGold.svg' },
    { Id: 'dominion_slayer', Name: 'Dominion Slayer', Badge: 'Dominion Slayer', Desc: 'Defeat all 7 bots in the Crimson Dominion kingdom (2100–2700 Elo).', Icon: 'swords', Rarity: 'legendary', Xp: 550, Target: Seven, Metric: 'CrimsonDefeated', CustomArt: 'Assets/Trophies/ScytheRed.svg' }
];

// Manages unified Valex XP, Levels, Ranks, Achievements, Pinned Name Badges, Titles, and Unlockable Signature Themes.
class ValexGamification {
    Initialize() {
        // Loads persisted progression and migrates any legacy Academy XP once.
        this.State = this.LoadState();
        this.MigrateLegacyAcademyXp();
    }

    // Returns a fresh default gamification state object.
    BuildDefaultState() {
        // Initializes XP, counters, unlocked achievements, pinned badges, and title.
        return {
            Xp: Zero,
            MigratedLegacyXp: false,
            UnlockedIds: [],
            PinnedBadges: [],
            EquippedTitle: '',
            RewardedReviewIds: [],
            RewardedGameIds: [],
            Checkmates: Zero,
            GiantSlayers: Zero,
            BestGameStreak: Zero,
            BestDailyStreak: Zero,
            BattleWins: Zero,
            BestReviewAcc: Zero,
            TournamentWins: Zero,
            CustomisedCount: Zero
        };
    }

    // Loads gamification state from localStorage safely.
    LoadState() {
        // Parses ValexChessGamify_v1 or returns BuildDefaultState.
        const Defaults = this.BuildDefaultState();
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return Defaults;
        }
        try {
            const Raw = localStorage.getItem(GamifyStorageKey);
            if (!Raw) {
                return Defaults;
            }
            const Parsed = JSON.parse(Raw);
            const Merged = Object.assign(Defaults, Parsed || {});
            if (!Array.isArray(Merged.UnlockedIds)) {
                Merged.UnlockedIds = [];
            }
            if (!Array.isArray(Merged.PinnedBadges)) {
                Merged.PinnedBadges = [];
            }
            if (!Array.isArray(Merged.RewardedReviewIds)) {
                Merged.RewardedReviewIds = [];
            }
            if (!Array.isArray(Merged.RewardedGameIds)) {
                Merged.RewardedGameIds = [];
            }
            return Merged;
        } catch (Error) {
            return Defaults;
        }
    }

    // Persists gamification state to localStorage.
    SaveState() {
        // Writes ValexChessGamify_v1 JSON safely.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(GamifyStorageKey, JSON.stringify(this.State));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    // Seeds existing Academy XP into the unified XP pool once so players never lose prior progress.
    MigrateLegacyAcademyXp() {
        // Copies ValexChessAcademy_v1 Xp into unified State.Xp when not yet migrated.
        if (this.State.MigratedLegacyXp || typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return;
        }
        try {
            const Raw = localStorage.getItem(GamifyLegacyAcademyKey);
            if (Raw) {
                const Legacy = JSON.parse(Raw);
                const LegacyXp = Number(Legacy && Legacy.Xp) || Zero;
                if (LegacyXp > this.State.Xp) {
                    this.State.Xp = LegacyXp;
                }
            }
        } catch (Error) {
            // Ignores malformed legacy data cleanly.
        }
        this.State.MigratedLegacyXp = true;
        this.SaveState();
    }

    // Computes XP required to advance from LevelNum to LevelNum + 1.
    GetXpForNextLevel(LevelNum) {
        // Escalates smoothly by GamifyLevelStepXp per level.
        return GamifyBaseLevelXp + (Math.max(Zero, LevelNum - One) * GamifyLevelStepXp);
    }

    // Computes current Level, Rank name, XP inside current level, and progress percentage.
    GetLevelInfo() {
        // Loops through level thresholds to return exact level and rank metadata.
        let Remaining = Math.max(Zero, Number(this.State.Xp) || Zero);
        let Level = One;
        let Needed = this.GetXpForNextLevel(Level);
        while (Remaining >= Needed) {
            Remaining -= Needed;
            Level += One;
            Needed = this.GetXpForNextLevel(Level);
        }
        let RankName = GamifyRanks[Zero].Name;
        for (let Index = Zero; Index < GamifyRanks.length; Index += One) {
            if (Level >= GamifyRanks[Index].MinLevel) {
                RankName = GamifyRanks[Index].Name;
            }
        }
        const PercentScale = 100;
        const ProgressPct = Needed > Zero ? Math.min(PercentScale, Math.round((Remaining / Needed) * PercentScale)) : PercentScale;
        return {
            TotalXp: Number(this.State.Xp) || Zero,
            Level: Level,
            Rank: RankName,
            CurrentLevelXp: Remaining,
            NextLevelXp: Needed,
            ProgressPct: ProgressPct
        };
    }

    // Awards XP and returns level-up metadata for toast celebrations.
    AwardXp(Amount) {
        // Increments State.Xp, persists, and reports whether the player leveled up.
        const Delta = Math.max(Zero, Math.round(Number(Amount) || Zero));
        if (Delta <= Zero) {
            return { Delta: Zero, LeveledUp: false, OldLevel: this.GetLevelInfo().Level, NewLevel: this.GetLevelInfo().Level };
        }
        const Before = this.GetLevelInfo().Level;
        this.State.Xp = (Number(this.State.Xp) || Zero) + Delta;
        this.SaveState();
        const After = this.GetLevelInfo().Level;
        return {
            Delta: Delta,
            LeveledUp: After > Before,
            OldLevel: Before,
            NewLevel: After
        };
    }

    // Evaluates all 16 achievements against live player metrics and returns any newly unlocked trophies.
    EvaluateAchievements(Metrics) {
        // Merges persistent counters with passed snapshot metrics and unlocks qualifying achievements with XP rewards.
        const Safe = Metrics || {};
        this.State.BestGameStreak = Math.max(this.State.BestGameStreak || Zero, Number(Safe.GameStreak) || Zero);
        this.State.BestDailyStreak = Math.max(this.State.BestDailyStreak || Zero, Number(Safe.DailyStreak) || Zero);
        this.State.Checkmates = Math.max(this.State.Checkmates || Zero, Number(Safe.Checkmates) || Zero);
        this.State.BestReviewAcc = Math.max(this.State.BestReviewAcc || Zero, Number(Safe.BestReviewAcc) || Zero);

        const Combined = {
            Wins: Number(Safe.Wins) || Zero,
            GamesPlayed: Number(Safe.GamesPlayed) || Zero,
            Checkmates: this.State.Checkmates || Zero,
            GiantSlayers: this.State.GiantSlayers || Zero,
            BestGameStreak: this.State.BestGameStreak || Zero,
            PuzzlesSolved: Number(Safe.PuzzlesSolved) || Zero,
            BestRush: Number(Safe.BestRush) || Zero,
            BattleWins: this.State.BattleWins || Zero,
            ReviewsCount: Number(Safe.ReviewsCount) || Zero,
            BestReviewAcc: this.State.BestReviewAcc || Zero,
            LessonsCompleted: Number(Safe.LessonsCompleted) || Zero,
            BestDailyStreak: this.State.BestDailyStreak || Zero,
            TournamentWins: this.State.TournamentWins || Zero,
            CustomisedCount: this.State.CustomisedCount || Zero,
            VerdantDefeated: Number(Safe.VerdantDefeated) || Zero,
            AzureDefeated: Number(Safe.AzureDefeated) || Zero,
            SunspireDefeated: Number(Safe.SunspireDefeated) || Zero,
            CrimsonDefeated: Number(Safe.CrimsonDefeated) || Zero
        };

        const NewlyUnlocked = [];
        for (let Index = Zero; Index < GamifyAchievements.length; Index += One) {
            const Ach = GamifyAchievements[Index];
            if (this.State.UnlockedIds.includes(Ach.Id)) {
                continue;
            }
            const CurrentVal = Combined[Ach.Metric] || Zero;
            if (CurrentVal >= Ach.Target) {
                this.State.UnlockedIds.push(Ach.Id);
                this.State.Xp = (Number(this.State.Xp) || Zero) + Ach.Xp;
                if (this.State.PinnedBadges.length < GamifyMaxPinnedBadges) {
                    this.State.PinnedBadges.push(Ach.Id);
                }
                NewlyUnlocked.push(Ach);
            }
        }
        this.SaveState();
        return { NewlyUnlocked: NewlyUnlocked, Metrics: Combined };
    }

    // Returns progress details for every achievement for rendering the Achievements & Trophies Wall.
    GetAchievementProgressList(Metrics) {
        // Maps GamifyAchievements into UI-ready objects with Unlocked, Current, Target, Percent, and Pinned flags.
        const Safe = Metrics || {};
        const Combined = {
            Wins: Number(Safe.Wins) || Zero,
            GamesPlayed: Number(Safe.GamesPlayed) || Zero,
            Checkmates: Math.max(this.State.Checkmates || Zero, Number(Safe.Checkmates) || Zero),
            GiantSlayers: this.State.GiantSlayers || Zero,
            BestGameStreak: Math.max(this.State.BestGameStreak || Zero, Number(Safe.GameStreak) || Zero),
            PuzzlesSolved: Number(Safe.PuzzlesSolved) || Zero,
            BestRush: Number(Safe.BestRush) || Zero,
            BattleWins: this.State.BattleWins || Zero,
            ReviewsCount: Number(Safe.ReviewsCount) || Zero,
            BestReviewAcc: Math.max(this.State.BestReviewAcc || Zero, Number(Safe.BestReviewAcc) || Zero),
            LessonsCompleted: Number(Safe.LessonsCompleted) || Zero,
            BestDailyStreak: Math.max(this.State.BestDailyStreak || Zero, Number(Safe.DailyStreak) || Zero),
            TournamentWins: this.State.TournamentWins || Zero,
            CustomisedCount: this.State.CustomisedCount || Zero,
            VerdantDefeated: Number(Safe.VerdantDefeated) || Zero,
            AzureDefeated: Number(Safe.AzureDefeated) || Zero,
            SunspireDefeated: Number(Safe.SunspireDefeated) || Zero,
            CrimsonDefeated: Number(Safe.CrimsonDefeated) || Zero
        };
        const PercentScale = 100;
        return GamifyAchievements.map((Ach) => {
            const Unlocked = this.State.UnlockedIds.includes(Ach.Id);
            const RawVal = Combined[Ach.Metric] || Zero;
            const Current = Unlocked ? Ach.Target : Math.min(Ach.Target, RawVal);
            const Pct = Ach.Target > Zero ? Math.min(PercentScale, Math.round((Current / Ach.Target) * PercentScale)) : PercentScale;
            return Object.assign({}, Ach, {
                Unlocked: Unlocked,
                Pinned: this.State.PinnedBadges.includes(Ach.Id),
                Current: Current,
                Percent: Pct
            });
        });
    }

    // Toggles whether an unlocked achievement badge is pinned next to "You" (up to 3 badges).
    TogglePinnedBadge(AchievementId) {
        // Adds or removes AchievementId from State.PinnedBadges, replacing oldest if already at max.
        if (!this.State.UnlockedIds.includes(AchievementId)) {
            return false;
        }
        const ExistingIdx = this.State.PinnedBadges.indexOf(AchievementId);
        if (ExistingIdx >= Zero) {
            this.State.PinnedBadges.splice(ExistingIdx, One);
        } else {
            if (this.State.PinnedBadges.length >= GamifyMaxPinnedBadges) {
                this.State.PinnedBadges.shift();
            }
            this.State.PinnedBadges.push(AchievementId);
        }
        this.SaveState();
        return true;
    }

    // Returns the list of currently pinned achievement badge objects for rendering "You [BADGE][BADGE]".
    GetPinnedBadgeObjects() {
        // Resolves PinnedBadges IDs into full achievement definitions.
        const Result = [];
        for (let Index = Zero; Index < this.State.PinnedBadges.length; Index += One) {
            const Id = this.State.PinnedBadges[Index];
            const Match = GamifyAchievements.find((Item) => Item.Id === Id);
            if (Match && this.State.UnlockedIds.includes(Id)) {
                Result.push(Match);
            }
        }
        return Result;
    }

    // Sets the equipped player title (must be empty or belong to an unlocked achievement).
    SetEquippedTitle(TitleText) {
        // Persists EquippedTitle safely.
        this.State.EquippedTitle = String(TitleText || '').trim();
        this.SaveState();
    }

    // Checks whether a curated Signature Theme is unlocked by level or achievement.
    IsSignatureThemeUnlocked(ThemeDef) {
        // Returns true if RequiredLevel is met or RequiredAchievement is unlocked.
        if (!ThemeDef) {
            return false;
        }
        if (ThemeDef.RequiredLevel <= One && !ThemeDef.RequiredAchievement) {
            return true;
        }
        const Info = this.GetLevelInfo();
        if (Info.Level >= ThemeDef.RequiredLevel) {
            return true;
        }
        if (ThemeDef.RequiredAchievement && this.State.UnlockedIds.includes(ThemeDef.RequiredAchievement)) {
            return true;
        }
        return false;
    }

    // Applies an unlocked curated Signature Theme onto SettingsManager.
    ApplySignatureTheme(ThemeId, SettingsMgr) {
        // Looks up ThemeDef, verifies unlock status, and applies colors cleanly to SettingsManager.
        const ThemeDef = GamifySignatureThemes.find((Item) => Item.Id === ThemeId);
        if (!ThemeDef || !SettingsMgr || !this.IsSignatureThemeUnlocked(ThemeDef)) {
            return false;
        }
        SettingsMgr.State.ThemeMode = ThemeDef.ThemeMode;
        SettingsMgr.State.PrimaryHex = ThemeDef.PrimaryHex;
        SettingsMgr.State.BoardLightHex = ThemeDef.BoardLightHex;
        SettingsMgr.State.BoardDarkHex = ThemeDef.BoardDarkHex;
        SettingsMgr.State.CustomPigments = Object.assign({}, ThemeDef.CustomPigments || {});
        SettingsMgr.SaveSettings();
        SettingsMgr.ApplyToDocument();
        return true;
    }

    // Records a finished non-sandbox game once per game ID and returns XP + achievement awards.
    RecordGameFinished(Record, PlayerValexElo, Metrics) {
        // Awards Win/Draw/Loss XP plus Checkmate and Giant Slayer bonuses, deduplicated by Record.Id.
        if (!Record || !Record.GameOver || Record.IsSandbox) {
            return { XpDelta: Zero, LeveledUp: false, NewlyUnlocked: [] };
        }
        const Plies = Array.isArray(Record.History) ? Record.History.length : Zero;
        if (Plies < GamifyMinGamePlies || this.State.RewardedGameIds.includes(Record.Id)) {
            const EvalOnly = this.EvaluateAchievements(Metrics);
            return { XpDelta: Zero, LeveledUp: false, NewlyUnlocked: EvalOnly.NewlyUnlocked };
        }
        this.State.RewardedGameIds.push(Record.Id);
        const Lower = String(Record.Result || '').toLowerCase();
        const Side = Record.PlayerColor === 'b' ? 'black' : 'white';
        const IsDraw = Lower.includes('draw') || Lower.includes('stalemate') || Lower.includes('repetition') || Lower.includes('insufficient') || Lower.includes('fifty');
        const IsWin = !IsDraw && (Lower.includes('you win') || Lower.includes(`${Side} wins`));
        let Gain = IsWin ? GamifyXpWin : (IsDraw ? GamifyXpDraw : GamifyXpLoss);
        if (IsWin && Lower.includes('checkmate')) {
            this.State.Checkmates = (this.State.Checkmates || Zero) + One;
            Gain += GamifyXpCheckmateBonus;
        }
        const OppElo = Number(Record.BotElo) || Zero;
        if (IsWin && OppElo >= (Number(PlayerValexElo) || 100) + GamifyGiantSlayerGap) {
            this.State.GiantSlayers = (this.State.GiantSlayers || Zero) + One;
            Gain += GamifyXpGiantSlayer;
        }
        const XpRes = this.AwardXp(Gain);
        const EvalRes = this.EvaluateAchievements(Metrics);
        return {
            XpDelta: XpRes.Delta,
            LeveledUp: XpRes.LeveledUp,
            NewLevel: XpRes.NewLevel,
            NewlyUnlocked: EvalRes.NewlyUnlocked
        };
    }

    // Records a completed Game Review once per game ID and awards accuracy bonus XP.
    RecordGameReview(GameId, AccuracyPct, Metrics) {
        // Awards base review XP plus high-accuracy bonus and checks Precision Engine trophy.
        const Acc = Math.round(Number(AccuracyPct) || Zero);
        if (Acc > (this.State.BestReviewAcc || Zero)) {
            this.State.BestReviewAcc = Acc;
        }
        let Gain = Zero;
        if (GameId && !this.State.RewardedReviewIds.includes(GameId)) {
            this.State.RewardedReviewIds.push(GameId);
            Gain = GamifyXpReviewBase + (Acc >= GamifyXpReviewAccGate ? GamifyXpReviewHighAcc : Zero);
        }
        const XpRes = this.AwardXp(Gain);
        const EvalRes = this.EvaluateAchievements(Metrics);
        return {
            XpDelta: XpRes.Delta,
            LeveledUp: XpRes.LeveledUp,
            NewLevel: XpRes.NewLevel,
            NewlyUnlocked: EvalRes.NewlyUnlocked
        };
    }

    // Records a theme, board, or custom piece change for the Pigment Alchemist trophy.
    RecordCustomisation(Metrics) {
        // Increments CustomisedCount and unlocks Pigment Alchemist on first customisation.
        this.State.CustomisedCount = (this.State.CustomisedCount || Zero) + One;
        this.SaveState();
        const EvalRes = this.EvaluateAchievements(Metrics);
        return { XpDelta: Zero, LeveledUp: false, NewlyUnlocked: EvalRes.NewlyUnlocked };
    }
}
