// Animates a looping miniature chess game on the Index.html hero board using Valex Chess SVG pieces.
(function InitValexHomeBoardAnim() {
    const BoardSize = 8;
    const Zero = 0;
    const One = 1;
    const StepDelayMs = 1150;
    const EndPauseMs = 2350;

    // Classic Opera Game (Morphy vs Duke of Brunswick & Count Isouard, 1858) move sequence.
    const OperaMoves = [
        { From: [6, 4], To: [4, 4] },
        { From: [1, 4], To: [3, 4] },
        { From: [7, 6], To: [5, 5] },
        { From: [1, 3], To: [2, 3] },
        { From: [6, 3], To: [4, 3] },
        { From: [0, 2], To: [4, 6] },
        { From: [4, 3], To: [3, 4] },
        { From: [4, 6], To: [5, 5] },
        { From: [7, 3], To: [5, 5] },
        { From: [2, 3], To: [3, 4] },
        { From: [7, 5], To: [4, 2] },
        { From: [0, 6], To: [2, 5] },
        { From: [5, 5], To: [5, 1] },
        { From: [0, 3], To: [1, 4] },
        { From: [7, 1], To: [5, 2] },
        { From: [1, 2], To: [2, 2] },
        { From: [7, 2], To: [3, 6] },
        { From: [1, 1], To: [3, 1] },
        { From: [5, 2], To: [3, 1] },
        { From: [2, 2], To: [3, 1] },
        { From: [4, 2], To: [3, 1] },
        { From: [0, 1], To: [1, 3] },
        { From: [7, 4], To: [7, 2], ExtraFrom: [7, 0], ExtraTo: [7, 3] },
        { From: [0, 0], To: [0, 3] },
        { From: [7, 3], To: [1, 3] },
        { From: [0, 3], To: [1, 3] },
        { From: [7, 7], To: [7, 3] },
        { From: [1, 4], To: [2, 4] },
        { From: [3, 1], To: [1, 3] },
        { From: [2, 5], To: [1, 3] },
        { From: [5, 1], To: [0, 1] },
        { From: [1, 3], To: [0, 1] },
        { From: [7, 3], To: [0, 3] }
    ];

    const PieceFiles = {
        P: 'Assets/ChessFigures/ChessPawnWhite.svg',
        N: 'Assets/ChessFigures/ChessKnightWhite.svg',
        B: 'Assets/ChessFigures/ChessBishopWhite.svg',
        R: 'Assets/ChessFigures/ChessRookWhite.svg',
        Q: 'Assets/ChessFigures/ChessQueenWhite.svg',
        K: 'Assets/ChessFigures/ChessKingWhite.svg',
        p: 'Assets/ChessFigures/ChessPawnBlack.svg',
        n: 'Assets/ChessFigures/ChessKnightBlack.svg',
        b: 'Assets/ChessFigures/ChessBishopBlack.svg',
        r: 'Assets/ChessFigures/ChessRookBlack.svg',
        q: 'Assets/ChessFigures/ChessQueenBlack.svg',
        k: 'Assets/ChessFigures/ChessKingBlack.svg'
    };

    const StartRows = [
        'rnbqkbnr',
        'pppppppp',
        '........',
        '........',
        '........',
        '........',
        'PPPPPPPP',
        'RNBQKBNR'
    ];

    // Builds the initial 8x8 piece map and renders squares + animated piece overlays.
    function MountHeroBoard() {
        const Host = document.getElementById('HomeHeroBoard');
        if (!Host) {
            return;
        }
        Host.innerHTML = '';

        const Grid = document.createElement('div');
        Grid.className = 'HeroBoardGrid';
        const Squares = [];
        for (let Row = Zero; Row < BoardSize; Row += One) {
            const RowArr = [];
            for (let Col = Zero; Col < BoardSize; Col += One) {
                const Sq = document.createElement('div');
                const IsLight = ((Row + Col) % 2) === Zero;
                Sq.className = IsLight ? 'HeroBoardSq HeroSqLight' : 'HeroBoardSq HeroSqDark';
                Grid.appendChild(Sq);
                RowArr.push(Sq);
            }
            Squares.push(RowArr);
        }

        const PieceLayer = document.createElement('div');
        PieceLayer.className = 'HeroPieceLayer';
        Host.appendChild(Grid);
        Host.appendChild(PieceLayer);

        let BoardState = [];
        let MoveIndex = Zero;
        let TimerId = null;

        // Clears any highlighted last-move squares.
        function ClearHighlights() {
            for (let Row = Zero; Row < BoardSize; Row += One) {
                for (let Col = Zero; Col < BoardSize; Col += One) {
                    Squares[Row][Col].classList.remove('HeroSqLast');
                }
            }
        }

        // Positions a piece image element at a given (Row, Col) square using CSS transforms.
        function PlacePieceEl(El, Row, Col) {
            El.style.transform = `translate(${Col * 100}%, ${Row * 100}%)`;
        }

        // Resets all 32 pieces back to the standard chess starting position.
        function ResetBoard() {
            ClearHighlights();
            PieceLayer.innerHTML = '';
            BoardState = [];
            for (let Row = Zero; Row < BoardSize; Row += One) {
                const Line = [];
                for (let Col = Zero; Col < BoardSize; Col += One) {
                    const Code = StartRows[Row][Col];
                    if (Code !== '.' && PieceFiles[Code]) {
                        const Img = document.createElement('img');
                        Img.className = 'HeroBoardPiece';
                        Img.src = PieceFiles[Code];
                        Img.alt = '';
                        Img.draggable = false;
                        PlacePieceEl(Img, Row, Col);
                        PieceLayer.appendChild(Img);
                        Line.push(Img);
                    } else {
                        Line.push(null);
                    }
                }
                BoardState.push(Line);
            }
            MoveIndex = Zero;
        }

        // Executes one move with smooth glide and capture fade-out, then schedules the next step.
        function StepNextMove() {
            if (MoveIndex >= OperaMoves.length) {
                TimerId = setTimeout(() => {
                    ResetBoard();
                    TimerId = setTimeout(StepNextMove, StepDelayMs);
                }, EndPauseMs);
                return;
            }
            const Step = OperaMoves[MoveIndex];
            MoveIndex += One;

            const FromRow = Step.From[Zero];
            const FromCol = Step.From[One];
            const ToRow = Step.To[Zero];
            const ToCol = Step.To[One];
            const Mover = BoardState[FromRow][FromCol];
            const Victim = BoardState[ToRow][ToCol];

            if (Victim) {
                Victim.classList.add('HeroPieceCaptured');
                setTimeout(() => {
                    if (Victim.parentNode) {
                        Victim.parentNode.removeChild(Victim);
                    }
                }, 350);
            }
            if (Mover) {
                BoardState[FromRow][FromCol] = null;
                BoardState[ToRow][ToCol] = Mover;
                PlacePieceEl(Mover, ToRow, ToCol);
            }
            if (Step.ExtraFrom && Step.ExtraTo) {
                const ExFromR = Step.ExtraFrom[Zero];
                const ExFromC = Step.ExtraFrom[One];
                const ExToR = Step.ExtraTo[Zero];
                const ExToC = Step.ExtraTo[One];
                const Rook = BoardState[ExFromR][ExFromC];
                if (Rook) {
                    BoardState[ExFromR][ExFromC] = null;
                    BoardState[ExToR][ExToC] = Rook;
                    PlacePieceEl(Rook, ExToR, ExToC);
                }
            }

            ClearHighlights();
            Squares[FromRow][FromCol].classList.add('HeroSqLast');
            Squares[ToRow][ToCol].classList.add('HeroSqLast');

            TimerId = setTimeout(StepNextMove, StepDelayMs);
        }

        ResetBoard();
        TimerId = setTimeout(StepNextMove, StepDelayMs);

        window.addEventListener('beforeunload', () => {
            if (TimerId) {
                clearTimeout(TimerId);
            }
        });
    }

    window.addEventListener('DOMContentLoaded', MountHeroBoard);
})();
