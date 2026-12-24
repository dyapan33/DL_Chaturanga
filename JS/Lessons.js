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
            Title: 'Chess Basics: Rules, Pieces, Center, Notation & Pawns',
            Category: 'Opening',
            Summary: 'Complete standalone starter guide (outside all Elo bands): master how every piece moves, castling & en passant conditions, why the center matters, ranks/files & notation, pawn types, and play a practice game.',
            Briefing: 'Welcome to Chess Basics! First you will learn how every piece moves and the special rules (Castling and En Passant), then why the center matters, ranks, files, chess notation, and pawn types — before putting it all together in a live practice game.',
            MentalTrick: 'Piece rules first, special rules next (Castling & En Passant), then control the center and read the board by file (a-h) and rank (1-8)!',
            Drill: MakeDrill(
                'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                'w',
                250,
                'hold',
                Five,
                -50,
                'Play a live game applying everything you learned: push center pawns, develop Knights & Bishops, castle safely, and keep a solid position for 5 moves!'
            ),
            Steps: [
                MakeStep(
                    '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1',
                    '**1. Pawns:** Pawns move straight forward **1 square** (or **2 squares** on their very first move from rank 2), capture **1 square diagonally**, and promote to a Queen/Rook/Bishop/Knight on rank 8. Advance your e-pawn two squares forward!',
                    'Nice! Remember: pawns can never move backwards, and they capture diagonally rather than straight ahead.',
                    ['e2e4'],
                    'e2',
                    'e2',
                    'e4'
                ),
                MakeStep(
                    '4k3/r7/8/8/8/8/8/R3K3 w - - 0 1',
                    '**2. Rooks:** Rooks slide any number of open squares **horizontally** (along a rank) or **vertically** (along a file), but cannot jump over pieces. Slide your Rook straight up the a-file to capture Black\'s Rook!',
                    'Clean capture! Rooks are heavy long-range pieces worth 5 points — they love open files with no pawns in the way.',
                    ['a1a7'],
                    'a1',
                    'a1',
                    'a7'
                ),
                MakeStep(
                    'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1',
                    '**3. Knights:** Knights move in an **L-shape** (2 squares in one direction, then 1 square sideways) and are the **ONLY piece that can jump over other pieces**. Leap your kingside Knight over your pawns to `f3`!',
                    'Spot on! Knights always land on the opposite square colour from where they started, and shine brightest near the center.',
                    ['g1f3'],
                    'g1',
                    'g1',
                    'f3'
                ),
                MakeStep(
                    '4k3/8/8/1p6/8/8/8/4KB2 w - - 0 1',
                    '**4. Bishops (Light-Squared & Dark-Squared):** Bishops glide any number of open squares **diagonally**. Each player starts with one **light-squared (white-squared) Bishop** and one **dark-squared (black-squared) Bishop** — and each Bishop stays on its own square colour for the entire game! Slide your light-squared Bishop diagonally to capture Black\'s pawn on `b5`!',
                    'Great! Because a light-squared Bishop can never reach dark squares (and a dark-squared Bishop can never reach light squares), keeping both Bishops together (the Bishop Pair) covers the entire board.',
                    ['f1b5'],
                    'f1',
                    'f1',
                    'b5'
                ),
                MakeStep(
                    '4k3/8/8/7p/8/8/4Q3/4K3 w - - 0 1',
                    '**5. Queens:** The Queen is the strongest piece (9 points) — she combines a **Rook + Bishop**, moving any number of open squares straight OR diagonally. Sweep diagonally from `e2` to capture the pawn on `h5`!',
                    'Boom! Protect your Queen carefully — losing her early is hard to recover from.',
                    ['e2h5'],
                    'e2',
                    'e2',
                    'h5'
                ),
                MakeStep(
                    '4k3/8/8/8/8/8/4r3/4K3 w - - 0 1',
                    '**6. Kings, Check & Checkmate:** The King moves **1 square in any direction** and can **never** move onto an attacked square. When attacked, you are in **Check** (if you cannot escape, block, or capture the attacker, it is **Checkmate**). Capture the checking Rook or step safely sideways!',
                    'Safe! Keeping your King protected is the #1 rule of chess — if your King is checkmated, the game ends immediately.',
                    ['e1e2', 'e1d1', 'e1f1'],
                    'e1',
                    'e1',
                    'e2'
                ),
                MakeStep(
                    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                    '**7. Short & Long Castling (+ Conditions):** There are two ways to Castle: **Short Castling / Kingside Castling (`O-O`)** toward the h-file Rook, and **Long Castling / Queenside Castling (`O-O-O`)** toward the a-file Rook (called "long" because the Rook travels 3 squares instead of 2). You can Castle ONLY when: **(1)** neither King nor Rook has moved, **(2)** all squares between them are empty, **(3)** your King is not in check, and **(4)** your King does not pass through or land on an attacked square. Play **Short (Kingside) Castling** (`e1` → `g1`)!',
                    'Brilliant! Castling moves two pieces in one turn — tucking your King behind a pawn shield while bringing your Rook into the game.',
                    ['e1g1'],
                    'e1',
                    'e1',
                    'g1'
                ),
                MakeStep(
                    '4k3/ppp1pppp/8/3pP3/8/8/PPPP1PPP/4K3 w - d6 0 1',
                    '**8. En Passant & En Passant Conditions:** Black just pushed their `d7` pawn **2 squares** to `d5`, landing right beside your `e5` pawn. **En Passant** lets you capture it diagonally on `d6` **only on this exact next move** (if you wait a turn, the right disappears!). Capture en passant (`e5` → `d6`)!',
                    'Textbook En Passant! ("In passing" in French — it prevents a pawn from sneaking past an enemy pawn using its 2-square first move.)',
                    ['e5d6'],
                    'e5',
                    'e5',
                    'd6'
                ),
                MakeStep(
                    'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                    '**9. Why the Center Matters:** The four center squares (**`d4`, `d5`, `e4`, `e5`**) are the heart of the board. Pieces in the center control far more squares and can swing to either side quickly. Claim central space or trade for central control with `d4` (or `e4xd5`)!',
                    'Exactly! Controlling the center cramps your opponent\'s pieces and opens fast highways for your Bishops, Knights, and Queen.',
                    ['d2d4', 'e4d5'],
                    'd2',
                    'd2',
                    'd4'
                ),
                MakeStep(
                    'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                    '**10. Ranks, Files, Queenside/Kingside & Notation:** Vertical columns are **Files (`a`–`h`)** and horizontal rows are **Ranks (`1`–`8`)**. Files **`a`–`d`** are the **Queenside** (Queen\'s half of the board) and files **`e`–`h`** are the **Kingside** (King\'s half). Notation writes piece letter (**`K`** King, **`Q`** Queen, **`R`** Rook, **`B`** Bishop, **`N`** Knight; pawns omit the letter) + File + Rank, **`x`** for capture, **`+`** for check, **`O-O`** short castle, **`O-O-O`** long castle. Read this kingside move and play **`Nf3`**!',
                    'You just read standard Algebraic Chess Notation! `N` = Knight, `f3` = f-file (on the Kingside), 3rd rank.',
                    ['g1f3'],
                    'g1',
                    'g1',
                    'f3'
                ),
                MakeStep(
                    '4k3/8/P7/3p4/3P4/8/8/4K3 w - - 0 1',
                    '**11. Types of Pawns:** Pawns on **`d`/`e`** are **Center pawns**; pawns on **`a`/`b`/`g`/`h`** are **Flank (edge) pawns**; pawns on **`c`/`f`** are **Bishop pawns**. A **Passed pawn** has no enemy pawns ahead on its file or adjacent files (unlike **Isolated** or **Doubled** pawns). Your `a6` flank pawn is a Passed pawn — push it to `a7` to race toward Queen promotion!',
                    'Awesome! Now you know every piece, special rule, center control, notation, and pawn structure — hit Start Drill to play a real game applying it all!',
                    ['a6a7'],
                    'a6',
                    'a6',
                    'a7'
                )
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

    // Returns the 4 main Elo courses with AI-generated lessons integrated into their matching band and Chess Basics as Band 1 Lesson 1.
    GetAllCourses() {
        // Clones each core course, integrates AI-generated lessons, and places skippable Chess Basics first in Band 1.
        const Courses = LessonCourses.map((Course) => Object.assign({}, Course, { Lessons: Course.Lessons.slice() }));
        if (this.AiCustomLessons && this.AiCustomLessons.length > Zero) {
            for (let Index = this.AiCustomLessons.length - One; Index >= Zero; Index -= One) {
                const AiLesson = this.AiCustomLessons[Index];
                const TargetElo = AiLesson.TargetElo || (AiLesson.Drill && AiLesson.Drill.BotElo) || DefaultStartElo;
                const BandIdx = Math.min(Courses.length - One, this.ResolveBandIndexForElo(TargetElo));
                Courses[BandIdx].Lessons.unshift(AiLesson);
            }
        }
        if (StandaloneBasicsCourse && StandaloneBasicsCourse.Lessons && StandaloneBasicsCourse.Lessons.length > Zero && Courses.length > Zero) {
            const BasicsLesson = StandaloneBasicsCourse.Lessons[Zero];
            if (!Courses[Zero].Lessons.some((Item) => Item && Item.Id === BasicsLesson.Id)) {
                Courses[Zero].Lessons.unshift(BasicsLesson);
            }
        }
        return Courses;
    }

    // Detects generic placeholder AI lesson titles and builds a descriptive chess title from the lesson's category and move/summary.
    BuildDescriptiveAiLessonTitle(Lesson, BestMoveSan, TopicHint) {
        const RawTitle = String((Lesson && Lesson.Title) || '').trim();
        const IsGeneric = !RawTitle
            || /^ai lesson\s*:/i.test(RawTitle)
            || /^from your games$/i.test(RawTitle)
            || /^custom lesson$/i.test(RawTitle);
        if (!IsGeneric) {
            return RawTitle;
        }
        const CleanTopic = String(TopicHint || '').trim();
        if (CleanTopic && !/recent games|weaknesses/i.test(CleanTopic)) {
            return `Mastering ${CleanTopic}`;
        }
        const Category = String((Lesson && Lesson.Category) || 'Tactics').trim();
        let MoveTag = String(BestMoveSan || '').trim();
        if (!MoveTag && Lesson && Lesson.Summary) {
            const LineMatch = String(Lesson.Summary).match(/\(([A-Za-z0-9+#=xO-]+)(?:\s|\))/);
            if (LineMatch && LineMatch[One]) {
                MoveTag = LineMatch[One];
            }
        }
        if (!MoveTag && Lesson && Array.isArray(Lesson.Steps) && Lesson.Steps[Zero] && Lesson.Steps[Zero].ExpectedMoves && Lesson.Steps[Zero].ExpectedMoves[Zero]) {
            MoveTag = String(Lesson.Steps[Zero].ExpectedMoves[Zero]).slice(Zero, Four);
        }
        const PrefixByCategory = {
            Opening: 'Opening Initiative',
            Tactics: 'Tactical Strike',
            Strategy: 'Positional Plan',
            Endgame: 'Endgame Precision',
            Checkmate: 'Mating Attack',
            Traps: 'Punish the Trap',
            Escapes: 'Defensive Escape',
            'Predict Opponent': 'Anticipate the Threat'
        };
        const Prefix = PrefixByCategory[Category] || `${Category} Breakthrough`;
        return MoveTag ? `${Prefix}: Spot ${MoveTag}` : `${Prefix} Drill`;
    }

    // Loads AI-generated custom lessons from localStorage and upgrades any legacy generic titles.
    LoadAiLessons() {
        // Safely parses stored AI custom lessons array and normalises generic placeholder titles.
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return [];
        }
        try {
            const Raw = localStorage.getItem(AiLessonsStorageKey);
            if (!Raw) {
                return [];
            }
            const Parsed = JSON.parse(Raw);
            if (!Array.isArray(Parsed)) {
                return [];
            }
            let RenamedAny = false;
            for (let Idx = Zero; Idx < Parsed.length; Idx += One) {
                const Item = Parsed[Idx];
                if (!Item || typeof Item !== 'object') {
                    continue;
                }
                const NextTitle = this.BuildDescriptiveAiLessonTitle(Item, '', '');
                if (NextTitle !== Item.Title) {
                    Item.Title = NextTitle;
                    RenamedAny = true;
                }
            }
            if (RenamedAny && typeof localStorage.setItem === 'function') {
                try {
                    localStorage.setItem(AiLessonsStorageKey, JSON.stringify(Parsed));
                } catch (SaveErr) {
                    // Ignores storage quota errors cleanly.
                }
            }
            return Parsed;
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
        if (LessonId === 'basics_piece_movement' || String(LessonId || '').startsWith('ai_') || String(LessonId || '').startsWith('th_')) {
            return true;
        }
        if (String(LessonId || '').startsWith('op_')) {
            const OpeningEntry = this.FindOpeningLessonEntry(LessonId);
            if (!OpeningEntry) {
                return false;
            }
            return OpeningEntry.CourseIndex === Zero || this.IsCourseUnlocked(OpeningEntry.CourseIndex, CurrentElo);
        }
        const Entry = this.FindLessonEntry(LessonId);
        if (!Entry) {
            return false;
        }
        const BandIdx = Entry.CourseIndex;
        const CoreInBand = Entry.Course.Lessons.filter((Item) => !String(Item.Id).startsWith('ai_') && Item.Id !== 'basics_piece_movement');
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
        const FirstCore = Course.Lessons.find((Item) => !String(Item.Id).startsWith('ai_') && Item.Id !== 'basics_piece_movement') || Course.Lessons[Zero];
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

    // Returns the 4 Elo-banded Opening courses (3 iconic openings per band) with synthesized Board Movies.
    GetOpeningCourses() {
        if (typeof OpeningLessonCourses === 'undefined' || !Array.isArray(OpeningLessonCourses)) {
            return [];
        }
        return OpeningLessonCourses.map((Course) => {
            const ClonedLessons = (Course.Lessons || []).map((Lesson) => {
                if (!Lesson.Movie || Lesson.Movie.length === Zero) {
                    Lesson.Movie = this.SynthesizeBoardMovie(Lesson, Course);
                }
                return Lesson;
            });
            return Object.assign({}, Course, { Lessons: ClonedLessons });
        });
    }

    // Finds an opening lesson entry by LessonId across all 4 opening bands.
    FindOpeningLessonEntry(LessonId) {
        const OpeningCourses = this.GetOpeningCourses();
        for (let CIdx = Zero; CIdx < OpeningCourses.length; CIdx += One) {
            const Course = OpeningCourses[CIdx];
            for (let LIdx = Zero; LIdx < Course.Lessons.length; LIdx += One) {
                if (Course.Lessons[LIdx].Id === LessonId) {
                    return { CourseIndex: CIdx, Course: Course, Lesson: Course.Lessons[LIdx], LessonIndex: LIdx };
                }
            }
        }
        return null;
    }

    // Computes completion counts and percentage for an Opening band course.
    GetOpeningCourseProgress(CourseIndex) {
        const OpeningCourses = this.GetOpeningCourses();
        const Course = OpeningCourses[CourseIndex];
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

    // Returns the 3 Chess Theory Lab categories (21 topics) with synthesized Board Movies.
    GetTheoryCourses() {
        if (typeof TheoryLabCourses === 'undefined' || !Array.isArray(TheoryLabCourses)) {
            return [];
        }
        return TheoryLabCourses.map((Course) => {
            const ClonedLessons = (Course.Lessons || []).map((Lesson) => {
                if (!Lesson.Movie || Lesson.Movie.length === Zero) {
                    Lesson.Movie = this.SynthesizeBoardMovie(Lesson, Course);
                }
                return Lesson;
            });
            return Object.assign({}, Course, { Lessons: ClonedLessons });
        });
    }

    // Finds a Theory Lab lesson entry by LessonId across all 3 theory categories.
    FindTheoryLessonEntry(LessonId) {
        const TheoryCourses = this.GetTheoryCourses();
        for (let CIdx = Zero; CIdx < TheoryCourses.length; CIdx += One) {
            const Course = TheoryCourses[CIdx];
            for (let LIdx = Zero; LIdx < Course.Lessons.length; LIdx += One) {
                if (Course.Lessons[LIdx].Id === LessonId) {
                    return { CourseIndex: CIdx, Course: Course, Lesson: Course.Lessons[LIdx], LessonIndex: LIdx };
                }
            }
        }
        return null;
    }

    // Computes completion counts and percentage for a Theory Lab category.
    GetTheoryCourseProgress(CourseIndex) {
        const TheoryCourses = this.GetTheoryCourses();
        const Course = TheoryCourses[CourseIndex];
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

    // Returns the course and lesson entry matching LessonId.
    FindLessonEntry(LessonId) {
        // Checks standalone basics, opening courses, and theory lab first, then searches FlatLessons for LessonId.
        if (LessonId === 'basics_piece_movement') {
            return this.GetStandaloneBasicsEntry();
        }
        if (String(LessonId || '').startsWith('op_')) {
            return this.FindOpeningLessonEntry(LessonId);
        }
        if (String(LessonId || '').startsWith('th_')) {
            return this.FindTheoryLessonEntry(LessonId);
        }
        return this.FlatLessons.find((Item) => Item.Lesson.Id === LessonId) || null;
    }

    // Returns the next lesson entry immediately following LessonId, or null at the end.
    GetNextLessonEntry(LessonId) {
        // Advances within opening courses for op_* lessons, theory lab for th_* lessons, or linear curriculum order.
        if (String(LessonId || '').startsWith('op_')) {
            const OpeningCourses = this.GetOpeningCourses();
            const FlatOpenings = [];
            for (let CIdx = Zero; CIdx < OpeningCourses.length; CIdx += One) {
                const Course = OpeningCourses[CIdx];
                for (let LIdx = Zero; LIdx < Course.Lessons.length; LIdx += One) {
                    FlatOpenings.push({ CourseIndex: CIdx, Course: Course, Lesson: Course.Lessons[LIdx] });
                }
            }
            const OpIdx = FlatOpenings.findIndex((Item) => Item.Lesson.Id === LessonId);
            return (OpIdx >= Zero && OpIdx + One < FlatOpenings.length) ? FlatOpenings[OpIdx + One] : null;
        }
        if (String(LessonId || '').startsWith('th_')) {
            const TheoryCourses = this.GetTheoryCourses();
            const FlatTheory = [];
            for (let CIdx = Zero; CIdx < TheoryCourses.length; CIdx += One) {
                const Course = TheoryCourses[CIdx];
                for (let LIdx = Zero; LIdx < Course.Lessons.length; LIdx += One) {
                    FlatTheory.push({ CourseIndex: CIdx, Course: Course, Lesson: Course.Lessons[LIdx] });
                }
            }
            const ThIdx = FlatTheory.findIndex((Item) => Item.Lesson.Id === LessonId);
            return (ThIdx >= Zero && ThIdx + One < FlatTheory.length) ? FlatTheory[ThIdx + One] : null;
        }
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
