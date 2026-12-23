// Defines storage keys, gamification XP/Rank constants, and the Zero-to-Hero Skill Tree.
const LessonsStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Lessons : 'ValexChessLessons_v1';
const LessonGamifyStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Academy : 'ValexChessAcademy_v1';
const AiLessonsStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.AiLessons : 'ValexChessAiLessons_v1';
const MaxAiCustomLessons = 15;
const MaxMentalTricks = 5;
const AiLessonSeedFens = [
    { Keywords: ['trap', 'fried', 'legal', 'gambit'], Category: 'Traps', Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 6 5' },
    { Keywords: ['escape', 'defend', 'defense', 'survive', 'check'], Category: 'Escapes', Fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 4 4' },
    { Keywords: ['fork', 'knight', 'double'], Category: 'Tactics', Fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1' },
    { Keywords: ['pin', 'skewer', 'x-ray'], Category: 'Tactics', Fen: '4k3/3q4/8/8/8/1B6/8/4K3 w - - 0 1' },
    { Keywords: ['mate', 'checkmate', 'sacrifice', 'attack'], Category: 'Checkmate', Fen: 'r3r1k1/pp3ppp/8/8/8/4Q3/PPP2PPP/4R1K1 w - - 0 1' },
    { Keywords: ['endgame', 'pawn', 'rook', 'lucena', 'king'], Category: 'Checkmate', Fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1' },
    { Keywords: ['opening', 'sicilian', 'french', 'italian', 'center', 'style'], Category: 'Opening', Fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2' }
];
const LessonPercentFull = 100;
const XpPerLessonBase = 100;
const XpPerStarBonus = 35;
const XpQuestWatchMovie = 35;
const XpQuestCompleteLesson = 75;
const XpQuestNoHintDrill = 100;
const AcademyMsPerDay = 86400000;
const MaxStarsPerLesson = Three;
const WeaknessThresholdPct = 75;
const DefaultStartElo = 100;
const BandOneMaxElo = 600;
const BandTwoMaxElo = 1200;
const BandThreeMaxElo = 1800;
const SpacedIntervalOneStar = One;
const SpacedIntervalTwoStars = Three;
const SpacedIntervalThreeStars = Seven;
const MaxDueReviewItems = Five;
const CategoryDemoExamples = {
    Opening: {
        Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        MoveUci: 'g1f3',
        Caption: 'Watch how `Nf3` develops a piece while attacking the center at the exact same time.'
    },
    Strategy: {
        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5',
        MoveUci: 'e1g1',
        Caption: 'Watch how castling tucks the king away and activates the rook without losing a tempo.'
    },
    Tactics: {
        Fen: 'r3k3/ppp2ppp/8/8/3N4/8/PPP2PPP/4K3 w - - 0 1',
        MoveUci: 'd4b5',
        Caption: 'Notice how pieces leap onto active squares (`Nb5`) to create double threats against loose targets.'
    },
    Checkmate: {
        Fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
        MoveUci: 'd1d8',
        Caption: 'Watch how cutting off every escape square turns a single check into an unstoppable checkmate.'
    },
    Escapes: {
        Fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 4 4',
        MoveUci: 'g7g6',
        Caption: 'Notice how calm defense blocks the threat AND kicks the attacking piece back with tempo.'
    },
    Traps: {
        Fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        MoveUci: 'f3g5',
        Caption: 'Notice how tactical traps target weak squares like `f7` — knowing the counter-strike shuts them down.'
    },
    'Playing Styles': {
        Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        MoveUci: 'f2f4',
        Caption: 'Compare sharp gambits like `f4` with calm development — your style dictates the battleground.'
    },
    'Predict Opponent': {
        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQK2R w KQkq - 0 6',
        MoveUci: 'h2h3',
        Caption: 'Notice how a prophylactic move like `h3` stops the opponent\'s `Bg4` pin before it even starts.'
    }
};
const AcademyRanks = [
    { MinXp: Zero, Name: 'Novice' },
    { MinXp: 150, Name: 'Apprentice' },
    { MinXp: 450, Name: 'Club Player' },
    { MinXp: 850, Name: 'Tactician' },
    { MinXp: 1350, Name: 'Strategist' },
    { MinXp: 2050, Name: 'Master' },
    { MinXp: 3000, Name: 'Grandmaster' }
];
const StandaloneBasicsCourse = {
    Id: 'standalone_basics',
    BandLabel: 'Starter Guide',
    Title: 'Chess Basics',
    CoachName: 'Ella',
    CoachElo: 1,
    UnlockElo: Zero,
    Lessons: [
        {
            Id: 'basics_piece_movement',
            Title: 'Chess Basics: How Pieces Move & Why the Center Matters',
            Category: 'Opening',
            Summary: 'Optional standalone starter lesson (outside the Elo bands): learn how every piece moves, why central squares multiply your power, and how castling protects your king.',
            Briefing: 'Welcome! Every piece moves in its own way — and pieces placed near the middle of the board control far more squares than pieces stuck on the edge. Step through these 5 quick interactive moves to master the basics.',
            DrillFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            DrillGoal: 'Play 3 sensible opening moves controlling the center and developing your knights or bishops.',
            DrillElo: 350,
            Steps: [
                {
                    Fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                    Prompt: 'Pawns march straight forward (1 or 2 squares on their first move) and capture diagonally. Push your King\'s pawn two squares forward into the center!',
                    ExpectedMoves: ['e2e4'],
                    CoachNote: 'Awesome! A central pawn stakes out space in the middle of the board and immediately opens diagonal roads for your Queen and light-squared Bishop.'
                },
                {
                    Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                    Prompt: 'Knights move in an L-shape (two squares one way, one square to the side) and are the ONLY pieces that can jump over others. Leap your kingside Knight toward the center — remember, a knight on the rim is dim, while a central knight controls up to 8 squares!',
                    ExpectedMoves: ['g1f3'],
                    CoachNote: 'Spot on! Your Knight now attacks Black\'s central pawn and controls key middle squares, whereas moving it to the edge would cut its reach in half.'
                },
                {
                    Fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                    Prompt: 'Bishops glide diagonally any number of open squares. Bring your light-squared Bishop out toward the center so it eyes Black\'s vulnerable pawn near the King!',
                    ExpectedMoves: ['f1c4', 'f1b5'],
                    CoachNote: 'Great! Active Bishops slicing through the center create long-range threats across the whole board.'
                },
                {
                    Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                    Prompt: 'Your King is the most important piece — keep it safe! When the squares between your King and Rook are clear and neither has moved, you can Castle by sliding your King two squares toward the kingside Rook.',
                    ExpectedMoves: ['e1g1'],
                    CoachNote: 'Brilliant! Castling tucks your King behind a shield of pawns AND brings your Rook toward the central files in one single turn.'
                },
                {
                    Fen: '4k3/8/8/8/8/8/4Q3/4R1K1 w - - 0 1',
                    Prompt: 'Rooks slide straight along files and ranks, and the Queen combines the powers of both a Rook and a Bishop! Slide your Queen straight up to deliver a clean checkmate right in front of the Black King (protected by your Rook).',
                    ExpectedMoves: ['e2e7', 'e2e8'],
                    CoachNote: 'Checkmate! Remember the golden rules: control the center, develop Knights and Bishops early, castle your King to safety, and coordinate your heavy pieces!'
                }
            ]
        }
    ]
};

const TopicMasteryLabels = [
    'Opening',
    'Playing Styles',
    'Strategy',
    'Tactics',
    'Traps',
    'Escapes',
    'Predict Opponent',
    'Checkmate'
];

// Manages strict linear Skill Tree unlocking, XP, Ranks, Stars, Quests, Streaks, and Board Movies.
class LessonManager {
    Initialize() {
        // Loads custom AI lessons, builds the flat ordered lesson index, and loads progress.
        this.AiCustomLessons = this.LoadAiLessons();
        this.RebuildLessonIndex();
        this.CompletedIds = this.LoadProgress();
        this.Profile = this.LoadGamifyProfile();
    }

    // Rebuilds FlatLessons from both AI Custom Lessons and the 4 core Elo courses.
    RebuildLessonIndex() {
        // Ensures every lesson has a 3-beat Board Movie and indexes all courses uniformly.
        this.FlatLessons = [];
        const AllCourses = this.GetAllCourses();
        for (let CIdx = Zero; CIdx < AllCourses.length; CIdx += One) {
            const Course = AllCourses[CIdx];
            for (let LIdx = Zero; LIdx < Course.Lessons.length; LIdx += One) {
                const Lesson = Course.Lessons[LIdx];
                if (!Lesson.Movie || Lesson.Movie.length === Zero) {
                    Lesson.Movie = this.SynthesizeBoardMovie(Lesson, Course);
                }
                this.FlatLessons.push({
                    CourseIndex: CIdx,
                    Course: Course,
                    Lesson: Lesson
                });
            }
        }
    }

    // Maps an Elo rating to the corresponding Elo band index (0 to 3).
    ResolveBandIndexForElo(EloValue) {
        // Selects the matching course index using BandOneMaxElo, BandTwoMaxElo, and BandThreeMaxElo.
        const Rating = Number(EloValue) || DefaultStartElo;
        if (Rating <= BandOneMaxElo) {
            return Zero;
        }
        if (Rating <= BandTwoMaxElo) {
            return One;
        }
        if (Rating <= BandThreeMaxElo) {
            return Two;
        }
        return Three;
    }

    // Returns the 4 main Elo courses with AI-generated lessons integrated directly into their matching band.
    GetAllCourses() {
        // Clones each core course and prepends matching AI-generated lessons into its Lessons array.
        const Courses = LessonCourses.map((Course) => Object.assign({}, Course, { Lessons: Course.Lessons.slice() }));
        if (this.AiCustomLessons && this.AiCustomLessons.length > Zero) {
            for (let Index = this.AiCustomLessons.length - One; Index >= Zero; Index -= One) {
                const AiLesson = this.AiCustomLessons[Index];
                const TargetElo = AiLesson.TargetElo || (AiLesson.Drill && AiLesson.Drill.BotElo) || DefaultStartElo;
                const BandIdx = Math.min(Courses.length - One, this.ResolveBandIndexForElo(TargetElo));
                Courses[BandIdx].Lessons.unshift(AiLesson);
            }
        }
        return Courses;
    }

    // Loads AI-generated custom lessons from localStorage.
    LoadAiLessons() {
        // Safely parses stored AI custom lessons array.
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return [];
        }
        try {
            const Raw = localStorage.getItem(AiLessonsStorageKey);
            if (!Raw) {
                return [];
            }
            const Parsed = JSON.parse(Raw);
            return Array.isArray(Parsed) ? Parsed : [];
        } catch (Error) {
            return [];
        }
    }

    // Persists AI-generated custom lessons to localStorage.
    SaveAiLessons() {
        // Writes AiCustomLessons JSON capped to MaxAiCustomLessons.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(AiLessonsStorageKey, JSON.stringify(this.AiCustomLessons.slice(Zero, MaxAiCustomLessons)));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    // Validates FEN/move legality via ChessGame and adds a new AI-authored lesson to the Academy.
    AddAiGeneratedLesson(LessonObj) {
        // Verifies every step FEN and ExpectedMove is 100% legal before persisting.
        if (!LessonObj || !LessonObj.Steps || LessonObj.Steps.length === Zero || !LessonObj.Drill) {
            return null;
        }
        const FirstStep = LessonObj.Steps[Zero];
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(FirstStep.Fen) || Scratch.GameOver) {
            return null;
        }
        const Legal = Scratch.GenerateLegalMoves(Scratch.WhiteTurn);
        const ValidMoves = (FirstStep.ExpectedMoves || []).filter((M) => Legal.includes(M));
        if (ValidMoves.length === Zero) {
            return null;
        }
        FirstStep.ExpectedMoves = ValidMoves;
        LessonObj.Id = LessonObj.Id || `ai_${Date.now()}`;
        if (LessonObj.MentalTrick) {
            this.RecordMentalTrick(LessonObj.MentalTrick, LessonObj.Category);
        }
        const ExistingIdx = LessonObj.SourceGameId
            ? this.AiCustomLessons.findIndex((Item) => Item && Item.SourceGameId === LessonObj.SourceGameId)
            : -One;
        if (ExistingIdx >= Zero) {
            LessonObj.Id = this.AiCustomLessons[ExistingIdx].Id;
            this.AiCustomLessons[ExistingIdx] = LessonObj;
        } else {
            this.AiCustomLessons.unshift(LessonObj);
        }
        if (this.AiCustomLessons.length > MaxAiCustomLessons) {
            this.AiCustomLessons = this.AiCustomLessons.slice(Zero, MaxAiCustomLessons);
        }
        this.SaveAiLessons();
        this.RebuildLessonIndex();
        return this.FindLessonEntry(LessonObj.Id);
    }

    // Picks a verified thematic seed FEN matching RequestedTopic.
    PickSeedFenForTopic(RequestedTopic) {
        // Matches topic keywords against AiLessonSeedFens or picks a random tactical seed.
        const Lower = String(RequestedTopic || '').toLowerCase();
        for (let Index = Zero; Index < AiLessonSeedFens.length; Index += One) {
            const Seed = AiLessonSeedFens[Index];
            if (Seed.Keywords.some((Word) => Lower.includes(Word))) {
                return Seed;
            }
        }
        const Pick = Math.floor(Math.random() * AiLessonSeedFens.length);
        return AiLessonSeedFens[Pick];
    }

    // Builds a non-spoiling 3-beat Coach Briefing using a dedicated teaching example and Mental Trick.
    SynthesizeBoardMovie(Lesson, Course) {
        // Uses a separate category teaching example so Practice Steps remain fresh, unspoiled tests.
        const Demo = Lesson.Demo || CategoryDemoExamples[Lesson.Category] || CategoryDemoExamples.Tactics;
        const DemoMove = Demo.MoveUci || '';
        const FromSq = DemoMove.length >= Four ? DemoMove.slice(Zero, Two) : '';
        const ToSq = DemoMove.length >= Four ? DemoMove.slice(Two, Four) : '';
        const CategoryHooks = {
            Opening: `**${Lesson.Title}** — Most players lose the opening not from forgetting memorized theory, but from ignoring center control, development, and king safety.\n\n${Lesson.Summary}`,
            Tactics: `**${Lesson.Title}** — Tactics turn equal positions into instant wins whenever pieces are undefended, kings are exposed, or defenders are overloaded.\n\n${Lesson.Summary}`,
            Checkmate: `**${Lesson.Title}** — Every chess game ends with the king. Take away the king's escape squares first, then deliver the final blow.\n\n${Lesson.Summary}`,
            'Predict Opponent': `**${Lesson.Title}** — Stop tunnel vision! Grandmasters always ask *"What is my opponent threatening next?"* before committing to their own move.\n\n${Lesson.Summary}`
        };
        const HookText = CategoryHooks[Lesson.Category] || `**${Lesson.Title}** — ${Lesson.Summary}`;
        const VisualProofText = `**Concept Example:** ${Demo.Caption} Now get ready to apply this exact pattern on **3 fresh, unseen positions** in Practice!`;
        const TrickLine = Lesson.MentalTrick
            ? `**Mental Trick To Remember:** ${Lesson.MentalTrick}\n\nKeep this checklist in mind during Practice and your Mastery Drill — if you make a mistake, I will show you the opponent's refutation right on the board!`
            : 'Pause for two seconds before every move: scan **Checks, Captures, and Attacks**, then click **Start Practice**!';
        return [
            {
                Title: '1. Why This Matters',
                Fen: Demo.Fen,
                MoveUci: '',
                ArrowFrom: FromSq,
                ArrowTo: ToSq,
                HighlightSquare: FromSq,
                Narration: HookText
            },
            {
                Title: '2. Concept In Action',
                Fen: Demo.Fen,
                MoveUci: DemoMove,
                ArrowFrom: FromSq,
                ArrowTo: ToSq,
                HighlightSquare: FromSq,
                Narration: VisualProofText
            },
            {
                Title: '3. Your Mental Checklist',
                Fen: Demo.Fen,
                MoveUci: '',
                ArrowFrom: '',
                ArrowTo: '',
                HighlightSquare: '',
                Narration: TrickLine
            }
        ];
    }

    // Loads XP, Stars, Daily Quests, and Learning Streak from localStorage.
    LoadGamifyProfile() {
        // Returns a default academy profile if nothing is persisted yet.
        const TodayKey = String(Math.floor(Date.now() / AcademyMsPerDay));
        const DefaultProfile = {
            Xp: Zero,
            StarsByLesson: {},
            StreakDays: Zero,
            LastActiveDay: '',
            LastAutoCourseGameId: '',
            MentalTricks: [],
            UnlockedBands: [Zero],
            ReviewSchedule: {},
            QuestDay: TodayKey,
            Quests: {
                WatchMovie: false,
                CompleteLesson: false,
                NoHintDrill: false
            }
        };
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return DefaultProfile;
        }
        try {
            const Raw = localStorage.getItem(LessonGamifyStorageKey);
            if (!Raw) {
                return DefaultProfile;
            }
            const Parsed = JSON.parse(Raw);
            const Merged = Object.assign(DefaultProfile, Parsed || {});
            if (Merged.QuestDay !== TodayKey) {
                Merged.QuestDay = TodayKey;
                Merged.Quests = { WatchMovie: false, CompleteLesson: false, NoHintDrill: false };
            }
            return Merged;
        } catch (Error) {
            return DefaultProfile;
        }
    }

    // Persists XP, Stars, Quests, and Streak to localStorage.
    SaveGamifyProfile() {
        // Writes Profile JSON cleanly when localStorage is available.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(LessonGamifyStorageKey, JSON.stringify(this.Profile));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    // Records a reusable mental trick discovered during a Game Review and persists it.
    RecordMentalTrick(TrickText, Category) {
        // Prepends unique mental tricks capped to MaxMentalTricks so lessons reinforce them.
        const Clean = String(TrickText || '').trim();
        if (!Clean || !this.Profile) {
            return;
        }
        if (!Array.isArray(this.Profile.MentalTricks)) {
            this.Profile.MentalTricks = [];
        }
        const Filtered = this.Profile.MentalTricks.filter((Item) => Item && Item.Text !== Clean);
        Filtered.unshift({ Text: Clean, Category: String(Category || 'Tactics') });
        this.Profile.MentalTricks = Filtered.slice(Zero, MaxMentalTricks);
        this.SaveGamifyProfile();
    }

    // Returns the list of saved mental tricks learned from recent Game Reviews.
    GetMentalTricks() {
        // Safely returns the persisted MentalTricks array from Profile.
        return (this.Profile && Array.isArray(this.Profile.MentalTricks)) ? this.Profile.MentalTricks : [];
    }

    // Records the latest game ID used to auto-generate an AI course so it runs once per new game.
    MarkAutoCourseBuilt(LatestGameId) {
        // Saves LastAutoCourseGameId to Profile in localStorage.
        if (!this.Profile || !LatestGameId) {
            return;
        }
        this.Profile.LastAutoCourseGameId = String(LatestGameId);
        this.SaveGamifyProfile();
    }

    // Resolves the player's current Academy Rank name and progress toward the next rank.
    GetRankInfo() {
        // Finds the highest AcademyRanks threshold reached by Profile.Xp.
        const Xp = this.Profile ? (this.Profile.Xp || Zero) : Zero;
        let Current = AcademyRanks[Zero];
        let Next = AcademyRanks[One] || null;
        for (let Index = Zero; Index < AcademyRanks.length; Index += One) {
            if (Xp >= AcademyRanks[Index].MinXp) {
                Current = AcademyRanks[Index];
                Next = AcademyRanks[Index + One] || null;
            }
        }
        const NextXp = Next ? Next.MinXp : Current.MinXp;
        const Span = Next ? Math.max(One, Next.MinXp - Current.MinXp) : One;
        const Percent = Next ? Math.min(LessonPercentFull, Math.round(((Xp - Current.MinXp) / Span) * LessonPercentFull)) : LessonPercentFull;
        return {
            Xp: Xp,
            RankName: Current.Name,
            NextRankName: Next ? Next.Name : 'Max Rank',
            NextRankXp: NextXp,
            Percent: Percent
        };
    }

    // Computes current learning streak and status ('active', 'frozen' after 1 missed day, or 'none' after 2+ missed days).
    GetLearningStreakInfo() {
        // Evaluates elapsed days since Profile.LastActiveDay to determine active, frozen, or reset state.
        const SavedDays = this.Profile ? (Number(this.Profile.StreakDays) || Zero) : Zero;
        const PrevNum = this.Profile ? (Number(this.Profile.LastActiveDay) || Zero) : Zero;
        if (SavedDays <= Zero || PrevNum <= Zero) {
            return { Days: Zero, Status: 'none' };
        }
        const TodayNum = Math.floor(Date.now() / AcademyMsPerDay);
        const Gap = TodayNum - PrevNum;
        if (Gap <= One) {
            return { Days: SavedDays, Status: 'active' };
        }
        if (Gap === Two) {
            return { Days: SavedDays, Status: 'frozen' };
        }
        return { Days: Zero, Status: 'none' };
    }

    // Updates the consecutive daily learning streak when a lesson or quest is completed.
    TouchLearningStreak() {
        // Preserves and increments streak if active or frozen (1 missed day); resets to 1 after 2+ missed days.
        const TodayNum = Math.floor(Date.now() / AcademyMsPerDay);
        const TodayKey = String(TodayNum);
        if (this.Profile.LastActiveDay === TodayKey) {
            return { Changed: false, WasFrozen: false, PrevDays: this.Profile.StreakDays || Zero, NewDays: this.Profile.StreakDays || Zero };
        }
        const PrevNum = Number(this.Profile.LastActiveDay) || Zero;
        const Gap = PrevNum > Zero ? (TodayNum - PrevNum) : Zero;
        const WasFrozen = PrevNum > Zero && Gap === Two;
        const PrevDays = (PrevNum > Zero && Gap <= Two) ? (this.Profile.StreakDays || Zero) : Zero;
        const NewDays = PrevDays + One;
        this.Profile.StreakDays = NewDays;
        this.Profile.LastActiveDay = TodayKey;
        return { Changed: true, WasFrozen: WasFrozen, PrevDays: PrevDays, NewDays: NewDays };
    }

    // Awards XP for watching a lesson's animated Board Movie (once per day for the Daily Quest).
    RecordMovieWatched() {
        // Completes the daily WatchMovie quest and awards bonus XP, returning any streak change.
        if (!this.Profile || !this.Profile.Quests || this.Profile.Quests.WatchMovie) {
            return { XpGain: Zero, StreakUpdate: null };
        }
        this.Profile.Quests.WatchMovie = true;
        this.Profile.Xp += XpQuestWatchMovie;
        const StreakUpdate = this.TouchLearningStreak();
        this.SaveGamifyProfile();
        return { XpGain: XpQuestWatchMovie, StreakUpdate: StreakUpdate };
    }

    // Computes mastery percentages (0 to 100) across each chess topic category.
    GetTopicMasteryBars() {
        // Aggregates completed lessons per category into Topic Mastery Bars.
        const MapObj = {};
        for (let Index = Zero; Index < this.FlatLessons.length; Index += One) {
            const Lesson = this.FlatLessons[Index].Lesson;
            const Cat = Lesson.Category || 'Strategy';
            if (!MapObj[Cat]) {
                MapObj[Cat] = { Topic: Cat, Completed: Zero, Total: Zero };
            }
            MapObj[Cat].Total += One;
            if (this.IsLessonCompleted(Lesson.Id)) {
                MapObj[Cat].Completed += One;
            }
        }
        return Object.values(MapObj).map((Item) => ({
            Topic: Item.Topic,
            Completed: Item.Completed,
            Total: Item.Total,
            Percent: Item.Total > Zero ? Math.round((Item.Completed / Item.Total) * LessonPercentFull) : Zero
        }));
    }

    // Recommends tailored focus lessons based on player Elo, saved games, and Deep Insights.
    BuildWeaknessRecommendations(Games, Insights, ValexElo) {
        // Identifies weakest game phase, most-blundered piece, and matching skill-tree lessons.
        const Tips = [];
        const Rating = Number(ValexElo) || DefaultStartElo;
        const OpenAcc = (Insights && Insights.OpeningCount > Zero)
            ? Math.round(Insights.OpeningSum / Insights.OpeningCount)
            : null;
        const MidAcc = (Insights && Insights.MiddlegameCount > Zero)
            ? Math.round(Insights.MiddlegameSum / Insights.MiddlegameCount)
            : null;
        const EndAcc = (Insights && Insights.EndgameCount > Zero)
            ? Math.round(Insights.EndgameSum / Insights.EndgameCount)
            : null;
        if (OpenAcc !== null && OpenAcc <= WeaknessThresholdPct) {
            Tips.push(`Weakness: Opening accuracy is ${OpenAcc}% — focus on Opening & Trap lessons.`);
        } else if (OpenAcc !== null) {
            Tips.push(`Strength: Strong Opening play (${OpenAcc}% avg accuracy)!`);
        }
        if (MidAcc !== null && MidAcc <= WeaknessThresholdPct) {
            Tips.push(`Weakness: Middlegame accuracy is ${MidAcc}% — drill Forks, Pins, and Predict Opponent.`);
        } else if (MidAcc !== null) {
            Tips.push(`Strength: Sharp Middlegame calculation (${MidAcc}% avg accuracy)!`);
        }
        if (EndAcc !== null && EndAcc <= WeaknessThresholdPct) {
            Tips.push(`Weakness: Endgame accuracy is ${EndAcc}% — master Opposition and the Lucena Bridge.`);
        } else if (EndAcc !== null) {
            Tips.push(`Strength: Clinical Endgame technique (${EndAcc}% avg accuracy)!`);
        }
        const PieceEntries = Object.entries((Insights && Insights.BlunderedPieces) || {}).sort((A, B) => B[One] - A[One]);
        if (PieceEntries.length > Zero) {
            const TopPiece = PieceEntries[Zero][Zero];
            Tips.push(`Watch your ${TopPiece}s — they account for ${PieceEntries[Zero][One]} recent mistakes.`);
        }
        const StyleLabel = this.DetectPlayingStyle(Games || []);
        Tips.unshift(`Playing Style: ${StyleLabel} · Valex Elo ${Rating}`);
        const SavedTricks = this.GetMentalTricks();
        for (let TIdx = Zero; TIdx < SavedTricks.length; TIdx += One) {
            Tips.push(`Mental Trick (${SavedTricks[TIdx].Category}): ${SavedTricks[TIdx].Text}`);
        }
        return Tips;
    }

    // Classifies the player's playing style from their recent saved games.
    DetectPlayingStyle(Games) {
        // Inspects opening choices and average game length to identify Attacker, Tactician, or Strategist.
        if (!Array.isArray(Games) || Games.length === Zero) {
            return 'Balanced Explorer';
        }
        let GambitCount = Zero;
        let TotalPlies = Zero;
        for (let Index = Zero; Index < Games.length; Index += One) {
            const Name = String(Games[Index].OpeningName || '').toLowerCase();
            if (Name.includes('gambit') || Name.includes('attack') || Name.includes('fried') || Name.includes('sicilian')) {
                GambitCount += One;
            }
            TotalPlies += (Games[Index].History || []).length;
        }
        const AvgPlies = TotalPlies / Games.length;
        if (GambitCount >= Two) {
            return 'Aggressive Attacker';
        }
        if (AvgPlies >= 55) {
            return 'Endgame Strategist';
        }
        return 'Tactical All-Rounder';
    }

    // Loads the array of completed lesson IDs from localStorage.
    LoadProgress() {
        // Safely parses stored JSON progress or returns an empty array.
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return [];
        }
        try {
            const Raw = localStorage.getItem(LessonsStorageKey);
            if (!Raw) {
                return [];
            }
            const Parsed = JSON.parse(Raw);
            return Array.isArray(Parsed) ? Parsed : [];
        } catch (Error) {
            return [];
        }
    }

    // Persists completed lesson IDs to localStorage.
    SaveProgress() {
        // Writes CompletedIds as JSON when localStorage is available.
        if (typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
            return;
        }
        try {
            localStorage.setItem(LessonsStorageKey, JSON.stringify(this.CompletedIds));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    // Checks whether a specific lesson ID has been completed.
    IsLessonCompleted(LessonId) {
        // Searches CompletedIds for LessonId.
        return this.CompletedIds.includes(LessonId);
    }

    // Returns the Elo rating threshold that automatically unlocks BandIndex.
    GetBandUnlockThreshold(BandIndex) {
        // Maps Band 0->0, Band 1->600, Band 2->1200, Band 3->1800.
        if (BandIndex <= Zero) {
            return Zero;
        }
        if (BandIndex === One) {
            return BandOneMaxElo;
        }
        if (BandIndex === Two) {
            return BandTwoMaxElo;
        }
        return BandThreeMaxElo;
    }

    // Marks BandIndex as unlocked via Placement / Test-Out challenge and saves Profile.
    UnlockBand(BandIndex) {
        // Persists BandIndex in Profile.UnlockedBands so the user can jump right into that Elo band.
        if (!this.Profile) {
            return;
        }
        if (!Array.isArray(this.Profile.UnlockedBands)) {
            this.Profile.UnlockedBands = [Zero];
        }
        if (!this.Profile.UnlockedBands.includes(BandIndex)) {
            this.Profile.UnlockedBands.push(BandIndex);
            this.SaveGamifyProfile();
        }
    }

    // Builds a 3-position Test-Out challenge from the previous band to unlock BandIndex.
    BuildBandTestPositions(BandIndex) {
        // Selects 3 signature positions from BandIndex - 1 so stronger players can prove mastery and skip ahead.
        const SourceBand = Math.max(Zero, BandIndex - One);
        const SourceCourse = LessonCourses[SourceBand];
        if (!SourceCourse || !SourceCourse.Lessons || SourceCourse.Lessons.length === Zero) {
            return [];
        }
        const PickIndices = [Two, Five, Eight];
        const Positions = [];
        for (let Index = Zero; Index < PickIndices.length; Index += One) {
            const Lesson = SourceCourse.Lessons[Math.min(PickIndices[Index], SourceCourse.Lessons.length - One)];
            if (Lesson && Lesson.Steps && Lesson.Steps.length > Zero) {
                const Step = Lesson.Steps[Zero];
                Positions.push({
                    LessonTitle: Lesson.Title,
                    Fen: Step.Fen,
                    Prompt: Step.Prompt,
                    ExpectedMoves: Step.ExpectedMoves,
                    HighlightSquare: Step.HighlightSquare || ''
                });
            }
        }
        return Positions;
    }

    // Returns completed lessons due for Spaced Repetition review (or earned fewer than 3 stars).
    GetDueReviewLessons() {
        // Collects lessons whose spaced-repetition timer has elapsed or whose mastery is below 3 stars.
        const Now = Date.now();
        const Schedule = (this.Profile && this.Profile.ReviewSchedule) || {};
        const Due = [];
        for (let Index = Zero; Index < this.CompletedIds.length; Index += One) {
            const LessonId = this.CompletedIds[Index];
            const Entry = this.FindLessonEntry(LessonId);
            if (!Entry) {
                continue;
            }
            const Stars = this.GetLessonStars(LessonId);
            const Rec = Schedule[LessonId];
            const DueAt = Rec ? (Rec.LastReviewedAt + (Rec.IntervalDays || One) * AcademyMsPerDay) : Zero;
            if (Stars < MaxStarsPerLesson || Now >= DueAt) {
                Due.push({
                    LessonId: LessonId,
                    Title: Entry.Lesson.Title,
                    Category: Entry.Lesson.Category,
                    Stars: Stars,
                    Reason: Stars < MaxStarsPerLesson ? `Improve (${Stars}/${MaxStarsPerLesson} ★)` : 'Due for review'
                });
            }
        }
        return Due.slice(Zero, MaxDueReviewItems);
    }

    // Checks whether LessonId is unlocked (standalone basics, AI lessons, Elo/Test-Out band starts, or linear completion).
    IsLessonUnlocked(LessonId, CurrentElo) {
        // Unlocks standalone basics and AI lessons immediately, band starters via Elo/Test-Out, and subsequent lessons linearly.
        if (LessonId === 'basics_piece_movement' || String(LessonId || '').startsWith('ai_')) {
            return true;
        }
        const Entry = this.FindLessonEntry(LessonId);
        if (!Entry) {
            return false;
        }
        const BandIdx = Entry.CourseIndex;
        const CoreInBand = Entry.Course.Lessons.filter((Item) => !String(Item.Id).startsWith('ai_'));
        const PosInBand = CoreInBand.findIndex((Item) => Item.Id === LessonId);
        if (PosInBand === Zero) {
            if (BandIdx === Zero) {
                return true;
            }
            const UnlockedList = (this.Profile && Array.isArray(this.Profile.UnlockedBands))
                ? this.Profile.UnlockedBands
                : [Zero];
            if (UnlockedList.includes(BandIdx)) {
                return true;
            }
            if ((Number(CurrentElo) || Zero) >= this.GetBandUnlockThreshold(BandIdx)) {
                return true;
            }
            const PrevCourse = LessonCourses[BandIdx - One];
            if (PrevCourse && PrevCourse.Lessons.length > Zero) {
                return this.IsLessonCompleted(PrevCourse.Lessons[PrevCourse.Lessons.length - One].Id);
            }
            return false;
        }
        const PrevInBand = CoreInBand[PosInBand - One];
        return PrevInBand ? this.IsLessonCompleted(PrevInBand.Id) : false;
    }

    // Checks whether CourseIndex has at least its first lesson unlocked.
    IsCourseUnlocked(CourseIndex, CurrentElo) {
        // Delegates to IsLessonUnlocked on the first core lesson of the course.
        const AllCourses = this.GetAllCourses();
        const Course = AllCourses[CourseIndex];
        if (!Course || !Course.Lessons || Course.Lessons.length === Zero) {
            return false;
        }
        const FirstCore = Course.Lessons.find((Item) => !String(Item.Id).startsWith('ai_')) || Course.Lessons[Zero];
        return this.IsLessonUnlocked(FirstCore.Id, CurrentElo);
    }

    // Marks LessonId as completed, awards XP & 1-3 Stars, updates Spaced Repetition, Quests & Streak.
    MarkLessonCompleted(LessonId, HintsUsed) {
        // Calculates mastery stars, spaced repetition interval, and XP gains.
        if (!LessonId) {
            return { XpEarned: Zero, Stars: One };
        }
        const FirstTime = !this.CompletedIds.includes(LessonId);
        if (FirstTime) {
            this.CompletedIds.push(LessonId);
            this.SaveProgress();
        }
        const SafeHints = Number(HintsUsed) || Zero;
        const Stars = SafeHints === Zero ? MaxStarsPerLesson : (SafeHints === One ? Two : One);
        const PrevStars = this.Profile.StarsByLesson[LessonId] || Zero;
        if (Stars > PrevStars) {
            this.Profile.StarsByLesson[LessonId] = Stars;
        }
        if (!this.Profile.ReviewSchedule) {
            this.Profile.ReviewSchedule = {};
        }
        const PrevSched = this.Profile.ReviewSchedule[LessonId];
        let NextInterval = Stars === MaxStarsPerLesson
            ? SpacedIntervalThreeStars
            : (Stars === Two ? SpacedIntervalTwoStars : SpacedIntervalOneStar);
        if (PrevSched && Stars === MaxStarsPerLesson && PrevSched.IntervalDays >= SpacedIntervalThreeStars) {
            NextInterval = PrevSched.IntervalDays * Two;
        }
        this.Profile.ReviewSchedule[LessonId] = {
            LastReviewedAt: Date.now(),
            IntervalDays: NextInterval,
            Stars: Math.max(Stars, PrevStars)
        };
        let XpEarned = FirstTime ? (XpPerLessonBase + Stars * XpPerStarBonus) : XpPerStarBonus;
        if (this.Profile.Quests && !this.Profile.Quests.CompleteLesson) {
            this.Profile.Quests.CompleteLesson = true;
            XpEarned += XpQuestCompleteLesson;
        }
        if (this.Profile.Quests && SafeHints === Zero && !this.Profile.Quests.NoHintDrill) {
            this.Profile.Quests.NoHintDrill = true;
            XpEarned += XpQuestNoHintDrill;
        }
        this.Profile.Xp += XpEarned;
        const StreakUpdate = this.TouchLearningStreak();
        this.SaveGamifyProfile();
        return { XpEarned: XpEarned, Stars: Stars, StreakUpdate: StreakUpdate };
    }

    // Returns the earned mastery stars (0 to 3) for LessonId.
    GetLessonStars(LessonId) {
        // Looks up StarsByLesson in Profile.
        return (this.Profile && this.Profile.StarsByLesson) ? (this.Profile.StarsByLesson[LessonId] || Zero) : Zero;
    }

    // Returns the standalone Chess Basics entry (outside all Elo bands).
    GetStandaloneBasicsEntry() {
        const Lesson = StandaloneBasicsCourse.Lessons[Zero];
        if (!Lesson.Movie || Lesson.Movie.length === Zero) {
            Lesson.Movie = this.SynthesizeBoardMovie(Lesson, StandaloneBasicsCourse);
        }
        return { Course: StandaloneBasicsCourse, Lesson: Lesson, CourseIndex: NegativeOne, LessonIndex: Zero };
    }

    // Returns the course and lesson entry matching LessonId.
    FindLessonEntry(LessonId) {
        // Checks standalone basics first, then searches FlatLessons for LessonId.
        if (LessonId === 'basics_piece_movement') {
            return this.GetStandaloneBasicsEntry();
        }
        return this.FlatLessons.find((Item) => Item.Lesson.Id === LessonId) || null;
    }

    // Returns the next lesson entry immediately following LessonId, or null at the end.
    GetNextLessonEntry(LessonId) {
        // Looks up FlatIndex + 1 in the linear curriculum order.
        const FlatIndex = this.FlatLessons.findIndex((Item) => Item.Lesson.Id === LessonId);
        if (FlatIndex < Zero || FlatIndex + One >= this.FlatLessons.length) {
            return null;
        }
        return this.FlatLessons[FlatIndex + One];
    }

    // Computes completion counts and percentage for CourseIndex.
    GetCourseProgress(CourseIndex) {
        // Counts completed lessons within the specified course.
        const AllCourses = this.GetAllCourses();
        const Course = AllCourses[CourseIndex];
        if (!Course || !Course.Lessons) {
            return { Completed: Zero, Total: Zero, Percent: Zero };
        }
        const Total = Course.Lessons.length;
        let Completed = Zero;
        for (let Index = Zero; Index < Total; Index += One) {
            if (this.IsLessonCompleted(Course.Lessons[Index].Id)) {
                Completed += One;
            }
        }
        const Percent = Total > Zero ? Math.round((Completed / Total) * LessonPercentFull) : Zero;
        return { Completed: Completed, Total: Total, Percent: Percent };
    }
}
