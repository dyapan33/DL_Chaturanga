// Animates a looping miniature chess game on the Index.html hero board using Valex Chess SVG pieces.
(function InitValexHomeBoardAnim() {
    const Zero = 0;
    const One = 1;
    const PercentScale = 100;
    const CaptureFadeMs = 350;
    const StepDelayMs = 1150;
    const EndPauseMs = 2350;
    const FileLetters = 'abcdefgh';

    // Classic Opera Game (Morphy vs Duke of Brunswick & Count Isouard, 1858) in UCI coordinates.
    const OperaMoves = [
        'e2e4', 'e7e5', 'g1f3', 'd7d6', 'd2d4', 'c8g4',
        'd4e5', 'g4f3', 'd1f3', 'd6e5', 'f1c4', 'g8f6',
        'f3b3', 'd8e7', 'b1c3', 'c7c6', 'c1g5', 'b7b5',
        'c3b5', 'c6b5', 'c4b5', 'b8d7', 'e1c1|a1d1', 'a8d8',
        'd1d7', 'd8d7', 'h1d1', 'e7e6', 'b5d7', 'f6d7',
        'b3b8', 'd7b8', 'd1d8'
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

    const BoardSize = StartRows.length;
    const EvenDivisor = One + One;
    const ToStartIdx = EvenDivisor;

    // Converts a 2-character algebraic square (e.g. 'e4') into [Row, Col] indices.
    function ParseSquare(SquareStr) {
        const Col = FileLetters.indexOf(SquareStr[Zero]);
        const Rank = parseInt(SquareStr[One], 10);
        const Row = BoardSize - Rank;
        return { Row: Row, Col: Col };
    }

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
                const IsLight = ((Row + Col) % EvenDivisor) === Zero;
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
            El.style.transform = `translate(${Col * PercentScale}%, ${Row * PercentScale}%)`;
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

        // Moves a single piece between UCI squares and fades out any captured piece.
        function ApplySingleUci(UciMove) {
            const FromSq = ParseSquare(UciMove.slice(Zero, ToStartIdx));
            const ToSq = ParseSquare(UciMove.slice(ToStartIdx));
            const Mover = BoardState[FromSq.Row][FromSq.Col];
            const Victim = BoardState[ToSq.Row][ToSq.Col];

            if (Victim) {
                Victim.classList.add('HeroPieceCaptured');
                setTimeout(() => {
                    if (Victim.parentNode) {
                        Victim.parentNode.removeChild(Victim);
                    }
                }, CaptureFadeMs);
            }
            if (Mover) {
                BoardState[FromSq.Row][FromSq.Col] = null;
                BoardState[ToSq.Row][ToSq.Col] = Mover;
                PlacePieceEl(Mover, ToSq.Row, ToSq.Col);
            }
            return { FromSq: FromSq, ToSq: ToSq };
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
            const Parts = OperaMoves[MoveIndex].split('|');
            MoveIndex += One;

            const Primary = ApplySingleUci(Parts[Zero]);
            if (Parts.length > One) {
                ApplySingleUci(Parts[One]);
            }

            ClearHighlights();
            Squares[Primary.FromSq.Row][Primary.FromSq.Col].classList.add('HeroSqLast');
            Squares[Primary.ToSq.Row][Primary.ToSq.Col].classList.add('HeroSqLast');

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

    const WordStaggerMs = 175;
    const WordInitialDelayMs = 135;

    // Reveals the blue hero accent words one by one after all legal banners are cleared.
    function RevealHeroAccentWords() {
        const Container = document.getElementById('HomeHeroAccentWords');
        if (!Container) {
            return;
        }
        const Words = Container.querySelectorAll('.HeroWordSlide');
        for (let Idx = Zero; Idx < Words.length; Idx += One) {
            const WordEl = Words[Idx];
            WordEl.classList.remove('HeroWordRevealed');
            const DelayMs = WordInitialDelayMs + (Idx * WordStaggerMs);
            setTimeout(() => {
                WordEl.classList.add('HeroWordRevealed');
            }, DelayMs);
        }
    }

    window.addEventListener('ValexBannersCleared', RevealHeroAccentWords);
    window.addEventListener('DOMContentLoaded', MountHeroBoard);
})();
