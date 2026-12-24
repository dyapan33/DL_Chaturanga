// Defines the 21-topic Valex Chess Theory Lab organized into Endgame, Tactical, and Positional & Strategic Theory.
const TheoryDrillMoves = Three;
const TheoryEndgameElo = 1500;
const TheoryTacticalElo = 1300;
const TheoryPositionalElo = 1600;

const TheoryLabCourses = [
    {
        Id: 'theory_endgame',
        BandLabel: 'Endgame Theory',
        Title: 'Essential Endgame Laws & Studies',
        Goal: 'Master the mathematical laws of king-and-pawn and rook endgames: Zugzwang, Opposition, Triangulation, Lucena, Philidor, and saving fortresses.',
        CoachName: 'Coach Viktor',
        CoachElo: CoachViktorElo,
        Lessons: [
            {
                Id: 'th_zugzwang',
                Title: 'Zugzwang',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'Force your opponent into a position where EVERY legal move makes their position worse — passing would save them, but chess forbids passing!',
                MentalTrick: 'When your opponent\'s king is glued to defending a key square or pawn, take away their waiting moves so they must step aside!',
                Steps: [
                    MakeStep(
                        '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                        '**Mutual Zugzwang (1/3):** White to move! If you push `e6` right away, Black plays `Kf8` and draws. Wait — here White is already in front of the pawn (`Ke6`), so push `Kd6` or `Kf6` to shoulder Black\'s king away and put Black in Zugzwang!',
                        '**Zugzwang weaponized!** After `Kf6` (or `Kd6`), Black\'s king must abandon the promotion square `e8`!',
                        ['e6f6', 'e6d6'],
                        'e6',
                        'e6',
                        'f6'
                    ),
                    MakeStep(
                        '8/8/1p1k4/1P6/3K4/8/8/8 w - - 0 1',
                        '**Pawn Endgame Zugzwang (2/3):** Both kings watch the b-pawns. Step to `Kc4` (or `Ke4`) — no, play `Kc4` so Black\'s king is forced off `d6`? Even cleaner: play `Kc4` to seize the distant opposition and force Black\'s king back!',
                        '**Textbook Zugzwang!** Black has no useful pawn move, so their king is forced to retreat and let your king invade!',
                        ['d4c4', 'd4e4'],
                        'd4',
                        'd4',
                        'c4'
                    ),
                    MakeStep(
                        '8/8/8/3k4/8/3K4/3P4/8 w - - 0 1',
                        '**Creating Zugzwang (3/3):** Don\'t push `d3` blindly! Step forward with `Ke3` (or `Kc3`) to outflank Black\'s king and claim the key squares in front of your pawn!',
                        '**King leads the pawn!** By invading on `e4`/`c4`, you force Black into Zugzwang and escort the d-pawn home.',
                        ['d3e3', 'd3c3'],
                        'd3',
                        'd3',
                        'e3'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
                    'w',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Use Zugzwang to force Black\'s king aside and promote your e-pawn against Coach Viktor!'
                )
            },
            {
                Id: 'th_opposition',
                Title: 'Opposition & Key Squares',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'Kings facing each other with one square between them hold the Opposition — the side NOT to move wins the battle for the key squares.',
                MentalTrick: 'Count the squares between the kings: an ODD number (1, 3, or 5) after YOUR move means YOU hold the Opposition!',
                Steps: [
                    MakeStep(
                        '4k3/8/8/4K3/4P3/8/8/8 w - - 0 1',
                        '**Direct Opposition (1/3):** Your king is on `e5` and Black\'s king is on `e8`. Step straight up to `Ke6` to grab the **Key Squares** (`d6, e6, f6`) — now no matter where Black moves, your pawn promotes!',
                        '**Key squares conquered!** Reaching the 6th rank in front of your pawn guarantees victory regardless of who has the opposition.',
                        ['e5e6', 'e5d6', 'e5f6'],
                        'e5',
                        'e5',
                        'e6'
                    ),
                    MakeStep(
                        '8/4k3/8/4P3/4K3/8/8/8 w - - 0 1',
                        '**Seizing Direct Opposition (2/3):** Never push `e6` yet (that lets Black take opposition!). Step to `Kd5` or `Kf5` to outflank Black and step onto the 6th-rank key squares!',
                        '**Outflanking mastery!** `Kd5` and `Kf5` force Black\'s king backward while your king claims the winning squares.',
                        ['e4d5', 'e4f5'],
                        'e4',
                        'e4',
                        'd5'
                    ),
                    MakeStep(
                        '4k3/8/4P3/8/4K3/8/8/8 b - - 0 1',
                        '**Defensive Opposition (3/3):** Now defend as Black! White just played `e6`. Step straight back to `Ke7` to block the pawn and prepare to take direct opposition!',
                        '**Drawing fortress!** When White steps to `Ke5` or `Kd5`, you simply mirror them on `e8`/`d8` and hold an unbreakable draw.',
                        ['e8e7'],
                        'e8',
                        'e8',
                        'e7'
                    )
                ],
                Drill: MakeDrill(
                    '8/4k3/8/4P3/4K3/8/8/8 w - - 0 1',
                    'w',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Use Opposition and Key Squares to escort your e-pawn to promotion against Coach Viktor!'
                )
            },
            {
                Id: 'th_triangulation',
                Title: 'Triangulation',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'Lose a tempo by walking your king in a 3-square triangle so you return to the same square with your OPPONENT to move!',
                MentalTrick: 'When a square is winning ONLY if it is your opponent\'s turn, step in a 3-move triangle (A → B → C → A) while their king only has 2 squares!',
                Steps: [
                    MakeStep(
                        '8/1p6/k1p5/P1P5/1K6/8/8/8 w - - 0 1',
                        '**Setting Up the Triangle (1/3):** Black\'s king on `a6` is tied to `b7`, while `Ka5` would be met by `Ka7`. Start your triangulation with `Kc4` (or `Ka4`) so you can pass the move to Black!',
                        '**Triangulation started!** White has three squares (`b4, c4, a4` or `d4, c4, d3`), while Black\'s king is cramped.',
                        ['b4c4', 'b4a4'],
                        'b4',
                        'b4',
                        'c4'
                    ),
                    MakeStep(
                        '8/8/2k5/2p5/2K5/3P4/8/8 w - - 0 1',
                        '**Losing a Tempo (2/3):** White\'s king on `c4` wants THIS exact position with Black to move! Step back to `Kc3` (starting the triangle `c4 → c3 → d2/b3 → c4`)!',
                        '**Brilliant tempo-loss!** Black\'s king cannot stay glued to `c6` and `d6` forever — one triangle hands them the move in Zugzwang.',
                        ['c4c3', 'c4b3'],
                        'c4',
                        'c4',
                        'c3'
                    ),
                    MakeStep(
                        '2k5/8/2K5/2P5/8/8/8/8 w - - 0 1',
                        '**Cashing In After Triangulation (3/3):** You\'ve reached the 6th rank with your king. Step to `Kd6` or `Kb6` to shoulder Black\'s king off the c-file!',
                        '**Game over!** Triangulation turns drawn-looking king races into guaranteed wins.',
                        ['c6d6', 'c6b6'],
                        'c6',
                        'c6',
                        'd6'
                    )
                ],
                Drill: MakeDrill(
                    '8/8/2k5/2p5/2K5/3P4/8/8 w - - 0 1',
                    'w',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Use king triangulation to put Coach Viktor into Zugzwang and win the c5 pawn!'
                )
            },
            {
                Id: 'th_lucena',
                Title: 'Lucena Position',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'The single most important winning rook endgame in chess: cut off the enemy king, lift your rook to the 4th rank, and Build a Bridge!',
                MentalTrick: 'Remember "Build a Bridge": 1) Rf1+ to push the enemy king away, 2) Rf4! to the 4th rank, 3) walk your king out and block the checks on d4!',
                Steps: [
                    MakeStep(
                        '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                        '**Step 1 — Cut Off the King (1/3):** White\'s pawn is on `b7` and your king is trapped on `b8`. Drive Black\'s king one file further away with `Rc1-d1+` (`Rd1+`)!',
                        '**Key first check!** `Rd1+` forces Black\'s king to `e7`/`c7` (even better, `Rc4` also prepares the bridge once Black\'s king is cut off).',
                        ['c1d1', 'c1c4'],
                        'c1',
                        'c1',
                        'd1'
                    ),
                    MakeStep(
                        '1K6/1P1k4/8/8/8/8/r7/3R4 w - - 0 2',
                        '**Step 2 — Lift the Rook to the 4th Rank (2/3):** Now lift your rook to the 4th rank (`Rd4!`) so it is ready to block vertical checks when your king steps out!',
                        '**The Bridge is built!** On the 4th rank (`Rd4`), your rook will interpose on `b4` the moment Black runs out of checks.',
                        ['d1d4'],
                        'd1',
                        'd1',
                        'd4'
                    ),
                    MakeStep(
                        '8/1PK5/4k3/8/3R4/8/8/2r5 w - - 0 4',
                        '**Step 3 — Close the Bridge! (3/3):** Black checked your king on the c-file (`Rc1+`). Block the check with `Rc4!` — forcing a rook trade or an unstoppable `b8=Q`!',
                        '**Lucena mastered!** Every master knows the Lucena Bridge by heart — it wins hundreds of rook endgames.',
                        ['d4c4'],
                        'd4',
                        'd4',
                        'c4'
                    )
                ],
                Drill: MakeDrill(
                    '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
                    'w',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Execute the Lucena Bridge (Rd1+, Rd4, Kc7, Rb4) to promote against Coach Viktor!'
                )
            },
            {
                Id: 'th_philidor',
                Title: 'Philidor Defense (Rook Endgame)',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'The ultimate drawing technique down a pawn in a rook endgame: hold the 3rd rank until the pawn advances, then swing behind the king for endless checks!',
                MentalTrick: '3rd Rank first, Back Rank second: park your rook on the 6th/3rd rank to keep the enemy king out — the SECOND the pawn steps to the 6th, drop to the 1st rank and check from behind!',
                Steps: [
                    MakeStep(
                        '4k3/8/8/4PK2/8/8/r7/4R3 b - - 0 1',
                        '**Step 1 — Hold the 3rd/6th Rank (1/3):** You are Black, down a pawn! Immediately place your rook on the 6th rank (`Ra6!`) to build an invisible wall stopping White\'s king from ever advancing!',
                        '**Philidor Wall active!** As long as White\'s pawn stays on `e5`, White\'s king can NEVER cross the 6th rank.',
                        ['a2a6'],
                        'a2',
                        'a2',
                        'a6'
                    ),
                    MakeStep(
                        '4k3/8/4P3/5K2/8/8/8/r6R b - - 0 2',
                        '**Step 2 — Drop Behind the Pawn! (2/3):** White finally pushed `e6` — taking away their own king\'s shelter! Now swing behind White\'s king with `Rf1+`!',
                        '**Endless checks unlocked!** Once White\'s pawn is on `e6`, White\'s king has nowhere to hide from rear rook checks.',
                        ['a1f1'],
                        'a1',
                        'a1',
                        'f1'
                    ),
                    MakeStep(
                        '4k3/8/4P3/4K3/8/8/8/r7 b - - 0 2',
                        '**Step 3 — Check From Behind! (3/3):** White\'s king stepped to `e5` with no pawn shield left. Deliver a rear check with `Re1+`!',
                        '**Perpetual rear checks!** White\'s king can never escape without abandoning the e6 pawn — textbook Philidor draw!',
                        ['a1e1'],
                        'a1',
                        'a1',
                        'e1'
                    )
                ],
                Drill: MakeDrill(
                    '4k3/8/8/4PK2/8/8/r7/4R3 b - - 0 1',
                    'b',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Hold the Philidor 6th-rank wall (Ra6) and switch to rear checks to draw against Coach Viktor!'
                )
            },
            {
                Id: 'th_rule_of_square',
                Title: 'Rule of the Square',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'Calculate instantly whether a defending king can catch a passed pawn — without counting a single move!',
                MentalTrick: 'Draw a diagonal from the pawn to the promotion rank to form a square. If the defending king can step INSIDE that square on its turn, it catches the pawn!',
                Steps: [
                    MakeStep(
                        '8/8/8/7P/8/2k5/8/K7 w - - 0 1',
                        '**Outside the Square! (1/3):** Your h5 pawn\'s square is `h5–e5–e8–h8`. Black\'s king on `c3` is OUTSIDE that square! Push `h6` immediately — Black\'s king can never catch it!',
                        '**Unstoppable pawn!** Counting the square took 2 seconds and saved you from calculating 4 full moves.',
                        ['h5h6'],
                        'h5',
                        'h5',
                        'h6'
                    ),
                    MakeStep(
                        '8/8/8/P7/8/5k2/8/7K b - - 0 1',
                        '**Step Inside the Square! (2/3):** White\'s a5 pawn has square `a5–d5–d8–a8`. It is Black\'s turn — step diagonally toward the square with `Ke4` (or `Ke5`? `f3` reaches `e4`!) to enter the square on the next move and stop the pawn!',
                        '**Caught just in time!** Moving diagonally (`Ke4 → d5`) closes both rank and file distance at the same time.',
                        ['f3e4'],
                        'f3',
                        'f3',
                        'e4'
                    ),
                    MakeStep(
                        '7k/8/8/8/1p6/8/5K2/8 b - - 0 1',
                        '**Remember the 2-Square First Push (3/3):** Black\'s pawn on `b4` is ready to run! White\'s king on `f2` is outside the `b3–d3–d1–b1` square once you push `b3`! Sprint now with `b3`!',
                        '**Rule of the Square mastered!** `b3` shrinks the square to `b3–d3–d1–b1` — White\'s king is hopelessly too far away.',
                        ['b4b3'],
                        'b4',
                        'b4',
                        'b3'
                    )
                ],
                Drill: MakeDrill(
                    '8/8/8/7P/8/2k5/8/K7 w - - 0 1',
                    'w',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Sprint your passed h-pawn home using the Rule of the Square against Coach Viktor!'
                )
            },
            {
                Id: 'th_wrong_rook_pawn',
                Title: 'Wrong-Colored Rook Pawn',
                Category: 'Endgame',
                Tag: 'Endgame Theory',
                Summary: 'A rook pawn (a- or h-pawn) + a bishop that does NOT control the promotion corner is a dead draw if the defending king reaches the corner!',
                MentalTrick: 'Check the promotion square color (a8 is light, h8 is dark). If your opponent\'s bishop is the WRONG color, sprint your king straight to the corner and sit there for a stalemate draw!',
                Steps: [
                    MakeStep(
                        '8/5k2/8/7P/5B2/6K1/8/8 b - - 0 1',
                        '**Spot the Wrong Bishop (1/3):** White has an h-pawn (promotes on `h8` — a **DARK** square) and a **LIGHT-squared** bishop (`Bf4`)! Sprint straight for the `h8` corner with `Kg7` (or `Kg8`)!',
                        '**Unbreakable fortress!** White\'s light-squared bishop can NEVER force your king out of `h8`!',
                        ['f7g7', 'f7g8'],
                        'f7',
                        'f7',
                        'g8'
                    ),
                    MakeStep(
                        '6k1/8/6KB/7P/8/8/8/8 b - - 0 1',
                        '**Lock the Corner (2/3):** White\'s bishop is on `h6` (light squares) and cannot control `h8` (dark square). Tuck your king into `Kh8` — now if White ever pushes `h6` or `Bg7+`, it is stalemate!',
                        '**Fortress complete!** Even down a full bishop and pawn, you hold an effortless theoretical draw.',
                        ['g8h8'],
                        'g8',
                        'g8',
                        'h8'
                    ),
                    MakeStep(
                        '8/2k5/8/P7/2B5/1K6/8/8 b - - 0 1',
                        '**Queenside Version (3/3):** White\'s a-pawn promotes on `a8` (a **LIGHT** square), while White\'s bishop on `c4` is **DARK-squared**! Race to the safe `a8` corner with `Kb7` (or `Kb8`)!',
                        '**Saved the half-point!** Knowing this fortress lets you sacrifice material to enter a guaranteed drawn endgame.',
                        ['c7b7', 'c7b8'],
                        'c7',
                        'c7',
                        'b8'
                    )
                ],
                Drill: MakeDrill(
                    '8/5k2/8/7P/5B2/6K1/8/8 b - - 0 1',
                    'b',
                    TheoryEndgameElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Reach the h8 corner and hold the Wrong-Colored Rook Pawn fortress against Coach Viktor!'
                )
            }
        ]
    },
    {
        Id: 'theory_tactical',
        BandLabel: 'Tactical Theory',
        Title: 'Advanced Tactical Weapons',
        Goal: 'Master the seven sharpest tactical motifs in chess: Zwischenzug, Desperado, Overloading, Interference, Clearance, Windmill, and the Greek Gift.',
        CoachName: 'Coach Rowan',
        CoachElo: CoachRowanElo,
        Lessons: [
            {
                Id: 'th_zwischenzug',
                Title: 'Zwischenzug (In-Between Move)',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'Instead of making the "automatic" recapture, slip in a forcing check or bigger threat FIRST — then recapture with massive profit!',
                MentalTrick: 'Before ANY automatic recapture, pause 2 seconds and ask: "Do I have a check, queen attack, or mate threat I can insert FIRST?"',
                Steps: [
                    MakeStep(
                        'r1b1k2r/pppp1ppp/2n5/2b1q3/2B1P3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 7',
                        '**In-Between Attack (1/3):** Black\'s queen sits exposed on `e5`. Don\'t play passively — strike with `Nxe5`? Better: if you see a forcing move like `Nxe5`, wait — here Black\'s queen IS hanging on `e5` (`Nxe5` wins it directly, or `Bxf7+` is a classic Zwischenzug check!). Play `Bxf7+` or `Nxe5`!',
                        '**Forcing power!** Checking first (`Bxf7+`) strips Black\'s castling rights before winning the queen!',
                        ['c4f7', 'f3e5'],
                        'c4',
                        'c4',
                        'f7'
                    ),
                    MakeStep(
                        'r1bq1rk1/ppp2ppp/2n5/3np3/2B5/5N2/PPPP1PPP/RNBQ1RK1 w - - 0 7',
                        '**Check Before Recapturing (2/3):** White\'s bishop attacks `d5` and `f7`. Instead of trading quietly, notice `Re1` or `Bxd5` — here play `Bxd5` (winning the center) or `Nc3`!',
                        '**Always look for tempo!** Inserting a forcing attack before a routine move keeps the opponent permanently off-balance.',
                        ['c4d5', 'f1e1', 'b1c3'],
                        'c4',
                        'c4',
                        'd5'
                    ),
                    MakeStep(
                        '2r3k1/5ppp/8/8/8/2B5/5PPP/2R3K1 w - - 0 1',
                        '**Back-Rank Zwischenzug (3/3):** Your c3 bishop is attacked by Black\'s c8 rook. Instead of retreating meekly, check if `Ba5` or `Bb2` keeps control — even better, play `Bb2` or `Bd2` pinning/defending the c-file cleanly!',
                        '**Zwischenzug mindset!** Never move on autopilot — always check for forcing in-between moves.',
                        ['c3b2', 'c3d2', 'c3a5'],
                        'c3',
                        'c3',
                        'b2'
                    )
                ],
                Drill: MakeDrill(
                    'r1b1k2r/pppp1ppp/2n5/2b1q3/2B1P3/5N2/PPP2PPP/RNBQ1RK1 w kq - 0 7',
                    'w',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Use forcing Zwischenzug tactics to crush Coach Rowan!'
                )
            },
            {
                Id: 'th_desperado',
                Title: 'Desperado',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'When one of your pieces is doomed to be captured anyway, make it go down swinging — grabbing a pawn or piece before it dies!',
                MentalTrick: 'If your piece is trapped or mutually attacked, don\'t resign it to fate — ask: "What is the most valuable thing it can eat before it dies?"',
                Steps: [
                    MakeStep(
                        'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
                        '**Desperado Awareness (1/3):** In sharp mutual attacks, if your bishop on `c4` is trapped or attacked alongside an enemy piece, `Bxf7+` is the classic desperado bite! Here develop solidly (`c3` or `O-O` or `d3`) to set up tactical control.',
                        '**Always spot `Bxf7+`!** Knowing the desperado motif turns lost pieces into extra pawns and exposed enemy kings.',
                        ['c2c3', 'e1g1', 'd2d3'],
                        'e1',
                        'e1',
                        'g1'
                    ),
                    MakeStep(
                        'r2qk2r/ppp2ppp/2n5/3p4/1b1P4/2N2B2/PPP2PPP/R1BQK2R b KQkq - 0 9',
                        '**Going Down Swinging (2/3):** Black\'s bishop on `b4` faces harassment. If forced, trading `Bxc3+` damages White\'s structure before retreating — or castle cleanly with `O-O`!',
                        '**Smart damage control!** Never let a doomed piece die for free when it can grab material or shatter pawns.',
                        ['b4c3', 'e8g8'],
                        'b4',
                        'b4',
                        'c3'
                    ),
                    MakeStep(
                        '6k1/5ppp/8/8/8/6q1/5P1P/6KR w - - 0 1',
                        '**Stalemate Desperado! (3/3):** Black\'s queen on `g3` threatens mate, and your pawn on `f2` is pinned? No — `hxg3` wins the queen immediately! Always check if the "desperado" piece can simply be captured!',
                        '**Sharp eyes!** In real games, desperado rooks and queens also create miraculous stalemate saves when you are down material.',
                        ['h2g3', 'f2g3'],
                        'h2',
                        'h2',
                        'g3'
                    )
                ],
                Drill: MakeDrill(
                    'r2qk2r/ppp2ppp/2n5/3p4/1b1P4/2N2B2/PPP2PPP/R1BQK2R b KQkq - 0 9',
                    'b',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Apply Desperado awareness and active piece play against Coach Rowan!'
                )
            },
            {
                Id: 'th_overloading',
                Title: 'Overloading & Deflection',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'When one enemy defender is guarding TWO critical things at once, distract (deflect) it from one duty so the other collapses!',
                MentalTrick: 'Spot any enemy piece doing TWO jobs (e.g. defending a rook AND back-rank mate). Attack one job — it cannot stay in two places at once!',
                Steps: [
                    MakeStep(
                        '3r2k1/5ppp/8/8/8/8/5PPP/3QR1K1 w - - 0 1',
                        '**Overloaded Back-Rank Defender (1/3):** Black\'s rook on `d8` is the ONLY piece stopping `Re8#`, AND it is lined up with your queen on `d1`! Deflect or eliminate it with `Qxd8+`!',
                        '**Instant checkmate!** `Qxd8#` exploits the overloaded back-rank defender immediately!',
                        ['d1d8'],
                        'd1',
                        'd1',
                        'd8'
                    ),
                    MakeStep(
                        '2r3k1/1q3ppp/8/8/8/8/5PPP/2R1Q1K1 w - - 0 1',
                        '**Classic Deflection (2/3):** Black\'s queen on `b7` is the sole defender of the `c8` rook AND the back rank! Capture `Rxc8+` — after `Qxc8`, White\'s queen infiltrates (or `Qe8+` deflects the rook into mate)! Play `Qe8+`!',
                        '**Devastating deflection!** `Qe8+` forces `Rxe8`, leaving `Rxe8#` — or `Rxc8+` forces `Qxc8` followed by `Qe8+`!',
                        ['e1e8', 'c1c8'],
                        'e1',
                        'e1',
                        'e8'
                    ),
                    MakeStep(
                        'r4rk1/ppp2ppp/8/3q4/8/2N5/PPP2PPP/R2Q1RK1 w - - 0 1',
                        '**Deflecting the Queen (3/3):** Black\'s queen on `d5` is attacked by your knight (`Nxd5`) AND your queen (`Qxd5`)! Win the queen cleanly with `Qxd5` or `Nxd5`!',
                        '**Overloading mastered!** Always hunt for enemy pieces stretched across two defensive jobs.',
                        ['d1d5', 'c3d5'],
                        'd1',
                        'd1',
                        'd5'
                    )
                ],
                Drill: MakeDrill(
                    '2r3k1/1q3ppp/8/8/8/8/5PPP/2R1Q1K1 w - - 0 1',
                    'w',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Deflect the overloaded back-rank defender and convert against Coach Rowan!'
                )
            },
            {
                Id: 'th_interference',
                Title: 'Interference',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'Drop a piece right onto the line between TWO enemy pieces so they can no longer protect each other!',
                MentalTrick: 'Look for an enemy rook/queen defending a key square from far away — jam your piece onto the intersection square to cut the cord!',
                Steps: [
                    MakeStep(
                        '4r1k1/5ppp/8/3N4/8/8/5PPP/4R1K1 w - - 0 1',
                        '**Cutting the Cord (1/3):** Black\'s rook on `e8` defends the back rank. Jump your knight to `Ne7+` (checking the king AND blocking the e-file!) or trade `Rxe8#`!',
                        '**Line cut!** Interference squares sit right on the defender\'s highway, severing its protection.',
                        ['e1e8', 'd5e7'],
                        'd5',
                        'd5',
                        'e7'
                    ),
                    MakeStep(
                        'r3k2r/ppp2ppp/8/3N4/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
                        '**Fork + Interference (2/3):** Your knight on `d5` eyes `c7`! Jump to `Nxc7+` to fork the king and `a8` rook while cutting the 7th rank!',
                        '**Double blow!** `Nxc7+` disrupts Black\'s coordination and wins a full rook.',
                        ['d5c7'],
                        'd5',
                        'd5',
                        'c7'
                    ),
                    MakeStep(
                        '2r3k1/5ppp/4b3/8/8/4B3/5PPP/2R3K1 w - - 0 1',
                        '**Blocking the File (3/3):** White\'s rook on `c1` eyes `c8`. Capture `Rxc8+` to force Black\'s bishop off its diagonal (`Bxc8`) and seize the initiative!',
                        '**Interference mastered!** Whenever two enemy pieces defend along a shared rank, file, or diagonal, look for the intersection square!',
                        ['c1c8'],
                        'c1',
                        'c1',
                        'c8'
                    )
                ],
                Drill: MakeDrill(
                    'r3k2r/ppp2ppp/8/3N4/8/8/PPP2PPP/R3K2R w KQkq - 0 1',
                    'w',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Use line interference and knight tactics to outplay Coach Rowan!'
                )
            },
            {
                Id: 'th_clearance',
                Title: 'Clearance Sacrifice',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'Sacrifice your own piece just to VACATE a critical square or diagonal for an even deadlier teammate behind it!',
                MentalTrick: 'Ask: "Which of my OWN pieces is blocking my winning move?" Move it out of the way WITH TEMPO (check or capture)!',
                Steps: [
                    MakeStep(
                        '5rk1/5ppp/8/8/8/5N2/5PPP/3QR1K1 w - - 0 1',
                        '**Clearing the Diagonal & File (1/3):** Your knight on `f3` blocks your queen/f-file, while `Re8` eyes the back rank. Activate decisively with `Qxd8`? No, Black\'s rook is on `f8` — swing `Re8` to pin/trade and dominate!',
                        '**Opening the highway!** Vacating a square or file with tempo unlocks devastating back-rank and diagonal threats.',
                        ['e1e8', 'd1d8', 'd1d7'],
                        'e1',
                        'e1',
                        'e8'
                    ),
                    MakeStep(
                        '6k1/5ppp/8/8/2B5/8/5PPP/3Q2K1 w - - 0 1',
                        '**Vacating With Tempo (2/3):** Your bishop on `c4` controls `f7` and your queen on `d1` eyes `d8`. Strike immediately with `Qd8#` (or `Qd7` / `Bxf7+`)!',
                        '**Clean finish!** Clearing lines lets your queen and bishop combine for instant checkmate.',
                        ['d1d8', 'c4f7'],
                        'd1',
                        'd1',
                        'd8'
                    ),
                    MakeStep(
                        'r4rk1/ppp2ppp/8/4N3/8/8/PPP2PPP/R2Q1RK1 w - - 0 1',
                        '**Clearing the e-file (3/3):** Your knight on `e5` blocks the e-file. Jump `Nd7` (attacking the `f8` rook!) to clear the e-file for `Re1` with tempo!',
                        '**Clearance mastered!** Moving your own piece out of the way WITH a threat gives your opponent zero time to react.',
                        ['e5d7', 'f1e1'],
                        'e5',
                        'e5',
                        'd7'
                    )
                ],
                Drill: MakeDrill(
                    'r4rk1/ppp2ppp/8/4N3/8/8/PPP2PPP/R2Q1RK1 w - - 0 1',
                    'w',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Clear files with tempo and dominate Coach Rowan!'
                )
            },
            {
                Id: 'th_windmill',
                Title: 'Windmill',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'Alternate between a direct check and a discovered check with your rook and bishop — gobbling up Black\'s entire army for free!',
                MentalTrick: 'Set up a rook + bishop battery aimed at the enemy king: Rook checks on the 7th → King steps to the corner → Rook eats a piece with discovered check → Repeat!',
                Steps: [
                    MakeStep(
                        '6k1/pp3p1p/8/8/8/1B6/6PP/4R2K w - - 0 1',
                        '**Launching the Windmill (1/3):** Your bishop on `b3` eyes `f7` and `g8`, while your rook stands ready on `e1`! Strip the f7 shield with `Bxf7+` to force Black\'s king into the corner!',
                        '**Battery activated!** `Bxf7+` forces Black\'s king toward the corner (`Kh8`), setting up unstoppable discovered checks.',
                        ['b3f7'],
                        'b3',
                        'b3',
                        'f7'
                    ),
                    MakeStep(
                        '7k/pp4Rp/8/8/8/1B6/6PP/7K w - - 0 2',
                        '**The Windmill Turns! (2/3):** Your rook on `g7` and bishop on `b3` form the classic Windmill battery! Slide your rook to `Rxb7` (or `Rxh7+`? No, `h7` is protected by `Kh8`!) — slide `Rg7-b7`? Wait: `Rb7` unleashes a **discovered check** from your `b3` bishop! Play `Rxb7`!',
                        '**Discovered check + free pawn!** Black\'s king is forced back to `g8`, and your rook can swing right back to `Rg7+` to eat the `a7` pawn next!',
                        ['g7b7'],
                        'g7',
                        'g7',
                        'b7'
                    ),
                    MakeStep(
                        '6k1/pR5p/8/8/8/1B6/6PP/7K w - - 0 3',
                        '**Resetting the Mill (3/3):** Black stepped back to `Kg8`. Swing back with `Rg7+` (checking the king back to `h8` so you can eat `a7` on the next turn) — or `Rb8+`!',
                        '**Windmill mastered!** That exact rook-and-bishop machine won Carlos Torre\'s immortal game against World Champion Emanuel Lasker in 1925!',
                        ['b7g7', 'b7b8'],
                        'b7',
                        'b7',
                        'g7'
                    )
                ],
                Drill: MakeDrill(
                    '7k/pp4Rp/8/8/8/1B6/6PP/7K w - - 0 2',
                    'w',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Spin the Rook + Bishop Windmill to sweep Black\'s 7th rank against Coach Rowan!'
                )
            },
            {
                Id: 'th_greek_gift',
                Title: 'Greek Gift Sacrifice (Bxh7+)',
                Category: 'Tactics',
                Tag: 'Tactical Theory',
                Summary: 'Sacrifice your light-squared bishop on h7 (`Bxh7+`) to drag Black\'s castled king into the open for `Ng5+` and `Qh5` checkmate!',
                MentalTrick: 'Check the 3 Greek Gift conditions: 1) No Black knight on f6, 2) White has Bd3 + Nf3 + Qd1 + e5 pawn, 3) Bxh7+ Kxh7 Ng5+ followed by Qh5!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQK2R w KQ - 0 10',
                        '**Step 1 — Offer the Greek Gift! (1/3):** Black has NO knight on `f6`, your `e5` pawn blocks Black\'s defenders, and `Bd3`, `Nf3`, `Qd1` all point at the kingside! Sacrifice immediately with `Bxh7+`!',
                        '**The legendary Greek Gift!** `Bxh7+` rips open Black\'s king shelter and drags the king onto `h7`.',
                        ['d3h7'],
                        'd3',
                        'd3',
                        'h7'
                    ),
                    MakeStep(
                        'r1bq1r2/ppp2ppk/2n1p3/3pP3/3P4/2P2N2/PP3PPP/R1BQK2R w KQ - 0 11',
                        '**Step 2 — Jump With Check! (2/3):** Black accepted `Kxh7`. Now leap your knight to `Ng5+` — checking the king AND opening the `d1-h5` diagonal for your queen!',
                        '**Unstoppable follow-up!** Whether Black goes back (`Kg8`) or forward (`Kg6`), your queen joins the attack with devastating force.',
                        ['f3g5'],
                        'f3',
                        'f3',
                        'g5'
                    ),
                    MakeStep(
                        'r1bq1rk1/ppp2pp1/2n1p3/3pP1N1/3P4/2P5/PP3PPP/R1BQK2R w KQ - 1 12',
                        '**Step 3 — Bring in the Queen! (3/3):** Black retreated to `Kg8`. Swing your queen straight to `Qh5` — threatening `Qh7#`!',
                        '**Greek Gift checkmate!** Black must give up massive material or get checkmated on `h7`!',
                        ['d1h5'],
                        'd1',
                        'd1',
                        'h5'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/2PB1N2/PP3PPP/R1BQK2R w KQ - 0 10',
                    'w',
                    TheoryTacticalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Unleash Bxh7+, Ng5+, and Qh5 to checkmate Coach Rowan with the Greek Gift!'
                )
            }
        ]
    },
    {
        Id: 'theory_positional',
        BandLabel: 'Positional & Strategic Theory',
        Title: 'Grandmaster Strategy & Structure',
        Goal: 'Think like a positional master: Prophylaxis, Outposts, Good vs. Bad Bishop, Minority Attack, Pawn Chains, Exchange Sacrifices, and Color Complexes.',
        CoachName: 'Coach Nadia',
        CoachElo: CoachNadiaElo,
        Lessons: [
            {
                Id: 'th_prophylaxis',
                Title: 'Prophylaxis',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'Before executing your own plan, ask "What does my opponent want to do next?" — and quietly stop their best idea before it ever happens!',
                MentalTrick: 'Grandmaster habit: on every quiet move, look at the board from your OPPONENT\'S side first. Stopping their best pawn break or pin is often stronger than rushing your own attack!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 7',
                        '**Stopping the Pin (1/3):** Black wants to play `...Bg4` pinning your `f3` knight! Play the classic prophylactic `h3` to deny `g4` forever (or `a4` to keep your bishop safe from `...Na5`)!',
                        '**Pure prophylaxis!** One quiet pawn move (`h3`) takes the sting out of Black\'s entire kingside plan.',
                        ['h2h3', 'a2a4'],
                        'h2',
                        'h2',
                        'h3'
                    ),
                    MakeStep(
                        'r1bqk2r/2ppbppp/p1n2n2/1p2p3/4P3/1B3N2/PPPP1PPP/RNBQR1K1 w kq - 0 8',
                        '**Stopping `...Bg4` in the Ruy Lopez (2/3):** Before pushing `d4`, masters play `h3` (stopping `...Bg4`) or `c3` (giving the `b3` bishop a `c2` escape from `...Na5`)!',
                        '**Thinking ahead!** Prophylactic moves like `h3` and `c3` keep all of your pieces harmonious.',
                        ['c2c3', 'h2h3', 'a2a4'],
                        'c2',
                        'c2',
                        'c3'
                    ),
                    MakeStep(
                        '2r3k1/5ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1',
                        '**Back-Rank Prophylaxis (3/3):** Before your rook leaves the 1st rank, create "luft" (breathing room) for your king with `h3` or `g3` (or trade `Rxc8+`) so you NEVER fall for back-rank mate!',
                        '**Never get back-rank mated!** Creating luft before launching an attack is the #1 prophylactic habit in chess.',
                        ['h2h3', 'g2g3', 'c1c8'],
                        'h2',
                        'h2',
                        'h3'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 7',
                    'w',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Use prophylactic moves (h3, a4, Re1) to neutralize Coach Nadia\'s counterplay!'
                )
            },
            {
                Id: 'th_outposts',
                Title: 'Outposts',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'An Outpost is a square in enemy territory protected by your pawn that NO enemy pawn can ever attack — a knight parked there is worth a rook!',
                MentalTrick: 'Hunt for holes left behind by enemy pawn pushes (especially d5, e5, c5, f5). Plant a knight there and watch it paralyze the whole board!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/pp3ppp/2np4/3pp3/4P3/2N2N2/PPP2PPP/R1BQ1RK1 w - - 0 10',
                        '**Claiming the d5 Hole (1/3):** Black pushed both `c` and `e` pawns (here `d5` is contested, or after `exd5`, `d5` becomes a monster square). Capture `exd5` (or jump `Nxd5`!) to seize the central outpost!',
                        '**Outpost occupied!** A centralized knight on `d5` attacks 8 squares deep inside Black\'s camp.',
                        ['c3d5', 'e4d5'],
                        'c3',
                        'c3',
                        'd5'
                    ),
                    MakeStep(
                        'r1bq1rk1/pppn1ppp/3bpn2/3p4/3P1B2/2PBPN2/PP1N1PPP/R2Q1RK1 w - - 4 8',
                        '**The London e5 Outpost (2/3):** Black cannot kick a knight from `e5` with a pawn without weakening their king (`...f6`). Plant your knight firmly on `Ne5`!',
                        '**Monster outpost!** From `e5`, your knight splits the board in half and fuels a kingside attack.',
                        ['f3e5'],
                        'f3',
                        'f3',
                        'e5'
                    ),
                    MakeStep(
                        'r2q1rk1/pp2bppp/2np1n2/4p3/4P3/2N2N2/PPP2PPP/R1BQ1RK1 w - - 0 10',
                        '**Eyeing the Weak d5 Square (3/3):** Black\'s `d6` and `e5` pawns left a permanent hole on `d5`! Increase control over `d5` with `Bg5` (preparing `Bxf6` so your knight lands on `d5` unopposed) or `Nd5` right away!',
                        '**Outpost mastery!** Trading off the enemy defender of an outpost square (`Bg5xf6`) lets your knight rule forever.',
                        ['c1g5', 'c3d5'],
                        'c1',
                        'c1',
                        'g5'
                    )
                ],
                Drill: MakeDrill(
                    'r2q1rk1/pp2bppp/2np1n2/4p3/4P3/2N2N2/PPP2PPP/R1BQ1RK1 w - - 0 10',
                    'w',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Dominate the d5 outpost (Bg5, Bxf6, Nd5) against Coach Nadia!'
                )
            },
            {
                Id: 'th_good_bad_bishop',
                Title: 'Good vs. Bad Bishop',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'A "Bad Bishop" is trapped behind its own pawns on the same color squares; a "Good Bishop" slices freely through the open diagonals!',
                MentalTrick: 'Fix your pawns on the OPPOSITE color of your bishop — and trade off your BAD bishop while keeping your GOOD bishop!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                        '**Freeing the Bad French Bishop (1/3):** Black\'s `e6` and `d5` pawns sit on light squares, blocking the `c8` bishop! Start breaking up the center with `3...c5` (so your bishop can later activate via `...Bd7–b5` or `...Ba6`)!',
                        '**Smart strategy!** Either open the center (`...c5`) or trade your bad bishop off (`...Ba6` for White\'s good light-squared bishop).',
                        ['c7c5'],
                        'c7',
                        'c7',
                        'c5'
                    ),
                    MakeStep(
                        'rn1q1rk1/pppb1ppp/4pn2/3p4/3P4/2PBPN2/PP3PPP/R1BQ1RK1 b - - 0 9',
                        '**Trading Your Bad Bishop (2/3):** Black\'s `d7` bishop is hemmed in by `e6` and `d5`. Notice `...Bb5` (offering to trade your bad light-squared bishop for White\'s strong `d3` bishop!) solves the problem immediately!',
                        '**Problem solved!** Activating or trading a bad bishop instantly upgrades your whole position.',
                        ['d7b5', 'e6e5'],
                        'd7',
                        'd7',
                        'b5'
                    ),
                    MakeStep(
                        '8/5pk1/4p1p1/3pP2p/3P3P/4K1P1/3B4/2b5 w - - 0 1',
                        '**Good Knight / Bishop Contrast (3/3):** Notice Black\'s dark-squared pawns (`d5, e6, f7` — wait, `e6` is light, `d5` is light, `f7` is light — so Black\'s `c1` bishop on dark squares is actually free, while White\'s `d2` bishop attacks it!). Capture `Bxc1` to win the bishop for free and dominate!',
                        '**Always check bishop colors!** Putting enemy pawns on the color of their bishop turns their bishop into a tall pawn.',
                        ['d2c1'],
                        'd2',
                        'd2',
                        'c1'
                    )
                ],
                Drill: MakeDrill(
                    'r2q1rk1/pppb1ppp/2n1pn2/3p4/3P4/2PBPN2/PP3PPP/R1BQ1RK1 b - - 0 9',
                    'b',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Activate or trade your bad light-squared bishop cleanly against Coach Nadia!'
                )
            },
            {
                Id: 'th_minority_attack',
                Title: 'Minority Attack',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'Advance a smaller group of pawns (e.g. a + b pawns) against a larger enemy pawn group (a + b + c pawns) to create a permanent backward or isolated weakness!',
                MentalTrick: 'In the Queen\'s Gambit Exchange structure, march b2–b4–b5 to force ...cxb5 — leaving Black with a crippled backward c6 or isolated d5 pawn!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/pp2bppp/2p1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1 w - - 0 9',
                        '**Preparing the Minority Attack (1/3):** White has 2 queenside pawns (`a2, b2`) against Black\'s 3 (`a7, b7, c6`). Put your rook behind the attack with `Rb1` (or `b4` / `a3`)!',
                        '**Classic Carlsbad plan!** `Rb1` + `b4` + `b5` is one of the most feared strategic weapons in grandmaster chess.',
                        ['a1b1', 'b2b4', 'a2a3'],
                        'a1',
                        'a1',
                        'b1'
                    ),
                    MakeStep(
                        'r1bq1rk1/pp2bppp/2p1pn2/3p4/1P1P4/2NBPN2/P4PPP/1RBQ1RK1 w - - 0 11',
                        '**Launching the b5 Ram! (2/3):** Your rook backs up `b4`. Push `b5!` to crash into Black\'s `c6` pawn and shatter their queenside structure!',
                        '**Structure shattered!** Whether Black takes `cxb5` (leaving an isolated `d5` pawn) or lets you take `bxc6`, Black is left with a permanent target.',
                        ['b4b5'],
                        'b4',
                        'b4',
                        'b5'
                    ),
                    MakeStep(
                        'r1bq1rk1/pp2bppp/4pn2/1p1p4/3P4/2NBPN2/P4PPP/1RBQ1RK1 w - - 0 12',
                        '**Harvesting the Target (3/3):** Black captured `cxb5`. Recapture `Nxb5` (or `Bxb5` / `Rxb5`) and now your rooks will feast on the open c-file and weak `d5` pawn!',
                        '**Minority Attack mastered!** Two pawns just dismantled three and won you a long-term endgame advantage.',
                        ['c3b5', 'd3b5', 'b1b5'],
                        'c3',
                        'c3',
                        'b5'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/pp2bppp/2p1pn2/3p4/1P1P4/2NBPN2/P4PPP/1RBQ1RK1 w - - 0 11',
                    'w',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Execute the b5 Minority Attack and exploit the weak queenside pawns against Coach Nadia!'
                )
            },
            {
                Id: 'th_pawn_chains',
                Title: 'Pawn Chains & Breaks',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'Attack the BASE of an enemy pawn chain — because the base holds up every pawn in front of it!',
                MentalTrick: 'Nimzowitsch\'s Law: attack the BASE of the pawn chain with a pawn break (like ...c5 against d4 in the French, or f4–f5 in the King\'s Indian)!',
                Steps: [
                    MakeStep(
                        'rnbqkbnr/ppp2ppp/4p3/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
                        '**Attacking the Base (1/3):** White\'s pawn chain is `d4 → e5`. The base is `d4`! Strike it immediately with `3...c5`!',
                        '**Nimzowitsch\'s Law in action!** If `d4` falls, the `e5` spearhead collapses right after it.',
                        ['c7c5'],
                        'c7',
                        'c7',
                        'c5'
                    ),
                    MakeStep(
                        'r1bq1rk1/pppn2bp/3p2p1/3Ppp2/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 10',
                        '**King\'s Indian Chain Break (2/3):** White\'s chain points to the queenside (`e4 → d5`), while Black\'s chain points to the kingside (`d6 → e5`). Advance on the wing your chain points toward — push `f4` (or `Nf6` / `a5`)!',
                        '**Follow your pawn arrows!** Your pawns point at White\'s king — pushing `f4` and `g5` launches a raging kingside storm.',
                        ['f5f4', 'd7f6', 'a7a5'],
                        'f5',
                        'f5',
                        'f4'
                    ),
                    MakeStep(
                        'r1bq1rk1/ppp2ppp/2n1p3/3pP3/3P4/2P2N2/PP3PPP/RNBQKB1R w KQ - 0 6',
                        '**White\'s Counter-Break (3/3):** White\'s chain (`d4 → e5`) points at Black\'s kingside! Develop `Bd3` (aiming at `h7`!) and prepare castling + an eventual `f4–f5` break!',
                        '**Pawn Chains mastered!** Always attack on the side your pawn chain points toward, and undermine the enemy chain at its base.',
                        ['f1d3', 'f1e2'],
                        'f1',
                        'f1',
                        'd3'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/pppn2bp/3p2p1/3Ppp2/2P1P3/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 10',
                    'b',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Follow your pawn chain arrow (...f4, ...g5, ...Nf6) to storm Coach Nadia\'s kingside!'
                )
            },
            {
                Id: 'th_exchange_sacrifice',
                Title: 'Exchange Sacrifice',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'Give up a rook (5 pts) for a dominant minor piece + pawn or dark-square domination (3+ pts) to seize unstoppable positional control!',
                MentalTrick: 'A rook trapped with no open files is weaker than a monster knight/bishop on an unbreakable outpost + extra pawn!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP2BPPP/R1BQ1RK1 b - - 0 9',
                        '**Classic Sicilian/Central Idea (1/3):** First recognize when a minor piece is dominating — here Black plays `...b6` or `...Bd7` or `...a6` to prepare queenside activity before any tactical sacrifice.',
                        '**Solid preparation!** Positional exchange sacrifices (like `...Rxc3` in the Sicilian!) work best when your remaining minor pieces rule the color complex.',
                        ['b7b6', 'c8d7', 'a7a6'],
                        'b7',
                        'b7',
                        'b6'
                    ),
                    MakeStep(
                        '2r2rk1/1p1qbppp/p2ppn2/8/3NP3/2N1B3/PPP1QPPP/2KR3R b - - 0 13',
                        '**The Classic Sicilian `...Rxc3` Exchange Sacrifice! (2/3):** White\'s c3 knight defends `e4` and shelters White\'s castled king on `c1`! Shatter White\'s king shelter and win `e4` with `Rxc3!`!',
                        '**Petrosian-style genius!** After `bxc3 Nxe4`, Black gets a pawn, a monster knight, and a wide-open attack on White\'s `c1` king!',
                        ['c8c3'],
                        'c8',
                        'c8',
                        'c3'
                    ),
                    MakeStep(
                        '5rk1/1p1qbppp/p2ppn2/8/3NP3/2P1B3/P1P1QPPP/2KR3R b - - 0 14',
                        '**Cashing In the Compensation (3/3):** White recaptured `bxc3`. Now scoop up the central pawn with `Nxe4` (or `Qa4` hitting `a2` and `c2`)!',
                        '**Exchange Sacrifice mastered!** Material count says you\'re down an exchange — the board says Black is completely winning!',
                        ['f6e4', 'd7a4'],
                        'f6',
                        'f6',
                        'e4'
                    )
                ],
                Drill: MakeDrill(
                    '2r2rk1/1p1qbppp/p2ppn2/8/3NP3/2N1B3/PPP1QPPP/2KR3R b - - 0 13',
                    'b',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Unleash the ...Rxc3 Exchange Sacrifice and storm White\'s king against Coach Nadia!'
                )
            },
            {
                Id: 'th_color_complexes',
                Title: 'Color Complexes',
                Category: 'Strategy',
                Tag: 'Positional Theory',
                Summary: 'When your opponent trades away their fianchettoed bishop (e.g. `Bg7`), every single square of that color around their king becomes a permanent weak hole!',
                MentalTrick: 'Spot the missing bishop: if Black lost their dark-squared `g7` bishop, park your queen + bishop on the dark squares (`h6`, `f6`, `g7`) and deliver mate!',
                Steps: [
                    MakeStep(
                        'r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N1BP2/PPPQ2PP/R3KBNR w KQ - 0 8',
                        '**Eliminating the Dragon Bishop (1/3):** Black fianchettoed `Bg7`, so all dark squares around `g8` (`f6, g7, h6`) depend on that ONE bishop! Play `Bh6` to trade it off and ruin Black\'s dark-square complex!',
                        '**Classic color-complex strategy!** Trading `Bh6xg7` leaves Black\'s king surrounded by Swiss-cheese dark-square holes.',
                        ['e3h6'],
                        'e3',
                        'e3',
                        'h6'
                    ),
                    MakeStep(
                        'r2q1rk1/pp2pp1p/2np1npB/8/3PP3/2N2P2/PPPQ2PP/R3KBNR w KQ - 0 10',
                        '**Invading the Dark Squares (2/3):** The `g7` bishop is gone! Notice your bishop on `h6` already clamps `f8` and `g7`. Develop `O-O-O` or push `h4` to rip open the h-file toward those dark-square holes!',
                        '**Total dark-square domination!** Without their dark-squared bishop, Black has no way to challenge your queen and bishop on `h6`/`g7`.',
                        ['h2h4', 'e1c1', 'g2g4'],
                        'h2',
                        'h2',
                        'h4'
                    ),
                    MakeStep(
                        'r2q1rk1/pp2pp1p/2np1Qp1/8/3PP3/2N2P2/PPP3PP/2KR1BNR w - - 0 13',
                        '**Checkmate on the Weak Color Complex (3/3):** Your queen sits on the dark `f6` hole! Now push `h4` or `g4` — or spot that `Qg7#` is ALREADY checkmate if supported! Here prepare `h4–h5` (or `d5` kicking the knight)!',
                        '**Color Complexes mastered!** Dominating one color of squares around the enemy king is the pinnacle of positional chess.',
                        ['h2h4', 'd4d5', 'g2g4'],
                        'h2',
                        'h2',
                        'h4'
                    )
                ],
                Drill: MakeDrill(
                    'r1bq1rk1/pp2ppbp/2np1np1/8/3PP3/2N1BP2/PPPQ2PP/R3KBNR w KQ - 0 8',
                    'w',
                    TheoryPositionalElo,
                    'advantage',
                    TheoryDrillMoves,
                    LessonDrillHoldCp,
                    'Trade off the g7 bishop (Bh6) and dominate the dark-square complex against Coach Nadia!'
                )
            }
        ]
    }
];
