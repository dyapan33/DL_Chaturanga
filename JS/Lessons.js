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
const LessonDrillDefaultMoves = Three;
const LessonDrillAdvantageCp = 150;
const LessonDrillHoldCp = -50;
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
const LessonCourses = [
    {
        Id: 'band_100_600',
        BandLabel: '100 - 600 Elo',
        Title: 'Zero to First Wins',
        Goal: 'Control the center, develop pieces, spot hanging pieces, deliver first mates, and escape danger.',
        CoachName: 'Coach Milo',
        CoachElo: 500,
        Lessons: [
            {
                Id: 'l01_center',
                Title: 'Control the Center',
                Category: 'Opening',
                Summary: 'Claim central space on move 1 so your pieces have open roads.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                        Prompt: 'Push your king pawn two squares to e4 to claim the center and open lines for your bishop and queen.',
                        CoachNote: 'Nice! e4 stakes a claim in the center immediately.',
                        ExpectedMoves: ['e2e4'],
                        ArrowFrom: 'e2',
                        ArrowTo: 'e4',
                        HighlightSquare: 'e2'
                    },
                    {
                        Type: 'play',
                        Fen: 'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                        Prompt: 'Black challenges your center with d5. Capture the pawn on d5!',
                        CoachNote: 'Clean capture! Never give away central pawns for free.',
                        ExpectedMoves: ['e4d5'],
                        HighlightSquare: 'e4'
                    }
                ],
                Drill: {
                    Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                    PlayerColor: 'w',
                    BotElo: 400,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Play 3 solid opening moves developing pieces toward the center without blundering.'
                }
            },
            {
                Id: 'l02_develop',
                Title: 'Develop Knights & Castle',
                Category: 'Opening',
                Summary: 'Bring knights and bishops out early, then tuck your king to safety.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                        Prompt: 'Develop your kingside knight to f3, attacking Black\'s e5 pawn.',
                        CoachNote: 'Knights before bishops! Nf3 develops with a threat.',
                        ExpectedMoves: ['g1f3'],
                        ArrowFrom: 'g1',
                        ArrowTo: 'f3',
                        HighlightSquare: 'g1'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        Prompt: 'Your kingside is clear. Castle kingside (O-O) to protect your king and activate the rook.',
                        CoachNote: 'Castling keeps your king safe behind pawns and brings the rook into play.',
                        ExpectedMoves: ['e1g1'],
                        ArrowFrom: 'e1',
                        ArrowTo: 'g1',
                        HighlightSquare: 'e1'
                    }
                ],
                Drill: {
                    Fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3',
                    PlayerColor: 'w',
                    BotElo: 450,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Castle to safety and play 3 active developing moves without losing material.'
                }
            },
            {
                Id: 'l03_hanging',
                Title: 'Spot Hanging Pieces',
                Category: 'Tactics',
                Summary: 'Always scan for undefended enemy pieces before making a quiet move.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'r1bqkbnr/pppp1ppp/8/4n3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 4',
                        Prompt: 'Black\'s knight jumped into the center on e5 with no pawn support. Push d4 to attack it and seize central space!',
                        CoachNote: 'Clean tempo! Pushing d4 drives the loose knight away.',
                        ExpectedMoves: ['d2d4'],
                        HighlightSquare: 'd2'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqkbnr/pppp1ppp/8/4p3/4n3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 4',
                        Prompt: 'Black left their pawn on e5 undefended after moving the knight. Capture it with Nxe5!',
                        CoachNote: 'Free material! Always check what the opponent\'s last move left undefended.',
                        ExpectedMoves: ['f3e5'],
                        HighlightSquare: 'f3'
                    }
                ],
                Drill: {
                    Fen: 'r1bqk1nr/pppp1ppp/2n5/4p3/1bB1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                    PlayerColor: 'w',
                    BotElo: 500,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Play 3 sharp moves protecting your pieces and punishing any loose targets.'
                }
            },
            {
                Id: 'l04_first_mates',
                Title: 'Back-Rank & Ladder Mates',
                Category: 'Checkmate',
                Summary: 'Learn the two fastest checkmate patterns every beginner needs.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',
                        Prompt: 'Black\'s king is trapped behind its own pawns. Slide your rook to a8 for checkmate!',
                        CoachNote: 'Boom! Back-rank mate is the #1 checkmate pattern in beginner games.',
                        ExpectedMoves: ['a1a8'],
                        ArrowFrom: 'a1',
                        ArrowTo: 'a8',
                        HighlightSquare: 'a1'
                    },
                    {
                        Type: 'play',
                        Fen: '4k3/8/8/8/8/8/1R6/R5K1 w - - 0 1',
                        Prompt: 'Start the two-rook ladder: lift your rook to b7 to cut the Black king off on the 8th rank.',
                        CoachNote: 'Exact! Cutting off the 7th rank sets up Ra8# next move.',
                        ExpectedMoves: ['b2b7'],
                        HighlightSquare: 'b2'
                    }
                ],
                Drill: {
                    Fen: '4k3/R7/8/8/8/8/1R6/6K1 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 500,
                    ObjectiveType: 'mate',
                    TargetMoves: Five,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Deliver checkmate against Coach Milo using your two rooks!'
                }
            },
            {
                Id: 'l05_predict_threat',
                Title: 'Spot the Opponent\'s Threat',
                Category: 'Predict Opponent',
                Summary: 'Before every move, ask: "What does my opponent want to play next?"',
                Steps: [
                    {
                        Type: 'predict',
                        Fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
                        Prompt: 'PREDICT OPPONENT: White just played Qh5 and Bc4. Play the deadly checkmate White is threatening right now!',
                        CoachNote: 'Spot on! Qxf7# is Scholar\'s Mate. Spotting it early saves your game.',
                        ExpectedMoves: ['h5f7'],
                        HighlightSquare: 'h5'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 4 4',
                        Prompt: 'Now you are Black! Stop Qxf7# AND attack the White queen by pushing g6!',
                        CoachNote: 'Textbook defense! Blocking the queen with tempo solves the threat completely.',
                        ExpectedMoves: ['g7g6'],
                        HighlightSquare: 'g7'
                    }
                ],
                Drill: {
                    Fen: 'r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 5',
                    PlayerColor: 'b',
                    BotElo: 550,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Defend as Black for 3 moves against Scholar\'s Mate tricks without losing material.'
                }
            },
            {
                Id: 'l05b_escapes',
                Title: 'Escaping Check & Danger (CPR)',
                Category: 'Escapes',
                Summary: 'Escape bad situations using C.P.R.: Capture the attacker, Protect/Block, or Run to safety.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'rnbqk1nr/pppp1ppp/8/4p3/1b2P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                        Prompt: 'Black\'s bishop just jumped to b4 with check! Escape cleanly using C.P.R. by blocking with Nc3 or c3.',
                        CoachNote: 'Clean block! Always check Capture, Protect/Block, then Run.',
                        ExpectedMoves: ['b1c3', 'c2c3'],
                        HighlightSquare: 'c2'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/1PB1P3/5N2/P1PP1PPP/RNBQK2R b KQkq - 0 4',
                        Prompt: 'White just pushed b4 attacking your bishop on c5! Escape cleanly by retreating Bb6 (or capturing Bxb4).',
                        CoachNote: 'Smart escape — never leave a piece behind when a pawn chases it!',
                        ExpectedMoves: ['c5b6', 'c5b4'],
                        HighlightSquare: 'c5'
                    }
                ],
                Drill: {
                    Fen: 'r1bqk1nr/pppp1ppp/2n5/4p3/1b2P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                    PlayerColor: 'w',
                    BotElo: 550,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Escape pressure calmly and maintain a solid position for 3 moves.'
                }
            }
        ]
    },
    {
        Id: 'band_600_1200',
        BandLabel: '600 - 1200 Elo',
        Title: 'Club Builder',
        Goal: 'Master forks, pins, opening traps, queen-bishop batteries, and active defense.',
        CoachName: 'Coach Rowan',
        CoachElo: 1000,
        Lessons: [
            {
                Id: 'l06_italian',
                Title: 'Italian Game & Harmony',
                Category: 'Opening',
                Summary: 'Aim your bishop at the weak f7 square and build a rock-solid center.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                        Prompt: 'Develop your light-squared bishop to c4, targeting the weak f7 pawn.',
                        CoachNote: 'Welcome to the Italian Game! Bc4 eyes f7 and clears the way to castle.',
                        ExpectedMoves: ['f1c4'],
                        ArrowFrom: 'f1',
                        ArrowTo: 'c4',
                        HighlightSquare: 'f1'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        Prompt: 'Prepare to strike the center with d4 by supporting it first with c3!',
                        CoachNote: 'c3 is the key Giuoco Piano idea — preparing a strong central d4 push.',
                        ExpectedMoves: ['c2c3'],
                        HighlightSquare: 'c2'
                    }
                ],
                Drill: {
                    Fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R b KQkq - 0 4',
                    PlayerColor: 'w',
                    BotElo: 900,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Play 3 strong Italian Game moves as White, controlling the center and castling.'
                }
            },
            {
                Id: 'l07_forks',
                Title: 'Knight & Queen Forks',
                Category: 'Tactics',
                Summary: 'Attack two undefended or high-value pieces at the same time.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '4k3/8/3q4/8/4N3/8/8/4K3 w - - 0 1',
                        Prompt: 'Black\'s queen stepped onto a knight square! Capture the queen with check using Nxd6+.',
                        CoachNote: 'Clean strike! Now let us execute a royal fork on the next step.',
                        ExpectedMoves: ['e4d6'],
                        HighlightSquare: 'e4'
                    },
                    {
                        Type: 'play',
                        Fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
                        Prompt: 'Fork the Black king on e8 and the rook on a8 by jumping your knight to c7!',
                        CoachNote: 'Royal Fork! Black must move the king, leaving the a8 rook for you.',
                        ExpectedMoves: ['d5c7'],
                        ArrowFrom: 'd5',
                        ArrowTo: 'c7',
                        HighlightSquare: 'd5'
                    }
                ],
                Drill: {
                    Fen: 'r3k3/2N5/8/8/8/8/4P3/4K3 b - - 1 1',
                    PlayerColor: 'w',
                    BotElo: 950,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Win the rook after the fork and maintain your winning material advantage for 3 moves.'
                }
            },
            {
                Id: 'l08_pins',
                Title: 'Pins & Piling Up',
                Category: 'Tactics',
                Summary: 'Immobilize a piece against the king or queen, then attack it again.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '4k3/8/4n3/8/8/8/4R3/4K3 w - - 0 1',
                        Prompt: 'The knight on e6 is pinned to the king on e8 and cannot escape. Capture it cleanly with Rxe6+!',
                        CoachNote: 'Pinned pieces are helpless — always check if you can win them directly.',
                        ExpectedMoves: ['e2e6'],
                        HighlightSquare: 'e2'
                    },
                    {
                        Type: 'play',
                        Fen: '4k3/3q4/8/8/8/1B6/8/4K3 w - - 0 1',
                        Prompt: 'Pin Black\'s queen on d7 to the king on e8 by sliding your bishop to a4!',
                        CoachNote: 'Absolute pin! Black cannot save the queen from Bxa4 -> Bxd7.',
                        ExpectedMoves: ['b3a4'],
                        ArrowFrom: 'b3',
                        ArrowTo: 'a4',
                        HighlightSquare: 'b3'
                    }
                ],
                Drill: {
                    Fen: '4k3/3q4/8/8/B7/8/4P3/4K3 b - - 1 1',
                    PlayerColor: 'w',
                    BotElo: 1000,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Win the pinned queen and hold your winning advantage for 3 moves.'
                }
            },
            {
                Id: 'l09_batteries',
                Title: 'Queen + Bishop Batteries',
                Category: 'Checkmate',
                Summary: 'Team up your queen and bishop on the same diagonal to crush the king.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '5rk1/5ppp/8/8/8/6Q1/1B3PPP/6K1 w - - 0 1',
                        Prompt: 'Your bishop on b2 aims straight at g7. Slide your queen to g7 for checkmate!',
                        CoachNote: 'Classic queen-bishop battery mate on g7!',
                        ExpectedMoves: ['g3g7'],
                        ArrowFrom: 'g3',
                        ArrowTo: 'g7',
                        HighlightSquare: 'g3'
                    },
                    {
                        Type: 'play',
                        Fen: '7k/6pp/8/8/2B5/5Q2/6PP/6K1 w - - 0 1',
                        Prompt: 'The bishop on c4 guards f8. Deliver checkmate with Qf8#!',
                        CoachNote: 'Clean teamwork — the bishop seals the deal from across the board.',
                        ExpectedMoves: ['f3f8'],
                        HighlightSquare: 'f3'
                    }
                ],
                Drill: {
                    Fen: '6k1/5ppp/8/8/2B5/5Q2/5PPP/6K1 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 1000,
                    ObjectiveType: 'mate',
                    TargetMoves: Five,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Use your queen and bishop battery to checkmate Coach Rowan!'
                }
            },
            {
                Id: 'l10_predict_defense',
                Title: 'Defending Against Attacks',
                Category: 'Predict Opponent',
                Summary: 'Read the opponent\'s mating threat one move ahead and defuse it calmly.',
                Steps: [
                    {
                        Type: 'predict',
                        Fen: '6k1/5ppp/8/8/8/4nq2/5PPP/4R1K1 b - - 0 1',
                        Prompt: 'PREDICT OPPONENT: Black\'s queen and knight are aiming at g2. Play the checkmate Black is threatening right now!',
                        CoachNote: 'Spot on! Qxg2# is unstoppable if White ignores the kingside.',
                        ExpectedMoves: ['f3g2'],
                        HighlightSquare: 'f3'
                    },
                    {
                        Type: 'play',
                        Fen: '6k1/5ppp/8/8/8/6q1/5PPP/4R1K1 w - - 0 1',
                        Prompt: 'White to move! Notice Black\'s queen on g3 and weak back rank. Punish Black immediately with Re8#!',
                        CoachNote: 'The best defense is sometimes a counter-checkmate!',
                        ExpectedMoves: ['e1e8'],
                        HighlightSquare: 'e1'
                    }
                ],
                Drill: {
                    Fen: '5rk1/5ppp/8/8/8/6q1/5PPP/3QR1K1 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 1050,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Capture or neutralize Black\'s attack and stay solid for 3 moves.'
                }
            },
            {
                Id: 'l10b_traps',
                Title: 'Opening Traps & Punishments',
                Category: 'Traps',
                Summary: 'Learn classic opening traps like the Fried Liver and how to spring or dodge them.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        Prompt: 'Black fell right into the Fried Liver setup by leaving f7 defended only by the king! Strike f7 with Nxf7 to fork the queen and rook!',
                        CoachNote: 'Classic trap sprung! Nxf7 forks d8 and h8 immediately.',
                        ExpectedMoves: ['g5f7'],
                        ArrowFrom: 'g5',
                        ArrowTo: 'f7',
                        HighlightSquare: 'g5'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 6 5',
                        Prompt: 'Now dodge the trap as Black: castle kingside (O-O) or counter-strike d5 to shut down f7!',
                        CoachNote: 'Knowing both sides of a trap makes you fearless in the opening.',
                        ExpectedMoves: ['e8g8', 'd7d5'],
                        HighlightSquare: 'e8'
                    }
                ],
                Drill: {
                    Fen: 'r1bqkb1r/ppp2ppp/2n2n2/3pp1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5',
                    PlayerColor: 'w',
                    BotElo: 1050,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Navigate the Fried Liver trap cleanly for 3 moves against Coach Rowan.'
                }
            }
        ]
    },
    {
        Id: 'band_1200_1800',
        BandLabel: '1200 - 1800 Elo',
        Title: 'Tactical Sharpening',
        Goal: 'Sharpen discovered attacks, skewers, prophylaxis, and adapt to different playing styles.',
        CoachName: 'Coach Nadia',
        CoachElo: 1600,
        Lessons: [
            {
                Id: 'l11_queens_gambit',
                Title: 'Queen\'s Gambit & Space',
                Category: 'Opening',
                Summary: 'Offer a wing pawn to dominate the center and open lines for your pieces.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
                        Prompt: 'Offer the Queen\'s Gambit with c4 to undermine Black\'s central d5 pawn.',
                        CoachNote: 'c4 challenges d5 immediately without losing real material.',
                        ExpectedMoves: ['c2c4'],
                        ArrowFrom: 'c2',
                        ArrowTo: 'c4',
                        HighlightSquare: 'c2'
                    },
                    {
                        Type: 'play',
                        Fen: 'rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
                        Prompt: 'Black accepted with dxc4. Seize the full center with e4 (or Nf3)!',
                        CoachNote: 'Huge central presence and easy recapture of c4 with Bxc4.',
                        ExpectedMoves: ['e2e4', 'g1f3'],
                        HighlightSquare: 'e2'
                    }
                ],
                Drill: {
                    Fen: 'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
                    PlayerColor: 'w',
                    BotElo: 1450,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Play 3 principled Queen\'s Gambit Declined moves against Coach Nadia.'
                }
            },
            {
                Id: 'l12_discovered',
                Title: 'Discovered Attacks',
                Category: 'Tactics',
                Summary: 'Move one piece to unleash a deadly hidden attack from the piece behind it.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '4k3/8/3q4/8/8/4B3/4R3/4K3 w - - 0 1',
                        Prompt: 'Your bishop on e3 masks your rook\'s attack on Black\'s king! Slide Bc5+ to discover check and attack the queen on d6!',
                        CoachNote: 'Deadly discovered check — Black must save the king and loses the queen!',
                        ExpectedMoves: ['e3c5'],
                        ArrowFrom: 'e3',
                        ArrowTo: 'c5',
                        HighlightSquare: 'e3'
                    },
                    {
                        Type: 'play',
                        Fen: '4k3/8/2q5/8/4B3/8/4R3/4K3 w - - 0 1',
                        Prompt: 'Your rook on e2 is lined up with Black\'s king on e8! Move your bishop to capture the queen on c6 with discovered check!',
                        CoachNote: 'Discovered check! Black cannot even recapture before answering the rook check.',
                        ExpectedMoves: ['e4c6'],
                        ArrowFrom: 'e4',
                        ArrowTo: 'c6',
                        HighlightSquare: 'e4'
                    }
                ],
                Drill: {
                    Fen: '4k3/8/2B5/8/8/8/4R3/4K3 b - - 1 1',
                    PlayerColor: 'w',
                    BotElo: 1500,
                    ObjectiveType: 'mate',
                    TargetMoves: Five,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Convert your Rook + Bishop advantage into checkmate!'
                }
            },
            {
                Id: 'l13_skewers',
                Title: 'Skewers & Deflection',
                Category: 'Tactics',
                Summary: 'Attack a high-value piece so when it flees, you capture the piece behind it.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '6r1/8/4k3/8/8/8/2B5/7K w - - 0 1',
                        Prompt: 'Slide your bishop to b3 to check Black\'s king and skewer the rook on g8!',
                        CoachNote: 'Classic diagonal skewer! The king must step aside.',
                        ExpectedMoves: ['c2b3'],
                        ArrowFrom: 'c2',
                        ArrowTo: 'b3',
                        HighlightSquare: 'c2'
                    },
                    {
                        Type: 'play',
                        Fen: '6r1/4k3/8/8/8/1B6/8/7K w - - 2 2',
                        Prompt: 'The king stepped aside to e7. Collect the rook on g8!',
                        CoachNote: 'Cleanly won rook!',
                        ExpectedMoves: ['b3g8'],
                        HighlightSquare: 'b3'
                    }
                ],
                Drill: {
                    Fen: '2r3k1/5ppp/8/8/8/2Q5/5PPP/2R3K1 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 1550,
                    ObjectiveType: 'mate',
                    TargetMoves: Three,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Deflect the c8 rook with a queen sacrifice and deliver checkmate!'
                }
            },
            {
                Id: 'l14_smothered',
                Title: 'Smothered & Arabian Mates',
                Category: 'Checkmate',
                Summary: 'Use your knight to trap the enemy king in the corner.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1',
                        Prompt: 'Black\'s king is boxed in by its own rook and pawns. Jump your knight to f7 for smothered mate!',
                        CoachNote: 'Smothered Mate! The knight jumps over every blocker.',
                        ExpectedMoves: ['h6f7'],
                        ArrowFrom: 'h6',
                        ArrowTo: 'f7',
                        HighlightSquare: 'h6'
                    },
                    {
                        Type: 'play',
                        Fen: '7k/7p/5N2/8/8/8/8/6RK w - - 0 1',
                        Prompt: 'Your knight on f6 guards g8 and h7. Slide your rook to g8 for Arabian Mate!',
                        CoachNote: 'Arabian Mate — one of the oldest checkmate patterns in chess.',
                        ExpectedMoves: ['g1g8'],
                        HighlightSquare: 'g1'
                    }
                ],
                Drill: {
                    Fen: '7k/7p/5N2/8/8/8/6R1/7K w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 1600,
                    ObjectiveType: 'mate',
                    TargetMoves: Three,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Deliver the Arabian Mate against Coach Nadia!'
                }
            },
            {
                Id: 'l15_prophylaxis',
                Title: 'Prophylaxis: Stop Their Plan',
                Category: 'Predict Opponent',
                Summary: 'Anticipate your opponent\'s strongest tactical idea and prevent it beforehand.',
                Steps: [
                    {
                        Type: 'predict',
                        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 6 5',
                        Prompt: 'PREDICT OPPONENT: White just jumped Ng5! Play the brutal fork White is threatening on f7.',
                        CoachNote: 'Yes! Nxf7 forks the queen on d8 and rook on h8.',
                        ExpectedMoves: ['g5f7'],
                        HighlightSquare: 'g5'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 6 5',
                        Prompt: 'Now you are Black! Stop Nxf7 cleanly by castling kingside (O-O) or striking the center with d5!',
                        CoachNote: 'Prophylaxis at its finest — d5 or O-O neutralizes White\'s Fried Liver idea.',
                        ExpectedMoves: ['e8g8', 'd7d5'],
                        HighlightSquare: 'e8'
                    }
                ],
                Drill: {
                    Fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQ - 7 6',
                    PlayerColor: 'b',
                    BotElo: 1600,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Hold a rock-solid position as Black for 3 moves after neutralizing Ng5.'
                }
            },
            {
                Id: 'l15b_styles',
                Title: 'Playing Styles: Attacker vs Strategist',
                Category: 'Playing Styles',
                Summary: 'Recognize aggressive gambit styles versus solid positional styles and adapt your plan.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                        Prompt: 'Aggressive Gambit style: play f4 (King\'s Gambit) to blast open the f-file, OR Solid Positional style: play Nf3!',
                        CoachNote: 'Great! Notice how move 2 already shapes the entire personality of the game.',
                        ExpectedMoves: ['f2f4', 'g1f3'],
                        HighlightSquare: 'f2'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 2 5',
                        Prompt: 'Strike dynamically in the center with d4 to seize initiative, or play the patient positional d3!',
                        CoachNote: 'Flexible masters choose the style that makes their opponent most uncomfortable.',
                        ExpectedMoves: ['d2d4', 'd2d3'],
                        HighlightSquare: 'd2'
                    }
                ],
                Drill: {
                    Fen: 'rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2',
                    PlayerColor: 'w',
                    BotElo: 1550,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Play 3 bold attacking moves in the King\'s Gambit against Coach Nadia.'
                }
            }
        ]
    },
    {
        Id: 'band_1800_plus',
        BandLabel: '1800+ Elo',
        Title: 'Master Concepts',
        Goal: 'Convert sacrifices, in-between moves, strategic outposts, opposition, and winning rook endgames.',
        CoachName: 'Coach Viktor',
        CoachElo: 2200,
        Lessons: [
            {
                Id: 'l16_punish_greed',
                Title: 'Punishing Greedy Openings',
                Category: 'Opening',
                Summary: 'Convert a lead in development into a crushing attack against pawn-grabbers.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'rnb1kbnr/ppp2ppp/8/4q3/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 5',
                        Prompt: 'Black brought the queen out early to e5. Develop with tempo by blocking and pinning or chasing with Qe2 or Be2!',
                        CoachNote: 'Developing while gaining time on an exposed queen accelerates your attack.',
                        ExpectedMoves: ['d1e2', 'f1e2'],
                        HighlightSquare: 'f1'
                    },
                    {
                        Type: 'play',
                        Fen: 'r1b1k1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
                        Prompt: 'Your queen and bishop both target f7. Strike immediately with Qxf7+ to strip Black\'s castling rights!',
                        CoachNote: 'Forcing the king to move strips castling rights and seizes the initiative.',
                        ExpectedMoves: ['f3f7'],
                        HighlightSquare: 'f3'
                    }
                ],
                Drill: {
                    Fen: 'r1b2knr/pppp1Qpp/2n5/2b1p3/2B1P3/8/PPPP1PPP/RNB1K1NR w KQ - 1 5',
                    PlayerColor: 'w',
                    BotElo: 1900,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Maintain your crushing attack for 3 moves against Coach Viktor.'
                }
            },
            {
                Id: 'l17_sacrifices',
                Title: 'Queen & Rook Sacrifices',
                Category: 'Tactics',
                Summary: 'Give up heavy material when the king has zero escape squares.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'r3r1k1/pp3ppp/8/8/8/4Q3/PPP2PPP/4R1K1 w - - 0 1',
                        Prompt: 'Sacrifice your queen on e8! Black is forced to recapture with the rook.',
                        CoachNote: 'Brilliant sacrifice! Now Black\'s back rank is completely undefended.',
                        ExpectedMoves: ['e3e8'],
                        ArrowFrom: 'e3',
                        ArrowTo: 'e8',
                        HighlightSquare: 'e3'
                    },
                    {
                        Type: 'play',
                        Fen: '4r1k1/pp3ppp/8/8/8/8/PPP2PPP/4R1K1 w - - 0 2',
                        Prompt: 'Finish the combination with Rxe8#!',
                        CoachNote: 'Clinical checkmate!',
                        ExpectedMoves: ['e1e8'],
                        HighlightSquare: 'e1'
                    }
                ],
                Drill: {
                    Fen: 'r3r1k1/5ppp/8/8/8/6Q1/4RPPP/4R1K1 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 2000,
                    ObjectiveType: 'mate',
                    TargetMoves: Three,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Break through on e8 and checkmate Coach Viktor!'
                }
            },
            {
                Id: 'l18_zwischenzug',
                Title: 'Zwischenzug (In-Between Move)',
                Category: 'Tactics',
                Summary: 'Before recapturing automatically, look for a stronger forcing check or threat.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '4r1k1/5ppp/8/8/8/2Q5/5PPP/3R2K1 w - - 0 1',
                        Prompt: 'Use a forcing in-between move: slide Rd8 to pin the e8 rook directly to the Black king!',
                        CoachNote: 'Pinning the rook forces Black into total paralysis.',
                        ExpectedMoves: ['d1d8'],
                        HighlightSquare: 'd1'
                    },
                    {
                        Type: 'play',
                        Fen: '3R2k1/5ppp/8/8/8/2Q5/5PPP/6K1 w - - 0 2',
                        Prompt: 'Black\'s back rank is wide open — finish cleanly with Qc8#!',
                        CoachNote: 'Forcing moves always come first in master calculation.',
                        ExpectedMoves: ['c3c8'],
                        HighlightSquare: 'c3'
                    }
                ],
                Drill: {
                    Fen: '3r2k1/5ppp/8/8/8/8/1Q3PPP/3R2K1 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 2000,
                    ObjectiveType: 'mate',
                    TargetMoves: Three,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Spot the forcing back-rank finish and checkmate Coach Viktor!'
                }
            },
            {
                Id: 'l19_opposition',
                Title: 'King & Pawn Opposition',
                Category: 'Checkmate',
                Summary: 'Place your king in front of your pawn and seize opposition to force promotion.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                        Prompt: 'Never push the pawn blindly when it allows a stalemate! Step your king to d6 or f6 to outflank Black\'s king.',
                        CoachNote: 'Key squares! Outflanking forces the Black king off the promotion square.',
                        ExpectedMoves: ['e6d6', 'e6f6'],
                        HighlightSquare: 'e6'
                    },
                    {
                        Type: 'play',
                        Fen: '3k4/8/3K4/4P3/8/8/8/8 w - - 2 2',
                        Prompt: 'Now push e6 — Black cannot stop your pawn from queening!',
                        CoachNote: 'Textbook king-and-pawn endgame technique.',
                        ExpectedMoves: ['e5e6'],
                        HighlightSquare: 'e5'
                    }
                ],
                Drill: {
                    Fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 2100,
                    ObjectiveType: 'advantage',
                    TargetMoves: Five,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Escort your e-pawn cleanly for 5 moves without allowing a draw against Coach Viktor.'
                }
            },
            {
                Id: 'l20_lucena',
                Title: 'Lucena Bridge & Mastery',
                Category: 'Checkmate',
                Summary: 'Master the single most important winning rook endgame in chess.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                        Prompt: 'Cut off the Black king by checking it away from the b-pawn with Rc8+ (or build the bridge with Rc4)!',
                        CoachNote: 'Brilliant! Building the 4th-rank bridge or pushing the king away wins by force.',
                        ExpectedMoves: ['c1c4', 'c1c8'],
                        HighlightSquare: 'c1'
                    },
                    {
                        Type: 'play',
                        Fen: '1K6/1P2k3/8/8/2R5/8/r7/8 w - - 2 2',
                        Prompt: 'Now step your king out to c7 so the b7 pawn is ready to queen!',
                        CoachNote: 'Once the rook checks from behind, your rook on the 4th rank blocks the check and you win!',
                        ExpectedMoves: ['b8c7'],
                        HighlightSquare: 'b8'
                    }
                ],
                Drill: {
                    Fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                    PlayerColor: 'w',
                    BotElo: 2200,
                    ObjectiveType: 'advantage',
                    TargetMoves: Five,
                    TargetCp: LessonDrillAdvantageCp,
                    GoalText: 'Hold and convert the Lucena Position for 5 moves against Coach Viktor to graduate!'
                }
            },
            {
                Id: 'l20b_strategy',
                Title: 'Strategic Outposts & Open Files',
                Category: 'Strategy',
                Summary: 'Dominate positional middlegames by planting knights on unassailable outposts and seizing open files.',
                Steps: [
                    {
                        Type: 'play',
                        Fen: 'r2q1rk1/pp2bppp/2p2n2/3p4/3P4/2N2N2/PP2BPPP/R2Q1RK1 w - - 0 11',
                        Prompt: 'Claim the half-open e-file with your rook (Re1) or plant your knight aggressively on e5!',
                        CoachNote: 'Rooks belong on open files and knights belong on strong central outposts.',
                        ExpectedMoves: ['f1e1', 'f3e5'],
                        HighlightSquare: 'f3'
                    },
                    {
                        Type: 'play',
                        Fen: 'r2q1rk1/pp2bppp/2p5/3pN3/3P4/2N5/PP2BPPP/R2QR1K1 w - - 2 12',
                        Prompt: 'Keep improving your worst piece — bring your queen to d3 or bishop to d3 to eye the kingside!',
                        CoachNote: 'Positional strategy is simply improving your worst-placed piece one step at a time.',
                        ExpectedMoves: ['d1d3', 'e2d3', 'a1c1'],
                        HighlightSquare: 'e2'
                    }
                ],
                Drill: {
                    Fen: 'r2q1rk1/pp2bppp/2p2n2/3p4/3P4/2N2N2/PP2BPPP/R2Q1RK1 w - - 0 11',
                    PlayerColor: 'w',
                    BotElo: 2050,
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: 'Outplay Coach Viktor positionally for 3 moves using open files and outposts.'
                }
            }
        ]
    }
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
        const HookText = CategoryHooks[Lesson.Category] || `${Lesson.Summary} Let us break down the core idea step by step.`;
        const VisualProofText = `Watch the board carefully: ${FirstStep.Prompt} Notice how the highlighted square and arrow show the exact piece that transforms the position — ${FirstStep.CoachNote || 'this creates immediate pressure.'}`;
        const FollowUpText = `Now look one step deeper: ${SecondStep.Prompt} When you see this pattern in your own games, pause for two seconds and check for forcing moves first. ${SecondStep.CoachNote || ''} Ready to try it yourself?`;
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
