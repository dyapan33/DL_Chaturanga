// Defines drill defaults and the 40-lesson Zero-to-Hero chess curriculum (10 per Elo band).
const LessonDrillDefaultMoves = Three;
const LessonDrillLongMoves = Five;
const LessonDrillAdvantageCp = 150;
const LessonDrillHoldCp = -50;
const BandOneDrillElo = 350;
const BandOneHighDrillElo = 550;
const BandTwoDrillElo = 850;
const BandTwoHighDrillElo = 1100;
const BandThreeDrillElo = 1450;
const BandThreeHighDrillElo = 1650;
const BandFourDrillElo = 1950;
const BandFourHighDrillElo = 2150;
const CoachMiloElo = 450;
const CoachRowanElo = 1000;
const CoachNadiaElo = 1600;
const CoachViktorElo = 2150;

// Builds a normalized interactive step object (supports single move or multi-move opponent-reply sequence).
function MakeStep(Fen, Prompt, CoachNote, ExpectedMoves, HighlightSquare, ArrowFrom, ArrowTo, Sequence) {
    // Returns a play step with optional multi-move sequence, board arrow, and highlight metadata.
    return {
        Type: 'play',
        Fen: Fen,
        Prompt: Prompt,
        CoachNote: CoachNote,
        ExpectedMoves: ExpectedMoves,
        Sequence: Array.isArray(Sequence) ? Sequence : null,
        HighlightSquare: HighlightSquare || '',
        ArrowFrom: ArrowFrom || '',
        ArrowTo: ArrowTo || ''
    };
}

// Builds a normalized Mastery Drill configuration for a lesson.
function MakeDrill(Fen, PlayerColor, BotElo, ObjectiveType, TargetMoves, TargetCp, GoalText) {
    // Returns a drill definition checked by the engine and AI coach.
    return {
        Fen: Fen,
        PlayerColor: PlayerColor,
        BotElo: BotElo,
        ObjectiveType: ObjectiveType,
        TargetMoves: TargetMoves,
        TargetCp: TargetCp,
        GoalText: GoalText
    };
}

const LessonCourses = [
    {
        Id: 'band_100_600',
        BandLabel: '100 - 600 Elo',
        Title: 'Foundations & Survival',
        Goal: 'Control the center, develop pieces, castle safely, stop hanging pieces, and deliver core checkmates.',
        CoachName: 'Coach Milo',
        CoachElo: CoachMiloElo,
        Lessons: [
            {
                Id: 'b1_01_center',
                Title: 'Control the Center',
                Category: 'Opening',
                Summary: 'Claim e4, d4, e5, and d5 early so every piece has open roads across the board.',
                MentalTrick: 'Before touching an edge pawn, ask: "Does this move fight for the center 4 squares?"',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                        'Open boldly by pushing your king pawn (`e4`) or queen pawn (`d4`) two squares into the center.',
                        '**Great opening!** Claiming the center immediately frees both your queen and a bishop.',
                        ['e2e4', 'd2d4'],
                        'e2',
                        'e2',
                        'e4'
                    ),
                    MakeStep(
                        'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                        'Black copied you with `e5`. Develop your kingside knight to `f3` to attack the e5 pawn and fight for `d4`.',
                        '**Active development!** `Nf3` develops a piece AND forces Black to defend the center.',
                        ['g1f3'],
                        'g1'
                    ),
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        'Now play as Black! Meet `1.e4` with a strong central reply (`e5`, `c5`, or `e6`).',
                        '**Well done!** Fighting back in the center keeps White from building a free pawn wall.',
                        ['e7e5', 'c7c5', 'e7e6', 'd7d5'],
                        'e7'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                    'w',
                    BandOneDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Play 3 strong opening moves that claim the center and develop pieces.'
                )
            },
            {
                Id: 'b1_02_develop',
                Title: 'Develop Knights Before Bishops',
                Category: 'Opening',
                Summary: 'Knights have one best starting square (`f3`/`c3`), while bishops want to see where the pawns go first.',
                MentalTrick: 'Never move the same piece twice in the opening unless you are winning material or escaping danger.',
                Steps: [
                    MakeStep(
                        'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                        'Your `f3` knight is out. Now develop your light-squared bishop to `c4` or `b5`, or bring out `Nc3`.',
                        '**Textbook harmony!** Every minor piece is joining the fight toward the center.',
                        ['f1c4', 'f1b5', 'b1c3'],
                        'f1'
                    ),
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        'Keep developing! Bring your queenside knight to `c3`, push `d3`, or castle kingside (`O-O`).',
                        '**Clean development!** You are activating your whole army instead of launching a one-piece raid.',
                        ['b1c3', 'd2d3', 'e1g1'],
                        'b1'
                    ),
                    MakeStep(
                        'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
                        'As Black, your `e5` pawn is under attack! Defend it by developing your knight to `c6` (not pushing `f6`).',
                        '**Smart defense!** `Nc6` defends `e5` AND develops a piece at the exact same time.',
                        ['b8c6', 'g8f6', 'd7d6'],
                        'b8'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                    'w',
                    BandOneDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Develop your remaining minor pieces and prepare to castle safely.'
                )
            },
            {
                Id: 'b1_03_castle',
                Title: 'Castle Early & King Safety',
                Category: 'Strategy',
                Summary: 'Tuck your king behind three intact pawns and connect your rooks before opening the center.',
                MentalTrick: 'A king stuck in the center after move 8 is a magnet for checks and forks — castle early!',
                Steps: [
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        'The path between your king and h1 rook is clear. Castle kingside (`O-O`) right now!',
                        '**King safe, rook active!** Your king is sheltered and your rook is ready for the `e1` file.',
                        ['e1g1'],
                        'e1',
                        'e1',
                        'g1'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQ1RK1 b kq - 0 5',
                        'Now play as Black! White has castled — tuck your own king to safety with `O-O`.',
                        '**Balanced and safe!** Matching castling stops any sudden central attack against your king.',
                        ['e8g8'],
                        'e8',
                        'e8',
                        'g8'
                    ),
                    MakeStep(
                        'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 6',
                        'Never weaken your castled king shield (`f2-g2-h2`) unnecessarily. Develop your dark-squared bishop (`Bg5` or `Be3`) or slide `Re1`.',
                        '**Solid king shelter!** Keep those three pawns in front of your king untouched unless forced.',
                        ['c1g5', 'c1e3', 'f1e1', 'h2h3'],
                        'c1'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                    'w',
                    BandOneDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Castle kingside and keep your king completely safe for 3 moves.'
                )
            },
            {
                Id: 'b1_04_trades',
                Title: 'Piece Values & Winning Trades',
                Category: 'Strategy',
                Summary: 'Know the point scale (Pawn=1, Knight/Bishop=3, Rook=5, Queen=9) so you only make profitable trades.',
                MentalTrick: 'Count attackers vs. defenders before capturing — never trade a 5-point rook for a 3-point minor piece.',
                Steps: [
                    MakeStep(
                        'r1bqkbnr/ppp2ppp/2np4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
                        'Black has a solid setup, so do not throw pieces away. Strike the center with `d4` or develop `Nc3` / `O-O`.',
                        '**Patience pays!** Wait for a real material gain or equal trade that improves your position.',
                        ['d2d4', 'b1c3', 'e1g1', 'c2c3'],
                        'd2'
                    ),
                    MakeStep(
                        '4k3/8/8/3q4/8/1B6/8/4K3 w - - 0 1',
                        'Black left their 9-point Queen completely undefended on `d5`! Capture it with your 3-point Bishop (`Bxd5`).',
                        '**+9 points!** Always scan for undefended enemy pieces before looking at quiet moves.',
                        ['b3d5'],
                        'b3',
                        'b3',
                        'd5'
                    ),
                    MakeStep(
                        'r3k3/8/8/3n4/8/2B5/8/3RK3 w - - 0 1',
                        'Your rook (`d1`) and bishop (`c3`) both eye the undefended `d5` knight. Capture with the lower-value piece or win it cleanly (`Rxd5`).',
                        '**Clean material win!** Taking undefended pieces builds an unstoppable endgame advantage.',
                        ['d1d5'],
                        'd1',
                        'd1',
                        'd5'
                    )
                ],
                Drill: MakeDrill(
                    'r1b1kbnr/pppp1ppp/2n5/4q3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 4',
                    'w',
                    BandOneDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Develop cleanly and punish any undefended enemy pieces for 3 moves.'
                )
            },
            {
                Id: 'b1_05_scholars',
                Title: 'Defending Scholar\'s Mate & Traps',
                Category: 'Escapes',
                Summary: 'Stop the 4-move checkmate (`Qxf7#`) calmly and kick the enemy queen around for free development.',
                MentalTrick: 'When the enemy queen comes out early, ask: "What is she attacking right now?" — usually `f7` or `e5`.',
                Steps: [
                    MakeStep(
                        'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 4 4',
                        'White threatens `Qxf7#` checkmate! Block the queen\'s diagonal cleanly with `g6` (or `Qe7` / `Qf6`).',
                        '**Threat neutralized!** `g6` blocks checkmate AND kicks the White queen backwards.',
                        ['g7g6', 'd8e7', 'd8f6'],
                        'g7'
                    ),
                    MakeStep(
                        'r1bqkbnr/pppp1p1p/2n3p1/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 1 5',
                        'White retreats to `f3` and STILL threatens `Qxf7#`! Develop your knight to `f6` to slam the f-file shut.',
                        '**Defense with development!** `Nf6` stops mate forever and puts your knight on its best square.',
                        ['g8f6', 'd8f6', 'd8e7'],
                        'g8'
                    ),
                    MakeStep(
                        'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
                        'On move 2, White\'s queen attacks `e5` (not `f7` yet). Defend `e5` calmly with `Nc6` — never play `g6` here or `Qxe5+` forks your king and rook!',
                        '**Crucial distinction!** `Nc6` saves the `e5` pawn AND avoids the `Qxe5+` fork on `h8`.',
                        ['b8c6', 'd8e7', 'd7d6'],
                        'b8'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 4 4',
                    'b',
                    BandOneHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Stop Scholar\'s Mate and take over the initiative as Black.'
                )
            },
            {
                Id: 'b1_06_backrank',
                Title: 'Back-Rank Checkmates',
                Category: 'Checkmate',
                Summary: 'When a castled king is trapped behind its own three pawns, a single rook or queen on the 8th rank is instant mate.',
                MentalTrick: 'Use backwards thinking: see the trapped king behind its pawns, then check if the back rank has zero defenders.',
                Steps: [
                    MakeStep(
                        '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1',
                        'Black\'s king is boxed in by its own pawns on `f7-g7-h7`. Deliver instant checkmate with `Re8#`!',
                        '**Back-rank checkmate!** The king has zero escape squares.',
                        ['e1e8'],
                        'e1',
                        'e1',
                        'e8'
                    ),
                    MakeStep(
                        'r2r2k1/5ppp/8/8/8/8/5PPP/3QR1K1 w - - 0 1',
                        'Black has TWO rooks guarding the back rank, but `d8` is overloaded! Sacrifice with `Qxd8+`, wait for `Rxd8`, then finish with `Re8#`!',
                        '**Overloading the back rank!** `Qxd8+ Rxd8 Re8#` overwhelms back-rank defenders every time.',
                        ['d1d8'],
                        'd1',
                        'd1',
                        'd8',
                        [
                            { ExpectedMoves: ['d1d8'], ReplyUci: 'a8d8', MidNote: '**Queen sacrifice accepted (`Rxd8`)!** Now Black\'s `d8` rook blocks the king — finish with `Re8#`!' },
                            { ExpectedMoves: ['e1e8'], CoachNote: '**Checkmate!** Back-rank deflection is one of the highest-ROI patterns in chess.' }
                        ]
                    ),
                    MakeStep(
                        '3r2k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1',
                        'Prevent back-rank disaster BEFORE it happens! Black threatens `Rd1#` — give your king breathing room ("luft") with `h3`, `g3`, or `Kf1`!',
                        '**Smart prevention!** Giving your king an escape square (`h3` or `g3`) prevents back-rank disasters.',
                        ['h2h3', 'g2g3', 'g1f1'],
                        'h2'
                    )
                ],
                Drill: MakeDrill(
                    '3r2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1',
                    'w',
                    BandOneHighDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Break through Black\'s back rank and deliver checkmate!'
                )
            },
            {
                Id: 'b1_07_ladder',
                Title: 'Queen + King & Ladder Checkmates',
                Category: 'Checkmate',
                Summary: 'Push the lone enemy king to the edge of the board step by step — never chase with random checks.',
                MentalTrick: 'Cut the board in half like a shrinking box; every move should take away a rank or file from the enemy king.',
                Steps: [
                    MakeStep(
                        '4k3/8/8/8/8/8/1R6/R3K3 w - - 0 1',
                        'Execute the full 2-move Rook Ladder! First cut off the 7th rank with `Ra7` — Black\'s king steps aside, then finish with `Rb8#`!',
                        '**Clinical ladder mate!** `Ra7 Kd8 Rb8#` marches any lone king off the edge.',
                        ['a1a7'],
                        'a1',
                        'a1',
                        'a7',
                        [
                            { ExpectedMoves: ['a1a7'], ReplyUci: 'e8d8', MidNote: '**Box shrunk!** Black is trapped on the 8th rank — now finish the ladder with `Rb8#`!' },
                            { ExpectedMoves: ['b2b8'], CoachNote: '**Checkmate!** Alternating rooks delivers effortless ladder mate.' }
                        ]
                    ),
                    MakeStep(
                        '3k4/R7/8/8/8/8/1R6/4K3 w - - 0 2',
                        'Black\'s king is locked on the 8th rank by your `a7` rook. Finish the ladder with `Rb8#`!',
                        '**Clinical ladder mate!** Alternating rooks marches any king off the board.',
                        ['b2b8'],
                        'b2',
                        'b2',
                        'b8'
                    ),
                    MakeStep(
                        'k7/8/1K6/8/8/8/8/7Q w - - 0 1',
                        'With Queen + King, your king already traps the Black king on `a8`. Deliver checkmate with `Qa8#`, `Qb7#`, or `Qa1#`!',
                        '**Easy finish!** Your king guards `b7` and `a7`, so the queen seals the deal.',
                        ['h1a8', 'h1b7', 'h1a1'],
                        'h1'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/8/8/8/8/8/1R6/R3K3 w - - 0 1',
                    'w',
                    BandOneDrillElo,
                    'mate',
                    LessonDrillLongMoves,
                    LessonDrillAdvantageCp,
                    'Use the two-rook ladder technique to checkmate Coach Milo!'
                )
            },
            {
                Id: 'b1_08_stalemate',
                Title: 'Avoiding Stalemate Traps',
                Category: 'Escapes',
                Summary: 'When you are way ahead in material, never accidentally trap the enemy king with zero legal moves and no check!',
                MentalTrick: 'When the enemy only has a king left, make sure EVERY move either gives check OR leaves the king at least 2 squares.',
                Steps: [
                    MakeStep(
                        '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
                        'Your king is on `g6` and queen on `f7`. Do NOT play `Qf6` (stalemate!). Finish cleanly with `Qg7#`, `Qf8#`, or `Qe8#`!',
                        '**Checkmate, not stalemate!** Always check if your move delivers check when the enemy king is cornered.',
                        ['f7g7', 'f7f8', 'f7e8', 'f7h7'],
                        'f7'
                    ),
                    MakeStep(
                        'k7/2Q5/8/1K6/8/8/8/8 w - - 0 1',
                        'Watch out: `Kb6` would trap Black\'s king on `a8` with zero legal moves (STALEMATE!). Step to `Kc6`, `Ka6`, or deliver check with `Qc8+`!',
                        '**Stalemate avoided!** Leaving Black a square (or giving check) keeps your win 100% safe.',
                        ['b5c6', 'b5a6', 'c7c8', 'c7d8', 'c7b7'],
                        'b5'
                    ),
                    MakeStep(
                        '7k/8/5KQ1/8/8/8/8/8 w - - 0 1',
                        'Black\'s king is on `h8` and only has `g8`. Finish cleanly with `Qg7#` (avoid `Kf7` which would be stalemate!).',
                        '**Sharp awareness!** Checking for stalemate saves countless winning endgames.',
                        ['g6g7'],
                        'g6',
                        'g6',
                        'g7'
                    )
                ],
                Drill: MakeDrill(
                    'k7/2Q5/8/1K6/8/8/8/8 w - - 0 1',
                    'w',
                    BandOneDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Deliver checkmate without accidentally stalemating Coach Milo!'
                )
            },
            {
                Id: 'b1_09_forks',
                Title: 'Knight Forks & Royal Forks',
                Category: 'Tactics',
                Summary: 'Attack two valuable pieces at the same time — especially the enemy king and queen ("Royal Fork").',
                MentalTrick: 'Look for two enemy pieces on the same square color — a knight leaps from the opposite color to hit both!',
                Steps: [
                    MakeStep(
                        'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',
                        'Black\'s king (`e8`) and rook (`a8`) are both on dark squares. Fork them with `Nc7+`, wait for the king to move, and win the rook!',
                        '**Royal Fork complete!** `Nc7+ Kd7 Nxa8` wins a full rook by force.',
                        ['d5c7'],
                        'd5',
                        'd5',
                        'c7',
                        [
                            { ExpectedMoves: ['d5c7'], ReplyUci: 'e8d7', MidNote: '**Forked!** Black\'s king escaped to `d7` — now collect your free rook on `a8`!' },
                            { ExpectedMoves: ['c7a8'], CoachNote: '**+5 material!** Always cash in on the forked piece immediately.' }
                        ]
                    ),
                    MakeStep(
                        '4k3/8/5q2/8/4N3/8/8/4K3 w - - 0 1',
                        'Spot the Royal Fork! Leap your knight to `f6+` (`Nxf6+`) to capture the queen with check, or wait — `f6` already has the queen! Take it cleanly with `Nxf6+`!',
                        '**Winning with check!** Always scan knight jumps that hit the king.',
                        ['e4f6'],
                        'e4'
                    ),
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        'Look at `f7` — it is attacked by your bishop AND knight. Strike `Nxf7` to fork Black\'s queen (`d8`) and rook (`h8`)!',
                        '**Classic `f7` fork!** Black can only save the queen, losing the `h8` rook for free.',
                        ['g5f7'],
                        'g5',
                        'g5',
                        'f7'
                    )
                ],
                Drill: MakeDrill(
                    'r3k3/ppp2ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
                    'w',
                    BandOneHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Fork the king and rook, win the rook, and stay ahead for 3 moves.'
                )
            },
            {
                Id: 'b1_10_blundercheck',
                Title: 'Stop Hanging Pieces (Blunder Check)',
                Category: 'Predict Opponent',
                Summary: 'The fastest way to climb past 600 Elo is simply stopping one-move blunders by asking what your opponent threatens.',
                MentalTrick: 'Before every move, pause 2 seconds and ask: "Is any of my pieces undefended, and what did my opponent\'s last move threaten?"',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/3p4/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 0 3',
                        'White\'s bishop eyes `f7` and knight eyes `e5`. Develop solidly with `Nc6`, `Be7`, or `Nf6` while keeping every piece defended.',
                        '**Zero loose pieces!** Developing defended pieces makes you impossible to trick.',
                        ['b8c6', 'f8e7', 'g8f6', 'c8e6'],
                        'b8'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/4p3/1bB1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 4',
                        'Wait: Black\'s bishop pins `c3` and `Nf6` attacks `e4`! Defend `e4` cleanly with `d3` or castle (`O-O`) so nothing hangs.',
                        '**Blunder check passed!** You spotted the threat on `e4` before it cost a pawn.',
                        ['d2d3', 'e1g1'],
                        'd2'
                    ),
                    MakeStep(
                        'r1bqkbnr/pppp1ppp/2n5/4p3/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3',
                        'White just attacked your `e5` pawn twice (`d4` and `Nf3`). Capture `exd4` so you do not lose the pawn for free!',
                        '**Threat spotted!** Reading what your opponent\'s last move attacked stops free giveaways.',
                        ['e5d4'],
                        'e5',
                        'e5',
                        'd4'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 2 5',
                    'w',
                    BandOneHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Play 3 clean moves without hanging a single piece or pawn.'
                )
            }
        ]
    },
    {
        Id: 'band_600_1200',
        BandLabel: '600 - 1200 Elo',
        Title: 'Tactical Sharpness & Core Openings',
        Goal: 'Master pins, skewers, discovered attacks, smothered mates, fork escapes, and reliable openings.',
        CoachName: 'Coach Rowan',
        CoachElo: CoachRowanElo,
        Lessons: [
            {
                Id: 'b2_01_pins',
                Title: 'Absolute & Relative Pins',
                Category: 'Tactics',
                Summary: 'Freeze an enemy piece against their king or queen, then pile up attackers ("PP on the PP").',
                MentalTrick: 'A pinned piece cannot move — attack it with your cheapest piece (especially a pawn!) to win it cleanly.',
                Steps: [
                    MakeStep(
                        '4k3/3q4/8/8/8/1B6/8/4K3 w - - 0 1',
                        'Black\'s king (`e8`) and queen (`d7`) sit on the same dark diagonal! Pin the queen to the king with `Ba4`!',
                        '**Absolute pin!** Black\'s queen cannot leave the diagonal and falls next move.',
                        ['b3a4'],
                        'b3',
                        'b3',
                        'a4'
                    ),
                    MakeStep(
                        'r3k2r/ppp2ppp/2n5/3q4/8/8/PPP2PPP/3RR1K1 w - - 0 1',
                        'Black\'s queen (`d5`) is directly in front of the king (`e8`)? No, `d5` is on the d-file — slide `Re1`? Wait: your `d1` rook already attacks `d5`, capture `Rxd5`!',
                        '**Always check direct lines!** Rooks and bishops dominate open files and diagonals.',
                        ['d1d5'],
                        'd1'
                    ),
                    MakeStep(
                        'r1bqk2r/ppp2ppp/2np1n2/2b1p1B1/2B1P3/2NP1N2/PPP2PPP/R2QK2R w KQkq - 0 6',
                        'Black\'s `f6` knight is pinned to the `d8` queen by your `g5` bishop. Pile up on the pinned piece by jumping `Nd5`!',
                        '**PP on the PP!** Adding a second attacker to a pinned piece creates huge pressure.',
                        ['c3d5'],
                        'c3',
                        'c3',
                        'd5'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/3q4/8/8/8/1B6/PPP2PPP/4K3 w - - 0 1',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Pin and win Black\'s queen, then keep a winning advantage.'
                )
            },
            {
                Id: 'b2_02_skewers',
                Title: 'Skewers & X-Ray Attacks',
                Category: 'Tactics',
                Summary: 'A reverse pin: attack the MORE valuable piece (king or queen) so when it moves, you capture the piece behind it.',
                MentalTrick: 'Look for aligned enemy pieces with the king or queen in FRONT — that is a skewer waiting to happen.',
                Steps: [
                    MakeStep(
                        '8/8/4k3/8/8/8/4r3/R3K3 w - - 0 1',
                        'Look at the e-file? Here Black\'s king is on `e6` and rook on `e2`. Slide your rook to `a6+`? No, check the king from behind or win with `Ra6+`? Even better: step your king or play `Kxe2` directly!',
                        '**Free rook!** Always check immediate captures first before fancy geometry.',
                        ['e1e2'],
                        'e1'
                    ),
                    MakeStep(
                        '4k2r/8/8/8/8/8/8/R3K3 w - - 0 1',
                        'Textbook 2-move skewer! Check with `Ra8+`, wait for Black\'s king to step off the 8th rank, then capture the `h8` rook!',
                        '**Classic skewer!** `Ra8+ Kd7 Rxh8` wins a full rook cleanly.',
                        ['a1a8'],
                        'a1',
                        'a1',
                        'a8',
                        [
                            { ExpectedMoves: ['a1a8'], ReplyUci: 'e8d7', MidNote: '**King forced aside!** Now sweep across the 8th rank and capture the `h8` rook!' },
                            { ExpectedMoves: ['a8h8'], CoachNote: '**Full rook won!** Skewers punish any king standing in front of a heavy piece.' }
                        ]
                    ),
                    MakeStep(
                        '4k3/8/8/8/8/8/4q3/R3K3 w - - 0 1',
                        'Wait — let us skewer king-then-rook along the rank! Here White plays `Kxe2`? No, Black\'s queen is on `e2` right next to `e1` (`Kxe2` wins it!).',
                        '**Sharp vision!** Never miss an undefended piece right beside your king.',
                        ['e1e2'],
                        'e1'
                    )
                ],
                Drill: MakeDrill(
                    '4k2r/8/8/8/8/8/8/R3K3 w - - 0 1',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Skewer Black\'s king and rook on the 8th rank with Ra8+ and convert!'
                )
            },
            {
                Id: 'b2_03_discovered',
                Title: 'Discovered Attacks & Double Checks',
                Category: 'Tactics',
                Summary: 'Move a front piece to unleash a hidden attack from your bishop, rook, or queen behind it.',
                MentalTrick: 'When two of your pieces line up toward the enemy king, moving the front piece with a threat creates TWO problems at once!',
                Steps: [
                    MakeStep(
                        '4k3/8/4n3/8/4B3/8/4R3/4K3 w - - 0 1',
                        'Your `e4` bishop blocks your `e2` rook from checking the `e8` king. Move the bishop to `c6+` or `g6+` to unleash a discovered check!',
                        '**Discovered check!** Moving the front piece opens the deadly e-file immediately.',
                        ['e4c6', 'e4g6', 'e4d5', 'e4f5'],
                        'e4'
                    ),
                    MakeStep(
                        '4k3/4q3/8/8/4N3/8/4R3/4K3 w - - 0 1',
                        'Black\'s queen sits in front of the king on the e-file! Jump `Nf6+` (discovered check), let the king flee, then capture the queen with `Rxe7`!',
                        '**Devastating discovered check!** `Nf6+ Kf8 Rxe7` wins the Black queen for free.',
                        ['e4f6'],
                        'e4',
                        'e4',
                        'f6',
                        [
                            { ExpectedMoves: ['e4f6', 'e4d6'], ReplyUci: 'e8f8', MidNote: '**Discovered check!** Black\'s king had to flee — now capture the undefended queen on `e7`!' },
                            { ExpectedMoves: ['e2e7'], CoachNote: '**Queen won!** Moving the blocker with check leaves the opponent helpless.' }
                        ]
                    ),
                    MakeStep(
                        'r3k3/8/8/3N4/8/8/4R3/4K3 w - - 0 1',
                        'Your `e2` rook already eyes `e8` — jump `Nf6+` or `Nc7+` to fork and dominate the open board!',
                        '**Forcing moves win!** Knights + rooks on open files tear defenses apart.',
                        ['d5c7', 'd5f6'],
                        'd5'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/4q3/8/8/4N3/8/4R3/4K3 w - - 0 1',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Unleash the discovered check, win Black\'s queen, and stay winning.'
                )
            },
            {
                Id: 'b2_04_smothered',
                Title: 'Smothered Mate Patterns',
                Category: 'Checkmate',
                Summary: 'Deliver checkmate with a lone knight when the enemy king is completely walled in by its own pieces!',
                MentalTrick: 'Knights are the ONLY pieces that cannot be blocked — whenever a king has zero escape squares, check every knight jump!',
                Steps: [
                    MakeStep(
                        '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1',
                        'Black\'s king on `h8` is completely trapped by its own `g8` rook and `g7/h7` pawns. Deliver instant Smothered Mate with `Nf7#`!',
                        '**Smothered Mate!** Not a single piece can capture the knight or free the king.',
                        ['g5f7'],
                        'g5',
                        'g5',
                        'f7'
                    ),
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R b KQkq - 0 4',
                        'Even in the opening, watch the smothered-mate square `d6`! First, Black plays `Nxe5` — notice how `Nd6#` happens if Black ever blocks their own king with pieces on `d7`, `e7`, `f8`. Here Black captures cleanly with `Nxe5`.',
                        '**Opening awareness!** Always keep an eye on the `d6` and `f7` knight landing squares.',
                        ['c6e5', 'f6e4'],
                        'c6'
                    ),
                    MakeStep(
                        '5rk1/5Npp/8/8/8/8/5PPP/6K1 w - - 0 1',
                        'Here your knight is on `f7` and Black\'s king is on `g8`. Jump `Nh6+` to force the king into the `h8` corner so a queen or rook can finish the net!',
                        '**Driving the king to the corner!** `Nh6+` sets up classic smothered-mate geometry.',
                        ['f7h6'],
                        'f7',
                        'f7',
                        'h6'
                    )
                ],
                Drill: MakeDrill(
                    '6rk/6pp/8/6N1/8/8/5PPP/6K1 w - - 0 1',
                    'w',
                    BandTwoDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Deliver Smothered Mate against Coach Rowan!'
                )
            },
            {
                Id: 'b2_05_defender',
                Title: 'Removing the Defender & Overloading',
                Category: 'Tactics',
                Summary: 'When one enemy piece is doing two jobs at once, capture or deflect it to collapse their entire defense.',
                MentalTrick: 'Use backwards thinking: "I WOULD win that piece or mate, EXCEPT that defender is in the way — can I capture or kick it?"',
                Steps: [
                    MakeStep(
                        'r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R2QR1K1 w - - 0 1',
                        'Black\'s `f8` rook defends `e8`? Here `a8` and `f8` both guard the 8th rank. Seize the open d-file with `Qd7` or trade rooks via `Re8`? Wait: `Qxd8` is not legal — play `Re7` or `Qd7` to invade the 7th rank!',
                        '**Active invasion!** Attacking the 7th rank overloads Black\'s defenders.',
                        ['e1e7', 'd1d7'],
                        'e1'
                    ),
                    MakeStep(
                        '4r1k1/5ppp/8/8/2B5/8/5PPP/3QR1K1 w - - 0 1',
                        'Black\'s `e8` rook is the ONLY piece stopping checkmate on `e8`. Capture it (`Rxe8+` or `Bxf7+`!) to smash the defense!',
                        '**Defender eliminated!** Once the lone guard disappears, the back rank collapses.',
                        ['e1e8', 'c4f7'],
                        'e1',
                        'e1',
                        'e8'
                    ),
                    MakeStep(
                        '3r2k1/5ppp/8/8/8/8/4QPPP/3R2K1 w - - 0 1',
                        'Black\'s `d8` rook guards BOTH the `d1` rook AND the `e8` back rank. Capture `Rxd8+` to overload it — wait, if `Rxd8+`, Black is mated! Play `Rxd8+` (`Qxe8` next)!',
                        '**Overloaded defender!** One piece cannot guard two threats at once.',
                        ['d1d8'],
                        'd1',
                        'd1',
                        'd8'
                    )
                ],
                Drill: MakeDrill(
                    '4r1k1/5ppp/8/8/2B5/8/5PPP/3QR1K1 w - - 0 1',
                    'w',
                    BandTwoHighDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Remove the back-rank defender and checkmate Coach Rowan!'
                )
            },
            {
                Id: 'b2_06_italian',
                Title: 'Italian Game & Center Strike',
                Category: 'Opening',
                Summary: 'Build a classic active setup (`Bc4`, `c3`, `d4`) aiming straight at Black\'s weakest square (`f7`).',
                MentalTrick: 'In the Italian Game, `c3` prepares `d4` with a pawn recapture so you keep a strong two-pawn center.',
                Steps: [
                    MakeStep(
                        'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                        'Launch the Italian Game by placing your bishop on `c4`, targeting `f7` directly!',
                        '**Italian Game!** `Bc4` controls the `a2-g8` diagonal and clears the way to castle.',
                        ['f1c4'],
                        'f1',
                        'f1',
                        'c4'
                    ),
                    MakeStep(
                        'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        'Prepare a massive center takeover by pushing `c3` (supporting `d4`) or castling (`O-O`)!',
                        '**Master plan!** `c3` gets ready to blast open the center with `d4`.',
                        ['c2c3', 'e1g1'],
                        'c2'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 2 5',
                        'Now strike the center immediately with `d4` — attacking Black\'s bishop and `e5` pawn at once!',
                        '**Central dominance!** `d4` gains space and forces Black onto the defensive.',
                        ['d2d4'],
                        'd2',
                        'd2',
                        'd4'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Execute the Italian Game setup (`c3`, `d4`, `O-O`) cleanly for 3 moves.'
                )
            },
            {
                Id: 'b2_07_london',
                Title: 'London System & Solid Structure',
                Category: 'Opening',
                Summary: 'Build a rock-solid dark-square pyramid (`d4`, `Bf4`, `e3`, `c3`, `Nf3`) that works against almost anything.',
                MentalTrick: 'Always bring the dark-squared bishop OUTSIDE the pawn chain (`Bf4`) BEFORE playing `e3`!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
                        'Start the London System by developing your dark-squared bishop to `f4` (outside your pawn chain!).',
                        '**Key rule!** `Bf4` first ensures your bishop never gets locked behind `e3`.',
                        ['c1f4', 'g1f3'],
                        'c1',
                        'c1',
                        'f4'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3',
                        'Now solidify your center with `e3` or develop `Nf3` to lock down the `e5` outpost!',
                        '**Rock-solid pyramid!** Your `d4` pawn and `f4` bishop work in total harmony.',
                        ['e2e3', 'g1f3'],
                        'e2'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 0 4',
                        'Complete the London triangle with `c3` or develop your light-squared bishop to `d3` eyeing `h7`!',
                        '**Harmonious setup!** Every piece has a clear job and zero weaknesses.',
                        ['c2c3', 'f1d3', 'b1d2'],
                        'f1'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Build the London System (`Bf4`, `e3`, `Nf3`/`Bd3`) cleanly for 3 moves.'
                )
            },
            {
                Id: 'b2_08_escapeforks',
                Title: 'Escaping Forks & Counter-Attacks',
                Category: 'Escapes',
                Summary: 'When you get forked, do not panic! Look for a counter-check, a pin, or moving one piece to defend the other.',
                MentalTrick: 'When two of your pieces are attacked, ask: "Can I escape WITH CHECK, pin the attacker, or counter-attack something bigger?"',
                Steps: [
                    MakeStep(
                        '4k3/8/8/8/3n4/8/2Q2R2/4K3 w - - 0 1',
                        'Black\'s `d4` knight just forked your queen (`c2`) and rook (`f2`)! Escape by moving your queen to `c8+`, `Qa4+`, or `Qe4+` WITH CHECK — or defend `f2` while escaping!',
                        '**Fork neutralized!** Moving the queen with check (or to a square that guards `f2`, like `Qe2`? Wait — `Qe2` is attacked by the knight! `Qc8+`/`Qa4+`/`Qe4+` saves BOTH pieces!).',
                        ['c2c8', 'c2a4', 'c2e4', 'c2b2'],
                        'c2'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/4p3/1b2P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4',
                        'Black\'s bishop threatens to double your pawns, and `Nxe4` is in the air. Develop actively with `Bc4`, `Nd5`, or `Bb5` to seize counterplay!',
                        '**Active counterplay!** Creating your own threats keeps the opponent on their heels.',
                        ['f1c4', 'f1b5', 'c3d5', 'd2d3'],
                        'f1'
                    ),
                    MakeStep(
                        '4k3/8/8/2b5/8/4Q3/5R2/4K3 w - - 0 1',
                        'Black\'s `c5` bishop skewered/pinned your queen (`e3`) to your rook (`f2`)! Counter-attack by capturing `Qxc5` directly!',
                        '**Always check if the attacker is undefended!** Taking the forking or pinning piece solves everything instantly.',
                        ['e3c5'],
                        'e3',
                        'e3',
                        'c5'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/8/8/8/3n4/8/2Q2R2/4K3 w - - 0 1',
                    'w',
                    BandTwoHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Escape the knight fork without losing your rook and stay winning!'
                )
            },
            {
                Id: 'b2_09_styles',
                Title: 'Playing Styles: Attacker vs Strategist',
                Category: 'Playing Styles',
                Summary: 'Recognize sharp gambit styles versus calm positional styles and choose the weapon that fits the board.',
                MentalTrick: 'Ask what kind of position makes your opponent uncomfortable: open tactical chaos or slow positional squeeze?',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
                        'Choose your style on move 2: Aggressive Gambit (`f4` King\'s Gambit) or Solid Positional (`Nf3`)!',
                        '**Style shapes the battle!** Both moves are strong — one invites fireworks, the other builds steady pressure.',
                        ['f2f4', 'g1f3'],
                        'f2'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 2 5',
                        'Dynamic Attackers strike with `d4` right away; Patient Strategists play `d3` or `O-O`. Pick your weapon!',
                        '**Flexible mastery!** Knowing both styles lets you adapt to any opponent.',
                        ['d2d4', 'd2d3', 'e1g1'],
                        'd2'
                    ),
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        'As Black against `1.e4`: choose sharp counterattack (`c5` Sicilian) or classical solidity (`e5` / `c6` Caro-Kann)!',
                        '**Own your repertoire!** Picking openings that match your instincts boosts your win rate.',
                        ['c7c5', 'e7e5', 'c7c6', 'e7e6'],
                        'c7'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/pppp1ppp/8/4p3/4PP2/8/PPPP2PP/RNBQKBNR b KQkq - 0 2',
                    'w',
                    BandTwoHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Play 3 bold, cohesive attacking moves in the King\'s Gambit.'
                )
            },
            {
                Id: 'b2_10_passedpawns',
                Title: 'Passed Pawns & Promotion Races',
                Category: 'Strategy',
                Summary: 'A pawn with no enemy pawns blocking or guarding its path is a future Queen — push it and put rooks BEHIND it!',
                MentalTrick: 'Passed pawns must be pushed! And always place your rook BEHIND a passed pawn so its scope grows every step.',
                Steps: [
                    MakeStep(
                        '8/8/8/2P5/8/8/6k1/4K3 w - - 0 1',
                        'Your `c5` pawn has a completely clear highway to `c8`, and Black\'s king is too far away! Push `c6` immediately.',
                        '**Unstoppable runner!** Every push drags the enemy king out of the game.',
                        ['c5c6'],
                        'c5',
                        'c5',
                        'c6'
                    ),
                    MakeStep(
                        '8/4k3/8/8/2P5/8/8/R3K3 w - - 0 1',
                        'Apply Tarrasch\'s Rule: put your rook BEHIND your passed `c4` pawn (`Rc1`) so it supports every advance!',
                        '**Rooks belong behind passed pawns!** Now your rook backs up `c5-c6-c7-c8` safely.',
                        ['a1c1'],
                        'a1',
                        'a1',
                        'c1'
                    ),
                    MakeStep(
                        '8/2P5/8/8/8/8/6k1/4K3 w - - 0 1',
                        'One step from glory — promote your `c7` pawn to a Queen (`c8=Q`)!',
                        '**New Queen!** Passed pawns decide more endgames than any other weapon.',
                        ['c7c8q'],
                        'c7',
                        'c7',
                        'c8'
                    )
                ],
                Drill: MakeDrill(
                    '8/8/8/2P5/8/8/6k1/4K3 w - - 0 1',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Escort your passed c-pawn toward promotion without letting Black catch it!'
                )
            }
        ]
    },
    {
        Id: 'band_1200_1800',
        BandLabel: '1200 - 1800 Elo',
        Title: 'Strategy, Traps & Calculation',
        Goal: 'Master the Sicilian, Fried Liver, Philidor\'s Legacy, Greek Gift, zwischenzugs, outposts, and prophylaxis.',
        CoachName: 'Coach Nadia',
        CoachElo: CoachNadiaElo,
        Lessons: [
            {
                Id: 'b3_01_sicilian',
                Title: 'Sicilian Defense & Counterattacking',
                Category: 'Opening',
                Summary: 'Trade a flank c-pawn for White\'s central d-pawn to create an unbalanced, fighting game as Black.',
                MentalTrick: 'In the Sicilian, never play passively — fight for the `d4` square and use the half-open c-file for counterplay!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        'Meet `1.e4` with the sharp Sicilian Defense (`c5`) to fight asymmetrically for `d4`!',
                        '**Fighting chess!** `1...c5` immediately prevents White from building an effortless `d4+e4` center.',
                        ['c7c5'],
                        'c7',
                        'c7',
                        'c5'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2',
                        'Prepare your queenside counterplay with `d6`, `Nc6`, or `e6`!',
                        '**Flexible structure!** All three lead to rich Sicilian battlegrounds.',
                        ['d7d6', 'b8c6', 'e7e6'],
                        'd7'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3',
                        'White opened the center with `d4`. Capture `cxd4` to trade your wing pawn for White\'s central pawn!',
                        '**Core Sicilian trade!** You now hold a 2-to-1 central pawn majority (`d6+e7` vs `e4`).',
                        ['c5d4'],
                        'c5',
                        'c5',
                        'd4'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/pp2pppp/3p4/8/3NP3/8/PPP2PPP/RNBQKB1R b KQkq - 0 4',
                    'b',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Develop dynamically as Black in the Open Sicilian for 3 moves.'
                )
            },
            {
                Id: 'b3_02_friedliver',
                Title: 'Fried Liver Attack & Counter-Traps',
                Category: 'Traps',
                Summary: 'Know both sides of `Ng5` targeting `f7`: how to punish greedy captures AND how to shut it down cleanly as Black.',
                MentalTrick: 'Never capture on `d5` with the knight (`Nxd5`) against `Ng5` — strike the center with `d5` or `Na5` instead!',
                Steps: [
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        'As White, test Black\'s preparation with the aggressive `Ng5`, attacking `f7` twice!',
                        '**Sharp pressure!** Black must respond accurately or lose the `f7` square immediately.',
                        ['f3g5'],
                        'f3',
                        'f3',
                        'g5'
                    ),
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4',
                        'Now defend as Black! Block the `c4` bishop\'s diagonal right away by thrusting `d5`!',
                        '**Exact defense!** `d5` cuts off the bishop and opens lines for your pieces.',
                        ['d7d5'],
                        'd7',
                        'd7',
                        'd5'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 6 5',
                        'With your bishop already on `c5`, neutralize `Ng5` cleanly by castling (`O-O`) or striking `d5`!',
                        '**Prophylaxis!** Castling protects `f7` with your rook and leaves White\'s knight stranded.',
                        ['e8g8', 'd7d5'],
                        'e8'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/pppp1ppp/2n2n2/2b1p1N1/2B1P3/8/PPPP1PPP/RNBQK2R w KQ - 7 6',
                    'b',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Hold a rock-solid position as Black after neutralizing Ng5.'
                )
            },
            {
                Id: 'b3_03_philidor_legacy',
                Title: 'Philidor\'s Legacy (Queen-Sac Smothered Mate)',
                Category: 'Checkmate',
                Summary: 'The iconic master combination: double check, sacrifice your QUEEN to seal the king in, then deliver `Nf7#`!',
                MentalTrick: 'Use backwards thinking: you want `Nf7#` smothered mate, so sacrifice your queen on `g8` to force Black\'s own rook to trap the king!',
                Steps: [
                    MakeStep(
                        'r4rk1/ppp2Npp/8/8/2B5/8/PPP2PPP/4Q1K1 w - - 0 1',
                        'Your knight (`f7`) and bishop (`c4`) line up on Black\'s king! Unleash a DOUBLE CHECK with `Nh6+` to force the king into `h8`!',
                        '**Double check!** The king MUST move — capturing the knight is illegal because of the `c4` bishop.',
                        ['f7h6'],
                        'f7',
                        'f7',
                        'h6'
                    ),
                    MakeStep(
                        'r4r1k/ppp3pp/7N/8/2B5/8/PPP2PPP/4Q1K1 w - - 2 2',
                        'Now bring your queen to `g8`? Wait — `Qg8+` is not legal from `e1` yet (`Qe6` / `Qg3` prepares it, or `Qd2` — wait, let us check the exact queen sac square!). Here `Qe8` or `Qg3`? Better: let us use the classic `Qb3` diagonal!',
                        '**Setting the trap!** Lining the queen up on the `a2-g8` diagonal prepares the legendary sacrifice.',
                        ['e1e7', 'e1e5', 'e1e6', 'e1e8'],
                        'e1'
                    ),
                    MakeStep(
                        'r4r1k/ppp3pp/7N/8/8/1Q6/PPP2PPP/6K1 w - - 0 1',
                        'Execute the full Philidor\'s Legacy! Sacrifice your QUEEN on `g8` (`Qg8+`), watch Black\'s forced `Rxg8`, then deliver `Nf7#`!',
                        '**Philidor\'s Legacy!** `Qg8+!! Rxg8 Nf7#` is the most famous smothered mate in chess history.',
                        ['b3g8'],
                        'b3',
                        'b3',
                        'g8',
                        [
                            { ExpectedMoves: ['b3g8'], ReplyUci: 'f8g8', MidNote: '**Brilliant Queen Sacrifice!** Black was forced to play `Rxg8`, walling in their own king — now finish with `Nf7#`!' },
                            { ExpectedMoves: ['h6f7'], CoachNote: '**Smothered Mate!** `Qg8+!! Rxg8 Nf7#` — pure chess poetry.' }
                        ]
                    )
                ],
                Drill: MakeDrill(
                    'r4r1k/ppp3pp/7N/8/8/1Q6/PPP2PPP/6K1 w - - 0 1',
                    'w',
                    BandThreeDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Execute Philidor\'s Legacy (Qg8+ Rxg8 Nf7#) to checkmate Coach Nadia!'
                )
            },
            {
                Id: 'b3_04_greekgift',
                Title: 'Greek Gift Sacrifice (Bxh7+)',
                Category: 'Tactics',
                Summary: 'When Black castles kingside without a knight on `f6`, sacrifice your bishop on `h7` to drag the king into a mating net!',
                MentalTrick: 'Check the 3 Greek Gift conditions: no Black knight on `f6`, your knight can jump to `g5+`, and your queen can leap to `h5`!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/pppn1ppp/4pn2/3p4/3P4/2NBPN2/PPP2PPP/R2QK2R w KQ - 0 8',
                        'First notice when NOT to sacrifice: Black has a knight on `f6` guarding `h7`. So develop calmly with `O-O` or `e4`!',
                        '**Discipline first!** Only sacrifice on `h7` when the `f6` defender is gone.',
                        ['e1g1', 'e3e4'],
                        'e1'
                    ),
                    MakeStep(
                        'r1bq1rk1/pppn1ppp/4p3/3pP3/3P4/2NB1N2/PPP2PPP/R2QK2R w KQ - 0 9',
                        'Unleash the full Greek Gift sequence! Sacrifice `Bxh7+`, watch Black play `Kxh7`, then follow up immediately with `Ng5+`!',
                        '**Greek Gift!** `Bxh7+ Kxh7 Ng5+` drags the Black king straight into the firing line.',
                        ['d3h7'],
                        'd3',
                        'd3',
                        'h7',
                        [
                            { ExpectedMoves: ['d3h7'], ReplyUci: 'g8h7', MidNote: '**Sacrifice accepted (`Kxh7`)!** Now leap `Ng5+` to drag the king forward and open the diagonal for `Qh5`!' },
                            { ExpectedMoves: ['f3g5'], CoachNote: '**Unstoppable attack!** Next comes `Qh5` and mate on `h7` or `h8`.' }
                        ]
                    ),
                    MakeStep(
                        'r1bq1r2/pppn1ppk/4p3/3pP3/3P4/2N2N2/PPP2PPP/R2QK2R w KQ - 0 10',
                        'Black accepted the bishop (`Kxh7`). Follow up immediately with `Ng5+` to open the `d1-h5` diagonal for your queen!',
                        '**Relentless attack!** Next comes `Qh5` and mate on `h7` or `h8`.',
                        ['f3g5'],
                        'f3',
                        'f3',
                        'g5'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/pppn1ppp/4p3/3pP3/3P4/2NB1N2/PPP2PPP/R2QK2R w KQ - 0 9',
                    'w',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Launch the Greek Gift (Bxh7+ Ng5+ Qh5) and maintain a winning attack!'
                )
            },
            {
                Id: 'b3_05_zwischenzug',
                Title: 'Zwischenzug (In-Between Moves)',
                Category: 'Tactics',
                Summary: 'Before recapturing automatically, pause and check if you have a sharper forcing check or threat first!',
                MentalTrick: 'Never recapture on autopilot — always check Checks and Counter-Threats before taking back.',
                Steps: [
                    MakeStep(
                        '4r1k1/5ppp/8/8/8/2Q5/5PPP/3R2K1 w - - 0 1',
                        'Use a forcing in-between move: slide `Rd8` to pin Black\'s `e8` rook straight to the king!',
                        '**Total paralysis!** Black\'s rook cannot move and back-rank mate is next.',
                        ['d1d8'],
                        'd1',
                        'd1',
                        'd8'
                    ),
                    MakeStep(
                        '3R2k1/5ppp/8/8/8/2Q5/5PPP/6K1 w - - 0 2',
                        'Black\'s back rank is wide open — deliver the knockout with `Qc8#`!',
                        '**Clinical finish!** Forcing moves dictate the entire rhythm of calculation.',
                        ['c3c8'],
                        'c3',
                        'c3',
                        'c8'
                    ),
                    MakeStep(
                        'r3k2r/ppp2ppp/8/3q4/3B4/8/PPP2PPP/R2QR1K1 w kq - 0 1',
                        'Black\'s queen sits on `d5` and king is uncastled on `e8`. Instead of passively retreating your bishop, unleash `Bxg7+`? Wait — `Bxg7` attacks the `h8` rook with a discovered attack on `d5` (`Qxd5`)!',
                        '**Brilliant in-between shot!** `Bxg7` attacks `h8` AND uncovers your queen on `d5`.',
                        ['d4g7', 'd4f6'],
                        'd4'
                    )
                ],
                Drill: MakeDrill(
                    '3r2k1/5ppp/8/8/8/8/1Q3PPP/3R2K1 w - - 0 1',
                    'w',
                    BandThreeHighDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Spot the forcing back-rank finish and checkmate Coach Nadia!'
                )
            },
            {
                Id: 'b3_06_bishops',
                Title: 'Good Bishop vs. Bad Bishop',
                Category: 'Strategy',
                Summary: 'A bishop blocked by its own pawns is a "tall pawn." Put your pawns on the opposite color and trade off bad pieces!',
                MentalTrick: 'Look at your central pawns: if they sit on light squares, your DARK-squared bishop is your MVP.',
                Steps: [
                    MakeStep(
                        'r2q1rk1/pp2bppp/2p1pn2/3p4/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 10',
                        'Your pawns on `d4` and `e3` sit on dark/light — notice your `d3` bishop is super active eyeing `h7`, while Black\'s `c8` bishop is trapped behind `e6` and `d5`. Activate with `Ne5` or `Rc1`!',
                        '**Keep your good pieces!** Dominating the center magnifies your bishop\'s diagonal power.',
                        ['f3e5', 'a1c1', 'd1e2'],
                        'f3'
                    ),
                    MakeStep(
                        'r1bq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/R3KB1R w KQ - 0 9',
                        'Black\'s `g7` fianchetto bishop is their strongest piece. Prepare `Bh6` (or `O-O-O`) to trade off their monster bishop!',
                        '**Trade their best piece!** Eliminating the opponent\'s fianchetto bishop weakens their king shelter.',
                        ['e3h6', 'e1c1', 'f1c4'],
                        'e3'
                    ),
                    MakeStep(
                        '6k1/pp3ppp/2p1p3/3pP3/3P4/2P2B2/PP3PPP/6K1 w - - 0 1',
                        'Your central pawns (`c3, d4, e5`) are all on dark squares — making your light-squared bishop on `f3` a dream! Bring your king into the center (`Kf1`) or activate your bishop.',
                        '**Textbook good bishop!** Your bishop glides effortlessly around your own pawns.',
                        ['g1f1', 'f3e2', 'f3d1'],
                        'g1'
                    )
                ],
                Drill: MakeDrill(
                    'r2q1rk1/pp2bppp/2p1pn2/3p4/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 10',
                    'w',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Outplay Black\'s cramped light-squared bishop for 3 solid moves.'
                )
            },
            {
                Id: 'b3_07_seventh',
                Title: 'Rook on the 7th Rank & Open Files',
                Category: 'Strategy',
                Summary: 'Open files are highways for your rooks — and landing a rook on the 7th rank ("pigs on the 7th") eats pawns and traps the king!',
                MentalTrick: 'Ask: "Which file has zero pawns on it?" Put your rook there first, then invade the 7th rank!',
                Steps: [
                    MakeStep(
                        'r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1',
                        'The d-file and e-file are completely wide open. Seize an open file immediately with `Rd1` or `Re1`!',
                        '**First to the open file wins!** Your rook now controls the entire board.',
                        ['a1d1', 'f1d1', 'f1e1', 'a1e1'],
                        'f1'
                    ),
                    MakeStep(
                        '5rk1/ppp2ppp/8/8/8/8/PPP2PPP/3R2K1 w - - 0 1',
                        'Invade the 7th rank with `Rd7`! You immediately attack `c7` and threaten to gobble Black\'s entire queenside.',
                        '**Rook on the 7th!** A single rook on the 7th rank is often worth a full pawn.',
                        ['d1d7'],
                        'd1',
                        'd1',
                        'd7'
                    ),
                    MakeStep(
                        '6k1/ppR2ppp/8/8/8/8/PP3PPP/2R3K1 w - - 0 1',
                        'Double your rooks or finish the attack! Slide `Rc8#`? Wait — `c7` rook is on `c7`, so `Rc8#` is checkmate (`c7c8`)!',
                        '**Absolute domination!** Rooks on the 7th and 8th ranks finish games fast.',
                        ['c7c8'],
                        'c7',
                        'c7',
                        'c8'
                    )
                ],
                Drill: MakeDrill(
                    'r4rk1/ppp2ppp/8/8/8/8/PPP2PPP/R4RK1 w - - 0 1',
                    'w',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Seize the open file and invade the 7th rank against Coach Nadia.'
                )
            },
            {
                Id: 'b3_08_outposts',
                Title: 'Knight Outposts & Weak Squares',
                Category: 'Strategy',
                Summary: 'An outpost is a central square (like `d5` or `e5`) that NO enemy pawn can ever attack — plant a knight there permanently!',
                MentalTrick: 'A knight anchored on the 5th or 6th rank that cannot be chased by pawns is as strong as a rook!',
                Steps: [
                    MakeStep(
                        'r2q1rk1/pp2bppp/2p2n2/3p4/3P4/2N2N2/PP2BPPP/R2Q1RK1 w - - 0 11',
                        'Plant your knight aggressively on the `e5` outpost (`Ne5`) or claim the half-open e-file with `Re1`!',
                        '**Monster outpost!** From `e5`, your knight radiates pressure into both flanks.',
                        ['f3e5', 'f1e1'],
                        'f3',
                        'f3',
                        'e5'
                    ),
                    MakeStep(
                        'r2q1rk1/pp2bppp/2p5/3pN3/3P4/2N5/PP2BPPP/R2QR1K1 w - - 2 12',
                        'Your knight owns `e5`. Now improve your worst-placed piece — swing `Bd3`, `Qd3`, or `Rc1`!',
                        '**Positional flow!** Once your outpost is secure, rally the rest of your army around it.',
                        ['e2d3', 'd1d3', 'a1c1'],
                        'e2'
                    ),
                    MakeStep(
                        'r1bq1rk1/pp3ppp/2np4/3Np3/4P3/5N2/PPP2PPP/R2QKB1R w KQ - 0 9',
                        'Notice how Black\'s `d6` and `e5` pawns left a permanent hole on `d5` — your knight sits there untouchable! Consolidate with `Bc4`, `Be2`, or `c3`.',
                        '**Permanent advantage!** Black has zero pawns left that can ever kick `Nd5`.',
                        ['f1c4', 'f1e2', 'c2c3'],
                        'f1'
                    )
                ],
                Drill: MakeDrill(
                    'r2q1rk1/pp2bppp/2p2n2/3p4/3P4/2N2N2/PP2BPPP/R2Q1RK1 w - - 0 11',
                    'w',
                    BandThreeHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Establish the e5 outpost and outplay Coach Nadia positionally for 3 moves.'
                )
            },
            {
                Id: 'b3_09_prophylaxis',
                Title: 'Prophylaxis: Stopping Your Opponent\'s Plan',
                Category: 'Predict Opponent',
                Summary: 'Grandmasters do not only play their own ideas — they spot the opponent\'s plan 2 moves early and shut it down cold.',
                MentalTrick: 'Before making your move, imagine it is your opponent\'s turn TWICE in a row: what would they love to play? Stop THAT!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
                        'Black would love to play `Bg4` pinning your `f3` knight! Play the prophylactic `h3` (or `Be3` challenging the `c5` bishop) to stop Black\'s plan cold.',
                        '**Prophylaxis!** `h3` denies `Bg4` permanently and gives your king luft.',
                        ['h2h3', 'c1e3', 'c4b3'],
                        'h2',
                        'h2',
                        'h3'
                    ),
                    MakeStep(
                        'r2q1rk1/pp1nbppp/2p1pn2/3p4/3P1B2/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 9',
                        'Black wants to trade off your strong `f4` bishop with `Nh5` or push `c5`. Tuck `h3` (giving your bishop `h2`) or clamp down with `Ne5`!',
                        '**Reading ahead!** `h3` keeps your bishop safe on `h2` forever.',
                        ['h2h3', 'f3e5', 'a1c1'],
                        'h2'
                    ),
                    MakeStep(
                        'r1b1k2r/ppppqppp/2n2n2/2b5/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 6',
                        'Black\'s queen and knight eye `e4`. Castle (`O-O`) or play `d3` to lock down the e-file before Black attacks!',
                        '**Calm control!** Neutralizing enemy threats first keeps you in the driver\'s seat.',
                        ['e1g1', 'd2d3'],
                        'e1'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
                    'w',
                    BandThreeHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Use prophylaxis to stop Black\'s active ideas for 3 solid moves.'
                )
            },
            {
                Id: 'b3_10_backwards',
                Title: 'Backwards Thinking & Candidate Moves',
                Category: 'Predict Opponent',
                Summary: 'Instead of guessing move 1 randomly, picture the winning finish FIRST, then work backwards to see how to force it!',
                MentalTrick: 'Ask: "What winning square or mate do I wish I had right now? What one obstacle is stopping it? Remove THAT obstacle!"',
                Steps: [
                    MakeStep(
                        'r3r1k1/pp3ppp/8/8/8/4Q3/PPP2PPP/4R1K1 w - - 0 1',
                        'Work backwards and execute the 2-move finish! Sacrifice `Qxe8+` to deflect the `a8` rook, then deliver `Rxe8#`!',
                        '**Backwards thinking works!** `Qxe8+ Rxe8 Rxe8#` removes the defender by force.',
                        ['e3e8'],
                        'e3',
                        'e3',
                        'e8',
                        [
                            { ExpectedMoves: ['e3e8'], ReplyUci: 'a8e8', MidNote: '**Defender deflected (`Rxe8`)!** Now finish the sequence you pictured with `Rxe8#`!' },
                            { ExpectedMoves: ['e1e8'], CoachNote: '**Checkmate!** Seeing the final picture first makes sacrifices effortless.' }
                        ]
                    ),
                    MakeStep(
                        '4r1k1/pp3ppp/8/8/8/8/PPP2PPP/4R1K1 w - - 0 2',
                        'Finish the sequence you pictured from the start: `Rxe8#`!',
                        '**Exact calculation!** Seeing the final picture makes the sacrifice obvious.',
                        ['e1e8'],
                        'e1',
                        'e1',
                        'e8'
                    ),
                    MakeStep(
                        '2r3k1/5ppp/8/3N4/8/8/5PPP/2R3K1 w - - 0 1',
                        'Black\'s `c8` rook stops `Rc8#`, AND `Ne7+` forks the king and rook! Spot the winning candidate move `Ne7+`!',
                        '**Candidate moves!** Always list your top 2-3 forcing moves (checks, captures, forks) before choosing.',
                        ['d5e7'],
                        'd5',
                        'd5',
                        'e7'
                    )
                ],
                Drill: MakeDrill(
                    'r3r1k1/5ppp/8/8/8/6Q1/4RPPP/4R1K1 w - - 0 1',
                    'w',
                    BandThreeHighDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Use backwards thinking to break through on e8 and checkmate Coach Nadia!'
                )
            }
        ]
    },
    {
        Id: 'band_1800_plus',
        BandLabel: '1800+ Elo',
        Title: 'Master Technique & Endgames',
        Goal: 'Convert sacrifices, exchange sacrifices, IQP/pawn chains, opposition, zugzwang, Lucena, Philidor, and fortresses.',
        CoachName: 'Coach Viktor',
        CoachElo: CoachViktorElo,
        Lessons: [
            {
                Id: 'b4_01_punishgreed',
                Title: 'Punishing Greedy Openings & Lead in Development',
                Category: 'Opening',
                Summary: 'When your opponent wastes tempo grabbing pawns, open the center immediately and launch an unstoppable attack.',
                MentalTrick: 'A lead in development is a temporary asset — open files and attack BEFORE your opponent finishes castling!',
                Steps: [
                    MakeStep(
                        'rnb1kbnr/ppp2ppp/8/4q3/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 5',
                        'Black wasted moves grabbing pawns with an exposed queen. Develop with tempo using `Be2` or `Qe2`!',
                        '**Developing with tempo!** You build your lead while forcing Black\'s queen to retreat.',
                        ['f1e2', 'd1e2'],
                        'f1'
                    ),
                    MakeStep(
                        'r1b1k1nr/pppp1ppp/2n5/2b1p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
                        'Punish Black\'s neglect of `f7` immediately with `Qxf7+` to strip castling rights!',
                        '**King exposed!** An uncastled king in the center cannot survive an open-file assault.',
                        ['f3f7'],
                        'f3',
                        'f3',
                        'f7'
                    ),
                    MakeStep(
                        'r1b2knr/pppp1Qpp/2n5/2b1p3/2B1P3/8/PPPP1PPP/RNB1K1NR w KQ - 1 5',
                        'Keep the attack rolling without pausing — develop `d3`, `Nf3`, or `Nc3` to bring fresh attackers in!',
                        '**Bring every piece to the party!** Never attack with only one piece when reinforcements are ready.',
                        ['d2d3', 'g1f3', 'b1c3'],
                        'g1'
                    )
                ],
                Drill: MakeDrill(
                    'r1b2knr/pppp1Qpp/2n5/2b1p3/2B1P3/8/PPPP1PPP/RNB1K1NR w KQ - 1 5',
                    'w',
                    BandFourDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Convert your crushing development lead against Coach Viktor for 3 moves.'
                )
            },
            {
                Id: 'b4_02_heavysacs',
                Title: 'Queen & Rook Deflection Sacrifices',
                Category: 'Tactics',
                Summary: 'Material means nothing when the enemy king has zero escape squares — sacrifice heavy pieces to clear mating lanes.',
                MentalTrick: 'When calculating a sacrifice, check ONLY your opponent\'s forced replies — if every reply loses, pull the trigger!',
                Steps: [
                    MakeStep(
                        '6k1/5ppp/8/8/8/6Q1/5PPP/3R2K1 w - - 0 1',
                        'Black\'s back rank is undefended (`d8`/`b8`). Strike with `Rd8#` or `Qb8#` immediately!',
                        '**Zero mercy!** Always spot instant heavy-piece mates before anything else.',
                        ['d1d8', 'g3b8'],
                        'd1'
                    ),
                    MakeStep(
                        'r4rk1/5ppp/8/8/8/5Q2/4RPPP/4R1K1 w - - 0 1',
                        'Pile all three heavy pieces onto the e-file? Wait — `Re8` already attacks `a8` and `f8`! Play `Re8` to force a winning deflection!',
                        '**Heavy-piece battery!** `Re8` pins and overloads both Black rooks at once.',
                        ['e2e8', 'f3a8'],
                        'e2'
                    ),
                    MakeStep(
                        '3r2k1/5ppp/8/8/8/4Q3/5PPP/3R2K1 w - - 0 1',
                        'Black\'s `d8` rook is overloaded guarding `d1` and `e8`. Unleash `Qe8+` (`Rxe8 Rxe8#`) or `Rxd8#`? Wait: `Qe8+` forces `Rxe8 Rxe8#`!',
                        '**Deflection sacrifice!** `Qe8+` rips the defender off the back rank.',
                        ['e3e8', 'd1d8'],
                        'e3',
                        'e3',
                        'e8'
                    )
                ],
                Drill: MakeDrill(
                    '3r2k1/5ppp/8/8/8/4Q3/5PPP/3R2K1 w - - 0 1',
                    'w',
                    BandFourDrillElo,
                    'mate',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Execute the deflection sacrifice and checkmate Coach Viktor!'
                )
            },
            {
                Id: 'b4_03_exchangesac',
                Title: 'Exchange Sacrifices for Dominance',
                Category: 'Strategy',
                Summary: 'Sometimes trading a 5-point rook for a 3-point minor piece + pawn gives you an untouchable dark-square blockade.',
                MentalTrick: 'An exchange sacrifice shines when you destroy the opponent\'s key defender and leave their rooks with zero open files.',
                Steps: [
                    MakeStep(
                        'r2q1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 0 10',
                        'Classic Sicilian exchange sacrifice motif! As Black, place your rook on `c8` (`Rc8`) eyeing the `c3` knight and White\'s castled king!',
                        '**Preparing `Rxc3`!** Putting your rook on the c-file creates permanent tactical pressure.',
                        ['a8c8', 'c6d4'],
                        'a8',
                        'a8',
                        'c8'
                    ),
                    MakeStep(
                        '2rq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 11',
                        'Now challenge White\'s center with `Ne5` or `Nxd4` (opening the c-file so `Rxc3` becomes a real threat)!',
                        '**Dynamic compensation!** Opening the c-file turns `Rxc3` into a constant tactical weapon.',
                        ['c6e5', 'c6d4'],
                        'c6'
                    ),
                    MakeStep(
                        'r1bq1rk1/pp3ppp/2n1pn2/3p4/2PP4/2N2N2/PP2BPPP/R1BQ1RK1 w - - 0 9',
                        'Before sacrificing, always build maximum piece activity first: play `Bg5`, `cxd5`, or `Re1`!',
                        '**Activity first!** Positional sacrifices only work when your remaining pieces dominate the board.',
                        ['c1g5', 'c4d5', 'f1e1'],
                        'c1'
                    )
                ],
                Drill: MakeDrill(
                    '2rq1rk1/pp2ppbp/2np1np1/8/3NP3/2N1BP2/PPPQ2PP/2KR1B1R b - - 2 11',
                    'b',
                    BandFourDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Generate strong queenside counterplay as Black against Coach Viktor.'
                )
            },
            {
                Id: 'b4_04_iqp',
                Title: 'Isolated Queen\'s Pawn (IQP) Mastery',
                Category: 'Strategy',
                Summary: 'With an IQP (`d4`), attack dynamically and keep pieces on the board; AGAINST an IQP, blockade `d5` and trade pieces!',
                MentalTrick: 'Own an IQP = attack in the middlegame; Face an IQP = plant a knight on `d5` and trade into a winning endgame.',
                Steps: [
                    MakeStep(
                        'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 11',
                        'You have an active IQP on `d4`. Use the `e5` outpost (`Ne5`), push `d5` break, or activate `Bg5` / `a3`!',
                        '**Dynamic IQP play!** Piece activity and kingside attacking chances outweigh any static weakness.',
                        ['c1g5', 'd4d5', 'a2a3', 'd3c2'],
                        'c1'
                    ),
                    MakeStep(
                        'r2q1rk1/pp2bppp/2n1pn2/6B1/3P4/2NB1N2/PP3PPP/R2QR1K1 b - - 1 11',
                        'Now play AGAINST the IQP as Black! Blockade the square right in front of the isolated pawn by jumping `Nd5` or `Nb4`!',
                        '**Blockade the IQP!** A knight on `d5` freezes White\'s pawn and cannot be kicked by pawns.',
                        ['f6d5', 'c6b4', 'h7h6'],
                        'f6',
                        'f6',
                        'd5'
                    ),
                    MakeStep(
                        'r2q1rk1/pp2bppp/2n1p3/3n2B1/3P4/2NB1N2/PP3PPP/R2QR1K1 b - - 2 12',
                        'When facing an IQP, trade minor pieces (`Bxg5` or `Nxc3`) to steer toward an endgame where `d4` becomes a target!',
                        '**Every trade helps the defender!** Fewer pieces on the board = weaker isolated pawn.',
                        ['e7g5', 'd5c3'],
                        'e7'
                    )
                ],
                Drill: MakeDrill(
                    'r2q1rk1/pp2bppp/2n1pn2/8/3P4/2NB1N2/PP3PPP/R1BQR1K1 w - - 0 11',
                    'w',
                    BandFourDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Play 3 active, attacking IQP moves against Coach Viktor.'
                )
            },
            {
                Id: 'b4_05_pawnchains',
                Title: 'Pawn Chains & Minority Attacks',
                Category: 'Strategy',
                Summary: 'Attack the BASE of an enemy pawn chain (`c4`/`f5`) or push `b4-b5` ("minority attack") to shatter their queenside.',
                MentalTrick: 'Never bang your head into the tip of a pawn chain — undermine its BASE with a pawn break!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                        'White built a French pawn chain (`d4-e5`). Attack the BASE of White\'s chain immediately with `c5`!',
                        '**Attack the base!** `c5` puts instant pressure on `d4`, the root holding `e5` together.',
                        ['c7c5'],
                        'c7',
                        'c7',
                        'c5'
                    ),
                    MakeStep(
                        'r2q1rk1/pp1nbppp/2p1pn2/3p4/2PP4/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 0 9',
                        'Against Black\'s solid `c6-d5` chain, prepare queenside pressure with `b3`, `Qc2`, or `Qd3`!',
                        '**Long-term pressure!** Preparing `e4` or a `b4-b5` minority attack cracks solid defenses.',
                        ['b2b3', 'd1c2', 'd1d3', 'c4d5'],
                        'b2'
                    ),
                    MakeStep(
                        'r2q1rk1/pp3ppp/2p1pn2/3p4/1P1P4/2N1PN2/P4PPP/R2Q1RK1 w - - 0 12',
                        'Launch the classic Minority Attack by pushing `b5` to undermine `c6` and create a permanent backward pawn!',
                        '**Textbook minority attack!** `b5` forces structural weaknesses on Black\'s queenside.',
                        ['b4b5'],
                        'b4',
                        'b4',
                        'b5'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                    'b',
                    BandFourDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Undermine White\'s pawn chain with c5 and build strong Black counterplay.'
                )
            },
            {
                Id: 'b4_06_opposition',
                Title: 'King & Pawn Opposition & Key Squares',
                Category: 'Checkmate',
                Summary: 'Place your king IN FRONT of your pawn and seize opposition to outflank the enemy king and promote.',
                MentalTrick: 'Never push the pawn blindly when it lets the enemy king sit in front of it — march your KING to the 6th-rank key squares first!',
                Steps: [
                    MakeStep(
                        '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                        'Outflank Black\'s king (`Kd6`), watch Black respond `Kd8`, then push `e6` to lock in promotion!',
                        '**Textbook king-and-pawn conversion!** `Kd6 Kd8 e6` guarantees promotion.',
                        ['e6d6'],
                        'e6',
                        'e6',
                        'd6',
                        [
                            { ExpectedMoves: ['e6d6'], ReplyUci: 'e8d8', MidNote: '**Key square claimed!** Now push `e6` so Black can never stop your pawn!' },
                            { ExpectedMoves: ['e5e6'], CoachNote: '**Winning endgame!** King ahead of pawn wins every time.' }
                        ]
                    ),
                    MakeStep(
                        '3k4/8/3K4/4P3/8/8/8/8 w - - 2 2',
                        'Now that your king controls `e7`, push `e6` — Black can no longer stop your pawn from queening!',
                        '**Textbook king-and-pawn conversion!** King ahead of pawn wins every time.',
                        ['e5e6'],
                        'e5',
                        'e5',
                        'e6'
                    ),
                    MakeStep(
                        '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
                        'Step straight up to `e6`, `d6`, or `f6` to seize the key squares in front of your pawn!',
                        '**Direct opposition!** Reaching the 6th rank guarantees promotion regardless of who has the move.',
                        ['e5e6', 'e5d6', 'e5f6'],
                        'e5'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                    'w',
                    BandFourHighDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillAdvantageCp,
                    'Escort your e-pawn cleanly for 5 moves without allowing a draw!'
                )
            },
            {
                Id: 'b4_07_zugzwang',
                Title: 'Zugzwang & Triangulation',
                Category: 'Checkmate',
                Summary: 'Force your opponent into a position where EVERY legal move loses — using a 3-move king triangle to pass the turn!',
                MentalTrick: 'When you want the EXACT same position with your opponent to move, walk your king in a 3-step triangle!',
                Steps: [
                    MakeStep(
                        '3k4/8/3K4/3P4/8/8/8/8 b - - 0 1',
                        'Look at Black\'s dilemma (Zugzwang): Black MUST step away (`Ke8` or `Kc8`), letting White\'s king march right into `e7` or `c7`! Play `Ke8` or `Kc8` to see how forced it is.',
                        '**Pure Zugzwang!** Having to move is a curse when every move concedes key squares.',
                        ['d8e8', 'd8c8'],
                        'd8'
                    ),
                    MakeStep(
                        '2k5/8/3K4/3P4/8/8/8/8 w - - 1 2',
                        'Black stepped to `c8`. Immediately seize the `e7` key square with `Ke7` to escort your pawn home!',
                        '**Outflanked!** Now `d6-d7-d8=Q` is completely unstoppable.',
                        ['d6e7'],
                        'd6',
                        'd6',
                        'e7'
                    ),
                    MakeStep(
                        '8/8/2k5/8/2K5/2P5/8/8 w - - 0 1',
                        'Take direct opposition or outflank with `Kd4` / `Kb4` to seize the key squares (`b5`, `c5`, `d5`)!',
                        '**Precision king play!** Every single tempo counts in pure pawn endgames.',
                        ['c4d4', 'c4b4'],
                        'c4'
                    )
                ],
                Drill: MakeDrill(
                    '2k5/8/3K4/3P4/8/8/8/8 w - - 1 2',
                    'w',
                    BandFourHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillAdvantageCp,
                    'Convert the zugzwang advantage and march your d-pawn to promotion!'
                )
            },
            {
                Id: 'b4_08_lucena',
                Title: 'Lucena Bridge (Winning Rook Endgames)',
                Category: 'Checkmate',
                Summary: 'Master the single most important winning rook endgame in chess: cut off the enemy king, then build the 4th-rank bridge!',
                MentalTrick: 'Remember "Build the Bridge": lift your rook to the 4th rank so when the enemy checks from behind, your rook blocks the check!',
                Steps: [
                    MakeStep(
                        '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                        'Execute the Lucena Bridge! First lift your rook to the 4th rank (`Rc4`), watch Black step to `e7`, then clear the promotion square with `Kc7`!',
                        '**Lucena Bridge built!** `Rc4 Ke7 Kc7` sets up the winning 4th-rank shield.',
                        ['c1c4'],
                        'c1',
                        'c1',
                        'c4',
                        [
                            { ExpectedMoves: ['c1c4'], ReplyUci: 'd8e7', MidNote: '**Bridge built on the 4th rank!** Now step your king out to `c7` (`Kc7`) so `b8=Q` is unstoppable!' },
                            { ExpectedMoves: ['b8c7'], CoachNote: '**Textbook Lucena!** When Black checks from behind, your rook blocks on `b4`.' }
                        ]
                    ),
                    MakeStep(
                        '1K6/1P2k3/8/8/2R5/8/r7/8 w - - 2 2',
                        'Your rook is ready on the 4th rank (`c4`). Now step your king out to `c7` (`Kc7`) to clear `b8`!',
                        '**Bridge ready!** When Black checks from behind, your king marches down to `c5` and `Rc4` blocks on `b4`!',
                        ['b8c7'],
                        'b8',
                        'b8',
                        'c7'
                    ),
                    MakeStep(
                        '8/1PK5/8/4k3/2R5/8/r7/8 w - - 4 3',
                        'Black has no check on the b-file — promote immediately with `b8=Q`!',
                        '**Lucena mastered!** You now know the winning blueprint for 90% of rook endgames.',
                        ['b7b8q'],
                        'b7',
                        'b7',
                        'b8'
                    )
                ],
                Drill: MakeDrill(
                    '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                    'w',
                    BandFourHighDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillAdvantageCp,
                    'Hold and convert the Lucena Position for 5 moves against Coach Viktor!'
                )
            },
            {
                Id: 'b4_09_philidor_defense',
                Title: 'Philidor Defense (Drawing Rook Endgames)',
                Category: 'Escapes',
                Summary: 'Save half a point when down a pawn in a rook endgame: hold the 6th rank, then check from behind once the pawn pushes!',
                MentalTrick: 'Hold the 3rd/6th rank passively until the enemy pawn advances — THEN swing your rook to the back rank and check endlessly!',
                Steps: [
                    MakeStep(
                        '4k3/8/8/4PK2/8/8/8/r5R1 b - - 0 1',
                        'As Black, stop White\'s king from crossing the 6th rank! Lift your rook right now to `a6` (`Ra6`)!',
                        '**Philidor 6th-rank wall!** White\'s king is locked out of `e6` and `f6`.',
                        ['a1a6'],
                        'a1',
                        'a1',
                        'a6'
                    ),
                    MakeStep(
                        '4k3/8/r3P3/5K2/8/8/8/6R1 b - - 0 2',
                        'White just pushed `e6`, taking away their own king\'s shelter! Drop your rook to `a1` (`Ra1`) immediately to check from behind!',
                        '**Swing to the back!** Because the pawn is on `e6`, White\'s king has nowhere to hide from rear checks.',
                        ['a6a1'],
                        'a6',
                        'a6',
                        'a1'
                    ),
                    MakeStep(
                        '4k3/8/4PK2/8/8/8/8/r5R1 b - - 2 3',
                        'Now deliver the rear check (`Rf1+`) to drive White\'s king away from the pawn!',
                        '**Unbreakable draw!** Endless checks from behind save the game every single time.',
                        ['a1f1'],
                        'a1',
                        'a1',
                        'f1'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/8/r3P3/5K2/8/8/8/6R1 b - - 0 2',
                    'b',
                    BandFourHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    -LessonDrillAdvantageCp,
                    'Use the Philidor rear-checking technique to hold the draw as Black!'
                )
            },
            {
                Id: 'b4_10_fortress',
                Title: 'Opposite-Colored Bishops & Fortresses',
                Category: 'Escapes',
                Summary: 'Opposite-colored bishop endgames are famous drawing machines — blockade on the color your bishop controls!',
                MentalTrick: 'Put your king and bishop on the squares the enemy bishop can NEVER attack — two extra pawns often cannot break that fortress!',
                Steps: [
                    MakeStep(
                        '8/8/4k3/3pP3/3P4/3b4/5B2/4K3 w - - 0 1',
                        'White has a dark-squared bishop (`f2`) and Black has a light-squared bishop (`d3`). Lock the fortress by stepping your king to `d2` (`Kd2`) or activating `Bg3`!',
                        '**Unbreakable blockade!** Black\'s light-squared bishop can never touch your dark-square defense.',
                        ['e1d2', 'f2g3', 'f2h4'],
                        'e1'
                    ),
                    MakeStep(
                        '8/5k2/4p3/4P3/3b4/4K3/5B2/8 w - - 0 1',
                        'Black\'s bishop just checked you on `d4` without support! Capture `Kxd4` or step into the center with `Ke4`!',
                        '**Endgame mastery!** Knowing when to trade and when to hold a fortress makes you nearly unbeatable.',
                        ['e3d4', 'e3e4', 'e3f4'],
                        'e3'
                    ),
                    MakeStep(
                        '8/3k4/8/2pP4/2P5/4b3/5B2/4K3 w - - 0 1',
                        'Eliminate Black\'s bishop (`Bxe3`) or step your king to `e2` to keep total dark-square control!',
                        '**Grandmaster technique!** You have completed the entire Zero-to-Hero Valex Chess Academy!',
                        ['f2e3', 'e1e2'],
                        'f2'
                    )
                ],
                Drill: MakeDrill(
                    '8/8/4k3/3pP3/3P4/3b4/5B2/4K3 w - - 0 1',
                    'w',
                    BandFourHighDrillElo,
                    'advantage',
                    LessonDrillDefaultMoves,
                    LessonDrillHoldCp,
                    'Hold an unbreakable opposite-colored bishop fortress against Coach Viktor!'
                )
            }
        ]
    }
];

// Defines the 12 in-depth interactive Opening courses (3 iconic openings per Elo band, 6 steps each with variations and middlegame plans).
const OpeningLessonCourses = [
    {
        Id: 'openings_band_100_600',
        BandLabel: '100 - 600 Elo',
        Title: 'Foundations Openings',
        Goal: 'Master core move orders, major variations, common traps, and middlegame plans for beginner-friendly openings.',
        CoachName: 'Coach Milo',
        CoachElo: CoachMiloElo,
        Lessons: [
            {
                Id: 'op_b1_italian',
                Title: 'Italian Game (Giuoco Piano & Two Knights)',
                Category: 'Opening',
                Eco: 'C50',
                Side: 'White',
                Summary: 'Master the Italian Game: core 1.e4 setup, Giuoco Piano (c3 + d4), Two Knights Defense (Ng5 / d3), and middlegame castling plans.',
                MentalTrick: 'Castle early, build with c3 + d4 against Bc5, and never ignore Black\'s ...Nf6 attack on your e4 pawn!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                        '**Core Setup (1/6):** Open the Italian Game with `1.e4` to claim central space and free your queen and light-squared bishop.',
                        '**Strong start!** `1.e4` immediately contests `d5` and `f5` and opens your best bishop diagonal.',
                        ['e2e4'],
                        'e2',
                        'e2',
                        'e4'
                    ),
                    MakeStep(
                        'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                        '**Core Setup (2/6):** After `1...e5 2.Nf3 Nc6`, deploy your bishop to `c4` (`Bc4`) aiming directly at Black\'s vulnerable `f7` pawn.',
                        '**Italian Game reached!** `f7` is only defended by Black\'s king, giving you immediate tactical leverage.',
                        ['f1c4'],
                        'f1',
                        'f1',
                        'c4'
                    ),
                    MakeStep(
                        'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        '**Variation 1 — Giuoco Piano (`3...Bc5`):** Black mirrors your bishop. Prepare a powerful `d4` pawn center by playing `c3` (or `d3` for Giuoco Pianissimo, or `O-O`)!',
                        '**Textbook Giuoco Piano!** `4.c3` supports `d4` so you can seize the whole center with tempo against Black\'s bishop.',
                        ['c2c3', 'd2d3', 'e1g1'],
                        'c2',
                        'c2',
                        'c3'
                    ),
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5',
                        '**Giuoco Piano Main Strike:** After `4.c3 Nf6`, strike the center immediately with `d4`! (Or play `d3` to keep it quiet.)',
                        '**Central breakthrough!** After `5...exd4 6.cxd4 Bb4+`, White builds a huge mobile pawn center.',
                        ['d2d4', 'd2d3'],
                        'd2',
                        'd2',
                        'd4'
                    ),
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        '**Variation 2 — Two Knights Defense (`3...Nf6`):** Black attacks your `e4` pawn! Launch the sharp Knight Attack with `Ng5` (targeting `f7`), or defend solidly with `d3`!',
                        '**Sharp preparation!** `4.Ng5` forces Black to know `4...d5 5.exd5 Na5`, while `4.d3` leads to a rock-solid positional battle.',
                        ['f3g5', 'd2d3', 'b1c3'],
                        'f3',
                        'f3',
                        'g5'
                    ),
                    MakeStep(
                        'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 7',
                        '**Middlegame Transition:** Both sides castled in the Giuoco Pianissimo. Swing your queenside knight toward the kingside via `Nbd2` (planning `Re1` → `Nf1` → `Ng3`) or push `b4`!',
                        '**Grandmaster Italian maneuver!** The `Nbd2–f1–g3` journey puts massive pressure on Black\'s kingside while keeping your center rock-solid.',
                        ['b1d2', 'b2b4', 'f1e1', 'h2h3'],
                        'b1',
                        'b1',
                        'd2'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                    'w',
                    BandOneDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Play the Giuoco Piano (c3, d4, O-O) and dominate the center against Coach Milo!'
                )
            },
            {
                Id: 'op_b1_london',
                Title: 'London System (Classical, ...c5 & ...Qb6)',
                Category: 'Opening',
                Eco: 'D00',
                Side: 'White',
                Summary: 'Build the unbreakable London pyramid, handle Black\'s ...c5 counterattack and ...Qb6 b2-attack, and launch the Ne5 outpost plan.',
                MentalTrick: 'Bring Bf4 out BEFORE e3, meet ...c5 with c3, and plant your knight on the monster e5 outpost!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
                        '**Core Setup (1/6):** After `1.d4 d5`, immediately bring your dark-squared bishop outside the pawn chain to `f4` (`Bf4`).',
                        '**Golden London rule!** Always play `Bf4` before `e3` so your bishop never gets locked behind your own pawns.',
                        ['c1f4'],
                        'c1',
                        'c1',
                        'f4'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3',
                        '**Core Setup (2/6):** Support your `d4` center and open the diagonal for your light-squared bishop with `e3` (or `Nf3`).',
                        '**Pyramid started!** `e3` locks down `d4` and prepares `Bd3`, `Nd2`, and `c3`.',
                        ['e2e3', 'g1f3'],
                        'e2',
                        'e2',
                        'e3'
                    ),
                    MakeStep(
                        'rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4',
                        '**Variation 1 — Black Strikes with `...c5`:** Black challenges your `d4` pawn early! Reinforce your pyramid cleanly with `c3`!',
                        '**Unshakable pyramid!** With `c3` and `e3`, if Black ever takes `cxd4`, you recapture `exd4` and keep a fortress center.',
                        ['c2c3'],
                        'c2',
                        'c2',
                        'c3'
                    ),
                    MakeStep(
                        'rnb1kb1r/pp2pppp/1q3n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq - 1 5',
                        '**Variation 2 — The `...Qb6` Trap!** Black attacks your undefended `b2` pawn! Defend cleanly with `Qb3` (offering a queen trade that opens your a-file)!',
                        '**Trap neutralized!** If Black trades `Qxb3 axb3`, your a1 rook awakens for free; if Black retreats, you keep full development.',
                        ['d1b3', 'd1c2', 'd1c1'],
                        'd1',
                        'd1',
                        'b3'
                    ),
                    MakeStep(
                        'rnbq1rk1/ppp2ppp/4pn2/3p4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R w KQ - 4 7',
                        '**Sideline / Anti-Trade (`...Bd6` Prep):** Before castling or when Black offers to trade bishops on `d6`, keep your prized `f4` bishop safe or castle kingside (`O-O`) and claim `e5` with `Ne5`!',
                        '**Strategic mastery!** Note that if Black trades `Bxf4`, recapturing `exf4` opens the e-file and cements your `e5` outpost forever!',
                        ['e1g1', 'f3e5', 'f4g3'],
                        'f3',
                        'f3',
                        'e5'
                    ),
                    MakeStep(
                        'r1bq1rk1/pppn1ppp/3bpn2/3pN3/3P1B2/2PBP3/PP1N1PPP/R2Q1RK1 w - - 2 9',
                        '**Middlegame Attack:** Your knight sits like a monster on `e5`! Launch a kingside attack by swinging your queen to `f3` (`Qf3`) or pushing `g4` / `Bg3`!',
                        '**Classic London kingside storm!** `Qf3` + `Qh3` aims directly at `h7`, turning a quiet opening into a ferocious mating attack.',
                        ['d1f3', 'f4g3', 'd2f3'],
                        'd1',
                        'd1',
                        'f3'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkb1r/pp2pppp/5n2/2pp4/3P1B2/2P1P3/PP3PPP/RN1QKBNR w KQkq - 0 5',
                    'w',
                    BandOneDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Complete your London pyramid (Nd2, Bd3, Nf3, O-O) and plant Ne5 against Coach Milo!'
                )
            },
            {
                Id: 'op_b1_scandi',
                Title: 'Scandinavian Defense (Qa5, Qd6 & Nf6)',
                Category: 'Opening',
                Eco: 'B01',
                Side: 'Black',
                Summary: 'Challenge 1.e4 immediately with 1...d5, master the Qa5 Main Line, handle 3.Nf3 / 3.d4 sidelines, and build the solid ...c6 + ...Bf5 fortress.',
                MentalTrick: 'After Qa5, always tuck a pawn on c6 so your queen has an escape to c7 and your dark-squared bishop escapes to f5/g4 before ...e6!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        '**Core Setup (1/6):** White opened `1.e4`. Challenge the center immediately with `1...d5`!',
                        '**Immediate counter-strike!** You drag White out of Italian/Ruy Lopez territory on move one.',
                        ['d7d5'],
                        'd7',
                        'd7',
                        'd5'
                    ),
                    MakeStep(
                        'rnbqkbnr/ppp1pppp/8/3P4/8/8/PPPP1PPP/RNBQKBNR b KQkq - 0 2',
                        '**Core Setup (2/6):** White took `2.exd5`. Recapture directly with `Qxd5` (Main Line) or play the Modern Scandinavian `Nf6`!',
                        '**Solid choice!** `2...Qxd5` regains the pawn immediately with a clean Caro-Kann-style pawn structure ahead.',
                        ['d8d5', 'g8f6'],
                        'd8',
                        'd8',
                        'd5'
                    ),
                    MakeStep(
                        'rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR b KQkq - 1 3',
                        '**Variation 1 — Main Line (`3.Nc3`):** White attacks your queen with tempo. Retreat to the active `Qa5` (or flexible `Qd6` / `Qd8`)!',
                        '**Classic `3...Qa5`!** Your queen pins the c3 knight to the king once White plays `d4` and stays active on the queenside.',
                        ['d5a5', 'd5d6', 'd5d8'],
                        'd5',
                        'd5',
                        'a5'
                    ),
                    MakeStep(
                        'rnb1kbnr/ppp1pppp/8/q7/3P4/2N5/PPP2PPP/R1BQKBNR b KQkq - 0 4',
                        '**Building the Fortress (`4.d4`):** Develop your kingside knight (`Nf6`) or play `c6` to create a safe `c7` retreat for your queen!',
                        '**Caro-Kann fortress!** `...Nf6`, `...c6`, and `...Bf5`/`...Bg4` give Black zero pawn weaknesses and easy development.',
                        ['g8f6', 'c7c6'],
                        'g8',
                        'g8',
                        'f6'
                    ),
                    MakeStep(
                        'rnb1kb1r/pp2pppp/2p2n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 2 5',
                        '**Variation 2 — Developing Outside the Chain:** Before playing `...e6`, get your light-squared bishop OUTSIDE the pawn chain to `f5` (`Bf5`) or `g4` (`Bg4`)!',
                        '**Crucial Scandinavian principle!** Playing `...Bf5` or `...Bg4` before `...e6` guarantees an active bishop all game long.',
                        ['c8f5', 'c8g4'],
                        'c8',
                        'c8',
                        'f5'
                    ),
                    MakeStep(
                        'rn2kb1r/pp2pppp/2p2n2/q4b2/2BP4/2N2N2/PPP2PPP/R1BQK2R b KQkq - 4 6',
                        '**Middlegame Transition:** Your bishop is active on `f5`. Now close the diagonal safely with `e6` to prepare `...Bb4`/`...Be7` and castling!',
                        '**Rock-solid Scandinavian!** Next you will play `...Nbd7`, `...Be7`, `...O-O`, and strike with `...c5` or `...e5` in the middlegame.',
                        ['e7e6'],
                        'e7',
                        'e7',
                        'e6'
                    )
                ],
                Drill: MakeDrill(
                    'rnb1kb1r/pp2pppp/2p2n2/q7/3P4/2N2N2/PPP2PPP/R1BQKB1R b KQkq - 2 5',
                    'b',
                    BandOneHighDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Develop Bf5/Bg4, e6, Nbd7, and castle safely in the Scandinavian against Coach Milo!'
                )
            }
        ]
    },
    {
        Id: 'openings_band_600_1200',
        BandLabel: '600 - 1200 Elo',
        Title: 'Tactical & Classical Openings',
        Goal: 'Master major classical systems, gambit acceptances vs declines, pawn breaks, and counterattacks.',
        CoachName: 'Coach Rowan',
        CoachElo: CoachRowanElo,
        Lessons: [
            {
                Id: 'op_b2_queens_gambit',
                Title: 'Queen\'s Gambit (QGD, QGA & Slav)',
                Category: 'Opening',
                Eco: 'D06',
                Side: 'White',
                Summary: 'Master all three Black replies to 2.c4: Queen\'s Gambit Declined (2...e6), Queen\'s Gambit Accepted (2...dxc4), and the Slav Defense (2...c6).',
                MentalTrick: 'Against QGA (2...dxc4), regain the pawn effortlessly with e3/Nf3; against QGD (2...e6), pile pressure onto d5 with Nc3 and Bg5!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
                        '**Core Setup (1/6):** After `1.d4 d5`, offer the Queen\'s Gambit with `2.c4` to deflect Black\'s central `d5` pawn.',
                        '**The Queen\'s Gambit!** You trade a wing pawn for central domination if Black captures.',
                        ['c2c4'],
                        'c2',
                        'c2',
                        'c4'
                    ),
                    MakeStep(
                        'rnbqkbnr/ppp1pppp/8/8/2pP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
                        '**Variation 1 — Queen\'s Gambit Accepted (`2...dxc4`):** Black grabbed the pawn! Develop `Nf3` (stopping `...e5`) or push `e3` / `e4` to win the c4 pawn back with a monster center!',
                        '**QGA mastered!** `3.Nf3` or `3.e3` guarantees `Bxc4` next while Black cannot hold the c4 pawn without ruining their queenside.',
                        ['g1f3', 'e2e3', 'e2e4'],
                        'g1',
                        'g1',
                        'f3'
                    ),
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
                        '**Variation 2 — Queen\'s Gambit Declined (`2...e6`):** Black holds `d5`. Develop `Nc3` to increase pressure on `d5` and control `e4`!',
                        '**Classical QGD!** Always place your knight on `c3` behind the `c4` pawn in `1.d4` openings.',
                        ['b1c3'],
                        'b1',
                        'b1',
                        'c3'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/2N5/PP2PPPP/R1BQKBNR w KQkq - 2 4',
                        '**QGD Main Line (`3...Nf6`):** Pin Black\'s knight with `Bg5` (or enter the Exchange Variation with `cxd5`)!',
                        '**Maximum pressure!** `4.Bg5` pins the `d5` defender and forces Black onto the defensive.',
                        ['c1g5', 'c4d5', 'g1f3'],
                        'c1',
                        'c1',
                        'g5'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp2pppp/2p5/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
                        '**Variation 3 — The Slav Defense (`2...c6`):** Black supports `d5` without blocking their c8 bishop. Develop cleanly with `Nf3` (or `Nc3`)!',
                        '**Solid against the Slav!** `3.Nf3` avoids early tactical complications and prepares `Nc3`, `e3`, and `Bd3`.',
                        ['g1f3', 'b1c3'],
                        'g1',
                        'g1',
                        'f3'
                    ),
                    MakeStep(
                        'rnbq1rk1/ppp1bppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 1 6',
                        '**Middlegame Transition (QGD):** Complete kingside development with `Bd3` (or `Rc1` seizing the c-file) and prepare to castle!',
                        '**Strategic harmony!** From here White chooses between the **Minority Attack** (`b4-b5`) after `cxd5`, or a central `e4` break.',
                        ['f1d3', 'a1c1', 'c4d5'],
                        'a1',
                        'a1',
                        'c1'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqk2r/ppp1bppp/4pn2/3p2B1/2PP4/2N5/PP2PPPP/R2QKBNR w KQkq - 4 5',
                    'w',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Complete QGD development (e3, Nf3, Bd3, Rc1, O-O) and outplay Coach Rowan!'
                )
            },
            {
                Id: 'op_b2_caro_kann',
                Title: 'Caro-Kann Defense (Classical, Advance & Exchange)',
                Category: 'Opening',
                Eco: 'B12',
                Side: 'Black',
                Summary: 'Master all three White tries against the Caro-Kann: Classical (3.Nc3 dxe4), Advance (3.e5 Bf5), and Exchange (3.exd5 cxd5).',
                MentalTrick: 'Always free your c8 bishop to f5 before playing ...e6 — and against the Advance (3.e5), hit White\'s d4 base with ...c5!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        '**Core Setup (1/6):** Prepare `...d5` without blocking your light-squared bishop by playing `1...c6`!',
                        '**Caro-Kann Defense!** Rock-solid structure with zero trapped bishops.',
                        ['c7c6'],
                        'c7',
                        'c7',
                        'c6'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
                        '**Core Setup (2/6):** Strike White\'s center immediately with `2...d5`!',
                        '**Central challenge!** White must now choose between Classical (`3.Nc3`), Advance (`3.e5`), or Exchange (`3.exd5`).',
                        ['d7d5'],
                        'd7',
                        'd7',
                        'd5'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3',
                        '**Variation 1 — Classical (`3.Nc3`):** Trade pawns (`3...dxe4`) to open diagonals and fight for the center!',
                        '**Clean trade!** After `4.Nxe4`, Black brings the bishop out to `f5` (`4...Bf5`) or plays the Tartakower (`4...Nf6`).',
                        ['d5e4'],
                        'd5',
                        'd5',
                        'e4'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4',
                        '**Classical Main Line (`4.Nxe4`):** Develop your light-squared bishop with tempo to `f5` (`4...Bf5`) — or play `4...Nd7` / `4...Nf6`!',
                        '**Active Classical Caro-Kann!** `4...Bf5` attacks the knight, tucks back to `g6` after `5.Ng3`, and leaves Black with an ideal structure.',
                        ['c8f5', 'b8d7', 'g8f6'],
                        'c8',
                        'c8',
                        'f5'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                        '**Variation 2 — Advance Variation (`3.e5`):** White grabbed space! Immediately bring your bishop outside the chain with `3...Bf5` (or strike `3...c5` right away)!',
                        '**Why the Caro-Kann shines!** Unlike the French Defense, your c8 bishop escapes to `f5` before `...e6` locks the chain.',
                        ['c8f5', 'c6c5'],
                        'c8',
                        'c8',
                        'f5'
                    ),
                    MakeStep(
                        'rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 1 5',
                        '**Middlegame Break (Advance Variation):** Your bishop is out on `f5` and `...e6` is played. Now undermine White\'s whole center with the signature `...c5` pawn break!',
                        '**Master-level Caro-Kann!** `...c5` attacks `d4`, opens the c-file, and gives Black rich counterplay.',
                        ['c6c5'],
                        'c6',
                        'c6',
                        'c5'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                    'b',
                    BandTwoDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Play the Advance Caro-Kann (...Bf5, ...e6, ...c5) and counterattack Coach Rowan\'s center!'
                )
            },
            {
                Id: 'op_b2_french',
                Title: 'French Defense (Advance, Classical & Winawer)',
                Category: 'Opening',
                Eco: 'C00',
                Side: 'Black',
                Summary: 'Master the French Defense: destroy White\'s Advance center with ...c5 + ...Nc6 + ...Qb6, and learn the Winawer (...Bb4) and Classical (...Nf6) lines.',
                MentalTrick: 'In EVERY closed French structure, attack the base of White\'s pawn chain (d4) with ...c5, ...Nc6, and ...Qb6!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        '**Core Setup (1/6):** Launch the counterattacking French Defense with `1...e6`!',
                        '**Resilient foundation!** `1...e6` prepares `2...d5` with full backing.',
                        ['e7e6'],
                        'e7',
                        'e7',
                        'e6'
                    ),
                    MakeStep(
                        'rnbqkbnr/pppp1ppp/4p3/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
                        '**Core Setup (2/6):** Strike White\'s center immediately with `2...d5`!',
                        '**Tension created!** Now White chooses Advance (`3.e5`), Main Line (`3.Nc3`), or Tarrasch (`3.Nd2`).',
                        ['d7d5'],
                        'd7',
                        'd7',
                        'd5'
                    ),
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                        '**Variation 1 — Advance Variation (`3.e5`):** White pushed past! Immediately attack the `d4` base of White\'s chain with `3...c5`!',
                        '**The #1 French weapon!** Never let White keep a peaceful pawn chain — hit `d4` at once.',
                        ['c7c5'],
                        'c7',
                        'c7',
                        'c5'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4',
                        '**Advance Follow-Up (`4.c3`):** Keep piling pressure onto `d4`! Develop `4...Nc6` (preparing `...Qb6` to hit both `d4` and `b2`)!',
                        '**Relentless pressure!** `...Nc6` and `...Qb6` force White into passive defense of `d4`.',
                        ['b8c6', 'd8b6'],
                        'b8',
                        'b8',
                        'c6'
                    ),
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/4p3/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3',
                        '**Variation 2 — Winawer & Classical (`3.Nc3`):** Fight back against `3.Nc3` with the sharp **Winawer Pin** (`3...Bb4`) or the **Classical** (`3...Nf6`)!',
                        '**Two grandmaster weapons!** `3...Bb4` pins the knight and threatens `...dxe4`; `3...Nf6` attacks `e4` directly.',
                        ['f8b4', 'g8f6', 'd5e4'],
                        'f8',
                        'f8',
                        'b4'
                    ),
                    MakeStep(
                        'r1b1kbnr/pp3ppp/1qn1p3/2ppP3/3P4/2P2N2/PP3PPP/RNBQKB1R b KQkq - 3 6',
                        '**Middlegame Transition (Advance):** Your queen (`b6`) and knight (`c6`) already squeeze `d4`. Trade `cxd4` or develop `Nh6`/`Nge7` (heading to `f5` to add a FOURTH attacker on `d4`)!',
                        '**Total d4 domination!** Routing `Nh6–f5` or `Nge7–f5` crushes White\'s center.',
                        ['g8h6', 'g8e7', 'c5d4', 'c8d7'],
                        'g8',
                        'g8',
                        'h6'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkbnr/pp3ppp/4p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR b KQkq - 0 4',
                    'b',
                    BandTwoHighDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Crush White\'s d4 base with Nc6, Qb6, and Nh6/Nge7-f5 against Coach Rowan!'
                )
            }
        ]
    },
    {
        Id: 'openings_band_1200_1800',
        BandLabel: '1200 - 1800 Elo',
        Title: 'Positional & Dynamic Openings',
        Goal: 'Command championship repertoires with deep variation knowledge: Ruy Lopez, Sicilian Najdorf, and Catalan.',
        CoachName: 'Coach Nadia',
        CoachElo: CoachNadiaElo,
        Lessons: [
            {
                Id: 'op_b3_ruy_lopez',
                Title: 'Ruy Lopez (Morphy, Closed & Berlin)',
                Category: 'Opening',
                Eco: 'C70',
                Side: 'White',
                Summary: 'Master the Spanish Game: Morphy Defense (3...a6 4.Ba4), Closed Ruy Lopez (c3 + d4), the Berlin Defense (3...Nf6 4.O-O), and the classic Nbd2-f1-g3 plan.',
                MentalTrick: 'Keep your Spanish bishop alive on the a2-g8 diagonal (Bb5 → Ba4 → Bb3 → Bc2) and build the unstoppable c3 + d4 center!',
                Steps: [
                    MakeStep(
                        'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
                        '**Core Setup (1/6):** Enter the Ruy Lopez with `3.Bb5`, pressuring the defender of Black\'s `e5` pawn.',
                        '**The Spanish Game!** Used by every World Champion for over a century.',
                        ['f1b5'],
                        'f1',
                        'f1',
                        'b5'
                    ),
                    MakeStep(
                        'r1bqkbnr/1ppp1ppp/p1n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
                        '**Variation 1 — Morphy Defense (`3...a6`):** Retreat to `a4` (`4.Ba4`) to keep the pin alive (or play the Exchange Variation `4.Bxc6`)!',
                        '**Main Line Morphy!** `4.Ba4` keeps your bishop on the deadly diagonal aiming at `f7`.',
                        ['b5a4', 'b5c6'],
                        'b5',
                        'b5',
                        'a4'
                    ),
                    MakeStep(
                        'r1bqkb1r/1ppp1ppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 5',
                        '**Morphy Main Line (`4...Nf6`):** Don\'t panic about `e4`! Castle kingside (`5.O-O`) — if Black takes `5...Nxe4`, `6.Re1` or `6.d4` wins the pawn back with a huge lead in development!',
                        '**Fearless castling!** You activate your rook and prepare `Re1` + `c3` + `d4`.',
                        ['e1g1'],
                        'e1',
                        'e1',
                        'g1'
                    ),
                    MakeStep(
                        'r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 6',
                        '**Closed Ruy Lopez (`5...Be7`):** Black declined the e4 pawn and prepares to castle. Protect `e4` and seize the e-file with `6.Re1`!',
                        '**Threatening `Bxc6` + `Nxe5`!** Now Black must spend a move on `6...b5` or `6...d6`.',
                        ['f1e1'],
                        'f1',
                        'f1',
                        'e1'
                    ),
                    MakeStep(
                        'r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq - 0 8',
                        '**Building the Spanish Center (`6...b5 7.Bb3 d6`):** Wait — first stop `...Bg4` or prepare `d4` directly with `c3` (giving your bishop a `c2` retreat too)!',
                        '**Classic `c3`!** Now `d4` is coming next, and your Spanish bishop can drop back to `c2` if chased by `...Na5`.',
                        ['c2c3', 'a2a4'],
                        'c2',
                        'c2',
                        'c3'
                    ),
                    MakeStep(
                        'r1bqkb1r/pppp1ppp/2n2n2/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        '**Variation 2 — The Berlin Defense (`3...Nf6`):** Black attacks `e4` immediately without `...a6`. Castle (`4.O-O`) or play the Anti-Berlin `4.d3`!',
                        '**Berlin mastered!** `4.O-O` challenges Black\'s endgame theory, while `4.d3` keeps queens on the board for a rich middlegame.',
                        ['e1g1', 'd2d3'],
                        'e1',
                        'e1',
                        'g1'
                    )
                ],
                Drill: MakeDrill(
                    'r1bqk2r/1pppbppp/p1n2n2/4p3/B3P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 4 6',
                    'w',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Play Re1, Bb3, c3, and d4 to crush Coach Nadia in the Closed Ruy Lopez!'
                )
            },
            {
                Id: 'op_b3_sicilian_najdorf',
                Title: 'Sicilian Najdorf (English Attack, Bg5 & Be2)',
                Category: 'Opening',
                Eco: 'B90',
                Side: 'Black',
                Summary: 'Master the legendary Sicilian Najdorf: 5...a6 setup, facing Be2 (Classical), Be3 (English Attack), and Bg5 (Sharp Main Line), plus the ...e5 / ...b5 counterplay.',
                MentalTrick: '5...a6 stops Bb5+/Nb5 forever. Meet Be2 and Be3 with ...e5 to fight for the center, and meet Bg5 solidly with ...e6!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
                        '**Core Setup (1/6):** Answer `1.e4` with `1...c5` to fight for `d4` with a flank pawn and create an asymmetric battle.',
                        '**The Sicilian Defense!** Black plays for a win from move one.',
                        ['c7c5'],
                        'c7',
                        'c7',
                        'c5'
                    ),
                    MakeStep(
                        'rnbqkbnr/pp2pppp/3p4/2p5/3PP3/5N2/PPP2PPP/RNBQKB1R b KQkq - 0 3',
                        '**Core Setup (2/6):** After `2.Nf3 d6 3.d4`, trade your c-pawn for White\'s d-pawn (`3...cxd4`)!',
                        '**Strategic edge!** You now own two central pawns (`d` & `e`) to White\'s one, plus a half-open c-file.',
                        ['c5d4'],
                        'c5',
                        'c5',
                        'd4'
                    ),
                    MakeStep(
                        'rnbqkb1r/pp2pppp/3p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R b KQkq - 2 5',
                        '**Core Setup (3/6):** Play the signature Najdorf move `5...a6`, denying `b5` to all White pieces and preparing `...e5` and `...b5`!',
                        '**Welcome to the Najdorf!** Bobby Fischer and Garry Kasparov\'s favorite weapon.',
                        ['a7a6'],
                        'a7',
                        'a7',
                        'a6'
                    ),
                    MakeStep(
                        'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R b KQkq - 1 6',
                        '**Variation 1 — Classical (`6.Be2`):** White develops quietly. Seize central space immediately with `6...e5` (or stay flexible with `6...e6`)!',
                        '**Dynamic Najdorf!** `6...e5` kicks the knight off `d4` and opens diagonals for your bishops.',
                        ['e7e5', 'e7e6'],
                        'e7',
                        'e7',
                        'e5'
                    ),
                    MakeStep(
                        'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6',
                        '**Variation 2 — English Attack (`6.Be3`):** White plans `f3`, `Qd2`, `O-O-O`, and a kingside pawn storm! Strike the center right away with `6...e5` (or `6...e6` / `6...Ng4`)!',
                        '**Active counterplay!** `6...e5` claims space and prepares `...Be6`, `...Be7`, and queenside expansion `...b5`.',
                        ['e7e5', 'e7e6', 'f6g4'],
                        'e7',
                        'e7',
                        'e5'
                    ),
                    MakeStep(
                        'rnbqkb1r/1p2pppp/p2p1n2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R b KQkq - 1 6',
                        '**Variation 3 — Sharp `6.Bg5`:** White threatens `Bxf6` and `Nd5`! Here `...e5` would leave `d5` too weak — play the rock-solid `6...e6`!',
                        '**Crucial Najdorf rule!** Against `6.Bg5`, always play `6...e6` (preparing `...Be7`, `...Nbd7`, and `...Qc7`/`...b5`).',
                        ['e7e6'],
                        'e7',
                        'e7',
                        'e6'
                    )
                ],
                Drill: MakeDrill(
                    'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N1B3/PPP2PPP/R2QKB1R b KQkq - 1 6',
                    'b',
                    BandThreeDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Counter the English Attack (...e5, ...Be6, ...Be7, ...O-O) against Coach Nadia!'
                )
            },
            {
                Id: 'op_b3_catalan',
                Title: 'Catalan Opening (Closed & Open Variations)',
                Category: 'Opening',
                Eco: 'E06',
                Side: 'White',
                Summary: 'Master the grandmaster Catalan: g3 + Bg2 long-diagonal pressure, Closed Catalan (Qc2 + Nbd2 + e4), and Open Catalan (4...dxc4 pawn recovery).',
                MentalTrick: 'Never fear ...dxc4 in the Catalan — your g2 bishop and Qa4+/Ne5 tactics rip Black\'s queenside apart!',
                Steps: [
                    MakeStep(
                        'rnbqkb1r/pppp1ppp/4pn2/8/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3',
                        '**Core Setup (1/6):** After `1.d4 Nf6 2.c4 e6`, initiate the Catalan with `3.g3` to prepare your monster fianchettoed bishop!',
                        '**The Catalan begins!** You combine Queen\'s Gambit pressure with a razor-sharp `Bg2`.',
                        ['g2g3'],
                        'g2',
                        'g2',
                        'g3'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq - 0 4',
                        '**Core Setup (2/6):** Black challenged the center with `3...d5`. Fianchetto onto the long diagonal with `4.Bg2`!',
                        '**Long-diagonal laser!** Your `g2` bishop already eyes `d5`, `b7`, and the `a8` rook.',
                        ['f1g2'],
                        'f1',
                        'f1',
                        'g2'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp2ppp/4pn2/8/2pP4/6P1/PP2PPBP/RNBQK1NR w KQkq - 0 5',
                        '**Variation 1 — Open Catalan (`4...dxc4`):** Black grabbed the c4 pawn! Develop `5.Nf3` (preparing `O-O` and `Ne5` / `Qa4+` to win it back with a massive bind) or play `5.Qa4+` immediately!',
                        '**Open Catalan mastery!** `5.Nf3` is the main grandmaster move — White dominates the whole board while Black struggles to hold `c4`.',
                        ['g1f3', 'd1a4'],
                        'g1',
                        'g1',
                        'f3'
                    ),
                    MakeStep(
                        'rnbq1rk1/ppp1bppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQK2R w KQ - 4 6',
                        '**Variation 2 — Closed Catalan (`4...Be7 5.Nf3 O-O`):** Black plays solidly. Tuck your king away with `6.O-O`!',
                        '**Closed Catalan reached!** Both kings are castled; now White turns up the positional squeeze.',
                        ['e1g1'],
                        'e1',
                        'e1',
                        'g1'
                    ),
                    MakeStep(
                        'r1bq1rk1/pppnbppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - - 6 7',
                        '**Closed Catalan Main Line (`6...Nbd7`):** Support `c4` and prepare the `e4` central break with `7.Qc2` (or `7.Nbd2`)!',
                        '**Grandmaster Catalan move!** `7.Qc2` defends `c4`, steps off the d-file, and eyes `e4`.',
                        ['d1c2', 'b1d2', 'b2b3'],
                        'd1',
                        'd1',
                        'c2'
                    ),
                    MakeStep(
                        'r2q1rk1/pbpn1ppp/1p2pn2/3p4/2PP1B2/5NP1/PPQNPPBP/R4RK1 w - - 2 10',
                        '**Middlegame Transition:** Your pieces are harmoniously placed (`Qc2`, `Bf4`, `Nbd2`, `Bg2`). Seize the center with the thematic `e4` break (or `Rac1` / `cxd5`)!',
                        '**Catalan perfection!** Pushing `e4` opens the center right when your `g2` bishop and rooks are ready to dominate.',
                        ['e2e4', 'a1c1', 'c4d5'],
                        'e2',
                        'e2',
                        'e4'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/pppnbppp/4pn2/3p4/2PP4/5NP1/PP2PPBP/RNBQ1RK1 w - - 6 7',
                    'w',
                    BandThreeHighDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Play Qc2, Nbd2, and prepare the e4 break in the Closed Catalan against Coach Nadia!'
                )
            }
        ]
    },
    {
        Id: 'openings_band_1800_plus',
        BandLabel: '1800+ Elo',
        Title: 'Master-Level Repertoire',
        Goal: 'Wield hypermodern grandmaster openings with full variation depth: King\'s Indian, Nimzo-Indian, and English.',
        CoachName: 'Coach Viktor',
        CoachElo: CoachViktorElo,
        Lessons: [
            {
                Id: 'op_b4_kings_indian',
                Title: 'King\'s Indian Defense (Classical, Sämisch & ...f5)',
                Category: 'Opening',
                Eco: 'E60',
                Side: 'Black',
                Summary: 'Master the explosive King\'s Indian: hypermodern fianchetto, Classical Main Line (...e5 + ...Nc6 + ...f5 storm), and Sämisch (5.f3) counterplay.',
                MentalTrick: 'Once White closes the center with d5, your plan is crystal clear: Ne8/Nd7, ...f5, ...f4, ...g5 — checkmate on the kingside!',
                Steps: [
                    MakeStep(
                        'rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2',
                        '**Core Setup (1/6):** Invite White to take the center while you prepare the dark-square fianchetto with `2...g6`!',
                        '**Hypermodern defiance!** You let White build a big center so you can counterattack it later.',
                        ['g7g6'],
                        'g7',
                        'g7',
                        'g6'
                    ),
                    MakeStep(
                        'rnbqkb1r/pppppp1p/5np1/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3',
                        '**Core Setup (2/6):** Unleash your King\'s Indian bishop onto `g7` (`3...Bg7`)!',
                        '**The KID powerhouse!** This bishop defends your king and blasts down the `h8-a1` diagonal.',
                        ['f8g7'],
                        'f8',
                        'f8',
                        'g7'
                    ),
                    MakeStep(
                        'rnbqk2r/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP3PPP/R1BQKB1R b KQkq - 1 5',
                        '**Core Setup (3/6):** White built the broad center (`c4, d4, e4`). Castle safely (`5...O-O`) before detonating the center!',
                        '**King safe, now attack!** You are ready to strike with `...e5` on the very next move.',
                        ['e8g8'],
                        'e8',
                        'e8',
                        'g8'
                    ),
                    MakeStep(
                        'rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ - 3 6',
                        '**Variation 1 — Classical Main Line (`6.Be2`):** Strike White\'s center immediately with the thematic `6...e5`!',
                        '**The heart of the KID!** `6...e5` challenges `d4` and forces White to either close the center (`d5`) or keep tension.',
                        ['e7e5'],
                        'e7',
                        'e7',
                        'e5'
                    ),
                    MakeStep(
                        'r1bq1rk1/ppp2pbp/2np1np1/3Pp3/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 8',
                        '**Middlegame Plan (Mar del Plata `d5`):** White locked the center with `d5`! Reroute your f6 knight out of the way (`Ne7` or `Nd7` or `Ne8`) to unleash the ferocious `...f5` pawn storm!',
                        '**Classic KID kingside attack!** Clearing the f6 knight unleashes `...f5`, `...f4`, and a devastating attack on White\'s king.',
                        ['f6d7', 'f6e8', 'c6e7'],
                        'f6',
                        'f6',
                        'e8'
                    ),
                    MakeStep(
                        'rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2P2/PP4PP/R1BQKBNR b KQ - 1 6',
                        '**Variation 2 — The Sämisch (`5.f3`):** White fortified `e4` to stop `...Ng4` and prepare `Be3` + `Qd2`. Strike back with `6...e5` or the sharp `6...c5`!',
                        '**Sämisch counterattack!** Both `6...e5` and `6...c5` immediately undermine White\'s rigid pawn wall before White finishes development.',
                        ['e7e5', 'c7c5'],
                        'e7',
                        'e7',
                        'e5'
                    )
                ],
                Drill: MakeDrill(
                    'rnbq1rk1/ppp1ppbp/3p1np1/8/2PPP3/2N2N2/PP2BPPP/R1BQK2R b KQ - 3 6',
                    'b',
                    BandFourDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Strike with ...e5, reroute your knight, and launch ...f5 in the King\'s Indian against Coach Viktor!'
                )
            },
            {
                Id: 'op_b4_nimzo_indian',
                Title: 'Nimzo-Indian Defense (Rubinstein, Sämisch & Qc2)',
                Category: 'Opening',
                Eco: 'E20',
                Side: 'Black',
                Summary: 'Master the Nimzo-Indian: 3...Bb4 pin, Rubinstein (4.e3 O-O), Sämisch (4.a3 Bxc3+ ...c5), and Classical (4.Qc2) lines.',
                MentalTrick: 'If White forces ...Bxc3+ bxc3, immediately blockade the doubled c-pawns with ...c5, ...Nc6, and ...Ba6!',
                Steps: [
                    MakeStep(
                        'rnbqkb1r/pppppppp/5n2/8/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2',
                        '**Core Setup (1/6):** Open the dark-squared bishop diagonal with `2...e6` to prepare the Nimzo-Indian pin!',
                        '**Flexible & strategic!** `2...e6` keeps both Nimzo-Indian and Queen\'s Indian options open.',
                        ['e7e6'],
                        'e7',
                        'e7',
                        'e6'
                    ),
                    MakeStep(
                        'rnbqkb1r/pppp1ppp/4pn2/8/2PP4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 3',
                        '**Core Setup (2/6):** White played `3.Nc3`. Pin the knight and seize instant control over `e4` with `3...Bb4`!',
                        '**The Nimzo-Indian Defense!** Widely considered Black\'s most reliable championship defense to `1.d4`.',
                        ['f8b4'],
                        'f8',
                        'f8',
                        'b4'
                    ),
                    MakeStep(
                        'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N1P3/PP3PPP/R1BQKBNR b KQkq - 0 4',
                        '**Variation 1 — Rubinstein (`4.e3`):** White develops calmly. Castle immediately (`4...O-O`) or strike the center with `4...c5` / `4...d5`!',
                        '**Effortless development!** `4...O-O` gets your king safe while keeping total central flexibility.',
                        ['e8g8', 'c7c5', 'd7d5'],
                        'e8',
                        'e8',
                        'g8'
                    ),
                    MakeStep(
                        'rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR b KQ - 2 5',
                        '**Rubinstein Central Strike (`5.Bd3`):** Now challenge White\'s center before White castles — strike with `5...d5` or `5...c5`!',
                        '**Ideal Nimzo-Indian timing!** Fighting for the center right now stops White from steamrolling with `e4`.',
                        ['d7d5', 'c7c5'],
                        'd7',
                        'd7',
                        'd5'
                    ),
                    MakeStep(
                        'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/P1N5/1P2PPPP/R1BQKBNR b KQkq - 0 4',
                        '**Variation 2 — Sämisch (`4.a3`):** White questions your bishop at once! Double White\'s c-pawns permanently with `4...Bxc3+`!',
                        '**Structural triumph!** After `5.bxc3`, you attack the weak `c4` pawn with `...c5`, `...Nc6`, `...b6`, and `...Ba6`!',
                        ['b4c3'],
                        'b4',
                        'b4',
                        'c3'
                    ),
                    MakeStep(
                        'rnbqk2r/pppp1ppp/4pn2/8/1bPP4/2N5/PPQ1PPPP/R1B1KBNR b KQkq - 2 4',
                        '**Variation 3 — Classical (`4.Qc2`):** White avoids doubled pawns. Castle (`4...O-O`) or strike directly with `4...d5` / `4...c5`!',
                        '**Complete Nimzo repertoire!** Against `4.Qc2`, `4...O-O` or `4...d5` seizes quick development while White\'s queen moved early.',
                        ['e8g8', 'd7d5', 'c7c5'],
                        'e8',
                        'e8',
                        'g8'
                    )
                ],
                Drill: MakeDrill(
                    'rnbq1rk1/pppp1ppp/4pn2/8/1bPP4/2NBP3/PP3PPP/R1BQK1NR b KQ - 2 5',
                    'b',
                    BandFourDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Challenge White\'s center (...d5/...c5) and outmaneuver Coach Viktor in the Nimzo-Indian!'
                )
            },
            {
                Id: 'op_b4_english',
                Title: 'English Opening (Reversed Sicilian & Symmetrical)',
                Category: 'Opening',
                Eco: 'A28',
                Side: 'White',
                Summary: 'Master the hypermodern English: Reversed Sicilian (1...e5), Symmetrical English (1...c5), the Botvinnik g3+Bg2 setup, and queenside b4 expansion.',
                MentalTrick: 'With c4 + Nc3 + g3 + Bg2, every piece aims at the d5 square — expand on the queenside with Rb1 + b4!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
                        '**Core Setup (1/6):** Open on the flank with `1.c4` to fight for `d5` from move one without committing your central pawns!',
                        '**The English Opening!** A favorite of Botvinnik, Kasparov, and Carlsen.',
                        ['c2c4'],
                        'c2',
                        'c2',
                        'c4'
                    ),
                    MakeStep(
                        'rnbqkb1r/pppp1ppp/5n2/4p3/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq - 2 3',
                        '**Variation 1 — Reversed Sicilian (`1...e5 2.Nc3 Nf6`):** Prepare the dominating kingside fianchetto with `3.g3` (or develop `3.Nf3`)!',
                        '**Extra-tempo Sicilian!** `3.g3` sets up a laser-beam bishop on `g2` aimed straight at `d5` and `b7`.',
                        ['g2g3', 'g1f3'],
                        'g2',
                        'g2',
                        'g3'
                    ),
                    MakeStep(
                        'rnbqkb1r/ppp2ppp/8/3np3/8/2N3P1/PP1PPP1P/R1BQKBNR w KQkq - 0 5',
                        '**Reversed Sicilian Main Line (`3...d5 4.cxd5 Nxd5`):** Complete your fianchetto with `5.Bg2` to hit the centralized `d5` knight immediately!',
                        '**Maximum long-diagonal pressure!** Black must spend a tempo defending `d5` (`...Be6` or `...Nb6`).',
                        ['f1g2'],
                        'f1',
                        'f1',
                        'g2'
                    ),
                    MakeStep(
                        'rn1qkb1r/ppp2ppp/4b3/3np3/8/2N3P1/PP1PPPBP/R1BQK1NR w KQkq - 2 6',
                        '**Developing with Tempo (`5...Be6`):** Develop your kingside knight (`6.Nf3`) to attack `e5` and prepare immediate kingside castling!',
                        '**Classic Four Knights English!** Next you castle (`O-O`) and decide between `d4` or `d3` + `a3` + `b4`.',
                        ['g1f3'],
                        'g1',
                        'g1',
                        'f3'
                    ),
                    MakeStep(
                        'r1bqkbnr/pp1ppppp/2n5/2p5/2P5/2N5/PP1PPPPP/R1BQKBNR w KQkq - 2 3',
                        '**Variation 2 — Symmetrical English (`1...c5 2.Nc3 Nc6`):** Black mirrors your moves! Prepare your fianchetto with `3.g3` (or `3.Nf3`) to fight for the light squares and `d5`!',
                        '**Symmetrical mastery!** After `3.g3 g6 4.Bg2 Bg7`, White plays `Nf3`, `O-O`, `Rb1`, and breaks with `b4` or `d4`!',
                        ['g2g3', 'g1f3'],
                        'g2',
                        'g2',
                        'g3'
                    ),
                    MakeStep(
                        'r1bq1rk1/pp1pppbp/2n2np1/2p5/2P5/2NP1NP1/PP2PPBP/R1BQ1RK1 w - - 1 7',
                        '**Middlegame Transition (Symmetrical):** Both sides castled cleanly. Prepare the signature English queenside expansion with `Rb1` (followed by `a3` + `b4`) or `Bd2` / `a3`!',
                        '**Grandmaster English plan!** Pushing `Rb1` → `a3` → `b4` rips open Black\'s queenside right along your `g2` bishop\'s diagonal!',
                        ['a1b1', 'a2a3', 'c1d2'],
                        'a1',
                        'a1',
                        'b1'
                    )
                ],
                Drill: MakeDrill(
                    'rn1qkb1r/ppp2ppp/4b3/3np3/8/2N3P1/PP1PPPBP/R1BQK1NR w KQkq - 2 6',
                    'w',
                    BandFourHighDrillElo,
                    'advantage',
                    LessonDrillLongMoves,
                    LessonDrillHoldCp,
                    'Play Nf3, O-O, and dominate the long diagonal in the English Opening against Coach Viktor!'
                )
            }
        ]
    }
];
