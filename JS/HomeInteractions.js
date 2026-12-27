// Powers homepage live pigment/theme preview, interactive 1-move mate mini-puzzle, and scroll reveals.
(function InitValexHomeInteractions() {
    const Zero = 0;
    const One = 1;
    const MiniGridSize = 3 + 1;
    const EvenDivisor = One + One;
    const PercentScale = 100;
    const RevealThreshold = 0.15;
    const SwatchBurstCount = 7;

    const AccentPresets = [
        { Name: 'Valex Blue', Color: 'rgb(5, 155, 250)', Hover: 'rgb(45, 175, 255)' },
        { Name: 'Emerald', Color: 'rgb(15, 185, 129)', Hover: 'rgb(55, 215, 155)' },
        { Name: 'Amber Gold', Color: 'rgb(245, 159, 11)', Hover: 'rgb(255, 185, 45)' },
        { Name: 'Crimson', Color: 'rgb(239, 69, 69)', Hover: 'rgb(255, 105, 105)' },
        { Name: 'Violet', Color: 'rgb(139, 91, 245)', Hover: 'rgb(165, 125, 255)' },
        { Name: 'Rose', Color: 'rgb(235, 73, 153)', Hover: 'rgb(255, 115, 185)' }
    ];

    const BoardPresets = [
        { Name: 'Ocean', Light: 'rgb(225, 237, 249)', Dark: 'rgb(55, 115, 165)' },
        { Name: 'Slate', Light: 'rgb(235, 239, 245)', Dark: 'rgb(95, 109, 125)' },
        { Name: 'Forest', Light: 'rgb(235, 245, 231)', Dark: 'rgb(85, 139, 95)' }
    ];

    // Captures the initial saved theme attribute so Reset Preview restores without touching storage.
    const InitialThemeAttr = document.documentElement.getAttribute('data-theme') || '';

    // Wires page-wide temporary accent pigment, board palette, and Light/Dark preview controls.
    function MountPigmentPreview() {
        const SwatchHost = document.getElementById('HomePigmentSwatches');
        const BoardHost = document.getElementById('HomeBoardPalettes');
        const ThemeToggleBtn = document.getElementById('HomeThemePreviewBtn');
        const ResetBtn = document.getElementById('HomePigmentResetBtn');
        if (!SwatchHost || !BoardHost) {
            return;
        }

        const RootStyle = document.documentElement.style;
        let ActiveSwatchBtn = null;
        let ActiveBoardBtn = null;

        // Builds clickable circular accent swatches.
        SwatchHost.innerHTML = '';
        for (let Idx = Zero; Idx < AccentPresets.length; Idx += One) {
            const Preset = AccentPresets[Idx];
            const Btn = document.createElement('button');
            Btn.type = 'button';
            Btn.className = Idx === Zero ? 'PigmentSwatchBtn ActivePigmentSwatch' : 'PigmentSwatchBtn';
            Btn.title = Preset.Name;
            Btn.setAttribute('aria-label', `Preview ${Preset.Name} pigment`);
            Btn.style.background = Preset.Color;
            if (Idx === Zero) {
                ActiveSwatchBtn = Btn;
            }
            Btn.addEventListener('click', () => {
                RootStyle.setProperty('--Accent', Preset.Color);
                RootStyle.setProperty('--AccentHover', Preset.Hover);
                if (ActiveSwatchBtn) {
                    ActiveSwatchBtn.classList.remove('ActivePigmentSwatch');
                }
                Btn.classList.add('ActivePigmentSwatch');
                ActiveSwatchBtn = Btn;
                if (typeof window !== 'undefined' && window.ValexEmotive) {
                    window.ValexEmotive.SpawnCelebrationBurst(Btn, 'accent', SwatchBurstCount);
                }
            });
            SwatchHost.appendChild(Btn);
        }

        // Builds board palette pills.
        BoardHost.innerHTML = '';
        for (let Idx = Zero; Idx < BoardPresets.length; Idx += One) {
            const Preset = BoardPresets[Idx];
            const Btn = document.createElement('button');
            Btn.type = 'button';
            Btn.className = Idx === Zero ? 'BoardPalettePill ActivePalettePill' : 'BoardPalettePill';
            Btn.textContent = Preset.Name;
            if (Idx === Zero) {
                ActiveBoardBtn = Btn;
            }
            Btn.addEventListener('click', () => {
                RootStyle.setProperty('--BoardLight', Preset.Light);
                RootStyle.setProperty('--BoardDark', Preset.Dark);
                if (ActiveBoardBtn) {
                    ActiveBoardBtn.classList.remove('ActivePalettePill');
                }
                Btn.classList.add('ActivePalettePill');
                ActiveBoardBtn = Btn;
            });
            BoardHost.appendChild(Btn);
        }

        // Toggles Light/Dark preview on documentElement only (never writes to localStorage).
        if (ThemeToggleBtn) {
            ThemeToggleBtn.addEventListener('click', () => {
                const IsLight = document.documentElement.getAttribute('data-theme') === 'light';
                if (IsLight) {
                    document.documentElement.removeAttribute('data-theme');
                } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                }
            });
        }

        // Resets all temporary preview CSS variables and restores the original theme attribute.
        if (ResetBtn) {
            ResetBtn.addEventListener('click', () => {
                RootStyle.removeProperty('--Accent');
                RootStyle.removeProperty('--AccentHover');
                RootStyle.removeProperty('--BoardLight');
                RootStyle.removeProperty('--BoardDark');
                if (InitialThemeAttr === 'light') {
                    document.documentElement.setAttribute('data-theme', 'light');
                } else {
                    document.documentElement.removeAttribute('data-theme');
                }
                const FirstSwatch = SwatchHost.querySelector('.PigmentSwatchBtn');
                if (ActiveSwatchBtn) {
                    ActiveSwatchBtn.classList.remove('ActivePigmentSwatch');
                }
                if (FirstSwatch) {
                    FirstSwatch.classList.add('ActivePigmentSwatch');
                    ActiveSwatchBtn = FirstSwatch;
                }
                const FirstBoard = BoardHost.querySelector('.BoardPalettePill');
                if (ActiveBoardBtn) {
                    ActiveBoardBtn.classList.remove('ActivePalettePill');
                }
                if (FirstBoard) {
                    FirstBoard.classList.add('ActivePalettePill');
                    ActiveBoardBtn = FirstBoard;
                }
            });
        }
    }

    // Mounts an interactive 4x4 back-rank mate-in-1 micro-puzzle (White Rook e5 -> e8#).
    function MountMiniMatePuzzle() {
        const BoardHost = document.getElementById('HomeMiniPuzzleBoard');
        const StatusEl = document.getElementById('HomeMiniPuzzleStatus');
        const ResetBtn = document.getElementById('HomeMiniPuzzleReset');
        if (!BoardHost || !StatusEl) {
            return;
        }

        const RookStartRow = 3;
        const RookStartCol = Zero;
        const MateRow = Zero;
        const MateCol = Zero;
        const KingRow = Zero;
        const KingCol = One + One;

        let SelectedRook = false;
        let Solved = false;
        let RookImg = null;
        const Squares = [];

        // Renders the 4x4 corner board with trapped Black King and White Rook.
        function RenderPuzzle() {
            BoardHost.innerHTML = '';
            Squares.length = Zero;
            SelectedRook = false;
            Solved = false;
            StatusEl.textContent = 'White to move — tap the White Rook, then deliver back-rank checkmate!';
            StatusEl.classList.remove('MiniPuzzleSolvedText');
            BoardHost.classList.remove('MiniPuzzleCelebration');
            if (ResetBtn) {
                ResetBtn.classList.add('Hidden');
            }

            const Grid = document.createElement('div');
            Grid.className = 'MiniPuzzleGrid';
            for (let Row = Zero; Row < MiniGridSize; Row += One) {
                const RowArr = [];
                for (let Col = Zero; Col < MiniGridSize; Col += One) {
                    const Sq = document.createElement('button');
                    Sq.type = 'button';
                    const IsLight = ((Row + Col) % EvenDivisor) === Zero;
                    Sq.className = IsLight ? 'MiniPuzzleSq HeroSqLight' : 'MiniPuzzleSq HeroSqDark';
                    Sq.setAttribute('aria-label', `Puzzle square ${Row + One}-${Col + One}`);
                    Sq.addEventListener('click', () => {
                        HandleSquareTap(Row, Col);
                    });
                    Grid.appendChild(Sq);
                    RowArr.push(Sq);
                }
                Squares.push(RowArr);
            }

            const Layer = document.createElement('div');
            Layer.className = 'MiniPuzzlePieceLayer';

            const StaticPieces = [
                { Row: KingRow, Col: KingCol, Src: 'Assets/ChessFigures/ChessKingBlack.svg' },
                { Row: One, Col: One, Src: 'Assets/ChessFigures/ChessPawnBlack.svg' },
                { Row: One, Col: One + One, Src: 'Assets/ChessFigures/ChessPawnBlack.svg' },
                { Row: One, Col: 3, Src: 'Assets/ChessFigures/ChessPawnBlack.svg' }
            ];
            for (let Idx = Zero; Idx < StaticPieces.length; Idx += One) {
                const Item = StaticPieces[Idx];
                const Img = document.createElement('img');
                Img.className = 'MiniPuzzlePiece';
                Img.src = Item.Src;
                Img.alt = '';
                Img.style.transform = `translate(${Item.Col * PercentScale}%, ${Item.Row * PercentScale}%)`;
                Layer.appendChild(Img);
            }

            RookImg = document.createElement('img');
            RookImg.className = 'MiniPuzzlePiece MiniPuzzleRook';
            RookImg.src = 'Assets/ChessFigures/ChessRookWhite.svg';
            RookImg.alt = '';
            RookImg.style.transform = `translate(${RookStartCol * PercentScale}%, ${RookStartRow * PercentScale}%)`;
            Layer.appendChild(RookImg);

            BoardHost.appendChild(Grid);
            BoardHost.appendChild(Layer);
        }

        // Handles selecting the White Rook and delivering mate on the back rank.
        function HandleSquareTap(Row, Col) {
            if (Solved) {
                return;
            }
            if (Row === RookStartRow && Col === RookStartCol) {
                SelectedRook = true;
                Squares[RookStartRow][RookStartCol].classList.add('MiniSqSelected');
                Squares[MateRow][MateCol].classList.add('MiniSqHint');
                StatusEl.textContent = 'Rook selected — now tap the top-left square for checkmate!';
                return;
            }
            if (SelectedRook && Row === MateRow && Col === MateCol) {
                Solved = true;
                Squares[RookStartRow][RookStartCol].classList.remove('MiniSqSelected');
                Squares[MateRow][MateCol].classList.remove('MiniSqHint');
                Squares[RookStartRow][RookStartCol].classList.add('HeroSqLast');
                Squares[MateRow][MateCol].classList.add('HeroSqLast');
                Squares[KingRow][KingCol].classList.add('MiniSqCheckmate');
                if (RookImg) {
                    RookImg.style.transform = `translate(${MateCol * PercentScale}%, ${MateRow * PercentScale}%)`;
                }
                StatusEl.textContent = 'Checkmate! Ready for 2,000+ real puzzles in Play?';
                StatusEl.classList.add('MiniPuzzleSolvedText');
                BoardHost.classList.add('MiniPuzzleCelebration');
                if (typeof window !== 'undefined' && window.ValexEmotive) {
                    window.ValexEmotive.TriggerMoment('mini_puzzle_solved', { AnchorEl: BoardHost, Label: 'Checkmate!' });
                }
                if (ResetBtn) {
                    ResetBtn.classList.remove('Hidden');
                }
                return;
            }
            if (SelectedRook) {
                StatusEl.textContent = 'Not mate — try sliding the Rook all the way to the top-left corner!';
            } else {
                StatusEl.textContent = 'Tap the White Rook in the bottom-left corner first.';
            }
        }

        if (ResetBtn) {
            ResetBtn.addEventListener('click', RenderPuzzle);
        }
        RenderPuzzle();
    }

    // Reveals individual homepage elements smoothly with fade-in + slide-up as they scroll into view.
    function MountScrollReveal() {
        if (!document.body || !document.body.classList.contains('HomePageBody')) {
            return;
        }
        const StaggerStepMs = 95;
        const MaxStaggerIndex = 3;
        const Selector = [
            '.HomeFeatureCard',
            '.HomeInteractiveCol',
            '.HomeDeepDiveText',
            '.HomeDeepDiveVisual',
            '.HomeSectionHeaderCenter',
            '.HomeEloBandImg',
            '.HomeBotTier',
            '.HomeFaqItem',
            '.HomeClosingSection'
        ].join(', ');
        const Targets = document.querySelectorAll(Selector);
        if (!Targets.length) {
            return;
        }

        for (let Idx = Zero; Idx < Targets.length; Idx += One) {
            const El = Targets[Idx];
            El.classList.add('ScrollReveal');
            const Parent = El.parentElement;
            if (Parent) {
                const Siblings = Parent.children;
                let SibIdx = Zero;
                for (let S = Zero; S < Siblings.length; S += One) {
                    if (Siblings[S] === El) {
                        SibIdx = S;
                        break;
                    }
                }
                const Clamped = SibIdx > MaxStaggerIndex ? MaxStaggerIndex : SibIdx;
                El.style.transitionDelay = `${Clamped * StaggerStepMs}ms`;
            }
        }

        if (typeof IntersectionObserver !== 'function') {
            for (let Idx = Zero; Idx < Targets.length; Idx += One) {
                Targets[Idx].classList.add('ScrollRevealed');
            }
            return;
        }

        const Observer = new IntersectionObserver((Entries) => {
            for (let Idx = Zero; Idx < Entries.length; Idx += One) {
                const Entry = Entries[Idx];
                if (Entry.isIntersecting) {
                    Entry.target.classList.add('ScrollRevealed');
                    Observer.unobserve(Entry.target);
                }
            }
        }, { threshold: RevealThreshold });

        for (let Idx = Zero; Idx < Targets.length; Idx += One) {
            Observer.observe(Targets[Idx]);
        }
    }

    window.addEventListener('DOMContentLoaded', () => {
        MountPigmentPreview();
        MountMiniMatePuzzle();
        MountScrollReveal();
    });
})();
