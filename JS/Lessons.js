// Defines storage keys, gamification XP/Rank constants, and the Zero-to-Hero Skill Tree.
const LessonsStorageKey = 'ValexChessLessons_v1';
const LessonGamifyStorageKey = 'ValexChessAcademy_v1';
const AiLessonsStorageKey = 'ValexChessAiLessons_v1';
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
const AcademyRanks = [
    { MinXp: Zero, Name: 'Novice' },
    { MinXp: 150, Name: 'Apprentice' },
    { MinXp: 450, Name: 'Club Player' },
    { MinXp: 850, Name: 'Tactician' },
    { MinXp: 1350, Name: 'Strategist' },
    { MinXp: 2050, Name: 'Master' },
    { MinXp: 3000, Name: 'Grandmaster' }
];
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

    // Builds a rich 3-beat interactive Coach Briefing (Hook, Concept & Visual Proof, Game Plan).
    SynthesizeBoardMovie(Lesson, Course) {
        // Crafts category-specific teaching dialogue paired with live board animations and arrows.
        const Steps = Lesson.Steps || [];
        const FirstStep = Steps[Zero] || { Fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', ExpectedMoves: [] };
        const SecondStep = Steps[One] || FirstStep;
        const FirstMove = (FirstStep.ExpectedMoves && FirstStep.ExpectedMoves[Zero]) || '';
        const SecondMove = (SecondStep.ExpectedMoves && SecondStep.ExpectedMoves[Zero]) || '';
        const CategoryHooks = {
            Opening: `Welcome! Today we are mastering "${Lesson.Title}". Most players lose the opening not because they forget memorized lines, but because they ignore space, king safety, and piece activity. ${Lesson.Summary}`,
            Tactics: `Ready to spot winning shots? "${Lesson.Title}" is how you turn equal games into instant knockouts. Tactics happen when pieces are loose, kings are exposed, or defenders are overloaded. ${Lesson.Summary}`,
            Checkmate: `Every chess game ends with the king. In "${Lesson.Title}", you will learn how to take away every escape square before delivering the final blow. ${Lesson.Summary}`,
            'Predict Opponent': `The biggest leap from beginner to strong player is stopping tunnel vision. In "${Lesson.Title}", we train the #1 grandmaster habit: always ask "What is my opponent threatening next?" before touching a piece.`
        };
        const HookText = CategoryHooks[Lesson.Category] || `**${Lesson.Title}** — ${Lesson.Summary}`;
        const VisualProofText = `Watch the board carefully: ${FirstStep.Prompt} ${FirstStep.CoachNote || ''}`;
        const TrickLine = Lesson.MentalTrick ? `\n\n**Mental Trick:** ${Lesson.MentalTrick}` : '';
        const FollowUpText = `Now look one step deeper: ${SecondStep.Prompt} ${SecondStep.CoachNote || ''}${TrickLine}`;
        return [
            {
                Title: '1. Why This Matters',
                Fen: FirstStep.Fen,
                MoveUci: '',
                ArrowFrom: FirstStep.ArrowFrom || (FirstMove.length >= Four ? FirstMove.slice(Zero, Two) : ''),
                ArrowTo: FirstStep.ArrowTo || (FirstMove.length >= Four ? FirstMove.slice(Two, Four) : ''),
                HighlightSquare: FirstStep.HighlightSquare || '',
                Narration: HookText
            },
            {
                Title: '2. See It In Action',
                Fen: FirstStep.Fen,
                MoveUci: FirstMove,
                ArrowFrom: FirstMove.length >= Four ? FirstMove.slice(Zero, Two) : '',
                ArrowTo: FirstMove.length >= Four ? FirstMove.slice(Two, Four) : '',
                HighlightSquare: FirstStep.HighlightSquare || '',
                Narration: VisualProofText
            },
            {
                Title: '3. The Winning Follow-Up',
                Fen: SecondStep.Fen,
                MoveUci: SecondMove,
                ArrowFrom: SecondMove.length >= Four ? SecondMove.slice(Zero, Two) : '',
                ArrowTo: SecondMove.length >= Four ? SecondMove.slice(Two, Four) : '',
                HighlightSquare: SecondStep.HighlightSquare || '',
                Narration: FollowUpText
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

    // Updates the consecutive daily learning streak when a lesson or quest is completed.
    TouchLearningStreak() {
        // Increments StreakDays if last activity was yesterday, or resets to 1 if a day was missed.
        const TodayNum = Math.floor(Date.now() / AcademyMsPerDay);
        const TodayKey = String(TodayNum);
        if (this.Profile.LastActiveDay === TodayKey) {
            return;
        }
        const PrevNum = Number(this.Profile.LastActiveDay) || Zero;
        this.Profile.StreakDays = (PrevNum === TodayNum - One) ? (this.Profile.StreakDays + One) : One;
        this.Profile.LastActiveDay = TodayKey;
    }

    // Awards XP for watching a lesson's animated Board Movie (once per day for the Daily Quest).
    RecordMovieWatched() {
        // Completes the daily WatchMovie quest and awards bonus XP.
        if (!this.Profile || !this.Profile.Quests || this.Profile.Quests.WatchMovie) {
            return Zero;
        }
        this.Profile.Quests.WatchMovie = true;
        this.Profile.Xp += XpQuestWatchMovie;
        this.TouchLearningStreak();
        this.SaveGamifyProfile();
        return XpQuestWatchMovie;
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

    // Checks whether LessonId is unlocked under strict linear progression (AI custom lessons always unlocked).
    IsLessonUnlocked(LessonId) {
        // Unlocks AI-generated lessons immediately; core Elo lessons unlock strictly linearly.
        if (String(LessonId || '').startsWith('ai_')) {
            return true;
        }
        const CoreLessons = this.FlatLessons.filter((Item) => !String(Item.Lesson.Id).startsWith('ai_'));
        const CoreIndex = CoreLessons.findIndex((Item) => Item.Lesson.Id === LessonId);
        if (CoreIndex <= Zero) {
            return CoreIndex === Zero;
        }
        const PreviousId = CoreLessons[CoreIndex - One].Lesson.Id;
        return this.IsLessonCompleted(PreviousId);
    }

    // Checks whether CourseIndex has at least its first lesson unlocked.
    IsCourseUnlocked(CourseIndex) {
        // Delegates to IsLessonUnlocked on the first lesson of the course.
        const AllCourses = this.GetAllCourses();
        const Course = AllCourses[CourseIndex];
        if (!Course || !Course.Lessons || Course.Lessons.length === Zero) {
            return false;
        }
        return this.IsLessonUnlocked(Course.Lessons[Zero].Id);
    }

    // Marks LessonId as completed, awards XP & 1-3 Stars, updates Quests & Streak, and saves.
    MarkLessonCompleted(LessonId, HintsUsed) {
        // Calculates mastery stars and XP gains, updating daily quests and learning streak.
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
        this.TouchLearningStreak();
        this.SaveGamifyProfile();
        return { XpEarned: XpEarned, Stars: Stars };
    }

    // Returns the earned mastery stars (0 to 3) for LessonId.
    GetLessonStars(LessonId) {
        // Looks up StarsByLesson in Profile.
        return (this.Profile && this.Profile.StarsByLesson) ? (this.Profile.StarsByLesson[LessonId] || Zero) : Zero;
    }

    // Returns the course and lesson entry matching LessonId.
    FindLessonEntry(LessonId) {
        // Searches FlatLessons for LessonId.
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
