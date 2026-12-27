// Defines the selectable promotion choices for White and Black pawns.
const PromotionChoicesWhite = [
    { Code: 'q', ImagePath: 'Assets/ChessFigures/ChessQueenWhite.svg', Name: 'Queen' },
    { Code: 'r', ImagePath: 'Assets/ChessFigures/ChessRookWhite.svg', Name: 'Rook' },
    { Code: 'b', ImagePath: 'Assets/ChessFigures/ChessBishopWhite.svg', Name: 'Bishop' },
    { Code: 'n', ImagePath: 'Assets/ChessFigures/ChessKnightWhite.svg', Name: 'Knight' }
];
const PromotionChoicesBlack = [
    { Code: 'q', ImagePath: 'Assets/ChessFigures/ChessQueenBlack.svg', Name: 'Queen' },
    { Code: 'r', ImagePath: 'Assets/ChessFigures/ChessRookBlack.svg', Name: 'Rook' },
    { Code: 'b', ImagePath: 'Assets/ChessFigures/ChessBishopBlack.svg', Name: 'Bishop' },
    { Code: 'n', ImagePath: 'Assets/ChessFigures/ChessKnightBlack.svg', Name: 'Knight' }
];
const SandboxPiecesWhite = [
    { Code: 'K', ImagePath: 'Assets/ChessFigures/ChessKingWhite.svg', Name: 'White King' },
    { Code: 'Q', ImagePath: 'Assets/ChessFigures/ChessQueenWhite.svg', Name: 'White Queen' },
    { Code: 'R', ImagePath: 'Assets/ChessFigures/ChessRookWhite.svg', Name: 'White Rook' },
    { Code: 'B', ImagePath: 'Assets/ChessFigures/ChessBishopWhite.svg', Name: 'White Bishop' },
    { Code: 'N', ImagePath: 'Assets/ChessFigures/ChessKnightWhite.svg', Name: 'White Knight' },
    { Code: 'P', ImagePath: 'Assets/ChessFigures/ChessPawnWhite.svg', Name: 'White Pawn' }
];
const SandboxPiecesBlack = [
    { Code: 'k', ImagePath: 'Assets/ChessFigures/ChessKingBlack.svg', Name: 'Black King' },
    { Code: 'q', ImagePath: 'Assets/ChessFigures/ChessQueenBlack.svg', Name: 'Black Queen' },
    { Code: 'r', ImagePath: 'Assets/ChessFigures/ChessRookBlack.svg', Name: 'Black Rook' },
    { Code: 'b', ImagePath: 'Assets/ChessFigures/ChessBishopBlack.svg', Name: 'Black Bishop' },
    { Code: 'n', ImagePath: 'Assets/ChessFigures/ChessKnightBlack.svg', Name: 'Black Knight' },
    { Code: 'p', ImagePath: 'Assets/ChessFigures/ChessPawnBlack.svg', Name: 'Black Pawn' }
];
const MaxUndoRequests = Three;
const EvalGraphViewW = 300;
const EvalGraphViewH = 100;
const EvalGraphMidY = 50;
const EvalGraphLineW = 1.5;
const EvalGraphDotR = 3;
const DrillDecisiveCp = 350;
const RefutationRewindMs = 1550;
const ReviewAutoFallbackMs = 3500;
const ReviewSpeechPauseMs = 750;
const StreakToastDurationMs = 3500;
const SmartSearchDebounceMs = 650;
const BattleMinSolveSec = 9;
const BattleSolveRangeSec = 11;
const AnalysisPvPlies = 5;
const ReplayStepDelayMs = 950;
const MovieBeatDelayMs = 2750;
const AutoSlideReadMs = 3750;
const AutoStepAdvanceMs = 2150;
const PastGamesDigestLimit = 10;
const PastGamesSanPreview = 9;
const VariantLabelMap = {
    chess960: 'Chess960',
    threecheck: 'Three-Check',
    koth: 'King of the Hill',
    fog: 'Fog of War'
};
const MaxDrawRequests = Three;
const RequestCooldownSeconds = Ten;
const LowClockWarningSeconds = 15;
const CooldownTickMs = 1000;
const PremoveExecDelayMs = 50;
const MobileBreakpointPx = 750;
const SidebarFilterModes = ['all', 'Win', 'Loss', 'Draw'];
const ValidUciPattern = new RegExp('^[a-h][1-8][a-h][1-8][qrbn]?$');

// Coordinates user input, drag-and-drop, multiplayer, chess rules, clocks, and bot responses.
class Controller {
    Initialize() {
        // Instantiates the game engine, bot AI, multiplayer manager, and UI views.
        this.State = null;
        this.Selected = null;
        this.Busy = false;
        this.GameStarted = false;
        this.BotTimerId = null;
        this.ClockTimerId = null;
        this.TimeControlSeconds = Zero;
        this.IncrementSeconds = Zero;
        this.WhiteClockSeconds = Zero;
        this.BlackClockSeconds = Zero;
        this.UndoRequestsUsed = Zero;
        this.DrawRequestsUsed = Zero;
        this.OpponentUndoRequestsUsed = Zero;
        this.OpponentDrawRequestsUsed = Zero;
        this.UndoCooldownSeconds = Zero;
        this.DrawCooldownSeconds = Zero;
        this.UndoCooldownTimerId = null;
        this.DrawCooldownTimerId = null;
        this.SandboxTool = 'move';
        this.SandboxPiece = '';
        this.OpponentName = '';
        this.PublicPlayerName = '';
        this.PublicGuestTimerId = null;
        this.ActiveGameId = '';
        this.ActiveGameCreatedAt = Zero;
        this.ReviewingGame = null;
        this.CelebratedVictory = false;
        this.PlayedEndFeedback = false;
        this.LastSoundMoveKey = '';
        this.LastCheckMoveKey = '';
        this.QueuedPremove = null;
        this.PremoveOrigin = null;
        this.PremoveTimerId = null;
        this.InPuzzleMode = false;
        this.InTailoredPuzzleMode = false;
        this.TailoredScanning = false;
        this.ActivePuzzle = null;
        this.PuzzleStepIndex = Zero;
        this.PuzzleSolved = false;
        this.PuzzleHadMistake = false;
        this.PuzzleHintLevel = Zero;
        this.InTailoredPuzzleMode = false;
        this.TailoredPuzzleList = [];
        this.TailoredScanning = false;
        this.InPuzzleRushMode = false;
        this.PuzzleRushScore = Zero;
        this.PuzzleRushStrikes = Zero;
        this.PuzzleRushSecondsLeft = Zero;
        this.PuzzleRushTimerId = null;
        this.PuzzleRushFinished = false;
        this.PuzzleReplyTimerId = null;
        this.GameFilterIndex = Zero;
        this.ViewedFrameIndex = Zero;
        this.Game = new ChessGame();
        this.Game.Initialize();
        this.Bot = new ChessBot();
        this.Bot.Initialize();
        this.Physics = new PhysicsEngine();
        this.Physics.Initialize();
        this.Feedback = new FeedbackManager();
        this.Feedback.Initialize();
        this.Puzzles = new PuzzleManager();
        this.Puzzles.Initialize();
        this.Openings = new OpeningDetector();
        this.Openings.Initialize();
        this.Openings.OnBankLoaded = () => {
            if (this.State && this.State.SanHistory && this.State.SanHistory.length > Zero) {
                const Detected = this.Openings.DetectOpening(this.State.SanHistory, this.State.Fen || '');
                if (Detected) {
                    this.Status.SetOpeningName(Detected);
                    this.Status.Render(this.State);
                }
            }
            if (this.ToolsMode === 'explorer') {
                this.RenderToolsPanel();
            }
        };
        this.Store = new GameStorageManager();
        this.Store.Initialize();
        this.ReviewEngine = new GameReviewEngine();
        this.ReviewEngine.Initialize();
        this.StatsView = new StatsDashboardView();
        this.StatsView.Initialize('StatsPanel', () => this.HandleResetElo());
        this.Settings = new SettingsManager();
        this.Settings.Initialize();
        this.Gamify = typeof ValexGamification === 'function' ? new ValexGamification() : null;
        if (this.Gamify) {
            this.Gamify.Initialize();
        }
        this.GamifyToastEl = document.getElementById('GamifyToast');
        this.GamifyToastTimerId = null;
        this.ChestOverlayBox = document.getElementById('ChestOverlay');
        this.ConsentBannerBox = document.getElementById('ConsentBanner');
        this.PendingChestReward = null;
        this.ConfirmDeleteDataArmed = false;
        this.ReportPanelOpen = false;
        this.ReportSubmittedNote = '';
        this.LastSubmittedReport = null;
        this.SettingsTab = 'appearance';
        this.SettingsPigmentGroup = 'All';
        this.SettingsPigmentSearch = '';
        this.SyncCustomPiecesToApp();
        this.Explorer = new OpeningExplorerEngine();
        this.Explorer.Initialize();
        this.Tournament = new TournamentManager();
        this.Tournament.Initialize((TState, LiveBoards) => this.HandleTournamentUpdate(TState, LiveBoards));
        this.Lessons = new LessonManager();
        this.Lessons.Initialize();
        this.AiCoach = new AiCoachClient();
        this.AiCoach.Initialize();
        this.ActiveLessonEntry = null;
        this.LessonPhase = '';
        this.LessonStepIndex = Zero;
        this.LessonStepFeedback = '';
        this.LessonStepPassed = false;
        this.LessonAiAnswer = '';
        this.LessonAiLoading = false;
        this.LessonGenerating = false;
        this.LessonGenStatus = '';
        this.LessonHintsUsed = Zero;
        this.LessonHintStage = Zero;
        this.LessonAdvanceTimerId = null;
        this.LastLessonReward = null;
        this.LessonDrillChecking = false;
        this.MovieTimerId = null;
        this.MovieBeatIndex = Zero;
        this.ReviewAiAnswer = '';
        this.ReviewAiLoading = false;
        this.ReviewReplayTimerId = null;
        this.ActiveTournamentMatch = null;
        this.TournamentNotice = '';
        this.TournamentPrefillCode = '';
        this.TournamentHostParticipates = true;
        this.TournamentPlayerName = '';
        this.ActiveReviewReport = null;
        this.ReviewScanning = false;
        this.ReviewScanDone = Zero;
        this.ReviewScanTotal = Zero;
        this.RetryMistakeState = null;
        this.ReviewAiAnswer = '';
        this.ReviewAiLoading = false;
        this.ReviewAutoPlaying = false;
        this.ReviewAutoTimerId = null;
        this.BoardReviewBarBox = document.getElementById('BoardReviewBar');
        this.MobileTopStripBox = document.getElementById('MobileTopStrip');
        this.MobileBottomDockBox = document.getElementById('MobileBottomDock');
        this.MobileSheetBackdropBox = document.getElementById('MobileSheetBackdrop');
        this.MobileSheetHeaderBox = document.getElementById('MobileSheetHeader');
        this.MobileSheetTitleBox = document.getElementById('MobileSheetTitle');
        this.MobileSheetCloseBtn = document.getElementById('MobileSheetCloseButton');
        if (this.MobileSheetBackdropBox) {
            this.MobileSheetBackdropBox.addEventListener('click', () => this.CloseMobileSheet());
        }
        if (this.MobileSheetCloseBtn) {
            this.MobileSheetCloseBtn.addEventListener('click', () => this.CloseMobileSheet());
        }
        this.StreakToastBox = document.getElementById('StreakToast');
        this.StreakToastTimerId = null;
        this.StopReviewLineReplay();
        this.ToolsMode = '';
        this.ActiveDrillIndex = Zero;
        this.AnalysisLines = [];
        this.AnalysisRunId = Zero;
        this.InPuzzleBattleMode = false;
        this.BattleOpponentName = '';
        this.BattleOpponentScore = Zero;
        this.BattleNextSolveSec = Zero;
        this.RetryMistakeState = null;
        this.BotSpeechText = '';
        this.LastSpeechMoveKey = '';
        this.Network = new MultiplayerManager();
        this.Network.Initialize((Payload) => this.HandleNetworkEvent(Payload));
        this.FairPlay = new FairPlayMonitor();
        this.FairPlay.Initialize();
        this.FairPlay.OnLocalReminder = (Msg) => {
            this.Status.SetMessage(Msg);
            this.Status.Render(this.State);
        };
        this.FairPlay.OnPulseReady = (Pulse) => {
            if (this.State && this.State.IsMultiplayer && !this.State.GameOver) {
                this.Network.SendPayload(Pulse);
            }
        };
        this.FairPlay.OnStatusUpdated = (Eval) => {
            if (this.State && this.State.IsMultiplayer) {
                this.RenderOpponentBanner(this.State);
                if (this.ActiveTournamentMatch && this.Tournament && this.Tournament.State) {
                    const OppId = this.ActiveTournamentMatch.WhiteId === this.Tournament.PeerId
                        ? this.ActiveTournamentMatch.BlackId
                        : this.ActiveTournamentMatch.WhiteId;
                    this.Tournament.PublishFairPlayStatus(this.ActiveTournamentMatch.Id, OppId, Eval.Tier, Eval.Score);
                }
            }
        };
        this.Lobby = new PublicLobbyManager();
        this.Lobby.Initialize((Payload) => this.HandlePublicLobbyEvent(Payload));
        this.Board = new BoardView();
        this.Board.Initialize(
            'BoardPanel',
            (SquareName) => this.HandleSquareClick(SquareName),
            (FromSquare, ToSquare) => this.HandlePieceDrop(FromSquare, ToSquare)
        );
        this.Board.SetPhysics(this.Physics);
        this.Board.OnFlipBoard = () => this.UpdateEvalBarForFrame(this.ViewedFrameIndex);
        this.Moves = new MoveListView();
        this.Moves.Initialize(
            'MoveList',
            (FrameIndex) => this.SelectHistoryFrame(FrameIndex),
            () => this.CopyPgnToClipboard(),
            () => this.CopyFenToClipboard(),
            () => this.CopyFenLinkToClipboard()
        );
        this.Status = new StatusView();
        this.Status.Initialize('StatusPanel');
        this.Selector = new BotSelectorView();
        this.Selector.Initialize(
            'BotSelector',
            (Elo, OddsPieces, OddsTimes, PlayerColor, TimeSeconds, IncrementSeconds, IsChess960) => {
                this.StartBotGame(Elo, OddsPieces, OddsTimes, PlayerColor, TimeSeconds, IncrementSeconds, IsChess960);
            },
            (HostColor, HostName, TimeSeconds, IncrementSeconds, IsChess960) => {
                this.CreateMultiplayerGame(HostColor, HostName, TimeSeconds, IncrementSeconds, IsChess960);
            },
            (CodeOrLink, GuestName) => this.JoinMultiplayerGame(CodeOrLink, GuestName),
            (PlayerColor, IsChess960) => this.StartSandboxGame(PlayerColor, IsChess960),
            (PreferredColor, PlayerName, TimeSeconds, IncrementSeconds) => {
                this.JoinPublicLobbyQueue(PreferredColor, PlayerName, TimeSeconds, IncrementSeconds);
            },
            () => this.LeavePublicLobbyQueue()
        );

        // Caches references to the collapsible DOM containers and control buttons.
        this.WorkspaceLayout = document.getElementById('WorkspaceLayout');
        this.BoardColumnBox = document.getElementById('BoardColumn');
        this.AppSidebar = document.getElementById('AppSidebar');
        this.SidebarBackdrop = document.getElementById('SidebarBackdrop');
        this.MobileMenuButton = document.getElementById('MobileMenuButton');
        this.SidebarCloseButton = document.getElementById('SidebarCloseButton');
        this.SidebarAudioButton = document.getElementById('SidebarAudioButton');
        this.SidebarSettingsButton = document.getElementById('SidebarSettingsButton');
        this.SidebarHomeButton = document.getElementById('SidebarHomeButton');
        this.SidebarGamesButton = document.getElementById('SidebarGamesButton');
        this.SidebarStatsButton = document.getElementById('SidebarStatsButton');
        this.SidebarLessonsButton = document.getElementById('SidebarLessonsButton');
        this.SidebarTournamentButton = document.getElementById('SidebarTournamentButton');
        this.SidebarPuzzlesToggleButton = document.getElementById('SidebarPuzzlesToggleButton');
        this.SidebarPuzzlesMenu = document.getElementById('SidebarPuzzlesMenu');
        this.SidebarDailyPuzzleButton = document.getElementById('SidebarDailyPuzzleButton');
        this.SidebarRandomPuzzleButton = document.getElementById('SidebarRandomPuzzleButton');
        this.SidebarTailoredPuzzleButton = document.getElementById('SidebarTailoredPuzzleButton');
        this.SidebarPuzzleRushButton = document.getElementById('SidebarPuzzleRushButton');
        this.SidebarPuzzleBattleButton = document.getElementById('SidebarPuzzleBattleButton');
        this.SidebarToolsToggleButton = document.getElementById('SidebarToolsToggleButton');
        this.SidebarToolsMenu = document.getElementById('SidebarToolsMenu');
        this.SidebarAnalysisButton = document.getElementById('SidebarAnalysisButton');
        this.SidebarExplorerButton = document.getElementById('SidebarExplorerButton');
        this.SidebarDrillsButton = document.getElementById('SidebarDrillsButton');
        this.SidebarLogo = document.getElementById('SidebarLogo');
        this.BotSelectorBox = document.getElementById('BotSelector');
        this.GamesArchiveBox = document.getElementById('GamesArchivePanel');
        this.SettingsBox = document.getElementById('SettingsPanel');
        this.StatsBox = document.getElementById('StatsPanel');
        this.GamesArchiveResultFilter = 'all';
        this.GamesArchiveModeFilter = 'all';
        this.GamesArchiveSearch = '';
        this.GamesArchiveSmartIds = null;
        this.GamesArchiveSearchTimerId = null;
        this.GamesArchiveSearchRunId = Zero;
        this.NamingGameIds = {};
        this.LessonsBox = document.getElementById('LessonsPanel');
        this.TournamentBox = document.getElementById('TournamentPanel');
        this.ToolsBox = document.getElementById('ToolsPanel');
        this.PuzzleBox = document.getElementById('PuzzlePanel');
        this.GameReviewBox = document.getElementById('GameReviewPanel');
        this.EvalBarBox = document.getElementById('EvalBar');
        this.EvalBarFill = document.getElementById('EvalBarFill');
        this.EvalBarTopLabel = document.getElementById('EvalBarTopLabel');
        this.EvalBarBottomLabel = document.getElementById('EvalBarBottomLabel');
        this.SandboxBox = document.getElementById('SandboxPanel');
        this.MoveListBox = document.getElementById('MoveList');
        this.StatusBox = document.getElementById('StatusPanel');
        this.PromotionBox = document.getElementById('PromotionPanel');
        this.DrawOfferBox = document.getElementById('DrawOfferPanel');
        this.GameControlsBox = document.getElementById('GameControls');
        this.PostGameControlsBox = document.getElementById('PostGameControls');
        this.OpponentBannerBox = document.getElementById('OpponentBanner');
        this.ReviewGameButton = document.getElementById('ReviewGameButton');
        this.RematchButton = document.getElementById('RematchButton');
        this.UndoButton = document.getElementById('UndoButton');
        this.UndoButtonText = document.getElementById('UndoButtonText');
        this.DrawButton = document.getElementById('DrawButton');
        this.DrawButtonText = document.getElementById('DrawButtonText');
        this.ResignButton = document.getElementById('ResignButton');

        // Binds click listeners for sidebar, New Game, Rematch, Undo, Draw, Resign, and arrow keys.
        const ReturnToSetup = () => {
            this.CloseMobileSidebar();
            this.ClearRoomQueryFromUrl();
            this.ShowPreGameSetup();
        };
        const GuardedReturnToSetup = () => {
            if (this.IsInActiveGame()) {
                return;
            }
            ReturnToSetup();
        };
        document.getElementById('NewGameButton').addEventListener('click', ReturnToSetup);
        if (this.ReviewGameButton) {
            this.ReviewGameButton.addEventListener('click', () => this.StartGameReview());
        }
        if (this.SidebarHomeButton) {
            this.SidebarHomeButton.addEventListener('click', GuardedReturnToSetup);
        }
        if (this.SidebarStatsButton) {
            this.SidebarStatsButton.addEventListener('click', () => {
                if (!this.IsInActiveGame()) {
                    this.OpenStatsDashboard();
                }
            });
        }
        if (this.SidebarLessonsButton) {
            this.SidebarLessonsButton.addEventListener('click', () => {
                if (!this.IsInActiveGame()) {
                    this.OpenLessonsRoadmap();
                }
            });
        }
        if (this.SidebarTournamentButton) {
            this.SidebarTournamentButton.addEventListener('click', () => {
                if (!this.IsInActiveGame()) {
                    this.OpenTournamentPanel('');
                }
            });
        }
        if (this.MobileMenuButton) {
            this.MobileMenuButton.addEventListener('click', () => this.OpenSidebar());
        }
        if (this.SidebarCloseButton) {
            this.SidebarCloseButton.addEventListener('click', () => this.CloseSidebar());
        }
        if (this.SidebarAudioButton) {
            this.SidebarAudioButton.addEventListener('click', () => this.ToggleFeedbackAudio());
        }
        if (this.SidebarSettingsButton) {
            this.SidebarSettingsButton.addEventListener('click', () => {
                if (!this.IsInActiveGame()) {
                    this.OpenSettingsScreen();
                }
            });
        }
        if (this.SidebarGamesButton) {
            this.SidebarGamesButton.addEventListener('click', () => {
                if (!this.IsInActiveGame()) {
                    this.OpenGamesArchive();
                }
            });
        }
        if (this.SidebarBackdrop) {
            this.SidebarBackdrop.addEventListener('click', () => this.CloseMobileSidebar());
        }
        if (this.SidebarPuzzlesToggleButton && this.SidebarPuzzlesMenu) {
            this.SidebarPuzzlesToggleButton.addEventListener('click', (Ev) => {
                Ev.stopPropagation();
                this.ToggleSidebarFlyout(this.SidebarPuzzlesToggleButton, this.SidebarPuzzlesMenu);
            });
        }
        if (this.SidebarDailyPuzzleButton) {
            this.SidebarDailyPuzzleButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartPuzzleSession(true);
            });
        }
        if (this.SidebarRandomPuzzleButton) {
            this.SidebarRandomPuzzleButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartPuzzleSession(false);
            });
        }
        if (this.SidebarTailoredPuzzleButton) {
            this.SidebarTailoredPuzzleButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartTailoredPuzzleSession(false);
            });
        }
        if (this.SidebarPuzzleRushButton) {
            this.SidebarPuzzleRushButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartPuzzleRushSession(false);
            });
        }
        if (this.SidebarPuzzleBattleButton) {
            this.SidebarPuzzleBattleButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartPuzzleRushSession(true);
            });
        }
        if (this.SidebarToolsToggleButton && this.SidebarToolsMenu) {
            this.SidebarToolsToggleButton.addEventListener('click', (Ev) => {
                Ev.stopPropagation();
                this.ToggleSidebarFlyout(this.SidebarToolsToggleButton, this.SidebarToolsMenu);
            });
        }
        document.addEventListener('click', (Ev) => {
            if (!Ev.target) {
                return;
            }
            const InPuzzles = (this.SidebarPuzzlesMenu && this.SidebarPuzzlesMenu.contains(Ev.target))
                || (this.SidebarPuzzlesToggleButton && this.SidebarPuzzlesToggleButton.contains(Ev.target));
            const InTools = (this.SidebarToolsMenu && this.SidebarToolsMenu.contains(Ev.target))
                || (this.SidebarToolsToggleButton && this.SidebarToolsToggleButton.contains(Ev.target));
            if (!InPuzzles && !InTools) {
                this.CloseSidebarFlyouts();
            }
        });
        if (this.SidebarAnalysisButton) {
            this.SidebarAnalysisButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartAnalysisBoard('');
            });
        }
        if (this.SidebarExplorerButton) {
            this.SidebarExplorerButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartOpeningExplorer();
            });
        }
        if (this.SidebarDrillsButton) {
            this.SidebarDrillsButton.addEventListener('click', () => {
                if (this.IsInActiveGame()) {
                    return;
                }
                this.CloseMobileSidebar();
                this.StartEndgameDrills(Zero);
            });
        }
        if (typeof window !== 'undefined' && window.addEventListener) {
            window.addEventListener('beforeunload', (Event) => {
                this.Network.NotifyPeerLeaving();
                if (this.IsInActiveGame()) {
                    Event.preventDefault();
                    Event.returnValue = '';
                }
            });
        }
        if (this.RematchButton) {
            this.RematchButton.addEventListener('click', () => this.HandleRematchClick());
        }
        this.UndoButton.addEventListener('click', () => this.Undo());
        this.DrawButton.addEventListener('click', () => this.HandleAskForDraw());
        this.ResignButton.addEventListener('click', () => this.HandleResign());
        if (typeof document !== 'undefined' && document.addEventListener) {
            document.addEventListener('keydown', (Event) => this.HandleReviewKeydown(Event));
            document.addEventListener('click', (Event) => this.HandleGlobalUiClick(Event));
        }
        this.UpdateRequestButtons();
        this.RenderSavedGamesSidebar();
        this.RefreshIcons();
    }

    // Renders any uninitialized Lucide icon tags coalesced into a single animation frame.
    RefreshIcons() {
        // Coalesces rapid icon scans into one requestAnimationFrame so button clicks stay instant.
        if (!window.lucide || !window.lucide.createIcons) {
            return;
        }
        if (this.IconRefreshPending) {
            return;
        }
        this.IconRefreshPending = true;
        const RunScan = () => {
            this.IconRefreshPending = false;
            if (window.lucide && window.lucide.createIcons && document.querySelector('[data-lucide]')) {
                window.lucide.createIcons();
            }
        };
        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(RunScan);
        } else {
            RunScan();
        }
    }

    // Enters the initial pre-game screen and checks for ?Room= or ?Fen= links in the URL.
    Start() {
        // Reads any ?Room= invite code or ?Fen= shared position before scrubbing the URL.
        const UrlRoomCode = this.Network.GetRoomFromUrl();
        const UrlFen = this.GetFenFromUrl();
        const UrlTourn = this.GetTournamentFromUrl();
        this.ClearRoomQueryFromUrl();
        this.ShowPreGameSetup();
        if (UrlTourn !== '') {
            this.OpenTournamentPanel(UrlTourn);
            return;
        }
        if (UrlRoomCode !== '') {
            this.Selector.PrefillJoinCode(UrlRoomCode);
            return;
        }
        if (UrlFen !== '') {
            this.StartSandboxGame('w', false, UrlFen);
        }
    }

    // Reads an optional ?Fen= query parameter from the browser URL for shared positions.
    GetFenFromUrl() {
        // Parses URLSearchParams safely when available in the browser environment.
        if (typeof window === 'undefined' || !window.location || !window.location.search || typeof URLSearchParams !== 'function') {
            return '';
        }
        try {
            const Params = new URLSearchParams(window.location.search);
            return String(Params.get('Fen') || Params.get('fen') || '').trim();
        } catch (Error) {
            return '';
        }
    }

    // Resets the UI to the pre-game state where only the board and bot selector are shown.
    ShowPreGameSetup() {
        // Cancels any pending bot or clock timers, disconnects multiplayer, and resets flags.
        this.ClearBotTimer();
        this.ClearPublicGuestTimer();
        this.ClearPremove();
        this.ClearPuzzleTimer();
        this.StopPuzzleRushClock();
        this.StopClockTimer();
        this.ResetRequestLimits();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.InPuzzleMode = false;
        this.InTailoredPuzzleMode = false;
        this.TailoredScanning = false;
        this.InPuzzleRushMode = false;
        this.PuzzleRushFinished = false;
        this.ActivePuzzle = null;
        this.UpdateSidebarNavActive('');
        this.Board.SetHintSquare(null);
        this.Status.SetRoomCode('');
        this.Status.SetOpeningName('');
        this.Status.SetMessage('');
        this.OpponentName = '';
        this.TimeControlSeconds = Zero;
        this.IncrementSeconds = Zero;
        this.Selector.ResetMultiplayerState();
        this.Busy = false;
        this.GameStarted = false;
        this.ReviewingGame = null;
        this.ActiveGameId = '';
        this.Selected = null;
        this.CelebratedVictory = false;
        this.PlayedEndFeedback = false;
        this.LastSoundMoveKey = '';
        this.LastCheckMoveKey = '';
        this.Physics.Reset();
        this.UpdateEmotiveMood(null);
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }

        // Resets the board state and hides the board until a game starts or is reviewed.
        this.Board.SetFlipped(false);
        this.Game.Start(DefaultBotElo, '', One, 'w', false);
        this.State = this.Game.GetState();
        this.ViewedFrameIndex = Zero;
        this.Board.ApplyHistoricalFrame(this.State.Frames[Zero]);
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.add('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('PreGameLayout');
        }

        // Shows the setup card and hides status, moves, sandbox, banner, archive, settings, and game buttons.
        this.BotSelectorBox.classList.remove('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.TournamentBox && !this.Tournament.State) {
            this.TournamentBox.classList.add('Hidden');
        }
        this.ToolsMode = '';
        this.InPuzzleBattleMode = false;
        if (this.ToolsBox) {
            this.ToolsBox.classList.add('Hidden');
            this.ToolsBox.innerHTML = '';
        }
        if (this.PuzzleBox) {
            this.PuzzleBox.classList.add('Hidden');
            this.PuzzleBox.innerHTML = '';
        }
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.OpponentBannerBox) {
            this.OpponentBannerBox.classList.add('Hidden');
            this.OpponentBannerBox.innerHTML = '';
        }
        if (this.RematchButton) {
            this.RematchButton.classList.add('Hidden');
        }
        if (this.ReviewGameButton) {
            this.ReviewGameButton.classList.add('Hidden');
        }
        this.StatusBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.GameControlsBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.UpdateSidebarNavActive('home');
        this.UpdateSidebarLockState();
        this.RenderSavedGamesSidebar();
        this.CloseMobileSheet();
        this.SyncMobileBoardShell();
        this.RefreshIcons();
    }

    // Starts a game against the AI bot with the selected side color, settings, clock, and variant.
    StartBotGame(Elo, OddsPieces, OddsTimes, PlayerColor, TimeSeconds, IncrementSeconds, VariantName) {
        // Disconnects any multiplayer session and configures the board orientation and clock.
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        const ChosenColor = PlayerColor || 'w';
        const BotName = GetBotName(Elo);
        this.BotSpeechText = PickBotDialogue(Elo, 'GameStart');
        this.LastSpeechMoveKey = '';
        if (typeof window !== 'undefined' && window.ValexBotAvatarAnimator && typeof window.ValexBotAvatarAnimator.SetMood === 'function') {
            window.ValexBotAvatarAnimator.SetMood('idle', false);
        }
        this.Feedback.SpeakBotLine(this.BotSpeechText, Elo);
        this.ConfigureMatchClock(TimeSeconds, IncrementSeconds);
        this.ActivateMatchSession(Elo, OddsPieces, OddsTimes, ChosenColor, false, false, VariantName || 'standard', '');
        this.Status.SetRoomCode('');
        const VariantTag = this.FormatVariantTag(VariantName);
        this.Status.SetMessage(`Playing as ${ChosenColor === 'w' ? 'White' : 'Black'} vs ${BotName} (${Elo} Elo)${VariantTag}.`);
        this.ApplyState(this.Game.GetState());

        // Schedules the bot's opening move if the human chose to play as Black.
        if (ChosenColor === 'b' && !this.State.GameOver) {
            this.ScheduleBotTurn();
        }
    }

    // Starts Sandbox mode where the user controls both sides and can add or remove pieces.
    StartSandboxGame(PlayerColor, VariantName, PresetFen) {
        // Disconnects multiplayer, initializes Sandbox state, and shows the piece editor.
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        const ChosenColor = PlayerColor || 'w';
        this.SandboxTool = 'move';
        this.SandboxPiece = '';
        this.ConfigureMatchClock(Zero, Zero);
        this.ActivateMatchSession(DefaultBotElo, '', One, ChosenColor, false, true, VariantName || 'standard', PresetFen || '');
        this.Status.SetRoomCode('');
        this.Status.SetMessage(PresetFen ? 'Loaded shared position in Sandbox.' : 'Control both sides, or select a tool to add or remove pieces.');
        this.ApplyState(this.Game.GetState());
    }

    // Creates a multiplayer room and displays its code and shareable link (with AI name sanitisation).
    async CreateMultiplayerGame(HostColor, HostName, TimeSeconds, IncrementSeconds, VariantName) {
        // Validates and sanitises the host display name before creating the room.
        const RawName = String(HostName || '').trim();
        if (RawName === '') {
            this.Selector.SetStatusNotice('Please enter your name before creating a game.');
            return;
        }
        const CleanName = this.AiCoach ? await this.AiCoach.SanitizeDisplayName(RawName) : RawName;
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        const ResolvedVariant = VariantName === true ? 'chess960' : (VariantName || 'standard');
        let InitialFen = '';
        if (ResolvedVariant === 'chess960') {
            const Scratch = new ChessGame();
            Scratch.Initialize();
            Scratch.Start(DefaultBotElo, '', One, 'w', false, true, 'chess960', '');
            InitialFen = Scratch.GenerateFen();
        }
        const RoomInfo = this.Network.CreateRoom(HostColor || 'w', CleanName, TimeSeconds, IncrementSeconds, '', InitialFen, ResolvedVariant);
        this.Selector.SetCreatedRoom(RoomInfo);
    }

    // Joins a multiplayer room by code or shareable URL link (with AI name sanitisation).
    async JoinMultiplayerGame(CodeOrLink, GuestName) {
        // Validates and sanitises the guest display name before joining the room.
        const RawName = String(GuestName || '').trim();
        if (RawName === '') {
            this.Selector.SetStatusNotice('Please enter your name before joining a game.');
            return;
        }
        const CleanName = this.AiCoach ? await this.AiCoach.SanitizeDisplayName(RawName) : RawName;
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        const Joined = this.Network.JoinRoom(CodeOrLink, CleanName);
        if (!Joined) {
            this.Selector.SetStatusNotice('Invalid room code or link.');
            return;
        }
        this.Selector.SetStatusNotice(`Joining room ${Joined.RoomCode}...`);
    }

    // Enters the PeerJS public matchmaking queue to pair with a random opponent (with AI name sanitisation).
    async JoinPublicLobbyQueue(PreferredColor, PlayerName, TimeSeconds, IncrementSeconds) {
        // Validates and sanitises the display name before joining the public queue.
        const RawName = String(PlayerName || '').trim();
        if (RawName === '') {
            this.Selector.SetPublicStatus('Please enter your name before searching.');
            return;
        }
        // Disables the search button and shows the spinner immediately (0 ms perceived latency).
        this.Selector.SetPublicSearching(true, 'Connecting to public lobby...');
        const CleanName = this.AiCoach ? await this.AiCoach.SanitizeDisplayName(RawName) : RawName;
        if (!this.Selector.IsPublicSearching) {
            return;
        }
        this.ClearPublicGuestTimer();
        this.Network.Disconnect();
        this.PublicPlayerName = CleanName;
        this.Lobby.JoinQueue(CleanName, PreferredColor || 'w', TimeSeconds, IncrementSeconds);
    }

    // Cancels an active public matchmaking search and restores the setup controls.
    LeavePublicLobbyQueue() {
        // Clears timers, leaves the PeerJS lobby, and resets the selector UI.
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        this.Selector.SetPublicSearching(false, '');
    }

    // Clears any pending guest room-join delay timer from a public lobby match.
    ClearPublicGuestTimer() {
        // Cancels PublicGuestTimerId if currently scheduled.
        if (this.PublicGuestTimerId !== null) {
            clearTimeout(this.PublicGuestTimerId);
            this.PublicGuestTimerId = null;
        }
    }

    // Handles status, error, and match-found events emitted by PublicLobbyManager.
    HandlePublicLobbyEvent(Payload) {
        // Updates the searching status text or reports lobby errors.
        if (!Payload || typeof Payload.Type !== 'string') {
            return;
        }
        if (Payload.Type === 'LobbyStatus') {
            this.Selector.SetPublicStatus(Payload.Message);
            return;
        }
        if (Payload.Type === 'LobbyError') {
            this.Selector.SetPublicSearching(false, Payload.Message);
            return;
        }

        // Transitions both matched players into an encrypted multiplayer room.
        if (Payload.Type === 'MatchFound' && typeof Payload.RoomCode === 'string') {
            const OpponentLabel = String(Payload.OpponentName || '').trim() || 'Opponent';
            this.Selector.SetPublicSearching(true, `Matched with ${OpponentLabel}! Starting game...`);
            if (Payload.Role === 'host') {
                this.Network.CreateRoom(
                    Payload.Color || 'w',
                    this.PublicPlayerName || 'Player',
                    Payload.TimeSeconds,
                    Payload.IncrementSeconds,
                    Payload.RoomCode
                );
                return;
            }
            this.ClearPublicGuestTimer();
            this.PublicGuestTimerId = setTimeout(() => {
                this.PublicGuestTimerId = null;
                this.Network.JoinRoom(Payload.RoomCode, this.PublicPlayerName || 'Player');
            }, GuestJoinDelayMs);
        }
    }

    // Transitions the UI from the setup screen into an active match session.
    ActivateMatchSession(Elo, OddsPieces, OddsTimes, PlayerColor, IsMultiplayer, IsSandbox, IsChess960, PresetFen) {
        // Resets timers, flips the board if playing Black, and reveals match panels.
        this.ClearBotTimer();
        this.ClearPremove();
        this.ClearPuzzleTimer();
        this.StopPuzzleRushClock();
        this.ResetRequestLimits();
        this.Selector.ResetMultiplayerState();
        this.InPuzzleMode = false;
        this.InTailoredPuzzleMode = false;
        this.TailoredScanning = false;
        this.InPuzzleRushMode = false;
        this.PuzzleRushFinished = false;
        this.ActivePuzzle = null;
        this.UpdateSidebarNavActive('');
        this.Board.SetHintSquare(null);
        this.Status.SetOpeningName('');
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.PuzzleBox) {
            this.PuzzleBox.classList.add('Hidden');
            this.PuzzleBox.innerHTML = '';
        }
        this.Busy = false;
        this.GameStarted = true;
        this.ReviewingGame = null;
        this.ActiveGameId = this.Store.CreateGameId();
        this.ActiveGameCreatedAt = Date.now();
        this.CelebratedVictory = false;
        this.PlayedEndFeedback = false;
        this.LastSoundMoveKey = '';
        this.LastCheckMoveKey = '';
        this.Physics.Reset();
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.Board.SetFlipped(PlayerColor === 'b');
        this.BotSelectorBox.classList.add('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.SandboxBox) {
            if (IsSandbox) {
                this.SandboxBox.classList.remove('Hidden');
            } else {
                this.SandboxBox.classList.add('Hidden');
            }
        }
        this.StatusBox.classList.remove('Hidden');
        this.MoveListBox.classList.remove('Hidden');
        this.GameControlsBox.classList.remove('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.Game.Start(Elo, OddsPieces, OddsTimes, PlayerColor, IsMultiplayer, IsSandbox, IsChess960 || 'standard', PresetFen || '');
        this.State = this.Game.GetState();
        this.UpdateSidebarLockState();
        this.RenderSavedGamesSidebar();
        this.StartClockTimer();
    }

    // Configures the initial White and Black chess clock durations and increment.
    ConfigureMatchClock(TimeSeconds, IncrementSeconds) {
        // Stops any previous clock and sets the new base time and increment.
        this.StopClockTimer();
        this.TimeControlSeconds = Number(TimeSeconds) || Zero;
        this.IncrementSeconds = Number(IncrementSeconds) || Zero;
        this.WhiteClockSeconds = this.TimeControlSeconds;
        this.BlackClockSeconds = this.TimeControlSeconds;
    }

    // Starts the 1-second interval timer when a timed chess clock is enabled.
    StartClockTimer() {
        // Exits if unlimited time control is selected or setInterval is unavailable.
        this.StopClockTimer();
        if (this.TimeControlSeconds <= Zero || typeof setInterval !== 'function') {
            return;
        }
        this.ClockTimerId = setInterval(() => this.TickMatchClock(), CooldownTickMs);
    }

    // Stops the active chess clock interval timer.
    StopClockTimer() {
        // Clears the clock interval identifier if active.
        if (this.ClockTimerId !== null) {
            if (typeof clearInterval === 'function') {
                clearInterval(this.ClockTimerId);
            }
            this.ClockTimerId = null;
        }
    }

    // Decrements the active side's clock by one second and enforces FIDE Article 6.9 timeout.
    TickMatchClock() {
        // Stops ticking if the game has ended or no time control is active.
        if (!this.GameStarted || !this.State || this.State.GameOver || this.TimeControlSeconds <= Zero) {
            this.StopClockTimer();
            return;
        }

        // Decrements the active side's remaining time and checks for flag fall.
        if (this.State.Turn === 'w') {
            this.WhiteClockSeconds = Math.max(Zero, this.WhiteClockSeconds - One);
            if (this.WhiteClockSeconds <= Zero) {
                this.HandleClockTimeout('w');
                return;
            }
        } else {
            this.BlackClockSeconds = Math.max(Zero, this.BlackClockSeconds - One);
            if (this.BlackClockSeconds <= Zero) {
                this.HandleClockTimeout('b');
                return;
            }
        }
        this.UpdateClocksInPlace(this.State);
        this.UpdateEmotiveMood(this.State);
    }

    // Adds the configured increment seconds to the side that just completed a move.
    ApplyClockIncrement(MovedColor) {
        // Adds IncrementSeconds when a timed clock is active and the game is still running.
        if (this.TimeControlSeconds <= Zero || this.IncrementSeconds <= Zero || !this.State || this.State.GameOver) {
            return;
        }
        if (MovedColor === 'w') {
            this.WhiteClockSeconds += this.IncrementSeconds;
        } else {
            this.BlackClockSeconds += this.IncrementSeconds;
        }
    }

    // Ends the match when FlaggedColor's clock reaches zero under FIDE Article 6.9.
    HandleClockTimeout(FlaggedColor) {
        // Stops timers, applies FIDE Article 6.9 timeout evaluation, and notifies peer.
        this.StopClockTimer();
        this.ClearBotTimer();
        this.Busy = false;
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.Game.Timeout(FlaggedColor);
        if (this.State && this.State.IsMultiplayer) {
            this.Network.SendPayload({ Type: 'Timeout', Color: FlaggedColor });
        }
        this.ApplyState(this.Game.GetState());
    }

    // Formats a duration in seconds as MM:SS for the chess clock badges.
    FormatClockTime(TotalSeconds) {
        // Computes zero-padded minutes and seconds.
        const Clamped = Math.max(Zero, Math.floor(Number(TotalSeconds) || Zero));
        const Minutes = Math.floor(Clamped / SixtySeconds);
        const Seconds = Clamped % SixtySeconds;
        const MinText = Minutes < Ten ? `0${Minutes}` : String(Minutes);
        const SecText = Seconds < Ten ? `0${Seconds}` : String(Seconds);
        return `${MinText}:${SecText}`;
    }

    // Renders the Sandbox editor panel for controlling both sides and adding/removing pieces.
    RenderSandboxPanel() {
        // Exits if the Sandbox container is missing or the current session is not Sandbox mode.
        if (!this.SandboxBox || !this.State || !this.State.IsSandbox) {
            return;
        }
        this.SandboxBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'sliders');
        const TitleText = document.createElement('span');
        TitleText.textContent = 'Sandbox Editor';
        Title.appendChild(Icon);
        Title.appendChild(TitleText);
        Panel.appendChild(Title);

        // Builds the Move Pieces and Remove Piece tool buttons.
        const ToolRow = document.createElement('div');
        ToolRow.className = 'HistoryControls';
        const MoveBtn = document.createElement('button');
        MoveBtn.type = 'button';
        MoveBtn.className = this.SandboxTool === 'move' ? 'HistoryButton ActiveSandboxTool' : 'HistoryButton';
        MoveBtn.textContent = 'Move Pieces';
        MoveBtn.addEventListener('click', () => {
            this.SandboxTool = 'move';
            this.SandboxPiece = '';
            this.Status.SetMessage('Move mode: control both White and Black.');
            this.ApplyState(this.Game.GetState());
        });
        const RemoveBtn = document.createElement('button');
        RemoveBtn.type = 'button';
        RemoveBtn.className = this.SandboxTool === 'remove' ? 'HistoryButton ActiveSandboxTool' : 'HistoryButton';
        RemoveBtn.textContent = 'Remove Piece';
        RemoveBtn.addEventListener('click', () => {
            this.SandboxTool = 'remove';
            this.SandboxPiece = '';
            this.Status.SetMessage('Click any square on the board to remove its piece.');
            this.ApplyState(this.Game.GetState());
        });
        ToolRow.appendChild(MoveBtn);
        ToolRow.appendChild(RemoveBtn);
        Panel.appendChild(ToolRow);

        // Appends the Add White Piece and Add Black Piece palettes.
        Panel.appendChild(this.BuildSandboxPaletteRow('Add White Piece:', SandboxPiecesWhite));
        Panel.appendChild(this.BuildSandboxPaletteRow('Add Black Piece:', SandboxPiecesBlack));

        // Appends turn-switching and board-clearing utility buttons.
        const UtilRow = document.createElement('div');
        UtilRow.className = 'HistoryControls';
        const TurnBtn = document.createElement('button');
        TurnBtn.type = 'button';
        TurnBtn.className = 'HistoryButton';
        TurnBtn.textContent = this.State.Turn === 'w' ? 'Turn: White (Switch)' : 'Turn: Black (Switch)';
        TurnBtn.addEventListener('click', () => {
            this.Game.SetActiveTurn(this.State.Turn !== 'w');
            this.ApplyState(this.Game.GetState());
        });
        const ClearBtn = document.createElement('button');
        ClearBtn.type = 'button';
        ClearBtn.className = 'HistoryButton';
        ClearBtn.textContent = 'Kings Only';
        ClearBtn.addEventListener('click', () => {
            this.Game.ClearBoardToKings();
            this.ApplyState(this.Game.GetState());
        });
        UtilRow.appendChild(TurnBtn);
        UtilRow.appendChild(ClearBtn);
        Panel.appendChild(UtilRow);

        // Appends a FEN input and Load FEN button for importing custom positions.
        const FenRow = document.createElement('div');
        FenRow.className = 'InlineInputRow';
        const FenInput = document.createElement('input');
        FenInput.type = 'text';
        FenInput.className = 'TextInput';
        FenInput.placeholder = 'Paste FEN to load...';
        const LoadFenBtn = document.createElement('button');
        LoadFenBtn.type = 'button';
        LoadFenBtn.className = 'HistoryButton';
        LoadFenBtn.textContent = 'Load FEN';
        LoadFenBtn.addEventListener('click', () => {
            this.LoadFenPosition(FenInput.value);
        });
        FenRow.appendChild(FenInput);
        FenRow.appendChild(LoadFenBtn);
        Panel.appendChild(FenRow);

        // Appends a PGN import row so players can load full games into move-by-move review.
        const PgnRow = document.createElement('div');
        PgnRow.className = 'InlineInputRow ExportBarRow';
        const PgnInput = document.createElement('input');
        PgnInput.type = 'text';
        PgnInput.className = 'TextInput';
        PgnInput.placeholder = 'Paste PGN to import...';
        const ImportPgnBtn = document.createElement('button');
        ImportPgnBtn.type = 'button';
        ImportPgnBtn.className = 'HistoryButton';
        ImportPgnBtn.textContent = 'Import PGN';
        ImportPgnBtn.addEventListener('click', () => {
            this.ImportPgnGame(PgnInput.value);
        });
        PgnRow.appendChild(PgnInput);
        PgnRow.appendChild(ImportPgnBtn);
        Panel.appendChild(PgnRow);
        this.SandboxBox.appendChild(Panel);
    }

    // Parses a pasted PGN string, archives it to localStorage, and opens it for review.
    ImportPgnGame(PgnText) {
        // Extracts SAN tokens via PuzzleManager and replays them on a scratch ChessGame.
        const Tokens = this.Puzzles.ExtractSanTokensFromPgn(PgnText);
        if (Tokens.length === Zero) {
            this.Status.SetMessage('Could not parse any moves from that PGN.');
            this.Status.Render(this.State);
            return;
        }
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        let AppliedCount = Zero;
        for (let Index = Zero; Index < Tokens.length; Index += One) {
            const Uci = this.Puzzles.ResolveSanToUci(Scratch, Tokens[Index]);
            if (!Uci) {
                break;
            }
            Scratch.PlayerMove(Uci);
            AppliedCount += One;
        }
        if (AppliedCount === Zero) {
            this.Status.SetMessage('No legal moves found in the pasted PGN.');
            this.Status.Render(this.State);
            return;
        }
        const FinalState = Scratch.GetState();
        const Opening = this.Openings.DetectOpening(FinalState.SanHistory);
        const GameId = this.Store.CreateGameId();
        const Record = {
            Id: GameId,
            CreatedAt: Date.now(),
            UpdatedAt: Date.now(),
            Mode: 'imported',
            OpponentLabel: Opening || 'Imported PGN',
            OpeningName: Opening,
            PlayerColor: 'w',
            BotElo: DefaultBotElo,
            IsMultiplayer: false,
            IsSandbox: false,
            GameOver: Boolean(FinalState.GameOver),
            Result: FinalState.Result || 'Imported Game',
            Turn: FinalState.Turn,
            InCheck: Boolean(FinalState.InCheck),
            LastSpecialText: FinalState.LastSpecialText || '',
            Fen: FinalState.Fen,
            SanHistory: FinalState.SanHistory.slice(),
            History: FinalState.History.slice(),
            Frames: FinalState.Frames.map((Frame) => ({
                Fen: Frame.Fen,
                LastMove: Frame.LastMove || null,
                CheckedKingSquare: Frame.CheckedKingSquare || null,
                CheckmatedKingSquare: Frame.CheckmatedKingSquare || null
            }))
        };
        this.Store.SaveGame(Record);
        this.OpenSavedGame(GameId);
    }

    // Copies a shareable ?Fen= URL for the currently displayed board position.
    CopyFenLinkToClipboard() {
        // Builds a full page URL with the encoded FEN query parameter and copies it.
        const SourceState = this.ReviewingGame || this.State;
        if (!SourceState) {
            return;
        }
        const ActiveFrame = SourceState.Frames && SourceState.Frames[this.ViewedFrameIndex];
        const FenText = ActiveFrame ? ActiveFrame.Fen : SourceState.Fen;
        const BaseUrl = (window.location && window.location.href)
            ? window.location.href.split('?')[Zero].split('#')[Zero]
            : '';
        const ShareUrl = `${BaseUrl}?Fen=${encodeURIComponent(FenText)}`;
        this.Selector.CopyTextToClipboard(ShareUrl, 'Position link copied!');
        this.Status.SetMessage('Shareable position link copied to clipboard!');
        this.Status.Render(SourceState);
    }

    // Loads a custom FEN position into the game engine and updates the UI.
    LoadFenPosition(FenString) {
        // Validates and applies the FEN string via ChessGame.LoadFen.
        const Loaded = this.Game.LoadFen(FenString);
        if (!Loaded) {
            this.Status.SetMessage('Invalid FEN string.');
            this.Status.Render(this.State);
            return;
        }
        this.Status.SetMessage('FEN position loaded.');
        this.ApplyState(this.Game.GetState());
    }

    // Copies the current game's PGN notation to the clipboard.
    CopyPgnToClipboard() {
        // Generates the PGN string from the active game or saved review record.
        const SourceState = this.ReviewingGame || this.State;
        if (!SourceState) {
            return;
        }
        let PgnText = '';
        if (this.ReviewingGame) {
            const Moves = this.ReviewingGame.SanHistory || this.ReviewingGame.History || [];
            const Pairs = [];
            for (let Index = Zero; Index < Moves.length; Index += Two) {
                const MoveNum = Math.floor(Index / Two) + One;
                const WhiteMove = Moves[Index];
                const BlackMove = Index + One < Moves.length ? ` ${Moves[Index + One]}` : '';
                Pairs.push(`${MoveNum}. ${WhiteMove}${BlackMove}`);
            }
            PgnText = Pairs.join(' ') || 'No moves played yet.';
        } else {
            PgnText = this.Game.GeneratePgn() || 'No moves played yet.';
        }
        this.Selector.CopyTextToClipboard(PgnText, 'PGN copied!');
        this.Status.SetMessage('PGN copied to clipboard!');
        this.Status.Render(SourceState);
    }

    // Copies the current board position's FEN string to the clipboard.
    CopyFenToClipboard() {
        // Reads the currently viewed frame's FEN string and copies it to the clipboard.
        const SourceState = this.ReviewingGame || this.State;
        if (!SourceState) {
            return;
        }
        const ActiveFrame = SourceState.Frames && SourceState.Frames[this.ViewedFrameIndex];
        const FenText = ActiveFrame ? ActiveFrame.Fen : SourceState.Fen;
        this.Selector.CopyTextToClipboard(FenText, 'FEN copied!');
        this.Status.SetMessage('FEN copied to clipboard!');
        this.Status.Render(SourceState);
    }

    // Builds a row of 6 piece buttons for placing White or Black pieces on the board.
    BuildSandboxPaletteRow(LabelText, PiecesArray) {
        // Creates the label and 6-button piece grid.
        const Wrapper = document.createElement('div');
        Wrapper.className = 'SelectorRow';
        const Label = document.createElement('label');
        Label.textContent = LabelText;
        const Grid = document.createElement('div');
        Grid.className = 'SandboxPieceGrid';
        for (let Index = Zero; Index < PiecesArray.length; Index += One) {
            const Item = PiecesArray[Index];
            const Btn = document.createElement('button');
            Btn.type = 'button';
            const IsSelected = this.SandboxTool === 'add' && this.SandboxPiece === Item.Code;
            Btn.className = IsSelected ? 'SandboxPieceButton ActiveSandboxTool' : 'SandboxPieceButton';
            const Img = document.createElement('img');
            Img.src = Item.ImagePath;
            Img.alt = Item.Name;
            Btn.appendChild(Img);
            Btn.addEventListener('click', () => {
                if (this.SandboxTool === 'add' && this.SandboxPiece === Item.Code) {
                    this.SandboxTool = 'move';
                    this.SandboxPiece = '';
                    this.Status.SetMessage('Move mode: control both White and Black.');
                } else {
                    this.SandboxTool = 'add';
                    this.SandboxPiece = Item.Code;
                    this.Status.SetMessage(`Click any square on the board to add ${Item.Name}.`);
                }
                this.ApplyState(this.Game.GetState());
            });
            Grid.appendChild(Btn);
        }
        Wrapper.appendChild(Label);
        Wrapper.appendChild(Grid);
        return Wrapper;
    }

    // Removes any stale ?Room= parameter from the browser address bar without reloading.
    ClearRoomQueryFromUrl() {
        // Uses window.history.replaceState when available to strip the query string.
        if (window.history && window.history.replaceState && window.location && window.location.href) {
            const CleanUrl = window.location.href.split('?')[Zero].split('#')[Zero];
            window.history.replaceState({}, '', CleanUrl);
        }
    }

    // Handles incoming multiplayer events from the remote opponent.
    HandleNetworkEvent(Payload) {
        // Starts the match when an opponent joins the host or when the guest connects.
        if (Payload.Type === 'OpponentJoined' || Payload.Type === 'JoinedRoom') {
            const AssignedColor = Payload.Color || 'w';
            this.OpponentName = String(Payload.OpponentName || '').trim() || 'Opponent';
            this.ConfigureMatchClock(Payload.TimeSeconds, Payload.IncrementSeconds);
            const PresetFen = typeof Payload.InitialFen === 'string' ? Payload.InitialFen : '';
            const VariantName = typeof Payload.Variant === 'string' && Payload.Variant ? Payload.Variant : 'standard';
            this.ActivateMatchSession(DefaultBotElo, '', One, AssignedColor, true, false, VariantName, PresetFen);
            if (this.FairPlay) {
                this.FairPlay.StartMatch({
                    IsMultiplayer: true,
                    IsTournament: Boolean(this.ActiveTournamentMatch),
                    LocalColor: AssignedColor
                });
            }
            this.Status.SetRoomCode(this.Network.RoomCode);
            const VariantTag = this.FormatVariantTag(VariantName);
            this.Status.SetMessage(`Multiplayer vs ${this.OpponentName} (${AssignedColor === 'w' ? 'White' : 'Black'})${VariantTag}.`);
            this.ApplyState(this.Game.GetState());
            return;
        }

        // Awards an immediate win to the local player if the remote opponent leaves or disconnects.
        if (Payload.Type === 'OpponentDisconnected') {
            if (this.GameStarted && this.State && this.State.IsMultiplayer && !this.State.GameOver) {
                const OpponentColor = this.State.PlayerColor === 'w' ? 'b' : 'w';
                this.Game.ForfeitDisconnect(OpponentColor);
                this.Status.SetMessage(`${this.OpponentName || 'Opponent'} left the game — you win!`);
                this.ApplyState(this.Game.GetState());
            }
            return;
        }

        // Dispatches active match synchronization events.
        if (!this.GameStarted || !this.State || !this.State.IsMultiplayer) {
            return;
        }
        this.ProcessMatchNetworkPayload(Payload);
    }

    // Processes moves, draw offers, resignations, and undo requests during a multiplayer game.
    ProcessMatchNetworkPayload(Payload) {
        // Validates turn ownership and UCI format before applying an opponent's move.
        const OpponentColor = this.State.PlayerColor === 'w' ? 'b' : 'w';
        if (Payload.Type === 'FairPlayPulse') {
            if (this.FairPlay) {
                this.FairPlay.ReceiveOpponentPulse(Payload);
            }
            return;
        }
        if (Payload.Type === 'Move' && typeof Payload.MoveUci === 'string') {
            if (this.State.Turn !== OpponentColor || !ValidUciPattern.test(Payload.MoveUci)) {
                return;
            }
            const BeforeFen = this.State.Fen || '';
            const IsBook = Boolean(this.Openings && this.Openings.DetectOpening(this.State.SanHistory || []));
            this.HideDrawOfferPrompt();
            this.Game.PlayerMove(Payload.MoveUci);
            this.ApplyClockIncrement(OpponentColor);
            if (this.FairPlay) {
                this.FairPlay.RecordOpponentMovePlayed(BeforeFen, Payload.MoveUci, IsBook, this.Bot);
            }
            this.ApplyState(this.Game.GetState());
            return;
        }

        // Handles clock timeout notifications and post-game rematch requests/acceptances.
        if (Payload.Type === 'Timeout') {
            const FlaggedColor = Payload.Color === 'b' ? 'b' : 'w';
            this.StopClockTimer();
            this.HideDrawOfferPrompt();
            this.Game.Timeout(FlaggedColor);
            this.ApplyState(this.Game.GetState());
            return;
        }
        if (Payload.Type === 'RematchRequest') {
            this.ShowRematchPrompt();
            return;
        }
        if (Payload.Type === 'RematchAccept') {
            this.HideDrawOfferPrompt();
            this.ExecuteMultiplayerRematch();
            return;
        }
        if (Payload.Type === 'RematchDecline') {
            this.Status.SetMessage('Opponent declined the rematch request.');
            this.Status.Render(this.State);
            return;
        }

        // Enforces the 3-offer limit on incoming draw offers and handles draw responses.
        if (Payload.Type === 'DrawOffer') {
            if (this.OpponentDrawRequestsUsed >= MaxDrawRequests || this.State.GameOver) {
                return;
            }
            this.OpponentDrawRequestsUsed += One;
            this.ShowDrawOfferPrompt();
            return;
        }
        if (Payload.Type === 'DrawAccept') {
            this.HideDrawOfferPrompt();
            this.Game.AcceptDraw();
            this.ApplyState(this.Game.GetState());
            return;
        }
        if (Payload.Type === 'DrawDecline') {
            this.Status.SetMessage('Opponent declined the draw offer.');
            this.Status.Render(this.State);
            return;
        }

        // Binds incoming resignation strictly to OpponentColor so a peer cannot resign for you.
        if (Payload.Type === 'Resign') {
            this.HideDrawOfferPrompt();
            this.Game.Resign(OpponentColor);
            this.ApplyState(this.Game.GetState());
            return;
        }

        // Enforces the 3-request limit and opponent color binding on incoming undo messages.
        if (Payload.Type === 'UndoRequest') {
            if (this.OpponentUndoRequestsUsed >= MaxUndoRequests || !this.Game.CanUndo()) {
                return;
            }
            this.OpponentUndoRequestsUsed += One;
            this.ShowUndoRequestPrompt(OpponentColor);
        } else if (Payload.Type === 'UndoAccept') {
            this.HideDrawOfferPrompt();
            if (typeof Payload.TargetPly === 'number' && Payload.TargetPly >= Zero && Payload.TargetPly <= this.Game.History.length) {
                this.Game.UndoToPly(Payload.TargetPly);
            } else {
                this.Game.Undo();
            }
            this.Status.SetMessage('Opponent accepted the undo request.');
            this.ApplyState(this.Game.GetState());
        } else if (Payload.Type === 'UndoDecline') {
            this.Status.SetMessage('Opponent declined the undo request.');
            this.Status.Render(this.State);
        }
    }

    // Displays an inline prompt when the multiplayer opponent offers a draw.
    ShowDrawOfferPrompt() {
        // Renders the accept/decline prompt for a draw offer.
        this.ShowPeerPrompt(
            'Opponent offers a draw',
            'Accept Draw',
            () => {
                this.HideDrawOfferPrompt();
                this.Game.AcceptDraw();
                this.Network.SendPayload({ Type: 'DrawAccept' });
                this.ApplyState(this.Game.GetState());
            },
            () => {
                this.HideDrawOfferPrompt();
                this.Network.SendPayload({ Type: 'DrawDecline' });
            }
        );
    }

    // Displays an inline prompt when the multiplayer opponent requests to undo a move.
    ShowUndoRequestPrompt(RequesterColor) {
        // Renders the accept/decline prompt for an undo request.
        this.ShowPeerPrompt(
            'Opponent requests to undo the last move',
            'Accept Undo',
            () => {
                this.HideDrawOfferPrompt();
                if (RequesterColor) {
                    this.Game.UndoForColor(RequesterColor);
                } else {
                    this.Game.Undo();
                }
                this.Network.SendPayload({
                    Type: 'UndoAccept',
                    TargetPly: this.Game.History.length
                });
                this.Status.SetMessage('Undo accepted.');
                this.ApplyState(this.Game.GetState());
            },
            () => {
                this.HideDrawOfferPrompt();
                this.Network.SendPayload({ Type: 'UndoDecline' });
            }
        );
    }

    // Sends a rematch request to the multiplayer opponent after a game finishes.
    HandleRematchClick() {
        // Validates that the match is a finished multiplayer game before sending RematchRequest.
        if (!this.GameStarted || !this.State || !this.State.IsMultiplayer || !this.State.GameOver) {
            return;
        }
        this.Network.SendPayload({ Type: 'RematchRequest' });
        this.Status.SetMessage('Rematch request sent to opponent.');
        this.Status.Render(this.State);
    }

    // Displays the centered blur modal when the opponent requests a rematch.
    ShowRematchPrompt() {
        // Renders the accept/decline modal for a multiplayer rematch.
        this.ShowPeerPrompt(
            'Opponent wants a rematch',
            'Accept Rematch',
            () => {
                this.HideDrawOfferPrompt();
                this.Network.SendPayload({ Type: 'RematchAccept' });
                this.ExecuteMultiplayerRematch();
            },
            () => {
                this.HideDrawOfferPrompt();
                this.Network.SendPayload({ Type: 'RematchDecline' });
            }
        );
    }

    // Swaps sides and starts a fresh multiplayer game in the same room.
    ExecuteMultiplayerRematch() {
        // Flips the local player's color, resets clocks and limits, and restarts the board.
        const NextColor = (this.State && this.State.PlayerColor === 'w') ? 'b' : 'w';
        this.ConfigureMatchClock(this.TimeControlSeconds, this.IncrementSeconds);
        this.ActivateMatchSession(DefaultBotElo, '', One, NextColor, true, false);
        this.Status.SetRoomCode(this.Network.RoomCode);
        this.Status.SetMessage(`Rematch started vs ${this.OpponentName} (${NextColor === 'w' ? 'White' : 'Black'}).`);
        this.ApplyState(this.Game.GetState());
    }

    // Builds and mounts a two-button peer confirmation prompt inside DrawOfferBox.
    ShowPeerPrompt(TitleText, AcceptLabel, OnAccept, OnDecline) {
        // Creates the panel header and Accept / Decline buttons.
        this.DrawOfferBox.innerHTML = '';
        this.DrawOfferBox.classList.remove('Hidden');
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Title = document.createElement('h3');
        Title.textContent = TitleText;
        const BtnRow = document.createElement('div');
        BtnRow.className = 'Controls';
        const AcceptBtn = document.createElement('button');
        AcceptBtn.type = 'button';
        AcceptBtn.className = 'PrimaryButton';
        AcceptBtn.textContent = AcceptLabel;
        AcceptBtn.addEventListener('click', OnAccept);
        const DeclineBtn = document.createElement('button');
        DeclineBtn.type = 'button';
        DeclineBtn.className = 'SecondaryButton';
        DeclineBtn.textContent = 'Decline';
        DeclineBtn.addEventListener('click', OnDecline);
        BtnRow.appendChild(AcceptBtn);
        BtnRow.appendChild(DeclineBtn);
        Panel.appendChild(Title);
        Panel.appendChild(BtnRow);
        this.DrawOfferBox.appendChild(Panel);
    }

    // Hides and clears the incoming multiplayer prompt panel.
    HideDrawOfferPrompt() {
        // Adds the Hidden class to the prompt container.
        if (this.DrawOfferBox) {
            this.DrawOfferBox.classList.add('Hidden');
            this.DrawOfferBox.innerHTML = '';
        }
    }

    // Cancels any scheduled bot timer or pending Stockfish search to prevent stale callbacks.
    ClearBotTimer() {
        // Clears the active timeout identifier and cancels any pending Stockfish callback.
        if (this.BotTimerId !== null) {
            clearTimeout(this.BotTimerId);
            this.BotTimerId = null;
        }
        if (this.Bot && this.Bot.ClearPendingSearch) {
            this.Bot.ClearPendingSearch();
        }
    }

    // Cancels any active cooldown timers for the Undo and Draw Request buttons.
    ClearCooldownTimers() {
        // Clears the undo and draw cooldown timeout identifiers if active.
        if (this.UndoCooldownTimerId !== null) {
            clearTimeout(this.UndoCooldownTimerId);
            this.UndoCooldownTimerId = null;
        }
        if (this.DrawCooldownTimerId !== null) {
            clearTimeout(this.DrawCooldownTimerId);
            this.DrawCooldownTimerId = null;
        }
    }

    // Resets the per-game undo and draw request counters and cooldowns.
    ResetRequestLimits() {
        // Clears cooldown timers and resets used counts to zero.
        this.ClearCooldownTimers();
        this.UndoRequestsUsed = Zero;
        this.DrawRequestsUsed = Zero;
        this.OpponentUndoRequestsUsed = Zero;
        this.OpponentDrawRequestsUsed = Zero;
        this.UndoCooldownSeconds = Zero;
        this.DrawCooldownSeconds = Zero;
        this.UpdateRequestButtons();
    }

    // Starts the 10-second cooldown timer on the Undo button.
    StartUndoCooldown() {
        // Initializes the 10-second countdown and schedules the first tick.
        if (this.UndoCooldownTimerId !== null) {
            clearTimeout(this.UndoCooldownTimerId);
        }
        this.UndoCooldownSeconds = RequestCooldownSeconds;
        this.UpdateRequestButtons();
        this.UndoCooldownTimerId = setTimeout(() => this.TickUndoCooldown(), CooldownTickMs);
    }

    // Advances the Undo button cooldown timer by one second.
    TickUndoCooldown() {
        // Decrements the remaining seconds and reschedules if still cooling down.
        this.UndoCooldownTimerId = null;
        if (this.UndoCooldownSeconds > Zero) {
            this.UndoCooldownSeconds -= One;
        }
        this.UpdateRequestButtons();
        if (this.UndoCooldownSeconds > Zero) {
            this.UndoCooldownTimerId = setTimeout(() => this.TickUndoCooldown(), CooldownTickMs);
        }
    }

    // Starts the 10-second cooldown timer on the Draw Request button.
    StartDrawCooldown() {
        // Initializes the 10-second countdown and schedules the first tick.
        if (this.DrawCooldownTimerId !== null) {
            clearTimeout(this.DrawCooldownTimerId);
        }
        this.DrawCooldownSeconds = RequestCooldownSeconds;
        this.UpdateRequestButtons();
        this.DrawCooldownTimerId = setTimeout(() => this.TickDrawCooldown(), CooldownTickMs);
    }

    // Advances the Draw Request button cooldown timer by one second.
    TickDrawCooldown() {
        // Decrements the remaining seconds and reschedules if still cooling down.
        this.DrawCooldownTimerId = null;
        if (this.DrawCooldownSeconds > Zero) {
            this.DrawCooldownSeconds -= One;
        }
        this.UpdateRequestButtons();
        if (this.DrawCooldownSeconds > Zero) {
            this.DrawCooldownTimerId = setTimeout(() => this.TickDrawCooldown(), CooldownTickMs);
        }
    }

    // Updates the text labels and disabled states of the Undo and Draw Request buttons.
    UpdateRequestButtons() {
        // Computes remaining undo attempts and updates the Undo button label and state.
        const UndoRemaining = MaxUndoRequests - this.UndoRequestsUsed;
        if (this.UndoButton) {
            let UndoLabel = `Undo (${UndoRemaining}/${MaxUndoRequests})`;
            if (UndoRemaining <= Zero) {
                UndoLabel = `Undo (${Zero}/${MaxUndoRequests})`;
                this.UndoButton.disabled = true;
            } else if (this.UndoCooldownSeconds > Zero) {
                UndoLabel = `Undo (${this.UndoCooldownSeconds}s)`;
                this.UndoButton.disabled = true;
            } else {
                this.UndoButton.disabled = false;
            }
            if (this.UndoButtonText) {
                this.UndoButtonText.textContent = UndoLabel;
            }
        }

        // Computes remaining draw attempts and updates the Draw Request button label and state.
        const DrawRemaining = MaxDrawRequests - this.DrawRequestsUsed;
        if (this.DrawButton) {
            let DrawLabel = `Draw Request (${DrawRemaining}/${MaxDrawRequests})`;
            if (DrawRemaining <= Zero) {
                DrawLabel = `Draw Request (${Zero}/${MaxDrawRequests})`;
                this.DrawButton.disabled = true;
            } else if (this.DrawCooldownSeconds > Zero) {
                DrawLabel = `Draw Request (${this.DrawCooldownSeconds}s)`;
                this.DrawButton.disabled = true;
            } else {
                this.DrawButton.disabled = false;
            }
            if (this.DrawButtonText) {
                this.DrawButtonText.textContent = DrawLabel;
            }
        }
        if (this.WorkspaceLayout && this.WorkspaceLayout.classList.contains('MobileZeroScrollMode')) {
            this.SyncMobileBoardShell();
        }
    }

    // Displays the promotion piece selector for a pawn reaching the promotion rank.
    ShowPromotionPicker(BaseMove) {
        // Builds the promotion panel with Queen, Rook, Bishop, and Knight SVG buttons.
        this.PromotionBox.innerHTML = '';
        this.PromotionBox.classList.remove('Hidden');
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Title = document.createElement('h3');
        Title.textContent = 'Choose promotion piece';
        Panel.appendChild(Title);
        const ChoicesRow = document.createElement('div');
        ChoicesRow.className = 'PromotionChoices';

        // Selects White or Black promotion piece assets matching the active turn side.
        const ChoicesList = (this.State && this.State.Turn === 'b') ? PromotionChoicesBlack : PromotionChoicesWhite;
        for (let Index = Zero; Index < ChoicesList.length; Index += One) {
            const Choice = ChoicesList[Index];
            const Button = document.createElement('button');
            Button.type = 'button';
            Button.className = 'PromotionButton';
            const PieceImg = document.createElement('img');
            PieceImg.src = Choice.ImagePath;
            PieceImg.alt = Choice.Name;
            const Label = document.createElement('span');
            Label.textContent = Choice.Name;
            Button.appendChild(PieceImg);
            Button.appendChild(Label);
            Button.addEventListener('click', () => {
                this.HidePromotionPicker();
                this.SendMove(BaseMove + Choice.Code);
            });
            ChoicesRow.appendChild(Button);
        }

        // Appends the choice buttons to the promotion panel.
        Panel.appendChild(ChoicesRow);
        this.PromotionBox.appendChild(Panel);
    }

    // Hides and clears the pawn promotion selector panel.
    HidePromotionPicker() {
        // Adds the Hidden class and empties the promotion container.
        if (this.PromotionBox) {
            this.PromotionBox.classList.add('Hidden');
            this.PromotionBox.innerHTML = '';
        }
    }

    // Applies a player move and broadcasts it or schedules the bot's reply.
    SendMove(MoveUci) {
        // Routes moves to the local puzzle verifier, Band Test-Out, or active Lesson walkthrough.
        if (this.LessonPhase === 'testout') {
            this.HandleBandTestMove(MoveUci);
            return;
        }
        if (this.LessonPhase === 'walkthrough') {
            this.HandleLessonWalkthroughMove(MoveUci);
            return;
        }
        if (this.InPuzzleMode) {
            this.HandlePuzzlePlayerMove(MoveUci);
            return;
        }

        // Ignores move attempts while busy, before game start, or when not player's turn.
        if (this.Busy || !this.GameStarted || !this.IsLocalPlayerTurn()) {
            return;
        }

        // Executes the player move on the local ChessGame engine.
        const MovedColor = this.State.Turn;
        const Applied = this.Game.PlayerMove(MoveUci);
        if (!Applied) {
            this.Status.SetMessage('Illegal move.');
            this.Status.Render(this.State);
            return;
        }

        // Updates the clock increment, UI, and either sends the move to peer or schedules bot.
        this.ApplyClockIncrement(MovedColor);
        this.HideDrawOfferPrompt();
        this.ApplyState(this.Game.GetState());
        if (this.State.IsSandbox) {
            return;
        }
        if (this.State.IsMultiplayer) {
            if (this.FairPlay) {
                this.FairPlay.RecordLocalMovePlayed();
            }
            this.Network.SendPayload({ Type: 'Move', MoveUci: MoveUci });
            return;
        }
        if (!this.State.GameOver && this.State.Turn !== this.State.PlayerColor) {
            this.ScheduleBotTurn();
        }
    }

    // Schedules the bot to compute and play its move after a random 1-5s delay.
    ScheduleBotTurn() {
        // Marks the controller busy and schedules the bot execution callback.
        this.ClearBotTimer();
        this.Busy = true;
        const DelayMs = this.Bot.GetThinkingDelay();
        this.BotTimerId = setTimeout(() => {
            this.BotTimerId = null;
            this.ExecuteBotTurn();
        }, DelayMs);
    }

    // Computes and applies a single bot move using Stockfish, chaining extra moves if odds apply.
    ExecuteBotTurn() {
        // Requests an Elo-scaled move from Stockfish and applies it when ready.
        if (!this.State || this.State.GameOver) {
            this.Busy = false;
            return;
        }
        const BotIsWhite = this.State.PlayerColor === 'b';
        const ActiveMatchId = this.ActiveGameId;
        this.Bot.ChooseMoveAsync(this.Game, this.State.BotElo, BotIsWhite, (BotMoveUci) => {
            if (!this.GameStarted || this.ActiveGameId !== ActiveMatchId || !this.State || this.State.GameOver) {
                this.Busy = false;
                return;
            }
            if (BotMoveUci) {
                this.Game.ApplyBotMove(BotMoveUci);
                this.ApplyClockIncrement(BotIsWhite ? 'w' : 'b');
            }
            this.ApplyState(this.Game.GetState());
            if (!this.State.GameOver && this.State.Turn !== this.State.PlayerColor) {
                this.ScheduleBotTurn();
                return;
            }
            this.Busy = false;
        });
    }

    // Handles the player's request to offer a draw to the bot or multiplayer opponent.
    HandleAskForDraw() {
        // Ignores draw offers if the game is not active or the bot is thinking.
        if (!this.GameStarted || this.Busy || !this.State || this.State.GameOver) {
            return;
        }

        // Enforces the maximum of 3 draw requests per game and the 10-second cooldown.
        if (this.DrawRequestsUsed >= MaxDrawRequests) {
            this.Status.SetMessage('You can only ask for a draw 3 times per game.');
            this.Status.Render(this.State);
            return;
        }
        if (this.DrawCooldownSeconds > Zero) {
            this.Status.SetMessage(`Draw request is on cooldown (${this.DrawCooldownSeconds}s remaining).`);
            this.Status.Render(this.State);
            return;
        }
        this.DrawRequestsUsed += One;
        this.StartDrawCooldown();

        // Sends a DrawOffer packet in multiplayer mode.
        this.HidePromotionPicker();
        if (this.State.IsMultiplayer) {
            this.Network.SendPayload({ Type: 'DrawOffer' });
            this.Status.SetMessage('Draw offer sent to opponent.');
            this.Status.Render(this.State);
            return;
        }

        // Evaluates the position and checks whether the bot accepts the draw offer.
        const CurrentScore = this.Bot.EvaluateBoard(this.Game.Board);
        const Accepted = this.Game.OfferDraw(CurrentScore);
        if (Accepted) {
            this.Status.SetMessage('Draw agreed.');
            this.ApplyState(this.Game.GetState());
        } else {
            const BotName = GetBotName(this.State.BotElo);
            this.Status.SetMessage(`${BotName} declined the draw offer.`);
            this.Status.Render(this.State);
        }
    }

    // Handles the player's decision to resign the current game.
    HandleResign() {
        // Ignores resignation if the game is not active.
        if (!this.GameStarted || !this.State || this.State.GameOver) {
            return;
        }

        // Stops any active bot timer, records resignation, and notifies opponent if multiplayer.
        this.ClearBotTimer();
        this.Busy = false;
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        const ResigningColor = this.State.PlayerColor;
        this.Game.Resign(ResigningColor);
        if (this.State.IsMultiplayer) {
            this.Network.SendPayload({ Type: 'Resign', Color: ResigningColor });
        }
        this.ApplyState(this.Game.GetState());
    }

    // Reverts the last move in bot mode or sends an undo request to the opponent in multiplayer.
    Undo() {
        // Validates that the game has started and at least one move can be undone.
        if (!this.GameStarted || !this.State) {
            return;
        }
        if (!this.Game.CanUndo()) {
            this.Status.SetMessage('No moves to undo.');
            this.Status.Render(this.State);
            return;
        }
        if (this.State.IsSandbox) {
            this.HidePromotionPicker();
            this.Game.Undo();
            this.Status.SetMessage('Sandbox action undone.');
            this.ApplyState(this.Game.GetState());
            return;
        }
        if (this.State.GameOver) {
            return;
        }

        // Enforces the maximum of 3 undo requests per game and the 10-second cooldown.
        if (this.UndoRequestsUsed >= MaxUndoRequests) {
            this.Status.SetMessage('You can only ask for an undo 3 times per game.');
            this.Status.Render(this.State);
            return;
        }
        if (this.UndoCooldownSeconds > Zero) {
            this.Status.SetMessage(`Undo is on cooldown (${this.UndoCooldownSeconds}s remaining).`);
            this.Status.Render(this.State);
            return;
        }
        this.UndoRequestsUsed += One;
        this.StartUndoCooldown();

        // Sends an undo request to the opponent for approval when in multiplayer mode.
        this.HidePromotionPicker();
        if (this.State.IsMultiplayer) {
            this.Network.SendPayload({
                Type: 'UndoRequest',
                RequesterColor: this.State.PlayerColor
            });
            this.Status.SetMessage('Undo request sent to opponent.');
            this.Status.Render(this.State);
            return;
        }

        // Stops any active bot timer and reverts back to the player's turn in bot mode.
        this.ClearBotTimer();
        this.Busy = false;
        this.HideDrawOfferPrompt();
        this.Game.UndoForColor(this.State.PlayerColor);
        this.Status.SetMessage('Move undone.');
        this.ApplyState(this.Game.GetState());
        if (!this.State.GameOver && this.State.Turn !== this.State.PlayerColor) {
            this.ScheduleBotTurn();
        }
    }

    // Displays a historical move frame on the board without reverting the game.
    SelectHistoryFrame(FrameIndex) {
        // Validates the requested frame index against the recorded frames array.
        const SourceState = this.ReviewingGame || this.State;
        if (!SourceState || !SourceState.Frames || FrameIndex < Zero || FrameIndex >= SourceState.Frames.length) {
            return;
        }

        // Updates the viewed frame index and refreshes the move list navigation UI.
        this.RetryMistakeState = null;
        this.HidePromotionPicker();
        this.ViewedFrameIndex = FrameIndex;
        const LatestIndex = SourceState.Frames.length - One;
        const DisplayMoves = SourceState.SanHistory || SourceState.History || [];
        const MoveReviews = this.ActiveReviewReport ? this.ActiveReviewReport.MoveReviews : null;
        this.Moves.Render(DisplayMoves, this.ViewedFrameIndex, LatestIndex, MoveReviews);

        // Renders a read-only frame during review or historical inspection, or live board at end.
        if (!this.ReviewingGame && this.ViewedFrameIndex === LatestIndex) {
            this.Board.ApplyState(this.State, this.IsLocalPlayerTurn());
        } else {
            this.Board.ApplyHistoricalFrame(SourceState.Frames[this.ViewedFrameIndex]);
        }
        this.SyncReviewForViewedFrame();
    }

    // Plays a tactile UI click sound whenever any interactive UI control is clicked.
    HandleGlobalUiClick(Event) {
        // Skips board squares (which use move/capture sounds) and disabled buttons.
        if (!this.Feedback || !Event || !Event.target || typeof Event.target.closest !== 'function') {
            return;
        }
        if (Event.target.closest('.Grid')) {
            return;
        }
        const ClickedControl = Event.target.closest('button, select, input, .SavedGameCard, .SidebarLogo, .MoveToken');
        if (!ClickedControl || ClickedControl.disabled) {
            return;
        }
        this.Feedback.PlayUiTap();
    }

    // Handles keyboard shortcuts: Left/Right arrows (step moves), F (flip board), H (puzzle hint).
    HandleReviewKeydown(Event) {
        // Ignores keystrokes when focused inside a text input or select control.
        if (!Event) {
            return;
        }
        const ActiveTag = document.activeElement ? document.activeElement.tagName : '';
        if (ActiveTag === 'INPUT' || ActiveTag === 'TEXTAREA' || ActiveTag === 'SELECT') {
            return;
        }
        const KeyLower = String(Event.key || '').toLowerCase();
        if (KeyLower === 'f' && (this.GameStarted || this.ReviewingGame)) {
            Event.preventDefault();
            this.Board.SetFlipped(!this.Board.Flipped);
            this.Board.Render(this.Board.LegalMoves, this.Board.LastMove);
            this.UpdateEvalBarForFrame(this.ViewedFrameIndex);
            this.Feedback.PlayUiTap();
            return;
        }
        if (KeyLower === 'h' && this.InPuzzleMode && !this.InPuzzleRushMode) {
            Event.preventDefault();
            this.ShowPuzzleHint();
            return;
        }
        if (Event.key !== 'ArrowLeft' && Event.key !== 'ArrowRight') {
            return;
        }
        const SourceState = this.ReviewingGame || (this.GameStarted ? this.State : null);
        if (!SourceState || !SourceState.Frames || SourceState.Frames.length <= One) {
            return;
        }
        if (Event.key === 'ArrowLeft' && this.ViewedFrameIndex > Zero) {
            Event.preventDefault();
            this.Feedback.PlayUiTap();
            this.SelectHistoryFrame(this.ViewedFrameIndex - One);
        } else if (Event.key === 'ArrowRight' && this.ViewedFrameIndex < SourceState.Frames.length - One) {
            Event.preventDefault();
            this.Feedback.PlayUiTap();
            this.SelectHistoryFrame(this.ViewedFrameIndex + One);
        }
    }

    // Saves the currently active game to localStorage once at least one move has been played.
    PersistActiveGame(State) {
        // Skips saving during review mode or before the opening move is played.
        if (!this.GameStarted || this.ReviewingGame || !State || !State.History || State.History.length === Zero) {
            return;
        }
        if (!this.ActiveGameId) {
            this.ActiveGameId = this.Store.CreateGameId();
            this.ActiveGameCreatedAt = Date.now();
        }
        let OpponentLabel = 'Sandbox';
        let ModeName = 'sandbox';
        if (State.IsMultiplayer) {
            OpponentLabel = this.OpponentName || 'Opponent';
            ModeName = 'multiplayer';
        } else if (!State.IsSandbox) {
            OpponentLabel = `${GetBotName(State.BotElo)} (${State.BotElo})`;
            ModeName = 'bot';
        }
        const ExistingRecord = this.Store.GetGameById(this.ActiveGameId);
        const Record = {
            Id: this.ActiveGameId,
            CreatedAt: this.ActiveGameCreatedAt || Date.now(),
            UpdatedAt: Date.now(),
            Mode: ModeName,
            AiTitle: (ExistingRecord && ExistingRecord.AiTitle) ? ExistingRecord.AiTitle : '',
            AiTitleFinal: Boolean(ExistingRecord && ExistingRecord.AiTitleFinal),
            OpponentLabel: OpponentLabel,
            OpeningName: this.Openings.DetectOpening(State.SanHistory || [], State.Fen || ''),
            PlayerColor: State.PlayerColor || 'w',
            BotElo: State.BotElo || DefaultBotElo,
            Variant: State.Variant || 'standard',
            TimeControlSeconds: this.TimeControlSeconds || Zero,
            IncrementSeconds: this.IncrementSeconds || Zero,
            OddsPieces: State.OddsPieces || '',
            OddsTimes: State.OddsTimes || One,
            IsMultiplayer: Boolean(State.IsMultiplayer),
            IsSandbox: Boolean(State.IsSandbox),
            FairPlayFlagged: Boolean(State.IsMultiplayer && this.FairPlay && this.FairPlay.LastEvaluation && this.FairPlay.LastEvaluation.Tier === 'flagged'),
            FairPlaySummary: State.IsMultiplayer && this.FairPlay ? Object.assign({}, this.FairPlay.LastEvaluation) : null,
            GameOver: Boolean(State.GameOver),
            Result: State.Result || '',
            Turn: State.Turn || 'w',
            InCheck: Boolean(State.InCheck),
            LastSpecialText: State.LastSpecialText || '',
            Fen: State.Fen || '',
            SanHistory: (State.SanHistory || []).slice(),
            History: (State.History || []).slice(),
            Frames: (State.Frames || []).map((Frame) => ({
                Fen: Frame.Fen,
                LastMove: Frame.LastMove || null,
                CheckedKingSquare: Frame.CheckedKingSquare || null,
                CheckmatedKingSquare: Frame.CheckmatedKingSquare || null
            }))
        };
        const PrevGames = this.Store.LoadGames();
        const PrevGameStreak = this.StatsView ? this.StatsView.ComputeStats(PrevGames, null).GameStreak : Zero;
        this.Store.SaveGame(Record);
        if (this.StatsView) {
            const DailyUpdate = this.StatsView.TouchDailyStreak();
            if (DailyUpdate.Changed) {
                this.ShowStreakCelebration(DailyUpdate.PrevDays, DailyUpdate.NewDays, 'd', DailyUpdate.WasFrozen, 'Daily Streak');
            } else if (Record.GameOver && !Record.IsSandbox) {
                const NextGameStreak = this.StatsView.ComputeStats(this.Store.LoadGames(), null).GameStreak;
                if (NextGameStreak > PrevGameStreak) {
                    this.ShowStreakCelebration(PrevGameStreak, NextGameStreak, 'W', false, 'Game Streak');
                }
            }
        }
        if (this.Gamify && Record.GameOver && !Record.IsSandbox) {
            const CurStats = this.StatsView ? this.StatsView.ComputeStats(this.Store.LoadGames(), null) : { MergedElo: 100 };
            const GamifyRes = this.Gamify.RecordGameFinished(Record, CurStats.MergedElo, this.CollectGamifyMetrics());
            this.PresentGamifyResult(GamifyRes, 'Match Complete');
            const Outcome = this.StatsView ? this.StatsView.ClassifyRecordOutcome(Record) : '';
            if (Outcome === 'win' && GamifyRes.XpDelta > Zero) {
                const IsMate = String(Record.Result || '').toLowerCase().includes('checkmate');
                const ChestName = IsMate ? 'Checkmate Chest' : 'Victory Chest';
                const ChestBonusXp = IsMate ? 75 : 50;
                this.ShowXpChestOverlay(ChestName, ChestBonusXp, IsMate ? 'Delivered a winning checkmate!' : 'Earned for winning your match!');
            }
        }
        const PlyCount = Array.isArray(Record.History) ? Record.History.length : Zero;
        const NeedsTitle = (Record.GameOver && !Record.AiTitleFinal) || (PlyCount >= Four && !Record.AiTitle);
        if (NeedsTitle && !this.NamingGameIds[Record.Id]) {
            this.RequestAiGameTitle(Record);
        }
        this.RenderSavedGamesSidebar();
    }

    // Highlights the active sidebar navigation button (home, daily, random, or none).
    UpdateSidebarNavActive(ActiveKey) {
        // Applies ActiveSidebarNav to the matching sidebar button and clears the others.
        const Entries = [
            { Key: 'home', Button: this.SidebarHomeButton },
            { Key: 'games', Button: this.SidebarGamesButton },
            { Key: 'stats', Button: this.SidebarStatsButton },
            { Key: 'lessons', Button: this.SidebarLessonsButton },
            { Key: 'tournament', Button: this.SidebarTournamentButton },
            { Key: 'daily', Button: this.SidebarDailyPuzzleButton },
            { Key: 'random', Button: this.SidebarRandomPuzzleButton },
            { Key: 'tailored', Button: this.SidebarTailoredPuzzleButton },
            { Key: 'rush', Button: this.SidebarPuzzleRushButton },
            { Key: 'battle', Button: this.SidebarPuzzleBattleButton },
            { Key: 'analysis', Button: this.SidebarAnalysisButton },
            { Key: 'explorer', Button: this.SidebarExplorerButton },
            { Key: 'drills', Button: this.SidebarDrillsButton }
        ];
        for (let Index = Zero; Index < Entries.length; Index += One) {
            const Entry = Entries[Index];
            if (!Entry.Button) {
                continue;
            }
            if (Entry.Key === ActiveKey) {
                Entry.Button.classList.add('ActiveSidebarNav');
            } else {
                Entry.Button.classList.remove('ActiveSidebarNav');
            }
        }
        if (this.SidebarSettingsButton) {
            this.SidebarSettingsButton.classList.toggle('ActiveSidebarIcon', ActiveKey === 'settings');
        }
        if (this.SidebarPuzzlesToggleButton) {
            const IsPuzzleNav = ActiveKey === 'daily'
                || ActiveKey === 'random'
                || ActiveKey === 'tailored'
                || ActiveKey === 'rush'
                || ActiveKey === 'battle';
            this.SidebarPuzzlesToggleButton.classList.toggle('ActiveSidebarDropdown', IsPuzzleNav);
        }
        if (this.SidebarToolsToggleButton) {
            const IsToolsNav = ActiveKey === 'analysis'
                || ActiveKey === 'explorer'
                || ActiveKey === 'drills';
            this.SidebarToolsToggleButton.classList.toggle('ActiveSidebarDropdown', IsToolsNav);
        }
    }

    // Opens the sidebar on desktop or slides out the mobile drawer.
    OpenSidebar() {
        // Expands the desktop sidebar or toggles the mobile drawer open.
        if (!this.AppSidebar) {
            return;
        }
        if (typeof window !== 'undefined' && window.innerWidth <= MobileBreakpointPx) {
            this.ToggleMobileSidebar();
            return;
        }
        this.AppSidebar.classList.remove('SidebarCollapsed');
        if (this.MobileMenuButton) {
            this.MobileMenuButton.classList.remove('ShowDesktopToggle');
        }
    }

    // Closes the sidebar on desktop or slides shut the mobile drawer.
    CloseSidebar() {
        // Collapses the desktop sidebar and reveals the reopen button, or closes mobile drawer.
        if (!this.AppSidebar) {
            return;
        }
        if (typeof window !== 'undefined' && window.innerWidth <= MobileBreakpointPx) {
            this.CloseMobileSidebar();
            return;
        }
        this.AppSidebar.classList.add('SidebarCollapsed');
        if (this.MobileMenuButton) {
            this.MobileMenuButton.classList.add('ShowDesktopToggle');
        }
    }

    // Toggles sound effects and mobile haptics on or off from the sidebar toolbar.
    ToggleFeedbackAudio() {
        // Flips Feedback.Enabled and updates the volume icon and active highlight.
        if (!this.Feedback || !this.SidebarAudioButton) {
            return;
        }
        this.Feedback.Enabled = !this.Feedback.Enabled;
        const IconName = this.Feedback.Enabled ? 'volume-2' : 'volume-x';
        this.SidebarAudioButton.innerHTML = `<i data-lucide="${IconName}"></i>`;
        this.SidebarAudioButton.title = this.Feedback.Enabled ? 'Mute sound' : 'Unmute sound';
        if (this.Feedback.Enabled) {
            this.SidebarAudioButton.classList.remove('ActiveSidebarIcon');
        } else {
            this.SidebarAudioButton.classList.add('ActiveSidebarIcon');
        }
        this.RefreshIcons();
    }

    // Cycles the saved games filter across All, Wins, Losses, and Draws.
    CycleSavedGamesFilter() {
        // Advances GameFilterIndex, updates the filter button state, and re-renders the list.
        this.GameFilterIndex = (this.GameFilterIndex + One) % SidebarFilterModes.length;
        const ActiveMode = SidebarFilterModes[this.GameFilterIndex];
        if (this.SidebarFilterButton) {
            const ModeNames = { all: 'All', Win: 'Wins', Loss: 'Losses', Draw: 'Draws' };
            this.SidebarFilterButton.title = `Filter games (${ModeNames[ActiveMode]})`;
            if (ActiveMode === 'all') {
                this.SidebarFilterButton.classList.remove('ActiveSidebarIcon');
            } else {
                this.SidebarFilterButton.classList.add('ActiveSidebarIcon');
            }
        }
        this.RenderSavedGamesSidebar();
    }

    // Toggles the mobile slide-over sidebar drawer open or closed.
    ToggleMobileSidebar() {
        // Opens the drawer if closed, or closes it if already open.
        if (!this.AppSidebar) {
            return;
        }
        const IsOpen = this.AppSidebar.classList.contains('SidebarOpen');
        if (IsOpen) {
            this.CloseMobileSidebar();
        } else {
            this.AppSidebar.classList.add('SidebarOpen');
            if (this.SidebarBackdrop) {
                this.SidebarBackdrop.classList.add('SidebarOpen');
            }
        }
    }

    // Closes the mobile slide-over sidebar drawer and hides its backdrop.
    CloseMobileSidebar() {
        // Removes SidebarOpen from both AppSidebar and SidebarBackdrop.
        if (this.AppSidebar) {
            this.AppSidebar.classList.remove('SidebarOpen');
        }
        if (this.SidebarBackdrop) {
            this.SidebarBackdrop.classList.remove('SidebarOpen');
        }
        this.CloseSidebarFlyouts();
    }

    // Checks whether a live match is currently in progress and sidebar switching is locked.
    IsInActiveGame() {
        // Locks sidebar only during an unfinished standard Bot or Multiplayer match.
        return Boolean(
            this.GameStarted
            && !this.ReviewingGame
            && !this.InPuzzleMode
            && !this.ToolsMode
            && !this.LessonPhase
            && this.State
            && !this.State.IsSandbox
            && !this.State.GameOver
        );
    }

    // Locks or unlocks sidebar navigation and game archive controls during an active match.
    UpdateSidebarLockState() {
        // Disables Home, Puzzles, Filter, and game cards while a live game is running.
        const Locked = this.IsInActiveGame();
        if (this.AppSidebar) {
            if (Locked) {
                this.AppSidebar.classList.add('SidebarLocked');
            } else {
                this.AppSidebar.classList.remove('SidebarLocked');
            }
        }
        const LockableButtons = [
            this.SidebarHomeButton,
            this.SidebarGamesButton,
            this.SidebarSettingsButton,
            this.SidebarDailyPuzzleButton,
            this.SidebarRandomPuzzleButton,
            this.SidebarTailoredPuzzleButton,
            this.SidebarPuzzleRushButton
        ];
        for (let Index = Zero; Index < LockableButtons.length; Index += One) {
            if (LockableButtons[Index]) {
                LockableButtons[Index].disabled = Locked;
            }
        }
    }

    // Opens a saved game from localStorage for move-by-move inspection on the board.
    OpenSavedGame(GameId) {
        // Blocks switching to another saved game while a live game is still in progress.
        if (this.IsInActiveGame()) {
            return;
        }
        this.CloseMobileSidebar();
        const Record = this.Store.GetGameById(GameId);
        if (!Record || !Record.Frames || Record.Frames.length === Zero) {
            return;
        }
        this.ClearBotTimer();
        this.ClearPublicGuestTimer();
        this.StopClockTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.Physics.Reset();
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.Busy = false;
        this.GameStarted = false;
        this.ReviewingGame = Record;
        this.State = Record;
        this.Selected = null;

        // Reveals the board and review panels while hiding live game action buttons.
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.BotSelectorBox.classList.add('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.OpponentBannerBox) {
            this.OpponentBannerBox.classList.add('Hidden');
            this.OpponentBannerBox.innerHTML = '';
        }
        this.GameControlsBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.remove('Hidden');
        if (this.ReviewGameButton) {
            if (Record.Frames.length > One) {
                this.ReviewGameButton.classList.remove('Hidden');
            } else {
                this.ReviewGameButton.classList.add('Hidden');
            }
        }
        if (this.RematchButton) {
            this.RematchButton.classList.add('Hidden');
        }
        this.StatusBox.classList.remove('Hidden');
        this.MoveListBox.classList.remove('Hidden');

        // Renders the saved game's final position ready for move-by-move navigation.
        this.Board.SetFlipped(Record.PlayerColor === 'b');
        const LatestIndex = Record.Frames.length - One;
        this.ViewedFrameIndex = LatestIndex;
        this.Board.ApplyHistoricalFrame(Record.Frames[LatestIndex]);
        const DisplayMoves = Record.SanHistory && Record.SanHistory.length > Zero ? Record.SanHistory : Record.History;
        this.Moves.Render(DisplayMoves || [], this.ViewedFrameIndex, LatestIndex);
        this.Status.SetRoomCode('');
        this.Status.SetOpeningName(Record.OpeningName || this.Openings.DetectOpening(Record.SanHistory || []));
        this.Status.SetMessage(`Reviewing vs ${Record.OpponentLabel} — use arrows or move list.`);
        this.Status.Render(Record);
        this.UpdateEmotiveMood(null);
        this.UpdateSidebarNavActive('');
        this.RenderSavedGamesSidebar();
        this.RefreshIcons();
    }

    // Opens the dedicated full-width Your Games archive with filters and smart search.
    OpenGamesArchive() {
        // Clears active setup panels and displays GamesArchivePanel in wide layout.
        this.CloseMobileSidebar();
        this.ShowPreGameSetup();
        if (this.BotSelectorBox) {
            this.BotSelectorBox.classList.add('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('AcademyWideLayout');
        }
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.remove('Hidden');
        }
        this.UpdateSidebarNavActive('games');
        this.RenderGamesArchive();
    }

    // Syncs uploaded custom chess piece icons into BoardView, PromotionChoices, and SandboxPieces.
    SyncCustomPiecesToApp() {
        // Updates PieceAssetPaths and choice arrays from SettingsManager, then refreshes the board.
        if (!this.Settings) {
            return;
        }
        for (let Index = Zero; Index < CustomPieceCatalog.length; Index += One) {
            const Entry = CustomPieceCatalog[Index];
            PieceAssetPaths[Entry.Code] = this.Settings.GetPieceImageSrc(Entry.Code);
        }
        for (let Index = Zero; Index < PromotionChoicesWhite.length; Index += One) {
            PromotionChoicesWhite[Index].ImagePath = this.Settings.GetPieceImageSrc(PromotionChoicesWhite[Index].Code.toUpperCase());
        }
        for (let Index = Zero; Index < PromotionChoicesBlack.length; Index += One) {
            PromotionChoicesBlack[Index].ImagePath = this.Settings.GetPieceImageSrc(PromotionChoicesBlack[Index].Code.toLowerCase());
        }
        for (let Index = Zero; Index < SandboxPiecesWhite.length; Index += One) {
            SandboxPiecesWhite[Index].ImagePath = this.Settings.GetPieceImageSrc(SandboxPiecesWhite[Index].Code);
        }
        for (let Index = Zero; Index < SandboxPiecesBlack.length; Index += One) {
            SandboxPiecesBlack[Index].ImagePath = this.Settings.GetPieceImageSrc(SandboxPiecesBlack[Index].Code);
        }
        if (this.Board && this.State) {
            this.Board.Render(this.State.LegalMoves || [], this.State.LastMove || null);
        }
    }

    // Opens the full customizability Settings screen (Light/Dark, Primary Pigment, Board, Pieces, Advanced).
    // Closes both Puzzles and Tools sideways flyout menus cleanly.
    CloseSidebarFlyouts() {
        // Resets visibility, Open state, and ARIA attributes for both sidebar flyouts.
        const Pairs = [
            { Btn: this.SidebarPuzzlesToggleButton, Menu: this.SidebarPuzzlesMenu },
            { Btn: this.SidebarToolsToggleButton, Menu: this.SidebarToolsMenu }
        ];
        for (let Index = Zero; Index < Pairs.length; Index += One) {
            const Pair = Pairs[Index];
            if (Pair.Menu) {
                Pair.Menu.classList.add('Hidden');
            }
            if (Pair.Btn) {
                Pair.Btn.classList.remove('Open');
                Pair.Btn.setAttribute('aria-expanded', 'false');
            }
        }
    }

    // Opens a sidebar dropdown menu sideways to the right of the sidebar on desktop (or inline on mobile).
    ToggleSidebarFlyout(ToggleBtn, MenuEl) {
        // Closes any other flyout first, then positions MenuEl right beside ToggleBtn within viewport bounds.
        if (!ToggleBtn || !MenuEl) {
            return;
        }
        const IsOpening = MenuEl.classList.contains('Hidden');
        this.CloseSidebarFlyouts();
        if (!IsOpening) {
            return;
        }
        MenuEl.classList.remove('Hidden');
        ToggleBtn.classList.add('Open');
        ToggleBtn.setAttribute('aria-expanded', 'true');
        const DesktopBreakpointPx = 750;
        const FlyoutGapPx = Nine;
        const EdgeMarginPx = Ten;
        if (window.innerWidth > DesktopBreakpointPx) {
            if (MenuEl.parentElement !== document.body) {
                document.body.appendChild(MenuEl);
            }
            const Rect = ToggleBtn.getBoundingClientRect();
            const MenuRect = MenuEl.getBoundingClientRect();
            const MaxTop = Math.max(EdgeMarginPx, window.innerHeight - MenuRect.height - EdgeMarginPx);
            const ClampedTop = Math.max(EdgeMarginPx, Math.min(MaxTop, Math.round(Rect.top)));
            MenuEl.style.left = `${Math.round(Rect.right + FlyoutGapPx)}px`;
            MenuEl.style.top = `${ClampedTop}px`;
        } else {
            if (ToggleBtn.parentElement && MenuEl.parentElement !== ToggleBtn.parentElement) {
                ToggleBtn.parentElement.appendChild(MenuEl);
            }
            MenuEl.style.left = '';
            MenuEl.style.top = '';
        }
    }

    OpenSettingsScreen() {
        // Clears active setup panels and renders the Settings hub in wide layout.
        this.CloseMobileSidebar();
        this.CloseSidebarFlyouts();
        this.ShowPreGameSetup();
        if (this.BotSelectorBox) {
            this.BotSelectorBox.classList.add('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('AcademyWideLayout');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.remove('Hidden');
        }
        this.SettingsPage = 'root';
        this.SettingsSlideDir = '';
        this.UpdateSidebarNavActive('settings');
        this.RenderSettingsPanel();
    }

    // Renders either the Settings hub (with the Preferences in Pigments drawer) or the Preferences in Pigments sub-page.
    RenderSettingsPanel() {
        // Builds the Settings root drawer list or the dedicated Preferences in Pigments studio page.
        if (!this.SettingsBox || !this.Settings) {
            return;
        }
        this.UpdateSidebarNavActive('settings');
        this.SettingsBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel GamesArchivePanelCard';

        if (this.SettingsPage === 'root') {
            const HeaderRow = document.createElement('div');
            HeaderRow.className = 'LessonCourseHeader GamesArchiveHeader';
            const Title = document.createElement('h3');
            const Icon = document.createElement('i');
            Icon.setAttribute('data-lucide', 'settings');
            const Label = document.createElement('span');
            Label.textContent = 'Settings';
            Title.appendChild(Icon);
            Title.appendChild(Label);
            HeaderRow.appendChild(Title);
            Panel.appendChild(HeaderRow);

            // Displays "You [BADGE][BADGE]" + Rank/Level/XP bar + 1-click badge pinning right at the top of Settings.
            if (this.Gamify && typeof StatsDashboardView !== 'undefined') {
                this.Gamify.EvaluateAchievements(this.CollectGamifyMetrics());
                Panel.appendChild(StatsDashboardView.BuildProfileIdentityBanner(this.Gamify, () => {
                    this.RenderSettingsPanel();
                }, true));
            }

            // Rating System Selector (Standard Elo, Glicko-1, or Glicko-2) with smooth in-place sliding pill.
            const RatingCard = document.createElement('div');
            RatingCard.className = 'SettingsCategoryCard';
            RatingCard.style.marginBottom = '13px';
            RatingCard.style.gap = '13px';
            const RatingTitleWrap = document.createElement('div');
            RatingTitleWrap.className = 'SettingsCategoryTitleWrap';
            const RatingTitle = document.createElement('div');
            RatingTitle.className = 'SettingsCategoryTitle';
            RatingTitle.textContent = 'Rating System';
            const RatingSub = document.createElement('div');
            RatingSub.className = 'SettingsSectionSubtitle';
            RatingSub.textContent = 'Choose how your local Valex Rating is calculated across overall stats and time-control splits.';
            RatingTitleWrap.appendChild(RatingTitle);
            RatingTitleWrap.appendChild(RatingSub);
            RatingCard.appendChild(RatingTitleWrap);

            const CurrentSystem = (this.Settings && this.Settings.State && this.Settings.State.RatingSystem) || 'elo';
            const RatingTabs = document.createElement('div');
            RatingTabs.className = 'SettingsTabsBar';
            if (CurrentSystem === 'glicko1') {
                RatingTabs.classList.add('SlideSecond');
            } else if (CurrentSystem === 'glicko2') {
                RatingTabs.classList.add('SlideThird');
            }
            const RatingOptions = [
                { Value: 'elo', Label: 'Standard Elo', SlideClass: '' },
                { Value: 'glicko1', Label: 'Glicko-1', SlideClass: 'SlideSecond' },
                { Value: 'glicko2', Label: 'Glicko-2', SlideClass: 'SlideThird' }
            ];
            const RatingButtons = [];
            for (let Idx = Zero; Idx < RatingOptions.length; Idx += One) {
                const Opt = RatingOptions[Idx];
                const RBtn = document.createElement('button');
                RBtn.type = 'button';
                RBtn.className = CurrentSystem === Opt.Value ? 'SettingsTabBtn ActiveSettingsTab' : 'SettingsTabBtn';
                RBtn.textContent = Opt.Label;
                RBtn.addEventListener('click', () => {
                    if (!this.Settings || !this.Settings.State) {
                        return;
                    }
                    this.Settings.State.RatingSystem = Opt.Value;
                    this.Settings.SaveSettings();
                    RatingTabs.classList.remove('SlideSecond', 'SlideThird');
                    if (Opt.SlideClass) {
                        RatingTabs.classList.add(Opt.SlideClass);
                    }
                    for (let BIdx = Zero; BIdx < RatingButtons.length; BIdx += One) {
                        RatingButtons[BIdx].classList.toggle('ActiveSettingsTab', RatingButtons[BIdx] === RBtn);
                    }
                });
                RatingButtons.push(RBtn);
                RatingTabs.appendChild(RBtn);
            }
            RatingCard.appendChild(RatingTabs);
            Panel.appendChild(RatingCard);

            // Emotive UI Intensity Selector (Full, Subtle, or Off) with smooth in-place sliding pill.
            const EmotiveCard = document.createElement('div');
            EmotiveCard.className = 'SettingsCategoryCard';
            EmotiveCard.style.marginBottom = '13px';
            EmotiveCard.style.gap = '13px';
            const EmotiveTitleWrap = document.createElement('div');
            EmotiveTitleWrap.className = 'SettingsCategoryTitleWrap';
            const EmotiveTitle = document.createElement('div');
            EmotiveTitle.className = 'SettingsCategoryTitle';
            EmotiveTitle.textContent = 'Emotive UI';
            const EmotiveSub = document.createElement('div');
            EmotiveSub.className = 'SettingsSectionSubtitle';
            EmotiveSub.textContent = 'Controls spring physics, board atmosphere, bot facial reactions, and celebration bursts (auto-respects Reduced Motion).';
            EmotiveTitleWrap.appendChild(EmotiveTitle);
            EmotiveTitleWrap.appendChild(EmotiveSub);
            EmotiveCard.appendChild(EmotiveTitleWrap);

            const CurrentEmotive = (this.Settings && this.Settings.State && this.Settings.State.EmotiveLevel) || 'full';
            const EmotiveTabs = document.createElement('div');
            EmotiveTabs.className = 'SettingsTabsBar';
            if (CurrentEmotive === 'subtle') {
                EmotiveTabs.classList.add('SlideSecond');
            } else if (CurrentEmotive === 'off') {
                EmotiveTabs.classList.add('SlideThird');
            }
            const EmotiveOptions = [
                { Value: 'full', Label: 'Full', SlideClass: '' },
                { Value: 'subtle', Label: 'Subtle', SlideClass: 'SlideSecond' },
                { Value: 'off', Label: 'Off', SlideClass: 'SlideThird' }
            ];
            const EmotiveButtons = [];
            for (let Idx = Zero; Idx < EmotiveOptions.length; Idx += One) {
                const Opt = EmotiveOptions[Idx];
                const EBtn = document.createElement('button');
                EBtn.type = 'button';
                EBtn.className = CurrentEmotive === Opt.Value ? 'SettingsTabBtn ActiveSettingsTab' : 'SettingsTabBtn';
                EBtn.textContent = Opt.Label;
                EBtn.addEventListener('click', () => {
                    if (!this.Settings || typeof this.Settings.SetEmotiveLevel !== 'function') {
                        return;
                    }
                    this.Settings.SetEmotiveLevel(Opt.Value);
                    EmotiveTabs.classList.remove('SlideSecond', 'SlideThird');
                    if (Opt.SlideClass) {
                        EmotiveTabs.classList.add(Opt.SlideClass);
                    }
                    for (let BIdx = Zero; BIdx < EmotiveButtons.length; BIdx += One) {
                        EmotiveButtons[BIdx].classList.toggle('ActiveSettingsTab', EmotiveButtons[BIdx] === EBtn);
                    }
                    if (Opt.Value !== 'off' && typeof window !== 'undefined' && window.ValexEmotive) {
                        window.ValexEmotive.SpawnCelebrationBurst(EmotiveCard, 'accent', Opt.Value === 'subtle' ? Five : Eleven);
                    }
                });
                EmotiveButtons.push(EBtn);
                EmotiveTabs.appendChild(EBtn);
            }
            EmotiveCard.appendChild(EmotiveTabs);
            Panel.appendChild(EmotiveCard);

            const DrawerList = document.createElement('div');
            DrawerList.className = this.SettingsSlideDir === 'back' ? 'SettingsDrawerList SettingsPageBack' : 'SettingsDrawerList';
            this.SettingsSlideDir = '';

            const MakeDrawerRow = (IconName, RowTitleTxt, RowSubTxt, TargetPage) => {
                const RowBtn = document.createElement('button');
                RowBtn.type = 'button';
                RowBtn.className = 'SettingsDrawerRow';
                const LeftWrap = document.createElement('div');
                LeftWrap.className = 'SettingsDrawerLeft';
                const IconBox = document.createElement('span');
                IconBox.className = 'SettingsDrawerIconBox';
                const RIcon = document.createElement('i');
                RIcon.setAttribute('data-lucide', IconName);
                IconBox.appendChild(RIcon);
                const TextWrap = document.createElement('div');
                TextWrap.className = 'SettingsCategoryTitleWrap';
                const RTitle = document.createElement('div');
                RTitle.className = 'SettingsCategoryTitle';
                RTitle.textContent = RowTitleTxt;
                const RSub = document.createElement('div');
                RSub.className = 'SettingsSectionSubtitle';
                RSub.textContent = RowSubTxt;
                TextWrap.appendChild(RTitle);
                TextWrap.appendChild(RSub);
                LeftWrap.appendChild(IconBox);
                LeftWrap.appendChild(TextWrap);
                const Chev = document.createElement('i');
                Chev.setAttribute('data-lucide', 'chevron-right');
                Chev.className = 'SettingsDrawerChevron';
                RowBtn.appendChild(LeftWrap);
                RowBtn.appendChild(Chev);
                RowBtn.addEventListener('click', () => {
                    this.SettingsPage = TargetPage;
                    this.SettingsSlideDir = 'forward';
                    this.RenderSettingsPanel();
                });
                return RowBtn;
            };

            const UnlockedAchCount = this.Gamify ? this.Gamify.State.UnlockedIds.length : Zero;
            const FallbackAchTotal = 20;
            const TotalAchCount = typeof GamifyAchievements !== 'undefined' ? GamifyAchievements.length : FallbackAchTotal;
            DrawerList.appendChild(MakeDrawerRow(
                'palette',
                'Preferences in Pigments',
                'Themes, accents, typography, glassmorphism, custom boards, pieces, and every CSS colour variable.',
                'pigments'
            ));
            const BlockedCount = typeof ValexGetBlockedPlayers === 'function' ? ValexGetBlockedPlayers().length : Zero;
            DrawerList.appendChild(MakeDrawerRow(
                'trophy',
                'Achievements & Trophies',
                `${UnlockedAchCount}/${TotalAchCount} unlocked · Track milestones, earn Valex XP, and pin badges next to your name.`,
                'achievements'
            ));
            DrawerList.appendChild(MakeDrawerRow(
                'shield-alert',
                'Safety & Blocking',
                `${BlockedCount} blocked player${BlockedCount === One ? '' : 's'} · Manage blocked opponents and local incident reports.`,
                'safety'
            ));
            DrawerList.appendChild(MakeDrawerRow(
                'database',
                'Data Management',
                'Export or import all your saved games, stats, streaks, puzzles, lessons, and customisations.',
                'backup'
            ));
            DrawerList.appendChild(MakeDrawerRow(
                'scale',
                'Legal',
                'Privacy Policy, Terms of Service, Fair Play Policy, and third-party open-source licenses.',
                'legal'
            ));
            Panel.appendChild(DrawerList);

            // Adds direct standalone legal links + GitHub Report Bug / Suggest Feature buttons at the bottom of Settings.
            const LegalFooter = document.createElement('div');
            LegalFooter.className = 'SettingsLegalFooter';
            const LegalLinks = [
                { Href: 'Terms.html#fair-play-anti-cheat--multiplayer-conduct-rules', Label: 'Fair Play', Icon: 'external-link' },
                { Href: 'Privacy.html', Label: 'Privacy Policy', Icon: 'external-link' },
                { Href: 'Terms.html', Label: 'Terms & Conditions', Icon: 'external-link' },
                { Href: 'Legal.html', Label: 'Legal Drawer', Icon: 'external-link' },
                { Href: 'https://github.com/dyapan33/DL_Chaturanga/issues/new?labels=bug&title=Bug%20Report%3A%20', Label: 'Report Bug', Icon: 'bug' },
                { Href: 'https://github.com/dyapan33/DL_Chaturanga/issues/new?labels=enhancement&title=Feature%20Request%3A%20', Label: 'Suggest a Feature', Icon: 'lightbulb' }
            ];
            for (let Index = Zero; Index < LegalLinks.length; Index += One) {
                const Lnk = document.createElement('a');
                Lnk.className = 'SecondaryButton';
                Lnk.style.textDecoration = 'none';
                Lnk.href = LegalLinks[Index].Href;
                Lnk.target = '_blank';
                Lnk.rel = 'noopener noreferrer';
                const LnkIcon = document.createElement('i');
                LnkIcon.setAttribute('data-lucide', LegalLinks[Index].Icon || 'external-link');
                const LnkTxt = document.createElement('span');
                LnkTxt.textContent = LegalLinks[Index].Label;
                Lnk.appendChild(LnkIcon);
                Lnk.appendChild(LnkTxt);
                LegalFooter.appendChild(Lnk);
            }
            Panel.appendChild(LegalFooter);
            this.SettingsBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        if (this.SettingsPage === 'achievements' && this.Gamify) {
            const TopBar = document.createElement('div');
            TopBar.className = 'SettingsSubpageTop';
            const BackBtn = document.createElement('button');
            BackBtn.type = 'button';
            BackBtn.className = 'SecondaryButton';
            const BackIcon = document.createElement('i');
            BackIcon.setAttribute('data-lucide', 'arrow-left');
            const BackTxt = document.createElement('span');
            BackTxt.textContent = 'Settings';
            BackBtn.appendChild(BackIcon);
            BackBtn.appendChild(BackTxt);
            BackBtn.addEventListener('click', () => {
                this.SettingsPage = 'root';
                this.SettingsSlideDir = 'back';
                this.RenderSettingsPanel();
            });
            TopBar.appendChild(BackBtn);
            Panel.appendChild(TopBar);

            const Metrics = this.CollectGamifyMetrics();
            this.Gamify.EvaluateAchievements(Metrics);
            const AllList = this.Gamify.GetAchievementProgressList(Metrics);
            const UnlockedCount = AllList.filter((Item) => Item.Unlocked).length;
            const LockedCount = AllList.length - UnlockedCount;

            const AchCard = document.createElement('div');
            AchCard.className = this.SettingsSlideDir === 'forward' ? 'SettingsCategoryCard SettingsPageForward' : 'SettingsCategoryCard';
            this.SettingsSlideDir = '';
            const ATitleWrap = document.createElement('div');
            ATitleWrap.className = 'SettingsCategoryTitleWrap';
            const ATitle = document.createElement('div');
            ATitle.className = 'SettingsCategoryTitle';
            const AIcon = document.createElement('i');
            AIcon.setAttribute('data-lucide', 'trophy');
            const AName = document.createElement('span');
            AName.textContent = `Achievements & Trophies (${UnlockedCount}/${AllList.length})`;
            ATitle.appendChild(AIcon);
            ATitle.appendChild(AName);
            const ASub = document.createElement('div');
            ASub.className = 'SettingsSectionSubtitle';
            ASub.textContent = 'Unlock trophies across games, puzzles, reviews, and lessons. Pin up to 3 unlocked badges next to your name.';
            ATitleWrap.appendChild(ATitle);
            ATitleWrap.appendChild(ASub);
            AchCard.appendChild(ATitleWrap);

            this.SettingsTrophyFilter = this.SettingsTrophyFilter || 'all';
            const FilterTabs = document.createElement('div');
            FilterTabs.className = 'SettingsTabsBar';
            if (this.SettingsTrophyFilter === 'unlocked') {
                FilterTabs.classList.add('SlideSecond');
            } else if (this.SettingsTrophyFilter === 'locked') {
                FilterTabs.classList.add('SlideThird');
            }
            const GridHost = document.createElement('div');
            GridHost.className = 'TrophyWallGrid';

            const RenderTrophyCards = () => {
                GridHost.innerHTML = '';
                const FreshList = this.Gamify.GetAchievementProgressList(Metrics);
                const Filtered = FreshList.filter((Item) => {
                    if (this.SettingsTrophyFilter === 'unlocked') {
                        return Item.Unlocked;
                    }
                    if (this.SettingsTrophyFilter === 'locked') {
                        return !Item.Unlocked;
                    }
                    return true;
                });
                for (let Index = Zero; Index < Filtered.length; Index += One) {
                    const Ach = Filtered[Index];
                    const Card = document.createElement('div');
                    Card.className = Ach.Unlocked
                        ? `TrophyCard TrophyUnlocked Rarity_${Ach.Rarity}`
                        : 'TrophyCard TrophyCardLocked';
                    const ArtBox = document.createElement('div');
                    ArtBox.className = 'TrophyArtBox';
                    const RarityCap = Ach.Rarity.charAt(Zero).toUpperCase() + Ach.Rarity.slice(One);
                    const TrophyImg = document.createElement('img');
                    TrophyImg.src = Ach.CustomArt ? Ach.CustomArt : `Assets/Trophies/Trophy${RarityCap}.svg`;
                    TrophyImg.alt = Ach.Name || Ach.Rarity;
                    ArtBox.appendChild(TrophyImg);

                    const Body = document.createElement('div');
                    Body.className = 'TrophyContent';
                    const CardTop = document.createElement('div');
                    CardTop.className = 'TrophyCardTop';
                    const TName = document.createElement('div');
                    TName.className = 'TrophyTitleWrap';
                    TName.textContent = Ach.Name;
                    const XpBadge = document.createElement('span');
                    XpBadge.className = 'TrophyXpBadge';
                    const Flask = document.createElement('img');
                    Flask.src = 'Assets/Icons/XpFlask.svg';
                    Flask.alt = '';
                    const XpNum = document.createElement('span');
                    XpNum.textContent = `+${Ach.Xp} XP`;
                    XpBadge.appendChild(Flask);
                    XpBadge.appendChild(XpNum);
                    CardTop.appendChild(TName);
                    CardTop.appendChild(XpBadge);

                    const Desc = document.createElement('div');
                    Desc.className = 'SettingsBgStatus';
                    Desc.textContent = Ach.Desc;

                    const Bar = document.createElement('div');
                    Bar.className = 'XpProgressBar';
                    const Fill = document.createElement('div');
                    Fill.className = 'XpProgressFill';
                    Fill.style.width = `${Ach.Percent}%`;
                    Bar.appendChild(Fill);

                    const Foot = document.createElement('div');
                    Foot.className = 'TrophyMetaRow';
                    const RaritySpan = document.createElement('span');
                    RaritySpan.className = `TrophyRarityTag Rarity_${Ach.Rarity}`;
                    RaritySpan.textContent = Ach.Unlocked ? `${Ach.Rarity} · Unlocked` : `${Ach.Rarity} · ${Ach.Current} / ${Ach.Target}`;
                    Foot.appendChild(RaritySpan);
                    if (Ach.Unlocked) {
                        const PinBtn = document.createElement('button');
                        PinBtn.type = 'button';
                        PinBtn.className = Ach.Pinned ? 'PrimaryButton' : 'SecondaryButton';
                        PinBtn.textContent = Ach.Pinned ? 'Pinned' : 'Pin Badge';
                        PinBtn.addEventListener('click', () => {
                            this.Gamify.TogglePinnedBadge(Ach.Id);
                            RenderTrophyCards();
                        });
                        Foot.appendChild(PinBtn);
                    }

                    Body.appendChild(CardTop);
                    Body.appendChild(Desc);
                    Body.appendChild(Bar);
                    Body.appendChild(Foot);
                    Card.appendChild(ArtBox);
                    Card.appendChild(Body);
                    GridHost.appendChild(Card);
                }
            };

            const FilterDefs = [
                { Key: 'all', Label: `All (${AllList.length})`, SlideClass: '' },
                { Key: 'unlocked', Label: `Unlocked (${UnlockedCount})`, SlideClass: 'SlideSecond' },
                { Key: 'locked', Label: `Locked (${LockedCount})`, SlideClass: 'SlideThird' }
            ];
            for (let Index = Zero; Index < FilterDefs.length; Index += One) {
                const Def = FilterDefs[Index];
                const FBtn = document.createElement('button');
                FBtn.type = 'button';
                FBtn.dataset.filterKey = Def.Key;
                FBtn.className = this.SettingsTrophyFilter === Def.Key ? 'SettingsTabBtn ActiveSettingsTab' : 'SettingsTabBtn';
                FBtn.textContent = Def.Label;
                FBtn.addEventListener('click', () => {
                    this.SettingsTrophyFilter = Def.Key;
                    FilterTabs.classList.remove('SlideSecond', 'SlideThird');
                    if (Def.SlideClass) {
                        FilterTabs.classList.add(Def.SlideClass);
                    }
                    const AllBtns = FilterTabs.querySelectorAll('.SettingsTabBtn');
                    for (let BIndex = Zero; BIndex < AllBtns.length; BIndex += One) {
                        AllBtns[BIndex].classList.toggle('ActiveSettingsTab', AllBtns[BIndex].dataset.filterKey === Def.Key);
                    }
                    RenderTrophyCards();
                });
                FilterTabs.appendChild(FBtn);
            }

            AchCard.appendChild(FilterTabs);
            AchCard.appendChild(GridHost);
            Panel.appendChild(AchCard);
            this.SettingsBox.appendChild(Panel);
            RenderTrophyCards();
            this.RefreshIcons();
            return;
        }

        if (this.SettingsPage === 'legal') {
            const TopBar = document.createElement('div');
            TopBar.className = 'SettingsSubpageTop';
            const BackBtn = document.createElement('button');
            BackBtn.type = 'button';
            BackBtn.className = 'SecondaryButton';
            const BackIcon = document.createElement('i');
            BackIcon.setAttribute('data-lucide', 'arrow-left');
            const BackTxt = document.createElement('span');
            BackTxt.textContent = 'Settings';
            BackBtn.appendChild(BackIcon);
            BackBtn.appendChild(BackTxt);
            BackBtn.addEventListener('click', () => {
                this.SettingsPage = 'root';
                this.SettingsSlideDir = 'back';
                this.RenderSettingsPanel();
            });

            this.SettingsLegalDoc = this.SettingsLegalDoc || 'Privacy.html';
            const OpenLink = document.createElement('a');
            OpenLink.className = 'SecondaryButton';
            OpenLink.href = this.SettingsLegalDoc;
            OpenLink.target = '_blank';
            OpenLink.rel = 'noopener noreferrer';
            const OpenIcon = document.createElement('i');
            OpenIcon.setAttribute('data-lucide', 'external-link');
            const OpenTxt = document.createElement('span');
            OpenTxt.textContent = 'Open Standalone Page';
            OpenLink.appendChild(OpenIcon);
            OpenLink.appendChild(OpenTxt);
            TopBar.appendChild(BackBtn);
            TopBar.appendChild(OpenLink);
            Panel.appendChild(TopBar);

            const LegalCard = document.createElement('div');
            LegalCard.className = this.SettingsSlideDir === 'forward' ? 'SettingsCategoryCard SettingsPageForward' : 'SettingsCategoryCard';
            this.SettingsSlideDir = '';
            const LTitleWrap = document.createElement('div');
            LTitleWrap.className = 'SettingsCategoryTitleWrap';
            const LTitle = document.createElement('div');
            LTitle.className = 'SettingsCategoryTitle';
            const LIcon = document.createElement('i');
            LIcon.setAttribute('data-lucide', 'scale');
            const LName = document.createElement('span');
            LName.textContent = 'Legal';
            LTitle.appendChild(LIcon);
            LTitle.appendChild(LName);
            const LSub = document.createElement('div');
            LSub.className = 'SettingsSectionSubtitle';
            LSub.textContent = 'Loaded directly from Privacy.html, Terms.html, and Legal.html.';
            LTitleWrap.appendChild(LTitle);
            LTitleWrap.appendChild(LSub);
            LegalCard.appendChild(LTitleWrap);

            const LegalTabs = document.createElement('div');
            LegalTabs.className = 'SettingsTabsBar';
            if (this.SettingsLegalDoc === 'Terms.html') {
                LegalTabs.classList.add('SlideSecond');
            } else if (this.SettingsLegalDoc === 'Legal.html') {
                LegalTabs.classList.add('SlideThird');
            }
            const DocDefs = [
                { File: 'Privacy.html', Label: 'Privacy Policy', Icon: 'shield', SlideClass: '' },
                { File: 'Terms.html', Label: 'Terms & Fair Play', Icon: 'file-text', SlideClass: 'SlideSecond' },
                { File: 'Legal.html', Label: 'Licences', Icon: 'scale', SlideClass: 'SlideThird' }
            ];
            const DocBody = document.createElement('div');
            DocBody.className = 'SettingsSection MarkdownBody';
            const LoadDocIntoBody = (FileName) => {
                OpenLink.href = FileName;
                DocBody.textContent = 'Loading document...';
                if (FileName === 'Privacy.html' || FileName === 'Terms.html') {
                    const MdPath = FileName === 'Privacy.html' ? 'Legal/PrivacyPolicy.md' : 'Legal/TermsAndConditions.md';
                    fetch(MdPath)
                        .then((Res) => (Res.ok ? Res.text() : ''))
                        .then((MdText) => {
                            if (!MdText) {
                                DocBody.textContent = `Open ${FileName} directly to view this document.`;
                                return;
                            }
                            if (typeof window !== 'undefined' && typeof window.markdownit === 'function') {
                                const LegalMd = window.markdownit({ html: true, linkify: true, breaks: true });
                                DocBody.innerHTML = LegalMd.render(MdText);
                                const Slugify = (Txt) => String(Txt || '').trim().toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
                                const HeadingEls = DocBody.querySelectorAll('h1, h2, h3, h4, h5, h6');
                                const MapBySlug = {};
                                for (let HIdx = Zero; HIdx < HeadingEls.length; HIdx += One) {
                                    const HSlug = Slugify(HeadingEls[HIdx].textContent);
                                    if (HSlug) {
                                        HeadingEls[HIdx].id = HSlug;
                                        MapBySlug[HSlug] = HeadingEls[HIdx];
                                    }
                                }
                                const Anchors = DocBody.querySelectorAll('a[href^="#"]');
                                for (let AIdx = Zero; AIdx < Anchors.length; AIdx += One) {
                                    const Anchor = Anchors[AIdx];
                                    Anchor.addEventListener('click', (Ev) => {
                                        const Key = decodeURIComponent((Anchor.getAttribute('href') || '').replace(/^#/, '')).trim().toLowerCase();
                                        const Hit = MapBySlug[Key] || MapBySlug[Slugify(Key.replace(/-/g, ' '))];
                                        if (Hit && typeof Hit.scrollIntoView === 'function') {
                                            Ev.preventDefault();
                                            Hit.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        }
                                    });
                                }
                            } else {
                                DocBody.textContent = MdText;
                            }
                        })
                        .catch(() => {
                            DocBody.textContent = `Open ${FileName} directly to view this document.`;
                        });
                    return;
                }
                fetch(FileName)
                    .then((Res) => (Res.ok ? Res.text() : ''))
                    .then((HtmlText) => {
                        if (!HtmlText) {
                            DocBody.textContent = `Open ${FileName} directly to view this document.`;
                            return;
                        }
                        const Parser = new DOMParser();
                        const ParsedDoc = Parser.parseFromString(HtmlText, 'text/html');
                        const Article = ParsedDoc.getElementById('LegalDocBody');
                        if (Article) {
                            DocBody.innerHTML = Article.innerHTML;
                        } else {
                            DocBody.textContent = `Edit ${FileName} to add your document content.`;
                        }
                    })
                    .catch(() => {
                        DocBody.textContent = `Open ${FileName} directly to view this document.`;
                    });
            };
            for (let Index = Zero; Index < DocDefs.length; Index += One) {
                const Def = DocDefs[Index];
                const DBtn = document.createElement('button');
                DBtn.type = 'button';
                DBtn.dataset.docFile = Def.File;
                DBtn.className = this.SettingsLegalDoc === Def.File ? 'SettingsTabBtn ActiveSettingsTab' : 'SettingsTabBtn';
                const DIcon = document.createElement('i');
                DIcon.setAttribute('data-lucide', Def.Icon);
                const DTxt = document.createElement('span');
                DTxt.textContent = Def.Label;
                DBtn.appendChild(DIcon);
                DBtn.appendChild(DTxt);
                DBtn.addEventListener('click', () => {
                    this.SettingsLegalDoc = Def.File;
                    LegalTabs.classList.remove('SlideSecond', 'SlideThird');
                    if (Def.SlideClass) {
                        LegalTabs.classList.add(Def.SlideClass);
                    }
                    const AllBtns = LegalTabs.querySelectorAll('.SettingsTabBtn');
                    for (let BIndex = Zero; BIndex < AllBtns.length; BIndex += One) {
                        AllBtns[BIndex].classList.toggle('ActiveSettingsTab', AllBtns[BIndex].dataset.docFile === Def.File);
                    }
                    LoadDocIntoBody(Def.File);
                });
                LegalTabs.appendChild(DBtn);
            }
            LegalCard.appendChild(LegalTabs);
            LegalCard.appendChild(DocBody);
            Panel.appendChild(LegalCard);
            this.SettingsBox.appendChild(Panel);
            this.RefreshIcons();
            LoadDocIntoBody(this.SettingsLegalDoc);
            return;
        }

        if (this.SettingsPage === 'safety') {
            const TopBar = document.createElement('div');
            TopBar.className = 'SettingsSubpageTop';
            const BackBtn = document.createElement('button');
            BackBtn.type = 'button';
            BackBtn.className = 'SecondaryButton';
            const BackIcon = document.createElement('i');
            BackIcon.setAttribute('data-lucide', 'arrow-left');
            const BackTxt = document.createElement('span');
            BackTxt.textContent = 'Settings';
            BackBtn.appendChild(BackIcon);
            BackBtn.appendChild(BackTxt);
            BackBtn.addEventListener('click', () => {
                this.SettingsPage = 'root';
                this.SettingsSlideDir = 'back';
                this.RenderSettingsPanel();
            });
            TopBar.appendChild(BackBtn);
            Panel.appendChild(TopBar);

            const SafetyCard = document.createElement('div');
            SafetyCard.className = this.SettingsSlideDir === 'forward' ? 'SettingsCategoryCard SettingsPageForward' : 'SettingsCategoryCard';
            this.SettingsSlideDir = '';
            const STitleWrap = document.createElement('div');
            STitleWrap.className = 'SettingsCategoryTitleWrap';
            const STitle = document.createElement('div');
            STitle.className = 'SettingsCategoryTitle';
            const SIcon = document.createElement('i');
            SIcon.setAttribute('data-lucide', 'shield-alert');
            const SName = document.createElement('span');
            SName.textContent = 'Safety & Blocking';
            STitle.appendChild(SIcon);
            STitle.appendChild(SName);
            const SSub = document.createElement('div');
            SSub.className = 'SettingsSectionSubtitle';
            SSub.textContent = 'Blocked players are skipped in Public Matchmaking and masked as "Blocked Player".';
            STitleWrap.appendChild(STitle);
            STitleWrap.appendChild(SSub);
            SafetyCard.appendChild(STitleWrap);

            const BlockedSec = document.createElement('div');
            BlockedSec.className = 'SettingsSection';
            const BlockedTitle = document.createElement('strong');
            const BlockedList = typeof ValexGetBlockedPlayers === 'function' ? ValexGetBlockedPlayers() : [];
            BlockedTitle.textContent = `Blocked Players (${BlockedList.length})`;
            BlockedSec.appendChild(BlockedTitle);
            if (BlockedList.length === Zero) {
                const EmptyBlocked = document.createElement('div');
                EmptyBlocked.className = 'SettingsBgStatus';
                EmptyBlocked.textContent = 'No players blocked on this device.';
                BlockedSec.appendChild(EmptyBlocked);
            } else {
                for (let Index = Zero; Index < BlockedList.length; Index += One) {
                    const Entry = BlockedList[Index];
                    const Row = document.createElement('div');
                    Row.className = 'StatsOpeningRow';
                    const InfoSpan = document.createElement('span');
                    InfoSpan.textContent = `${Entry.Name} · ${Entry.Reason || 'Reported'}`;
                    const UnblockBtn = document.createElement('button');
                    UnblockBtn.type = 'button';
                    UnblockBtn.className = 'SecondaryButton';
                    UnblockBtn.textContent = 'Unblock';
                    UnblockBtn.addEventListener('click', () => {
                        if (typeof ValexUnblockPlayer === 'function') {
                            ValexUnblockPlayer(Entry.Key);
                        }
                        this.RenderSettingsPanel();
                    });
                    Row.appendChild(InfoSpan);
                    Row.appendChild(UnblockBtn);
                    BlockedSec.appendChild(Row);
                }
            }
            SafetyCard.appendChild(BlockedSec);

            const ReportsSec = document.createElement('div');
            ReportsSec.className = 'SettingsSection';
            const RepHead = document.createElement('div');
            RepHead.className = 'LessonCourseHeader';
            const RepTitle = document.createElement('strong');
            const RepKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.PlayerReports : 'ValexChessPlayerReports_v1';
            let Reports = [];
            try {
                const RawRep = localStorage.getItem(RepKey);
                const ParsedRep = RawRep ? JSON.parse(RawRep) : [];
                Reports = Array.isArray(ParsedRep) ? ParsedRep : [];
            } catch (Error) {
                Reports = [];
            }
            RepTitle.textContent = `Recent Local Reports (${Reports.length})`;
            RepHead.appendChild(RepTitle);
            if (Reports.length > Zero) {
                const ClearRepBtn = document.createElement('button');
                ClearRepBtn.type = 'button';
                ClearRepBtn.className = 'DangerButton';
                ClearRepBtn.textContent = 'Clear Reports';
                ClearRepBtn.addEventListener('click', () => {
                    try {
                        localStorage.removeItem(RepKey);
                    } catch (Error) {
                        // Ignores storage errors cleanly.
                    }
                    this.RenderSettingsPanel();
                });
                RepHead.appendChild(ClearRepBtn);
            }
            ReportsSec.appendChild(RepHead);
            if (Reports.length === Zero) {
                const EmptyRep = document.createElement('div');
                EmptyRep.className = 'SettingsBgStatus';
                EmptyRep.textContent = 'No incident reports recorded on this device.';
                ReportsSec.appendChild(EmptyRep);
            } else {
                for (let Index = Zero; Index < Reports.length; Index += One) {
                    const Rep = Reports[Index];
                    const Row = document.createElement('div');
                    Row.className = 'StatsOpeningRow';
                    const InfoSpan = document.createElement('span');
                    const When = Rep.At ? new Date(Rep.At).toLocaleString() : '';
                    InfoSpan.textContent = `${Rep.Opponent} · ${Rep.Reason} (${When})`;
                    const MailLink = document.createElement('a');
                    MailLink.className = 'SecondaryButton';
                    MailLink.href = this.BuildReportMailtoUrl(Rep);
                    MailLink.textContent = 'Email Report';
                    Row.appendChild(InfoSpan);
                    Row.appendChild(MailLink);
                    ReportsSec.appendChild(Row);
                }
            }
            SafetyCard.appendChild(ReportsSec);
            Panel.appendChild(SafetyCard);
            this.SettingsBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        if (this.SettingsPage === 'backup') {
            const TopBar = document.createElement('div');
            TopBar.className = 'SettingsSubpageTop';
            const BackBtn = document.createElement('button');
            BackBtn.type = 'button';
            BackBtn.className = 'SecondaryButton';
            const BackIcon = document.createElement('i');
            BackIcon.setAttribute('data-lucide', 'arrow-left');
            const BackTxt = document.createElement('span');
            BackTxt.textContent = 'Settings';
            BackBtn.appendChild(BackIcon);
            BackBtn.appendChild(BackTxt);
            BackBtn.addEventListener('click', () => {
                this.SettingsPage = 'root';
                this.SettingsSlideDir = 'back';
                this.RenderSettingsPanel();
            });
            TopBar.appendChild(BackBtn);
            Panel.appendChild(TopBar);

            const BackupCard = document.createElement('div');
            BackupCard.className = this.SettingsSlideDir === 'forward' ? 'SettingsCategoryCard SettingsPageForward' : 'SettingsCategoryCard';
            this.SettingsSlideDir = '';
            const BTitleWrap = document.createElement('div');
            BTitleWrap.className = 'SettingsCategoryTitleWrap';
            const BTitle = document.createElement('div');
            BTitle.className = 'SettingsCategoryTitle';
            const BIcon = document.createElement('i');
            BIcon.setAttribute('data-lucide', 'database');
            const BName = document.createElement('span');
            BName.textContent = 'Data Management';
            BTitle.appendChild(BIcon);
            BTitle.appendChild(BName);
            const BSub = document.createElement('div');
            BSub.className = 'SettingsSectionSubtitle';
            BSub.textContent = 'Save a complete portable backup of everything stored on this device or restore from an existing backup file.';
            BTitleWrap.appendChild(BTitle);
            BTitleWrap.appendChild(BSub);
            BackupCard.appendChild(BTitleWrap);

            const GamesCount = this.Store ? this.Store.LoadGames().length : Zero;
            const PuzzleStats = this.Puzzles ? this.Puzzles.LoadStats() : { SolvedCount: Zero };
            const LessonState = this.Lessons ? this.Lessons.LoadProgress() : { CompletedIds: [] };
            const SummarySec = document.createElement('div');
            SummarySec.className = 'SettingsSection';
            const SumTitle = document.createElement('strong');
            SumTitle.textContent = 'Included In Full Backup';
            const SumList = document.createElement('div');
            SumList.className = 'SettingsBgStatus';
            SumList.textContent = `${GamesCount} Saved Games · ${PuzzleStats.SolvedCount || Zero} Puzzles Solved · ${(LessonState.CompletedIds || []).length} Lessons Completed · Stats, Streaks, Insights & Preferences in Pigments`;
            const StatusNote = document.createElement('div');
            StatusNote.className = 'SettingsBgStatus';
            StatusNote.textContent = '';

            const BtnRow = document.createElement('div');
            BtnRow.className = 'SettingsBgActions';
            const ExportAllBtn = document.createElement('button');
            ExportAllBtn.type = 'button';
            ExportAllBtn.className = 'PrimaryButton';
            const ExpIcon = document.createElement('i');
            ExpIcon.setAttribute('data-lucide', 'download');
            const ExpTxt = document.createElement('span');
            ExpTxt.textContent = 'Export All Data';
            ExportAllBtn.appendChild(ExpIcon);
            ExportAllBtn.appendChild(ExpTxt);
            ExportAllBtn.addEventListener('click', async () => {
                const Backup = await this.Settings.ExportFullBackup();
                const JsonText = JSON.stringify(Backup, null, Four);
                const FileBlob = new Blob([JsonText], { type: 'application/json' });
                const Url = URL.createObjectURL(FileBlob);
                const Link = document.createElement('a');
                Link.href = Url;
                Link.download = 'valex-chess-backup.json';
                document.body.appendChild(Link);
                Link.click();
                Link.remove();
                URL.revokeObjectURL(Url);
                StatusNote.textContent = 'Full backup exported as valex-chess-backup.json.';
            });

            const ImportAllLbl = document.createElement('label');
            ImportAllLbl.className = 'SecondaryButton';
            const ImpIcon = document.createElement('i');
            ImpIcon.setAttribute('data-lucide', 'upload');
            const ImpTxt = document.createElement('span');
            ImpTxt.textContent = 'Import All Data';
            const ImpInp = document.createElement('input');
            ImpInp.type = 'file';
            ImpInp.accept = '.json,application/json';
            ImpInp.className = 'SettingsFileInput';
            ImpInp.addEventListener('change', () => {
                const File = ImpInp.files && ImpInp.files[Zero];
                if (!File) {
                    return;
                }
                const Reader = new FileReader();
                Reader.onload = async () => {
                    try {
                        const Parsed = JSON.parse(String(Reader.result || ''));
                        const Ok = await this.Settings.ImportFullBackup(Parsed);
                        if (Ok) {
                            this.SyncCustomPiecesToApp();
                            this.RenderSavedGamesSidebar();
                            StatusNote.textContent = 'All data imported successfully! Games, stats, lessons, puzzles, and themes restored.';
                            this.RenderSettingsPanel();
                        } else {
                            StatusNote.textContent = 'Could not import file — please select a valid valex-chess-backup.json file.';
                        }
                    } catch (Error) {
                        StatusNote.textContent = 'Invalid JSON backup file.';
                    }
                };
                Reader.readAsText(File);
            });
            ImportAllLbl.appendChild(ImpIcon);
            ImportAllLbl.appendChild(ImpTxt);
            ImportAllLbl.appendChild(ImpInp);

            const PrivacyLink = document.createElement('a');
            PrivacyLink.className = 'SecondaryButton';
            PrivacyLink.href = 'Privacy.html';
            PrivacyLink.target = '_blank';
            PrivacyLink.rel = 'noopener noreferrer';
            const PrivIcon = document.createElement('i');
            PrivIcon.setAttribute('data-lucide', 'shield');
            const PrivTxt = document.createElement('span');
            PrivTxt.textContent = 'Privacy Policy';
            PrivacyLink.appendChild(PrivIcon);
            PrivacyLink.appendChild(PrivTxt);

            const RightsLink = document.createElement('a');
            RightsLink.className = 'SecondaryButton';
            RightsLink.href = 'mailto:support@dletten.com?subject=Valex%20Chess%20Data%20Rights%20Request&body=Request%20type%20(Access%20/%20Erasure%20/%20Rectification%20/%20Restriction%20/%20Objection)%3A%0A';
            const RightsIcon = document.createElement('i');
            RightsIcon.setAttribute('data-lucide', 'mail');
            const RightsTxt = document.createElement('span');
            RightsTxt.textContent = 'Submit Rights Request';
            RightsLink.appendChild(RightsIcon);
            RightsLink.appendChild(RightsTxt);

            BtnRow.appendChild(ExportAllBtn);
            BtnRow.appendChild(ImportAllLbl);
            BtnRow.appendChild(PrivacyLink);
            BtnRow.appendChild(RightsLink);
            SummarySec.appendChild(SumTitle);
            SummarySec.appendChild(SumList);
            SummarySec.appendChild(BtnRow);
            SummarySec.appendChild(StatusNote);
            BackupCard.appendChild(SummarySec);

            // Zero-Account Permanent Two-Way Device Sync (PeerJS WebRTC) section.
            const SyncSec = document.createElement('div');
            SyncSec.className = 'SettingsSection';
            const SyncTitle = document.createElement('strong');
            SyncTitle.textContent = 'Permanent Device-to-Device Sync (Zero Accounts)';
            const SyncDesc = document.createElement('div');
            SyncDesc.className = 'SettingsBgStatus';
            SyncDesc.textContent = 'Pair two devices once to sync automatically whenever both are open — combines dated games, keeps higher lessons/streak/XP, and recalculates Elo on both devices.';
            const SyncWarn = document.createElement('div');
            SyncWarn.className = 'PrivacyWarningNote';
            SyncWarn.textContent = 'Warning: Syncing devices will reset your local profile (bio, profile picture, and banner) back to default on both devices.';
            const SyncStatus = document.createElement('div');
            SyncStatus.className = 'SettingsBgStatus';
            SyncStatus.textContent = '';

            if (!this.DeviceSync && typeof DeviceSyncManager === 'function') {
                this.DeviceSync = new DeviceSyncManager();
            }

            const ApplySyncedBundle = async (Bundle) => {
                const Ok = await this.Settings.ImportFullBackup(Bundle);
                if (Ok) {
                    if (typeof ValexResetLocalProfile === 'function') {
                        ValexResetLocalProfile();
                    }
                    if (this.Gamify && typeof this.Gamify.LoadState === 'function') {
                        this.Gamify.State = this.Gamify.LoadState();
                    }
                    this.SyncCustomPiecesToApp();
                    this.RenderSavedGamesSidebar();
                    if (this.StatsView && typeof this.StatsView.ComputeStats === 'function' && this.Store) {
                        this.StatsView.ComputeStats(this.Store.LoadAll());
                    }
                }
                return Ok;
            };

            const SavedPair = this.DeviceSync ? this.DeviceSync.GetSavedPair() : null;
            if (SavedPair) {
                SyncStatus.textContent = `Permanently paired (Code: ${SavedPair.PairId}). Auto-syncs whenever both devices are open.`;
            }

            const SyncBtnRow = document.createElement('div');
            SyncBtnRow.className = 'SettingsBgActions';
            const SendSyncBtn = document.createElement('button');
            SendSyncBtn.type = 'button';
            SendSyncBtn.className = 'PrimaryButton';
            const SendSyncIcon = document.createElement('i');
            SendSyncIcon.setAttribute('data-lucide', 'smartphone');
            const SendSyncTxt = document.createElement('span');
            SendSyncTxt.textContent = SavedPair ? 'Pair New Device' : 'Pair & Sync Device';
            SendSyncBtn.appendChild(SendSyncIcon);
            SendSyncBtn.appendChild(SendSyncTxt);

            const CopySyncLinkBtn = document.createElement('button');
            CopySyncLinkBtn.type = 'button';
            CopySyncLinkBtn.className = 'SecondaryButton Hidden';
            CopySyncLinkBtn.textContent = 'Copy Sync Link';

            const CancelSyncBtn = document.createElement('button');
            CancelSyncBtn.type = 'button';
            CancelSyncBtn.className = 'DangerButton Hidden';
            CancelSyncBtn.textContent = 'Cancel Pairing';

            let ActiveSyncCode = '';
            SendSyncBtn.addEventListener('click', () => {
                if (!this.DeviceSync) {
                    return;
                }
                ActiveSyncCode = this.DeviceSync.StartHosting(
                    () => this.Settings.ExportFullBackup(),
                    ApplySyncedBundle,
                    (Info) => {
                        SyncStatus.textContent = Info.Message || '';
                        if (Info.State === 'waiting') {
                            CopySyncLinkBtn.classList.remove('Hidden');
                            CancelSyncBtn.classList.remove('Hidden');
                        } else if (Info.State === 'done' || Info.State === 'error') {
                            CopySyncLinkBtn.classList.add('Hidden');
                            CancelSyncBtn.classList.add('Hidden');
                            if (Info.State === 'done') {
                                this.DeviceSync.StartPairedAutoSync(() => this.Settings.ExportFullBackup(), ApplySyncedBundle);
                                this.RenderSettingsPanel();
                            }
                        }
                    }
                );
            });

            CopySyncLinkBtn.addEventListener('click', () => {
                if (!ActiveSyncCode || typeof navigator === 'undefined' || !navigator.clipboard) {
                    return;
                }
                const SyncUrl = `${window.location.origin}${window.location.pathname}?sync=${encodeURIComponent(ActiveSyncCode)}`;
                navigator.clipboard.writeText(SyncUrl).then(() => {
                    SyncStatus.textContent = `Copied sync link for code ${ActiveSyncCode}! Open it on your other device.`;
                }).catch(() => {
                    SyncStatus.textContent = `Sync code: ${ActiveSyncCode}`;
                });
            });

            CancelSyncBtn.addEventListener('click', () => {
                if (this.DeviceSync) {
                    this.DeviceSync.Stop();
                }
                CopySyncLinkBtn.classList.add('Hidden');
                CancelSyncBtn.classList.add('Hidden');
                SyncStatus.textContent = 'Pairing cancelled.';
            });

            SyncBtnRow.appendChild(SendSyncBtn);
            SyncBtnRow.appendChild(CopySyncLinkBtn);
            SyncBtnRow.appendChild(CancelSyncBtn);

            if (SavedPair) {
                const SyncNowBtn = document.createElement('button');
                SyncNowBtn.type = 'button';
                SyncNowBtn.className = 'SecondaryButton';
                SyncNowBtn.textContent = 'Sync Now';
                SyncNowBtn.addEventListener('click', () => {
                    if (!this.DeviceSync) {
                        return;
                    }
                    SyncStatus.textContent = 'Checking for paired device...';
                    this.DeviceSync.LastAutoSyncMs = Zero;
                    this.DeviceSync.StartPairedAutoSync(
                        () => this.Settings.ExportFullBackup(),
                        ApplySyncedBundle,
                        (Msg) => {
                            SyncStatus.textContent = Msg;
                            this.RenderSettingsPanel();
                        }
                    );
                });
                const UnpairBtn = document.createElement('button');
                UnpairBtn.type = 'button';
                UnpairBtn.className = 'DangerButton';
                UnpairBtn.textContent = 'Unpair Device';
                UnpairBtn.addEventListener('click', () => {
                    if (this.DeviceSync) {
                        this.DeviceSync.Unpair();
                    }
                    this.RenderSettingsPanel();
                });
                SyncBtnRow.appendChild(SyncNowBtn);
                SyncBtnRow.appendChild(UnpairBtn);
            }

            const ReceiveRow = document.createElement('div');
            ReceiveRow.className = 'SettingsBgActions';
            const ReceiveInput = document.createElement('input');
            ReceiveInput.type = 'text';
            ReceiveInput.className = 'TextInput';
            ReceiveInput.placeholder = 'Enter 6-character sync code';
            ReceiveInput.maxLength = Ten;
            const ReceiveBtn = document.createElement('button');
            ReceiveBtn.type = 'button';
            ReceiveBtn.className = 'SecondaryButton';
            ReceiveBtn.textContent = 'Pair & Sync Now';
            ReceiveBtn.addEventListener('click', () => {
                if (!this.DeviceSync) {
                    return;
                }
                this.DeviceSync.ReceiveFromCode(
                    ReceiveInput.value,
                    () => this.Settings.ExportFullBackup(),
                    ApplySyncedBundle,
                    (Info) => {
                        SyncStatus.textContent = Info.Message || '';
                        if (Info.State === 'done') {
                            this.DeviceSync.StartPairedAutoSync(() => this.Settings.ExportFullBackup(), ApplySyncedBundle);
                            this.RenderSettingsPanel();
                        }
                    }
                );
            });

            ReceiveRow.appendChild(ReceiveInput);
            ReceiveRow.appendChild(ReceiveBtn);
            SyncSec.appendChild(SyncTitle);
            SyncSec.appendChild(SyncDesc);
            SyncSec.appendChild(SyncWarn);
            SyncSec.appendChild(SyncBtnRow);
            SyncSec.appendChild(ReceiveRow);
            SyncSec.appendChild(SyncStatus);
            BackupCard.appendChild(SyncSec);

            // AI Coach Opt-In & Personal Data Warning section.
            const AiOptSec = document.createElement('div');
            AiOptSec.className = 'SettingsSection';
            const AiOptTitle = document.createElement('strong');
            AiOptTitle.textContent = 'AI Coach Opt-In';
            const AiOptEnabled = typeof ValexIsAiCoachOptedIn === 'function' ? ValexIsAiCoachOptedIn() : false;
            const AiOptDesc = document.createElement('div');
            AiOptDesc.className = 'SettingsBgStatus';
            AiOptDesc.textContent = AiOptEnabled
                ? 'AI Coach is enabled. Chess positions and redacted free-text prompts are sent to a third-party cloud AI provider (OpenRouter Inc.); processing may occur outside the UK under UK GDPR transfer safeguards (UK IDTA/Addendum or adequacy).'
                : 'AI Coach is OFF by default. Enabling sends chess positions and redacted free-text prompts to a third-party cloud AI provider (OpenRouter Inc.); processing may occur outside the UK under UK GDPR transfer safeguards (UK IDTA/Addendum or adequacy).';
            const AiWarn = document.createElement('div');
            AiWarn.className = 'PrivacyWarningNote';
            AiWarn.textContent = 'Privacy warning: Do not enter personal data (real names, emails, phone numbers, addresses, or passwords) into the AI Coach.';
            const AiOptBtn = document.createElement('button');
            AiOptBtn.type = 'button';
            AiOptBtn.className = AiOptEnabled ? 'DangerButton' : 'PrimaryButton';
            AiOptBtn.textContent = AiOptEnabled ? 'Disable AI Coach' : 'Enable AI Coach (Opt In)';
            AiOptSec.appendChild(AiOptTitle);
            AiOptSec.appendChild(AiOptDesc);
            AiOptSec.appendChild(AiWarn);
            if (!AiOptEnabled) {
                const AgeRow = document.createElement('label');
                AgeRow.className = 'SettingsBgActions';
                const AgeChk = document.createElement('input');
                AgeChk.type = 'checkbox';
                const AgeTxt = document.createElement('span');
                AgeTxt.className = 'SettingsBgStatus';
                AgeTxt.textContent = 'I confirm I am 13 or older (or have parent/guardian permission) and agree to the Terms & Conditions to enable the optional AI Coach.';
                AgeRow.appendChild(AgeChk);
                AgeRow.appendChild(AgeTxt);
                AiOptBtn.disabled = true;
                AgeChk.addEventListener('change', () => {
                    AiOptBtn.disabled = !AgeChk.checked;
                });
                AiOptSec.appendChild(AgeRow);
            }
            AiOptBtn.addEventListener('click', () => {
                if (typeof ValexSetAiCoachOptIn === 'function') {
                    ValexSetAiCoachOptIn(!AiOptEnabled);
                }
                this.RenderSettingsPanel();
            });
            AiOptSec.appendChild(AiOptBtn);
            BackupCard.appendChild(AiOptSec);

            // Local Storage Consent preference switcher.
            const ConsentSec = document.createElement('div');
            ConsentSec.className = 'SettingsSection';
            const ConsentTitle = document.createElement('strong');
            ConsentTitle.textContent = 'Browser Storage Consent';
            const CurrentConsent = typeof ValexGetStorageConsent === 'function' ? ValexGetStorageConsent() : '';
            const ConsentDesc = document.createElement('div');
            ConsentDesc.className = 'SettingsBgStatus';
            ConsentDesc.textContent = CurrentConsent === 'rejected'
                ? 'Current choice: Reject All — local storage is disabled. Nothing will be saved when you close or refresh Valex Chess.'
                : (CurrentConsent === 'essential'
                    ? 'Current choice: Essential Only (only core preferences and consent state).'
                    : 'Current choice: Full Local Storage (saves games, stats, streaks, lessons, and themes on this device; zero tracking cookies).');
            const RejectWarn = document.createElement('div');
            RejectWarn.className = 'PrivacyWarningNote';
            RejectWarn.textContent = 'Warning: Choosing "Reject All" disables browser storage — nothing will save (games, Elo, streaks, trophies, lessons, and themes will not persist across reloads).';
            const ConsentRow = document.createElement('div');
            ConsentRow.className = 'SettingsBgActions';
            const AcceptBtn = document.createElement('button');
            AcceptBtn.type = 'button';
            AcceptBtn.className = (CurrentConsent !== 'essential' && CurrentConsent !== 'rejected') ? 'PrimaryButton' : 'SecondaryButton';
            AcceptBtn.textContent = 'Accept Local Storage';
            AcceptBtn.addEventListener('click', () => {
                if (typeof ValexSetStorageConsent === 'function') {
                    ValexSetStorageConsent('accepted');
                }
                if (this.ConsentBannerBox) {
                    this.ConsentBannerBox.classList.add('Hidden');
                }
                this.RenderSettingsPanel();
            });
            const EssentialBtn = document.createElement('button');
            EssentialBtn.type = 'button';
            EssentialBtn.className = CurrentConsent === 'essential' ? 'PrimaryButton' : 'SecondaryButton';
            EssentialBtn.textContent = 'Essential Only';
            EssentialBtn.addEventListener('click', () => {
                if (typeof ValexSetStorageConsent === 'function') {
                    ValexSetStorageConsent('essential');
                }
                if (this.ConsentBannerBox) {
                    this.ConsentBannerBox.classList.add('Hidden');
                }
                this.RenderSettingsPanel();
            });
            const RejectBtn = document.createElement('button');
            RejectBtn.type = 'button';
            RejectBtn.className = CurrentConsent === 'rejected' ? 'DangerButton' : 'SecondaryButton';
            RejectBtn.textContent = 'Reject All';
            RejectBtn.addEventListener('click', () => {
                if (typeof ValexSetStorageConsent === 'function') {
                    ValexSetStorageConsent('rejected');
                }
                if (this.ConsentBannerBox) {
                    this.ConsentBannerBox.classList.add('Hidden');
                }
                this.RenderSettingsPanel();
            });
            ConsentRow.appendChild(AcceptBtn);
            ConsentRow.appendChild(EssentialBtn);
            ConsentRow.appendChild(RejectBtn);
            ConsentSec.appendChild(ConsentTitle);
            ConsentSec.appendChild(ConsentDesc);
            ConsentSec.appendChild(RejectWarn);
            ConsentSec.appendChild(ConsentRow);

            const ConsentRec = typeof ValexGetConsentRecord === 'function' ? ValexGetConsentRecord() : null;
            if (ConsentRec) {
                const RecMeta = document.createElement('div');
                RecMeta.className = 'SettingsBgStatus';
                const FormattedAt = ConsentRec.UpdatedAt ? new Date(ConsentRec.UpdatedAt).toLocaleString() : 'Unknown';
                const HistCount = Array.isArray(ConsentRec.History) ? ConsentRec.History.length : Zero;
                RecMeta.textContent = `On-device consent record · Policy v${ConsentRec.PolicyVersion || '1.0'} · Updated ${FormattedAt} (${HistCount} recorded change${HistCount === One ? '' : 's'})`;
                const DlRecBtn = document.createElement('button');
                DlRecBtn.type = 'button';
                DlRecBtn.className = 'SecondaryButton';
                DlRecBtn.textContent = 'Download Consent Record';
                DlRecBtn.addEventListener('click', () => {
                    const BlobObj = new Blob([JSON.stringify(ConsentRec, null, Four)], { type: 'application/json' });
                    const Url = URL.createObjectURL(BlobObj);
                    const Link = document.createElement('a');
                    Link.href = Url;
                    Link.download = 'valex-chess-consent-record.json';
                    document.body.appendChild(Link);
                    Link.click();
                    Link.remove();
                    URL.revokeObjectURL(Url);
                });
                ConsentSec.appendChild(RecMeta);
                ConsentSec.appendChild(DlRecBtn);
            }
            BackupCard.appendChild(ConsentSec);

            // Local Fair Play Disclosure.
            const FpSec = document.createElement('div');
            FpSec.className = 'SettingsSection';
            const FpTitle = document.createElement('strong');
            FpTitle.textContent = 'Fair Play Disclosure';
            const FpNotice = document.createElement('div');
            FpNotice.className = 'FairPlayDisclosureBox';
            FpNotice.textContent = 'Valex Chess runs Fair Play checks locally in your browser during multiplayer and tournament games (monitoring tab focus locks, move-timing consistency, and post-game move patterns). All Fair Play checks stay on-device and no personal data is transmitted.';
            FpSec.appendChild(FpTitle);
            FpSec.appendChild(FpNotice);
            BackupCard.appendChild(FpSec);

            // Delete My Data control with 2-step confirmation.
            const DelSec = document.createElement('div');
            DelSec.className = 'SettingsSection';
            const DelTitle = document.createElement('strong');
            DelTitle.textContent = 'Delete My Data';
            const DelDesc = document.createElement('div');
            DelDesc.className = 'SettingsBgStatus';
            DelDesc.textContent = 'Permanently erase all saved games, stats, streaks, trophies, lessons, puzzles, custom pieces, backgrounds, and preferences stored on this device.';
            const DelBtn = document.createElement('button');
            DelBtn.type = 'button';
            DelBtn.className = 'DangerButton';
            DelBtn.textContent = this.ConfirmDeleteDataArmed ? 'Click Again to Permanently Delete All Data' : 'Delete All My Data';
            DelBtn.addEventListener('click', async () => {
                if (!this.ConfirmDeleteDataArmed) {
                    this.ConfirmDeleteDataArmed = true;
                    this.RenderSettingsPanel();
                    return;
                }
                this.ConfirmDeleteDataArmed = false;
                await this.Settings.DeleteAllUserData();
                if (this.Gamify) {
                    this.Gamify.Initialize();
                }
                if (this.Puzzles) {
                    this.Puzzles.Initialize();
                }
                this.SyncCustomPiecesToApp();
                this.RenderSavedGamesSidebar();
                this.RenderConsentBannerIfNeeded();
                this.RenderSettingsPanel();
            });
            DelSec.appendChild(DelTitle);
            DelSec.appendChild(DelDesc);
            DelSec.appendChild(DelBtn);
            BackupCard.appendChild(DelSec);

            Panel.appendChild(BackupCard);
            this.SettingsBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        const TopBar = document.createElement('div');
        TopBar.className = 'SettingsSubpageTop';
        const BackBtn = document.createElement('button');
        BackBtn.type = 'button';
        BackBtn.className = 'SecondaryButton';
        const BackIcon = document.createElement('i');
        BackIcon.setAttribute('data-lucide', 'arrow-left');
        const BackTxt = document.createElement('span');
        BackTxt.textContent = 'Settings';
        BackBtn.appendChild(BackIcon);
        BackBtn.appendChild(BackTxt);
        BackBtn.addEventListener('click', () => {
            this.SettingsPage = 'root';
            this.SettingsSlideDir = 'back';
            this.RenderSettingsPanel();
        });

        const ActionsWrap = document.createElement('div');
        ActionsWrap.className = 'SettingsHeaderActions';
        const ExportBtn = document.createElement('button');
        ExportBtn.type = 'button';
        ExportBtn.className = 'SecondaryButton';
        const ExportIcon = document.createElement('i');
        ExportIcon.setAttribute('data-lucide', 'download');
        const ExportTxt = document.createElement('span');
        ExportTxt.textContent = 'Export Theme';
        ExportBtn.appendChild(ExportIcon);
        ExportBtn.appendChild(ExportTxt);
        ExportBtn.addEventListener('click', async () => {
            const Bundle = await this.Settings.ExportThemeBundle();
            const JsonText = JSON.stringify(Bundle, null, Four);
            const FileBlob = new Blob([JsonText], { type: 'application/json' });
            const Url = URL.createObjectURL(FileBlob);
            const Link = document.createElement('a');
            Link.href = Url;
            Link.download = 'valex-chess-theme.json';
            document.body.appendChild(Link);
            Link.click();
            Link.remove();
            URL.revokeObjectURL(Url);
        });

        const ImportLbl = document.createElement('label');
        ImportLbl.className = 'SecondaryButton';
        const ImportIcon = document.createElement('i');
        ImportIcon.setAttribute('data-lucide', 'upload');
        const ImportTxt = document.createElement('span');
        ImportTxt.textContent = 'Import Theme';
        const ImportInp = document.createElement('input');
        ImportInp.type = 'file';
        ImportInp.accept = '.json,application/json';
        ImportInp.className = 'SettingsFileInput';
        ImportInp.addEventListener('change', () => {
            const File = ImportInp.files && ImportInp.files[Zero];
            if (!File) {
                return;
            }
            const Reader = new FileReader();
            Reader.onload = async () => {
                try {
                    const Parsed = JSON.parse(String(Reader.result || ''));
                    const Ok = await this.Settings.ImportThemeBundle(Parsed);
                    if (Ok) {
                        this.SyncCustomPiecesToApp();
                        this.RenderSettingsTabContent();
                    }
                } catch (Error) {
                    // Ignores malformed theme files cleanly.
                }
            };
            Reader.readAsText(File);
        });
        ImportLbl.appendChild(ImportIcon);
        ImportLbl.appendChild(ImportTxt);
        ImportLbl.appendChild(ImportInp);

        const ResetAllBtn = document.createElement('button');
        ResetAllBtn.type = 'button';
        ResetAllBtn.className = 'DangerButton';
        ResetAllBtn.textContent = 'Reset All';
        ResetAllBtn.addEventListener('click', () => {
            this.Settings.ResetAllThemeSettings();
            this.Settings.ResetAllCustomPieces();
            this.SyncCustomPiecesToApp();
            this.RenderSettingsTabContent();
        });
        ActionsWrap.appendChild(ExportBtn);
        ActionsWrap.appendChild(ImportLbl);
        ActionsWrap.appendChild(ResetAllBtn);
        TopBar.appendChild(BackBtn);
        TopBar.appendChild(ActionsWrap);
        Panel.appendChild(TopBar);

        // Builds the Preferences in Pigments sub-page header and smooth sliding 3-tab control.
        const PigmentsCategory = document.createElement('div');
        PigmentsCategory.className = this.SettingsSlideDir === 'forward' ? 'SettingsCategoryCard SettingsPageForward' : 'SettingsCategoryCard';
        this.SettingsSlideDir = '';
        const CatHeader = document.createElement('div');
        CatHeader.className = 'SettingsCategoryHeader';
        const CatTitleWrap = document.createElement('div');
        CatTitleWrap.className = 'SettingsCategoryTitleWrap';
        const CatTitle = document.createElement('div');
        CatTitle.className = 'SettingsCategoryTitle';
        const CatIcon = document.createElement('i');
        CatIcon.setAttribute('data-lucide', 'palette');
        const CatName = document.createElement('span');
        CatName.textContent = 'Preferences in Pigments';
        CatTitle.appendChild(CatIcon);
        CatTitle.appendChild(CatName);
        const CatSub = document.createElement('div');
        CatSub.className = 'SettingsSectionSubtitle';
        CatSub.textContent = 'Themes, accents, typography, glassmorphism, custom boards, pieces, and every CSS colour variable.';
        CatTitleWrap.appendChild(CatTitle);
        CatTitleWrap.appendChild(CatSub);
        CatHeader.appendChild(CatTitleWrap);
        PigmentsCategory.appendChild(CatHeader);

        // Builds the smooth sliding 3-tab segmented control inside Preferences in Pigments.
        const TabsBar = document.createElement('div');
        TabsBar.id = 'SettingsTabsBar';
        TabsBar.className = 'SettingsTabsBar';
        if (this.SettingsTab === 'board') {
            TabsBar.classList.add('SlideSecond');
        } else if (this.SettingsTab === 'pigments') {
            TabsBar.classList.add('SlideThird');
        }
        const TabDefs = [
            { Key: 'appearance', Icon: 'palette', Label: 'Appearance', SlideClass: '' },
            { Key: 'board', Icon: 'grid-2x2', Label: 'Board & Pieces', SlideClass: 'SlideSecond' },
            { Key: 'pigments', Icon: 'sliders-horizontal', Label: 'Advanced Pigments', SlideClass: 'SlideThird' }
        ];
        for (let Index = Zero; Index < TabDefs.length; Index += One) {
            const Def = TabDefs[Index];
            const TabBtn = document.createElement('button');
            TabBtn.type = 'button';
            TabBtn.dataset.tabKey = Def.Key;
            TabBtn.className = this.SettingsTab === Def.Key ? 'SettingsTabBtn ActiveSettingsTab' : 'SettingsTabBtn';
            const TIcon = document.createElement('i');
            TIcon.setAttribute('data-lucide', Def.Icon);
            const TText = document.createElement('span');
            TText.textContent = Def.Label;
            TabBtn.appendChild(TIcon);
            TabBtn.appendChild(TText);
            TabBtn.addEventListener('click', () => {
                if (this.SettingsTab === Def.Key) {
                    return;
                }
                this.SettingsTab = Def.Key;
                TabsBar.classList.remove('SlideSecond', 'SlideThird');
                if (Def.SlideClass) {
                    TabsBar.classList.add(Def.SlideClass);
                }
                const AllBtns = TabsBar.querySelectorAll('.SettingsTabBtn');
                for (let BIndex = Zero; BIndex < AllBtns.length; BIndex += One) {
                    AllBtns[BIndex].classList.toggle('ActiveSettingsTab', AllBtns[BIndex].dataset.tabKey === Def.Key);
                }
                this.RenderSettingsTabContent();
            });
            TabsBar.appendChild(TabBtn);
        }
        PigmentsCategory.appendChild(TabsBar);

        const StackHost = document.createElement('div');
        StackHost.id = 'SettingsTabContentHost';
        StackHost.className = 'SettingsStack';
        PigmentsCategory.appendChild(StackHost);
        Panel.appendChild(PigmentsCategory);
        this.SettingsBox.appendChild(Panel);
        this.RenderSettingsTabContent();
    }

    // Renders the active Settings tab body inside #SettingsTabContentHost so the top slider animates smoothly.
    RenderSettingsTabContent() {
        // Populates Appearance, Board & Pieces, or Advanced Pigments inside the persistent Settings panel.
        const Stack = document.getElementById('SettingsTabContentHost');
        if (!Stack || !this.Settings) {
            return;
        }
        Stack.innerHTML = '';

        // Tab 1: Appearance (sliding Dark/Light toggle, Primary Pigment, Font/Icon & Radius sliders, Background Glassmorphism).
        if (this.SettingsTab === 'appearance') {
            const ModeSec = document.createElement('div');
            ModeSec.className = 'SettingsSection';
            const ModeTitle = document.createElement('strong');
            ModeTitle.textContent = 'Theme Mode';
            const ModeSub = document.createElement('div');
            ModeSub.className = 'SettingsSectionSubtitle';
            ModeSub.textContent = 'Switch between Dark Mode and Light Mode.';
            const ModeSlider = document.createElement('div');
            ModeSlider.className = this.Settings.State.ThemeMode === 'light' ? 'ModeTabs SettingsModeSlider SlideRight' : 'ModeTabs SettingsModeSlider';
            const DarkBtn = document.createElement('button');
            DarkBtn.type = 'button';
            DarkBtn.className = this.Settings.State.ThemeMode === 'dark' ? 'ModeTabButton ActiveModeTab' : 'ModeTabButton';
            const DarkIcon = document.createElement('i');
            DarkIcon.setAttribute('data-lucide', 'moon');
            const DarkTxt = document.createElement('span');
            DarkTxt.textContent = 'Dark';
            DarkBtn.appendChild(DarkIcon);
            DarkBtn.appendChild(DarkTxt);
            const LightBtn = document.createElement('button');
            LightBtn.type = 'button';
            LightBtn.className = this.Settings.State.ThemeMode === 'light' ? 'ModeTabButton ActiveModeTab' : 'ModeTabButton';
            const LightIcon = document.createElement('i');
            LightIcon.setAttribute('data-lucide', 'sun');
            const LightTxt = document.createElement('span');
            LightTxt.textContent = 'Light';
            LightBtn.appendChild(LightIcon);
            LightBtn.appendChild(LightTxt);
            DarkBtn.addEventListener('click', () => {
                this.Settings.SetThemeMode('dark');
                ModeSlider.classList.remove('SlideRight');
                DarkBtn.classList.add('ActiveModeTab');
                LightBtn.classList.remove('ActiveModeTab');
            });
            LightBtn.addEventListener('click', () => {
                this.Settings.SetThemeMode('light');
                ModeSlider.classList.add('SlideRight');
                LightBtn.classList.add('ActiveModeTab');
                DarkBtn.classList.remove('ActiveModeTab');
            });
            ModeSlider.appendChild(DarkBtn);
            ModeSlider.appendChild(LightBtn);
            ModeSec.appendChild(ModeTitle);
            ModeSec.appendChild(ModeSub);
            ModeSec.appendChild(ModeSlider);
            Stack.appendChild(ModeSec);

            const PrimarySec = document.createElement('div');
            PrimarySec.className = 'SettingsSection';
            const PrimaryTitle = document.createElement('strong');
            PrimaryTitle.textContent = 'Primary Pigment';
            const PrimarySub = document.createElement('div');
            PrimarySub.className = 'SettingsSectionSubtitle';
            PrimarySub.textContent = 'Pick any accent colour to restyle buttons, highlights, and glows.';
            const SwatchRow = document.createElement('div');
            SwatchRow.className = 'SettingsSwatchRow';
            for (let Index = Zero; Index < PrimaryPigmentPresets.length; Index += One) {
                const Preset = PrimaryPigmentPresets[Index];
                const Swatch = document.createElement('button');
                Swatch.type = 'button';
                const IsActive = String(this.Settings.State.PrimaryHex || '').toUpperCase() === Preset.Hex.toUpperCase();
                Swatch.className = IsActive ? 'SettingsSwatchBtn ActiveSwatch' : 'SettingsSwatchBtn';
                Swatch.style.backgroundColor = Preset.Hex;
                Swatch.title = Preset.Name;
                Swatch.setAttribute('aria-label', Preset.Name);
                Swatch.addEventListener('click', () => {
                    this.Settings.SetPrimaryPigment(Preset.Hex);
                    this.TriggerCustomisationReward();
                    this.RenderSettingsTabContent();
                });
                SwatchRow.appendChild(Swatch);
            }
            const CustomPill = document.createElement('label');
            CustomPill.className = 'SettingsColorPill';
            const PrimaryPicker = document.createElement('input');
            PrimaryPicker.type = 'color';
            PrimaryPicker.className = 'SettingsColorDot';
            PrimaryPicker.value = SettingsManager.CssColorToHex(this.Settings.State.PrimaryHex);
            const PrimaryHexTxt = document.createElement('span');
            PrimaryHexTxt.textContent = `Custom (${PrimaryPicker.value})`;
            PrimaryPicker.addEventListener('input', () => {
                PrimaryHexTxt.textContent = `Custom (${PrimaryPicker.value.toUpperCase()})`;
                this.Settings.SetPrimaryPigment(PrimaryPicker.value);
            });
            CustomPill.appendChild(PrimaryPicker);
            CustomPill.appendChild(PrimaryHexTxt);
            SwatchRow.appendChild(CustomPill);
            PrimarySec.appendChild(PrimaryTitle);
            PrimarySec.appendChild(PrimarySub);
            PrimarySec.appendChild(SwatchRow);
            Stack.appendChild(PrimarySec);

            // Curated unlockable Signature Themes shelf (all custom pickers stay free!).
            if (this.Gamify && typeof GamifySignatureThemes !== 'undefined') {
                const SigSec = document.createElement('div');
                SigSec.className = 'SettingsSection';
                const SigTitle = document.createElement('strong');
                SigTitle.textContent = 'Signature Themes';
                const SigSub = document.createElement('div');
                SigSub.className = 'SettingsSectionSubtitle';
                SigSub.textContent = 'Curated 1-click themes unlocked as you level up and earn trophies.';
                const SigGrid = document.createElement('div');
                SigGrid.className = 'SignatureThemeGrid';
                for (let Index = Zero; Index < GamifySignatureThemes.length; Index += One) {
                    const ThemeDef = GamifySignatureThemes[Index];
                    const IsUnlocked = this.Gamify.IsSignatureThemeUnlocked(ThemeDef);
                    const TCard = document.createElement('button');
                    TCard.type = 'button';
                    TCard.className = 'SignatureThemeCard';
                    TCard.disabled = !IsUnlocked;
                    const TTop = document.createElement('div');
                    TTop.className = 'SignatureThemeTop';
                    const TName = document.createElement('strong');
                    TName.textContent = ThemeDef.Name;
                    const Dots = document.createElement('div');
                    Dots.className = 'SignatureThemeSwatches';
                    const DotColors = [ThemeDef.PrimaryHex, ThemeDef.BoardLightHex, ThemeDef.BoardDarkHex];
                    for (let DIndex = Zero; DIndex < DotColors.length; DIndex += One) {
                        const Dot = document.createElement('span');
                        Dot.className = 'SignatureThemeDot';
                        Dot.style.backgroundColor = DotColors[DIndex];
                        Dots.appendChild(Dot);
                    }
                    TTop.appendChild(TName);
                    TTop.appendChild(Dots);
                    const TDesc = document.createElement('div');
                    TDesc.className = 'SettingsBgStatus';
                    TDesc.textContent = IsUnlocked ? ThemeDef.Subtitle : `Locked · ${ThemeDef.UnlockText}`;
                    TCard.appendChild(TTop);
                    TCard.appendChild(TDesc);
                    TCard.addEventListener('click', () => {
                        if (this.Gamify.ApplySignatureTheme(ThemeDef.Id, this.Settings)) {
                            this.TriggerCustomisationReward();
                            this.RenderSettingsTabContent();
                        }
                    });
                    SigGrid.appendChild(TCard);
                }
                SigSec.appendChild(SigTitle);
                SigSec.appendChild(SigSub);
                SigSec.appendChild(SigGrid);
                Stack.appendChild(SigSec);
            }

            const LayoutSec = document.createElement('div');
            LayoutSec.className = 'SettingsSection';
            const LayoutTitle = document.createElement('strong');
            LayoutTitle.textContent = 'Typography & Shape';
            const LayoutSub = document.createElement('div');
            LayoutSub.className = 'SettingsSectionSubtitle';
            LayoutSub.textContent = 'Scale font size (icons adapt automatically) and adjust corner roundness.';
            const SliderGrid = document.createElement('div');
            SliderGrid.className = 'SettingsSliderGrid';

            const UpdateRangeFill = (RangeEl) => {
                const PercentScale = 100;
                const MinVal = Number(RangeEl.min) || Zero;
                const MaxVal = Number(RangeEl.max) || PercentScale;
                const CurVal = Number(RangeEl.value) || Zero;
                const Span = MaxVal - MinVal;
                const Pct = Span > Zero ? ((CurVal - MinVal) / Span) * PercentScale : Zero;
                RangeEl.style.setProperty('--SliderPct', `${Pct}%`);
            };

            const FontRow = document.createElement('div');
            FontRow.className = 'SettingsRangeRow';
            const FontHead = document.createElement('div');
            FontHead.className = 'SettingsRangeHeader';
            const FontLbl = document.createElement('span');
            FontLbl.textContent = 'Font & Icon Size';
            const FontVal = document.createElement('span');
            FontVal.className = 'SettingsRangeValue';
            const CurFont = Number(this.Settings.State.FontSizePx) || DefaultFontSizePx;
            FontVal.textContent = `${CurFont}px`;
            const FontInp = document.createElement('input');
            FontInp.type = 'range';
            FontInp.className = 'SettingsRangeInput';
            FontInp.min = String(MinFontSizePx);
            FontInp.max = String(MaxFontSizePx);
            FontInp.step = String(One);
            FontInp.value = String(CurFont);
            UpdateRangeFill(FontInp);
            FontInp.addEventListener('input', () => {
                FontVal.textContent = `${FontInp.value}px`;
                UpdateRangeFill(FontInp);
                this.Settings.SetFontSize(Number(FontInp.value));
            });
            FontHead.appendChild(FontLbl);
            FontHead.appendChild(FontVal);
            FontRow.appendChild(FontHead);
            FontRow.appendChild(FontInp);

            const RadiusRow = document.createElement('div');
            RadiusRow.className = 'SettingsRangeRow';
            const RadiusHead = document.createElement('div');
            RadiusHead.className = 'SettingsRangeHeader';
            const RadiusLbl = document.createElement('span');
            RadiusLbl.textContent = 'Border Radius';
            const RadiusVal = document.createElement('span');
            RadiusVal.className = 'SettingsRangeValue';
            const CurRadius = Number(this.Settings.State.BorderRadiusPx ?? DefaultBorderRadiusPx);
            RadiusVal.textContent = `${CurRadius}px`;
            const RadiusInp = document.createElement('input');
            RadiusInp.type = 'range';
            RadiusInp.className = 'SettingsRangeInput';
            RadiusInp.min = String(MinBorderRadiusPx);
            RadiusInp.max = String(MaxBorderRadiusPx);
            RadiusInp.step = String(One);
            RadiusInp.value = String(CurRadius);
            UpdateRangeFill(RadiusInp);
            RadiusInp.addEventListener('input', () => {
                RadiusVal.textContent = `${RadiusInp.value}px`;
                UpdateRangeFill(RadiusInp);
                this.Settings.SetBorderRadius(Number(RadiusInp.value));
            });
            RadiusHead.appendChild(RadiusLbl);
            RadiusHead.appendChild(RadiusVal);
            RadiusRow.appendChild(RadiusHead);
            RadiusRow.appendChild(RadiusInp);

            SliderGrid.appendChild(FontRow);
            SliderGrid.appendChild(RadiusRow);
            LayoutSec.appendChild(LayoutTitle);
            LayoutSec.appendChild(LayoutSub);
            LayoutSec.appendChild(SliderGrid);
            Stack.appendChild(LayoutSec);

            const BgSec = document.createElement('div');
            BgSec.className = 'SettingsSection';
            const BgTitle = document.createElement('strong');
            BgTitle.textContent = 'Background & Glassmorphism';
            const BgSub = document.createElement('div');
            BgSub.className = 'SettingsSectionSubtitle';
            BgSub.textContent = 'Upload an image or looping video to automatically enable frosted glass surfaces.';
            const BgActions = document.createElement('div');
            BgActions.className = 'SettingsBgActions';
            const BgUploadLbl = document.createElement('label');
            BgUploadLbl.className = 'PrimaryButton';
            const BgUpIcon = document.createElement('i');
            BgUpIcon.setAttribute('data-lucide', 'image');
            const BgUpTxt = document.createElement('span');
            BgUpTxt.textContent = this.Settings.State.HasCustomBg ? 'Change Image / Video' : 'Upload Image / Video';
            const BgFileInp = document.createElement('input');
            BgFileInp.type = 'file';
            BgFileInp.accept = 'image/*,video/*';
            BgFileInp.className = 'SettingsFileInput';
            BgFileInp.addEventListener('change', async () => {
                const File = BgFileInp.files && BgFileInp.files[Zero];
                if (!File) {
                    return;
                }
                await this.Settings.SetCustomBackgroundFile(File);
                this.RenderSettingsTabContent();
            });
            BgUploadLbl.appendChild(BgUpIcon);
            BgUploadLbl.appendChild(BgUpTxt);
            BgUploadLbl.appendChild(BgFileInp);
            BgActions.appendChild(BgUploadLbl);
            if (this.Settings.State.HasCustomBg) {
                const ClearBgBtn = document.createElement('button');
                ClearBgBtn.type = 'button';
                ClearBgBtn.className = 'DangerButton';
                ClearBgBtn.textContent = 'Remove Background';
                ClearBgBtn.addEventListener('click', async () => {
                    await this.Settings.ClearCustomBackground();
                    this.RenderSettingsTabContent();
                });
                const BgStatus = document.createElement('span');
                BgStatus.className = 'SettingsBgStatus';
                BgStatus.textContent = `Active (${this.Settings.State.CustomBgType || 'media'}): ${this.Settings.State.CustomBgName || 'Custom Background'}`;
                BgActions.appendChild(ClearBgBtn);
                BgActions.appendChild(BgStatus);
            }
            BgSec.appendChild(BgTitle);
            BgSec.appendChild(BgSub);
            BgSec.appendChild(BgActions);
            if (this.Settings.State.HasCustomBg) {
                const BlurRow = document.createElement('div');
                BlurRow.className = 'SettingsRangeRow';
                const BlurHead = document.createElement('div');
                BlurHead.className = 'SettingsRangeHeader';
                const BlurLbl = document.createElement('span');
                BlurLbl.textContent = 'Glass Frosted Blur';
                const BlurVal = document.createElement('span');
                BlurVal.className = 'SettingsRangeValue';
                const CurBlur = Number(this.Settings.State.GlassBlurPx) || DefaultGlassBlurPx;
                BlurVal.textContent = `${CurBlur}px`;
                const BlurInp = document.createElement('input');
                BlurInp.type = 'range';
                BlurInp.className = 'SettingsRangeInput';
                BlurInp.min = String(MinGlassBlurPx);
                BlurInp.max = String(MaxGlassBlurPx);
                BlurInp.step = String(One);
                BlurInp.value = String(CurBlur);
                UpdateRangeFill(BlurInp);
                BlurInp.addEventListener('input', () => {
                    BlurVal.textContent = `${BlurInp.value}px`;
                    UpdateRangeFill(BlurInp);
                    this.Settings.SetGlassBlur(Number(BlurInp.value));
                });
                BlurHead.appendChild(BlurLbl);
                BlurHead.appendChild(BlurVal);
                BlurRow.appendChild(BlurHead);
                BlurRow.appendChild(BlurInp);
                BgSec.appendChild(BlurRow);
            }
            Stack.appendChild(BgSec);
        }

        // Tab 2: Board & Pieces (live 4x4 mini chessboard preview + board themes + clickable 12-piece grid).
        if (this.SettingsTab === 'board') {
            const BoardSec = document.createElement('div');
            BoardSec.className = 'SettingsSection';
            const BoardTitle = document.createElement('strong');
            BoardTitle.textContent = 'Board Colours & Live Preview';
            const BoardRow = document.createElement('div');
            BoardRow.className = 'SettingsMiniBoardRow';
            const MiniBoard = document.createElement('div');
            MiniBoard.className = 'SettingsMiniBoard';
            const SamplePieces = ['r', 'n', 'b', 'q', 'p', '', '', 'p', 'P', '', '', 'P', 'R', 'N', 'B', 'K'];
            for (let Index = Zero; Index < SamplePieces.length; Index += One) {
                const RowNum = Math.floor(Index / Four);
                const ColNum = Index % Four;
                const Sq = document.createElement('div');
                Sq.className = ((RowNum + ColNum) % Two === Zero) ? 'SettingsMiniSquare Light' : 'SettingsMiniSquare Dark';
                if (SamplePieces[Index]) {
                    const PImg = document.createElement('img');
                    PImg.src = this.Settings.GetPieceImageSrc(SamplePieces[Index]);
                    PImg.alt = SamplePieces[Index];
                    Sq.appendChild(PImg);
                }
                MiniBoard.appendChild(Sq);
            }
            const PresetsWrap = document.createElement('div');
            PresetsWrap.className = 'SettingsBoardPresets';
            const PresetGrid = document.createElement('div');
            PresetGrid.className = 'SettingsBoardPresetGrid';
            for (let Index = Zero; Index < BoardColorPresets.length; Index += One) {
                const BPreset = BoardColorPresets[Index];
                const PBtn = document.createElement('button');
                PBtn.type = 'button';
                PBtn.className = 'SettingsBoardPresetBtn';
                const Sw = document.createElement('span');
                Sw.className = 'MiniCheckerSwatch';
                Sw.style.backgroundImage = `conic-gradient(${BPreset.Dark} 90deg, ${BPreset.Light} 90deg 180deg, ${BPreset.Dark} 180deg 270deg, ${BPreset.Light} 270deg)`;
                const PName = document.createElement('span');
                PName.textContent = BPreset.Name;
                PBtn.appendChild(Sw);
                PBtn.appendChild(PName);
                PBtn.addEventListener('click', () => {
                    this.Settings.SetBoardColors(BPreset.Light, BPreset.Dark);
                    this.RenderSettingsTabContent();
                });
                PresetGrid.appendChild(PBtn);
            }
            const PickersRow = document.createElement('div');
            PickersRow.className = 'SettingsSwatchRow';
            const LightPill = document.createElement('label');
            LightPill.className = 'SettingsColorPill';
            const LightInp = document.createElement('input');
            LightInp.type = 'color';
            LightInp.className = 'SettingsColorDot';
            LightInp.value = SettingsManager.CssColorToHex(this.Settings.State.BoardLightHex);
            LightInp.addEventListener('input', () => this.Settings.SetBoardColors(LightInp.value, null));
            const LightLbl = document.createElement('span');
            LightLbl.textContent = 'Light Squares';
            LightPill.appendChild(LightInp);
            LightPill.appendChild(LightLbl);

            const DarkPill = document.createElement('label');
            DarkPill.className = 'SettingsColorPill';
            const DarkInp = document.createElement('input');
            DarkInp.type = 'color';
            DarkInp.className = 'SettingsColorDot';
            DarkInp.value = SettingsManager.CssColorToHex(this.Settings.State.BoardDarkHex);
            DarkInp.addEventListener('input', () => this.Settings.SetBoardColors(null, DarkInp.value));
            const DarkLbl = document.createElement('span');
            DarkLbl.textContent = 'Dark Squares';
            DarkPill.appendChild(DarkInp);
            DarkPill.appendChild(DarkLbl);
            PickersRow.appendChild(LightPill);
            PickersRow.appendChild(DarkPill);
            PresetsWrap.appendChild(PresetGrid);
            PresetsWrap.appendChild(PickersRow);
            BoardRow.appendChild(MiniBoard);
            BoardRow.appendChild(PresetsWrap);
            BoardSec.appendChild(BoardTitle);
            BoardSec.appendChild(BoardRow);
            Stack.appendChild(BoardSec);

            const PieceSec = document.createElement('div');
            PieceSec.className = 'SettingsSection';
            const PieceHead = document.createElement('div');
            PieceHead.className = 'LessonCourseHeader';
            const PieceTitle = document.createElement('strong');
            PieceTitle.textContent = 'Custom Chess Pieces';
            const ResetPiecesBtn = document.createElement('button');
            ResetPiecesBtn.type = 'button';
            ResetPiecesBtn.className = 'SecondaryButton';
            ResetPiecesBtn.textContent = 'Reset All';
            ResetPiecesBtn.addEventListener('click', () => {
                this.Settings.ResetAllCustomPieces();
                this.SyncCustomPiecesToApp();
                this.RenderSettingsTabContent();
            });
            PieceHead.appendChild(PieceTitle);
            PieceHead.appendChild(ResetPiecesBtn);
            const PieceSub = document.createElement('div');
            PieceSub.className = 'SettingsSectionSubtitle';
            PieceSub.textContent = 'Click any piece below to upload a custom SVG or PNG icon.';
            const PiecesGrid = document.createElement('div');
            PiecesGrid.className = 'SettingsPiecesGrid';
            for (let Index = Zero; Index < CustomPieceCatalog.length; Index += One) {
                const Piece = CustomPieceCatalog[Index];
                const PCard = document.createElement('label');
                PCard.className = 'SettingsPieceCard';
                PCard.title = `Upload custom ${Piece.Name}`;
                const Preview = document.createElement('img');
                Preview.className = 'SettingsPiecePreview';
                Preview.src = this.Settings.GetPieceImageSrc(Piece.Code);
                Preview.alt = Piece.Name;
                const PName = document.createElement('span');
                PName.className = 'LessonCourseMeta';
                PName.textContent = Piece.Name.replace('White ', 'W ').replace('Black ', 'B ');
                const FileInp = document.createElement('input');
                FileInp.type = 'file';
                FileInp.accept = 'image/*';
                FileInp.className = 'SettingsFileInput';
                FileInp.addEventListener('change', () => {
                    const File = FileInp.files && FileInp.files[Zero];
                    if (!File) {
                        return;
                    }
                    const Reader = new FileReader();
                    Reader.onload = () => {
                        if (typeof Reader.result === 'string') {
                            this.Settings.SetCustomPiece(Piece.Code, Reader.result);
                            this.SyncCustomPiecesToApp();
                            this.RenderSettingsTabContent();
                        }
                    };
                    Reader.readAsDataURL(File);
                });
                PCard.appendChild(Preview);
                PCard.appendChild(PName);
                PCard.appendChild(FileInp);
                if (this.Settings.CustomPieces && this.Settings.CustomPieces[Piece.Code]) {
                    const ResetDot = document.createElement('button');
                    ResetDot.type = 'button';
                    ResetDot.className = 'SettingsPieceResetDot';
                    ResetDot.textContent = '×';
                    ResetDot.title = `Reset ${Piece.Name}`;
                    ResetDot.addEventListener('click', (Ev) => {
                        Ev.preventDefault();
                        Ev.stopPropagation();
                        this.Settings.ResetCustomPiece(Piece.Code);
                        this.SyncCustomPiecesToApp();
                        this.RenderSettingsTabContent();
                    });
                    PCard.appendChild(ResetDot);
                }
                PiecesGrid.appendChild(PCard);
            }
            PieceSec.appendChild(PieceHead);
            PieceSec.appendChild(PieceSub);
            PieceSec.appendChild(PiecesGrid);
            Stack.appendChild(PieceSec);
        }

        // Tab 3: Advanced Pigments (group filter pills + live search over all 53 Style.css colour vars).
        if (this.SettingsTab === 'pigments') {
            const AdvSec = document.createElement('div');
            AdvSec.className = 'SettingsSection';
            const AdvTitle = document.createElement('strong');
            AdvTitle.textContent = `Advanced Pigments (${StyleColorVariables.length} Variables)`;
            const AdvSub = document.createElement('div');
            AdvSub.className = 'SettingsSectionSubtitle';
            AdvSub.textContent = 'Fine-tune every single colour variable in Style.css with instant live preview.';
            const FilterBar = document.createElement('div');
            FilterBar.className = 'GamesArchiveToolbar';
            const Groups = ['All', 'Core UI', 'Board', 'Accents', 'Glows', 'Review'];
            const GroupPills = document.createElement('div');
            GroupPills.className = 'GamesFilterPills';
            for (let Index = Zero; Index < Groups.length; Index += One) {
                const GName = Groups[Index];
                const GBtn = document.createElement('button');
                GBtn.type = 'button';
                GBtn.className = this.SettingsPigmentGroup === GName ? 'PrimaryButton' : 'SecondaryButton';
                GBtn.textContent = GName;
                GBtn.addEventListener('click', () => {
                    this.SettingsPigmentGroup = GName;
                    this.RenderSettingsTabContent();
                });
                GroupPills.appendChild(GBtn);
            }
            const PSearchWrap = document.createElement('div');
            PSearchWrap.className = 'GamesSearchWrap';
            const PSearchIcon = document.createElement('i');
            PSearchIcon.setAttribute('data-lucide', 'search');
            PSearchIcon.className = 'GamesSearchIcon';
            const PSearch = document.createElement('input');
            PSearch.type = 'search';
            PSearch.className = 'TextInput GamesArchiveSearch';
            PSearch.placeholder = 'Filter variables...';
            PSearch.value = this.SettingsPigmentSearch;
            PSearch.addEventListener('input', () => {
                this.SettingsPigmentSearch = PSearch.value;
                this.RenderAdvancedPigmentsGrid();
            });
            PSearchWrap.appendChild(PSearchIcon);
            PSearchWrap.appendChild(PSearch);
            FilterBar.appendChild(PSearchWrap);
            FilterBar.appendChild(GroupPills);
            const GridHost = document.createElement('div');
            GridHost.id = 'SettingsPigmentsGridHost';
            AdvSec.appendChild(AdvTitle);
            AdvSec.appendChild(AdvSub);
            AdvSec.appendChild(FilterBar);
            AdvSec.appendChild(GridHost);
            Stack.appendChild(AdvSec);
        }

        if (this.SettingsTab === 'pigments') {
            this.RenderAdvancedPigmentsGrid();
        }
        this.RefreshIcons();
    }

    // Renders only the filtered Advanced Pigments grid so typing in the filter input keeps focus.
    RenderAdvancedPigmentsGrid() {
        // Filters StyleColorVariables by group and search text and binds live circular colour pickers.
        const Host = document.getElementById('SettingsPigmentsGridHost');
        if (!Host || !this.Settings) {
            return;
        }
        Host.innerHTML = '';
        const Query = String(this.SettingsPigmentSearch || '').trim().toLowerCase();
        const Matches = StyleColorVariables.filter((Entry) => {
            if (this.SettingsPigmentGroup !== 'All' && Entry.Group !== this.SettingsPigmentGroup) {
                return false;
            }
            if (!Query) {
                return true;
            }
            return Entry.Label.toLowerCase().includes(Query) || Entry.Var.toLowerCase().includes(Query);
        });
        const Computed = typeof getComputedStyle === 'function' ? getComputedStyle(document.documentElement) : null;
        const AdvGrid = document.createElement('div');
        AdvGrid.className = 'SettingsAdvancedGrid';
        for (let Index = Zero; Index < Matches.length; Index += One) {
            const Entry = Matches[Index];
            const Row = document.createElement('div');
            Row.className = 'SettingsAdvancedRow';
            const Meta = document.createElement('div');
            Meta.className = 'SettingsVarMeta';
            const TitleSpan = document.createElement('span');
            TitleSpan.textContent = Entry.Label;
            const VarSpan = document.createElement('span');
            VarSpan.className = 'SettingsVarName';
            VarSpan.textContent = `${Entry.Var} · ${Entry.Group}`;
            Meta.appendChild(TitleSpan);
            Meta.appendChild(VarSpan);
            const Ctrl = document.createElement('div');
            Ctrl.className = 'SettingsColorControl';
            const LiveVal = Computed ? Computed.getPropertyValue(Entry.Var) : '';
            const Picker = document.createElement('input');
            Picker.type = 'color';
            Picker.className = 'SettingsColorDot';
            Picker.value = SettingsManager.CssColorToHex(LiveVal);
            Picker.addEventListener('input', () => {
                this.Settings.SetAdvancedPigment(Entry.Var, Picker.value, Entry.Alpha);
            });
            Ctrl.appendChild(Picker);
            if (this.Settings.State.CustomPigments && this.Settings.State.CustomPigments[Entry.Var]) {
                const ResetOneBtn = document.createElement('button');
                ResetOneBtn.type = 'button';
                ResetOneBtn.className = 'HistoryButton';
                ResetOneBtn.textContent = '×';
                ResetOneBtn.title = `Reset ${Entry.Var}`;
                ResetOneBtn.addEventListener('click', () => {
                    this.Settings.ResetAdvancedPigment(Entry.Var);
                    this.RenderAdvancedPigmentsGrid();
                });
                Ctrl.appendChild(ResetOneBtn);
            }
            Row.appendChild(Meta);
            Row.appendChild(Ctrl);
            AdvGrid.appendChild(Row);
        }
        Host.appendChild(AdvGrid);
    }

    // Quietly asks the AI to generate a memorable short title for a saved game and persists it.
    RequestAiGameTitle(Record) {
        // Deduplicates per game ID, persists Record.AiTitle when ready, and refreshes archive cards live.
        if (!Record || !Record.Id || !this.AiCoach) {
            return;
        }
        this.NamingGameIds[Record.Id] = true;
        const TargetId = Record.Id;
        const IsFinal = Boolean(Record.GameOver);
        this.AiCoach.NameCompletedGame({
            Opponent: Record.OpponentLabel || 'Opponent',
            PlayerSide: Record.PlayerColor === 'b' ? 'Black' : 'White',
            Opening: Record.OpeningName || 'Standard',
            Result: Record.Result || (IsFinal ? 'Finished' : 'In Progress'),
            Moves: Math.ceil((Record.History || []).length / Two),
            Variant: Record.Variant || 'standard'
        }).then((TitleText) => {
            if (!TitleText) {
                delete this.NamingGameIds[TargetId];
                return;
            }
            const Latest = this.Store.GetGameById(TargetId);
            if (!Latest) {
                delete this.NamingGameIds[TargetId];
                return;
            }
            Latest.AiTitle = TitleText;
            if (IsFinal) {
                Latest.AiTitleFinal = true;
            }
            this.Store.SaveGame(Latest);
            this.RenderSavedGamesSidebar();
            if (this.GamesArchiveBox && !this.GamesArchiveBox.classList.contains('Hidden')) {
                this.RenderGamesArchiveResults();
            }
            if (!IsFinal) {
                delete this.NamingGameIds[TargetId];
            }
        }).catch(() => {
            delete this.NamingGameIds[TargetId];
        });
    }

    // Automatically backfills AI titles for any existing unnamed saved games when viewing Your Games.
    BackfillMissingGameTitles() {
        // Queues up to 5 unnamed games per visit so existing history gets memorable titles smoothly.
        if (!this.Store || !this.AiCoach) {
            return;
        }
        const Games = this.Store.LoadGames();
        let Queued = Zero;
        for (let Index = Zero; Index < Games.length && Queued < Five; Index += One) {
            const Item = Games[Index];
            const Plies = Array.isArray(Item.History) ? Item.History.length : Zero;
            const Eligible = Item.GameOver || Plies >= Two;
            if (Eligible && !Item.AiTitle && !this.NamingGameIds[Item.Id]) {
                this.RequestAiGameTitle(Item);
                Queued += One;
            }
        }
    }

    // Schedules a silent semantic search over saved games without altering input focus.
    TriggerSmartGamesSearch(QueryText, Immediate) {
        // Debounces queries for natural-language matching and updates only the archive grid.
        if (this.GamesArchiveSearchTimerId) {
            clearTimeout(this.GamesArchiveSearchTimerId);
            this.GamesArchiveSearchTimerId = null;
        }
        const Clean = String(QueryText || '').trim();
        this.GamesArchiveSearch = Clean;
        this.GamesArchiveSmartIds = null;
        this.RenderGamesArchiveResults();
        if (!Clean || !this.AiCoach) {
            return;
        }
        const RunId = this.GamesArchiveSearchRunId + One;
        this.GamesArchiveSearchRunId = RunId;
        const Execute = () => {
            const AllGames = this.Store.LoadGames();
            const Summaries = AllGames.map((Item) => ({
                Id: Item.Id,
                Opponent: `${Item.AiTitle ? `${Item.AiTitle} — ` : ''}${Item.OpponentLabel || 'Saved Game'}`,
                Mode: Item.Mode || (Item.IsMultiplayer ? 'multiplayer' : (Item.IsSandbox ? 'sandbox' : 'bot')),
                Color: Item.PlayerColor === 'b' ? 'Black' : 'White',
                Outcome: this.ClassifySavedOutcome(Item).Label,
                Result: Item.Result || '',
                Opening: Item.OpeningName || '',
                Moves: Math.ceil((Item.History || []).length / Two),
                Variant: Item.Variant || 'standard',
                Date: this.Store.FormatTimestamp(Item.UpdatedAt || Item.CreatedAt)
            }));
            this.AiCoach.SearchSavedGames(Clean, Summaries).then((MatchedIds) => {
                if (RunId !== this.GamesArchiveSearchRunId || this.GamesArchiveSearch !== Clean) {
                    return;
                }
                if (Array.isArray(MatchedIds)) {
                    this.GamesArchiveSmartIds = MatchedIds;
                    this.RenderGamesArchiveResults();
                }
            });
        };
        if (Immediate) {
            Execute();
        } else {
            this.GamesArchiveSearchTimerId = setTimeout(Execute, SmartSearchDebounceMs);
        }
    }

    // Filters saved games by Result pill, Mode dropdown, and local/smart search query.
    GetFilteredArchiveGames(AllGames) {
        // Applies Result and Mode filters first, then smart ID ranking or local keyword matching.
        let Filtered = (AllGames || []).filter((Item) => {
            if (this.GamesArchiveResultFilter !== 'all') {
                if (this.ClassifySavedOutcome(Item).Label !== this.GamesArchiveResultFilter) {
                    return false;
                }
            }
            if (this.GamesArchiveModeFilter !== 'all') {
                const Mode = Item.Mode || (Item.IsMultiplayer ? 'multiplayer' : (Item.IsSandbox ? 'sandbox' : 'bot'));
                if (Mode !== this.GamesArchiveModeFilter) {
                    return false;
                }
            }
            return true;
        });
        const CleanQuery = String(this.GamesArchiveSearch || '').trim().toLowerCase();
        if (!CleanQuery) {
            return Filtered;
        }
        if (Array.isArray(this.GamesArchiveSmartIds)) {
            const IdOrder = {};
            for (let Index = Zero; Index < this.GamesArchiveSmartIds.length; Index += One) {
                IdOrder[this.GamesArchiveSmartIds[Index]] = Index;
            }
            return Filtered
                .filter((Item) => Object.prototype.hasOwnProperty.call(IdOrder, Item.Id))
                .sort((A, B) => IdOrder[A.Id] - IdOrder[B.Id]);
        }
        const Terms = CleanQuery.split(/\s+/).filter(Boolean);
        return Filtered.filter((Item) => {
            const Haystack = [
                Item.AiTitle || '',
                Item.OpponentLabel || '',
                Item.OpeningName || '',
                Item.Result || '',
                Item.Mode || '',
                Item.Variant || '',
                this.ClassifySavedOutcome(Item).Label,
                Item.PlayerColor === 'b' ? 'black' : 'white'
            ].join(' ').toLowerCase();
            return Terms.every((Word) => Haystack.includes(Word));
        });
    }

    // Renders the dedicated Your Games archive shell (header, filter pills, mode select, search box, grid).
    RenderGamesArchive() {
        // Builds the archive controls once and delegates card rendering to RenderGamesArchiveResults.
        if (!this.GamesArchiveBox) {
            return;
        }
        this.GamesArchiveBox.innerHTML = '';
        this.BackfillMissingGameTitles();
        const Panel = document.createElement('div');
        Panel.className = 'Panel GamesArchivePanelCard';
        const HeaderRow = document.createElement('div');
        HeaderRow.className = 'LessonCourseHeader GamesArchiveHeader';
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'history');
        const Label = document.createElement('span');
        Label.textContent = 'Your Games';
        Title.appendChild(Icon);
        Title.appendChild(Label);
        const CountBadge = document.createElement('span');
        CountBadge.className = 'Badge';
        CountBadge.id = 'GamesArchiveCountBadge';
        HeaderRow.appendChild(Title);
        HeaderRow.appendChild(CountBadge);
        Panel.appendChild(HeaderRow);

        // Builds the filter toolbar with Result pills, Mode dropdown, and silent smart search.
        const Toolbar = document.createElement('div');
        Toolbar.className = 'GamesArchiveToolbar';
        const PillsRow = document.createElement('div');
        PillsRow.className = 'GamesFilterPills';
        const ResultChoices = [
            { Key: 'all', Label: 'All' },
            { Key: 'Win', Label: 'Wins' },
            { Key: 'Loss', Label: 'Losses' },
            { Key: 'Draw', Label: 'Draws' }
        ];
        for (let Index = Zero; Index < ResultChoices.length; Index += One) {
            const Choice = ResultChoices[Index];
            const PillBtn = document.createElement('button');
            PillBtn.type = 'button';
            PillBtn.className = this.GamesArchiveResultFilter === Choice.Key ? 'PrimaryButton' : 'SecondaryButton';
            PillBtn.textContent = Choice.Label;
            PillBtn.addEventListener('click', () => {
                this.GamesArchiveResultFilter = Choice.Key;
                this.RenderGamesArchive();
            });
            PillsRow.appendChild(PillBtn);
        }
        const ModeSelect = document.createElement('select');
        ModeSelect.className = 'GamesArchiveModeSelect';
        const ModeChoices = [
            { Value: 'all', Text: 'All Modes' },
            { Value: 'bot', Text: 'Bots' },
            { Value: 'multiplayer', Text: 'Multiplayer' },
            { Value: 'sandbox', Text: 'Sandbox' }
        ];
        for (let Index = Zero; Index < ModeChoices.length; Index += One) {
            const Opt = document.createElement('option');
            Opt.value = ModeChoices[Index].Value;
            Opt.textContent = ModeChoices[Index].Text;
            Opt.selected = this.GamesArchiveModeFilter === ModeChoices[Index].Value;
            ModeSelect.appendChild(Opt);
        }
        ModeSelect.addEventListener('change', () => {
            this.GamesArchiveModeFilter = ModeSelect.value;
            this.RenderGamesArchiveResults();
        });
        const SearchWrap = document.createElement('div');
        SearchWrap.className = 'GamesSearchWrap';
        const SearchIcon = document.createElement('i');
        SearchIcon.setAttribute('data-lucide', 'search');
        SearchIcon.className = 'GamesSearchIcon';
        const SearchInput = document.createElement('input');
        SearchInput.type = 'search';
        SearchInput.className = 'TextInput GamesArchiveSearch';
        SearchInput.placeholder = 'Search your games...';
        SearchInput.value = this.GamesArchiveSearch;
        SearchInput.addEventListener('input', () => {
            this.TriggerSmartGamesSearch(SearchInput.value, false);
        });
        SearchInput.addEventListener('keydown', (Ev) => {
            if (Ev.key === 'Enter') {
                this.TriggerSmartGamesSearch(SearchInput.value, true);
            }
        });
        SearchWrap.appendChild(SearchIcon);
        SearchWrap.appendChild(SearchInput);
        Toolbar.appendChild(SearchWrap);
        Toolbar.appendChild(PillsRow);
        Toolbar.appendChild(ModeSelect);
        Panel.appendChild(Toolbar);

        const ResultsBox = document.createElement('div');
        ResultsBox.id = 'GamesArchiveResultsBox';
        Panel.appendChild(ResultsBox);
        this.GamesArchiveBox.appendChild(Panel);
        this.RenderGamesArchiveResults();
        this.RefreshIcons();
    }

    // Updates only the matching count badge and game cards grid inside Your Games.
    RenderGamesArchiveResults() {
        // Re-renders the archive cards without resetting search input focus.
        const ResultsBox = document.getElementById('GamesArchiveResultsBox');
        if (!ResultsBox) {
            return;
        }
        const AllGames = this.Store.LoadGames();
        const Games = this.GetFilteredArchiveGames(AllGames);
        const CountBadge = document.getElementById('GamesArchiveCountBadge');
        if (CountBadge) {
            CountBadge.textContent = `Showing ${Games.length} of ${AllGames.length}`;
        }
        ResultsBox.innerHTML = '';
        if (Games.length === Zero) {
            const Empty = document.createElement('div');
            Empty.className = 'SavedGamesEmpty';
            Empty.textContent = AllGames.length === Zero
                ? 'No games played yet. Start a match to archive it here.'
                : 'No games match your current filters.';
            ResultsBox.appendChild(Empty);
            return;
        }
        const Grid = document.createElement('div');
        Grid.className = 'GamesArchiveGrid';
        for (let Index = Zero; Index < Games.length; Index += One) {
            const Record = Games[Index];
            const Outcome = this.ClassifySavedOutcome(Record);
            const Card = document.createElement('div');
            Card.className = 'GameArchiveCard';
            const Top = document.createElement('div');
            Top.className = 'GameArchiveCardTop';
            const TitleWrap = document.createElement('div');
            TitleWrap.className = 'ArchiveTitleWrap';
            if (!Record.IsMultiplayer && !Record.IsSandbox && typeof GetBotAvatarPath === 'function') {
                const AvImg = document.createElement('img');
                AvImg.className = 'ArchiveBotAvatar';
                AvImg.src = GetBotAvatarPath(Record.BotElo);
                AvImg.alt = GetBotName(Record.BotElo);
                TitleWrap.appendChild(AvImg);
            }
            const Name = document.createElement('strong');
            Name.textContent = Record.AiTitle || Record.OpponentLabel || 'Saved Game';
            TitleWrap.appendChild(Name);
            const Pill = document.createElement('span');
            Pill.className = `SavedGamePill ${Outcome.ClassName}`;
            Pill.textContent = Outcome.Label;
            Top.appendChild(TitleWrap);
            Top.appendChild(Pill);
            Card.appendChild(Top);

            const MoveCount = Math.ceil((Record.History || []).length / Two);
            const DateStr = this.Store.FormatTimestamp(Record.UpdatedAt || Record.CreatedAt);
            const Meta = document.createElement('div');
            Meta.className = 'LessonCourseMeta';
            const OppPart = Record.AiTitle && Record.OpponentLabel ? `vs ${Record.OpponentLabel} · ` : '';
            const OpeningPart = Record.OpeningName ? `${Record.OpeningName} · ` : '';
            Meta.textContent = `${OppPart}${OpeningPart}${MoveCount} moves${DateStr ? ` · ${DateStr}` : ''}`;
            Card.appendChild(Meta);

            const Bottom = document.createElement('div');
            Bottom.className = 'GameArchiveCardBottom';
            const SideMeta = document.createElement('span');
            SideMeta.className = 'LessonCategoryTag';
            SideMeta.textContent = `As ${Record.PlayerColor === 'b' ? 'Black' : 'White'}`;
            const Actions = document.createElement('div');
            Actions.className = 'GameArchiveCardActions';
            const OpenBtn = document.createElement('button');
            OpenBtn.type = 'button';
            OpenBtn.className = 'PrimaryButton';
            OpenBtn.textContent = 'Review';
            OpenBtn.addEventListener('click', (Ev) => {
                Ev.stopPropagation();
                this.OpenSavedGame(Record.Id);
            });
            const DelBtn = document.createElement('button');
            DelBtn.type = 'button';
            DelBtn.className = 'DangerButton';
            DelBtn.textContent = 'Delete';
            DelBtn.addEventListener('click', (Ev) => {
                Ev.stopPropagation();
                this.Store.DeleteGame(Record.Id);
                this.RenderGamesArchiveResults();
            });
            Actions.appendChild(OpenBtn);
            Actions.appendChild(DelBtn);
            Bottom.appendChild(SideMeta);
            Bottom.appendChild(Actions);
            Card.appendChild(Bottom);
            Card.addEventListener('click', () => this.OpenSavedGame(Record.Id));
            Grid.appendChild(Card);
        }
        ResultsBox.appendChild(Grid);
    }

    // Refreshes the Your Games archive whenever it is currently visible.
    RenderSavedGamesSidebar() {
        // Keeps the dedicated GamesArchivePanel synced after saves or deletions.
        if (this.GamesArchiveBox && !this.GamesArchiveBox.classList.contains('Hidden')) {
            this.RenderGamesArchiveResults();
        }
    }

    // Builds a single sidebar card representing a saved game in localStorage.
    BuildSavedGameCard(Record, IsActive) {
        // Creates the card container, locking interaction while an active game is running.
        const IsLocked = this.IsInActiveGame();
        const Card = document.createElement('div');
        let CardClass = IsActive ? 'SavedGameCard ActiveSavedGame' : 'SavedGameCard';
        if (IsLocked) {
            CardClass += ' LockedSavedGame';
        }
        Card.className = CardClass;
        const TopRow = document.createElement('div');
        TopRow.className = 'SavedGameTopRow';
        const Title = document.createElement('span');
        Title.className = 'SavedGameTitle';
        Title.textContent = Record.OpponentLabel || 'Saved Game';
        const DeleteBtn = document.createElement('button');
        DeleteBtn.type = 'button';
        DeleteBtn.className = 'SavedGameDeleteBtn';
        DeleteBtn.textContent = '×';
        DeleteBtn.title = 'Delete game';
        DeleteBtn.disabled = IsLocked;
        DeleteBtn.addEventListener('click', (Event) => {
            Event.stopPropagation();
            if (this.IsInActiveGame()) {
                return;
            }
            this.Store.DeleteGame(Record.Id);
            if (this.ReviewingGame && this.ReviewingGame.Id === Record.Id) {
                this.ShowPreGameSetup();
                return;
            }
            this.RenderSavedGamesSidebar();
        });
        TopRow.appendChild(Title);
        TopRow.appendChild(DeleteBtn);

        // Builds the bottom row with outcome badge, move count, and date.
        const MetaRow = document.createElement('div');
        MetaRow.className = 'SavedGameMetaRow';
        const Pill = document.createElement('span');
        const Outcome = this.ClassifySavedOutcome(Record);
        Pill.className = `SavedGamePill ${Outcome.ClassName}`;
        Pill.textContent = Outcome.Label;
        const MoveCount = Record.History ? Math.ceil(Record.History.length / Two) : Zero;
        const DateText = this.Store.FormatTimestamp(Record.UpdatedAt || Record.CreatedAt);
        const Info = document.createElement('span');
        const OpeningTag = Record.OpeningName ? ` · ${Record.OpeningName}` : '';
        Info.textContent = `${MoveCount}m · ${DateText}${OpeningTag}`;
        MetaRow.appendChild(Pill);
        MetaRow.appendChild(Info);
        Card.appendChild(TopRow);
        Card.appendChild(MetaRow);
        Card.addEventListener('click', () => {
            if (!this.IsInActiveGame()) {
                this.OpenSavedGame(Record.Id);
            }
        });
        return Card;
    }

    // Classifies a saved game's outcome into Win, Loss, Draw, or In Progress.
    ClassifySavedOutcome(Record) {
        // Checks GameOver and Result text against both bot ("You win") and multiplayer results.
        if (!Record || !Record.GameOver) {
            return { Label: 'In Progress', ClassName: '' };
        }
        const ResultLower = String(Record.Result || '').toLowerCase();
        if (ResultLower.includes('draw') || ResultLower.includes('stalemate')) {
            return { Label: 'Draw', ClassName: 'PillDraw' };
        }
        const SideName = Record.PlayerColor === 'b' ? 'black' : 'white';
        if (ResultLower.includes('you win') || ResultLower.includes(`${SideName} wins`)) {
            return { Label: 'Win', ClassName: 'PillWin' };
        }
        return { Label: 'Loss', ClassName: 'PillLoss' };
    }

    // Checks whether it is currently the local human player's turn to move.
    IsLocalPlayerTurn() {
        // Verifies that the game is active and Turn matches PlayerColor (or Sandbox mode).
        if (!this.State || this.State.GameOver) {
            return false;
        }
        if (this.State.IsSandbox) {
            return true;
        }
        return this.State.Turn === this.State.PlayerColor;
    }

    // Synchronizes the controller state and refreshes the board, move list, and status.
    ApplyState(NewState) {
        // Stores the new state and sets the history viewer to the latest frame.
        this.State = NewState;
        this.Selected = null;
        const LatestIndex = NewState.Frames.length - One;
        this.ViewedFrameIndex = LatestIndex;

        // Updates the board, move list, status, sandbox, and opponent banner panels.
        if (NewState.GameOver) {
            this.StopClockTimer();
            this.Status.SetRoomCode('');
            this.ClearRoomQueryFromUrl();
        }
        const AllowBoardMoves = this.IsLocalPlayerTurn() && (!NewState.IsSandbox || this.SandboxTool === 'move');
        const PremoveColor = this.CanUsePremove(NewState) ? NewState.PlayerColor : null;
        this.Board.SetPremoveState(this.QueuedPremove, PremoveColor);
        const DisplayMoves = NewState.SanHistory || NewState.History;
        const DetectedOpening = (!this.InPuzzleMode && !this.Game.IsChess960)
            ? this.Openings.DetectOpening(NewState.SanHistory || [], NewState.Fen || '')
            : '';
        this.Status.SetOpeningName(DetectedOpening);
        this.Board.ApplyState(NewState, AllowBoardMoves);
        this.Moves.Render(DisplayMoves, this.ViewedFrameIndex, LatestIndex);
        this.Status.Render(NewState);
        this.UpdateBotReactiveSpeech(NewState);
        this.RenderOpponentBanner(NewState);
        this.UpdateEmotiveMood(NewState);
        if (!this.InPuzzleMode && !this.LessonPhase) {
            this.PersistActiveGame(NewState);
            this.UpdateSidebarLockState();
            if (NewState.GameOver) {
                this.RenderSavedGamesSidebar();
            }
        }
        if (NewState.IsSandbox && !this.ToolsMode) {
            this.RenderSandboxPanel();
        }
        if (this.ToolsMode === 'analysis') {
            this.RunLiveAnalysisPass(NewState.Fen);
        } else if (this.ToolsMode === 'explorer' || this.ToolsMode === 'drill') {
            this.RenderToolsPanel();
        }
        this.SyncActiveTournamentMatchState(NewState);
        if (this.LessonPhase === 'drill') {
            this.EvaluateLessonDrillProgress(NewState);
        }
        if (this.InPuzzleMode) {
            this.RenderPuzzlePanel();
        }
        if (this.QueuedPremove && this.IsLocalPlayerTurn() && !NewState.GameOver && !this.InPuzzleMode) {
            this.TryExecuteQueuedPremove(NewState);
        }

        // Configures action buttons for Sandbox mode, finished games, or active matches.
        if (NewState.IsSandbox) {
            this.PostGameControlsBox.classList.remove('Hidden');
            if (this.ReviewGameButton) {
                this.ReviewGameButton.classList.add('Hidden');
            }
            if (this.RematchButton) {
                this.RematchButton.classList.add('Hidden');
            }
            this.UndoButton.classList.remove('Hidden');
            this.UndoButton.disabled = !this.Game.CanUndo();
            if (this.UndoButtonText) {
                this.UndoButtonText.textContent = 'Undo';
            }
            this.DrawButton.classList.add('Hidden');
            this.ResignButton.classList.add('Hidden');
        } else if (NewState.GameOver) {
            this.ClearCooldownTimers();
            this.PostGameControlsBox.classList.remove('Hidden');
            if (this.ReviewGameButton) {
                const CanReview = !this.InPuzzleMode && NewState.Frames && NewState.Frames.length > One;
                if (CanReview) {
                    this.ReviewGameButton.classList.remove('Hidden');
                } else {
                    this.ReviewGameButton.classList.add('Hidden');
                }
            }
            if (this.RematchButton) {
                if (NewState.IsMultiplayer) {
                    this.RematchButton.classList.remove('Hidden');
                } else {
                    this.RematchButton.classList.add('Hidden');
                }
            }
            this.UndoButton.classList.add('Hidden');
            this.DrawButton.classList.add('Hidden');
            this.ResignButton.classList.add('Hidden');
        } else {
            this.PostGameControlsBox.classList.add('Hidden');
            if (this.ReviewGameButton) {
                this.ReviewGameButton.classList.add('Hidden');
            }
            if (this.RematchButton) {
                this.RematchButton.classList.add('Hidden');
            }
            this.UndoButton.classList.remove('Hidden');
            this.DrawButton.classList.remove('Hidden');
            this.ResignButton.classList.remove('Hidden');
            this.UpdateRequestButtons();
        }
        this.SyncMobileBoardShell();
        this.RefreshIcons();
    }

    // Displays the opponent/bot name, chess clocks, and captured pieces below the buttons.
    RenderOpponentBanner(State) {
        // Hides the banner before game start or during Sandbox mode.
        if (!this.OpponentBannerBox) {
            return;
        }
        if (!this.GameStarted || !State || State.IsSandbox) {
            this.OpponentBannerBox.classList.add('Hidden');
            this.OpponentBannerBox.innerHTML = '';
            return;
        }

        // Builds the primary opponent/bot identity card.
        this.OpponentBannerBox.classList.remove('Hidden');
        this.OpponentBannerBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Card = document.createElement('div');
        Card.className = 'OpponentBannerCard';
        const Left = document.createElement('div');
        Left.className = 'OpponentBannerLeft';
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', State.IsMultiplayer ? 'user' : 'bot');
        const Prefix = document.createElement('span');
        Prefix.textContent = 'Playing against:';
        const NameSpan = document.createElement('span');
        NameSpan.className = 'OpponentBannerName';
        if (State.IsMultiplayer) {
            const RawOpp = this.OpponentName || 'Opponent';
            const IsBlocked = typeof ValexIsPlayerBlocked === 'function' && ValexIsPlayerBlocked(RawOpp);
            NameSpan.textContent = IsBlocked ? 'Blocked Player' : RawOpp;
        } else {
            const BotName = GetBotName(State.BotElo);
            const Personality = GetBotPersonality(State.BotElo);
            const Kingdom = typeof GetKingdomForBotElo === 'function' ? GetKingdomForBotElo(State.BotElo) : null;
            NameSpan.textContent = `${BotName} (${State.BotElo} Elo)`;
            const TraitBadge = document.createElement('span');
            TraitBadge.className = 'BotTraitBadge';
            TraitBadge.textContent = Personality.Trait;
            const BotAvatarHost = document.createElement('div');
            BotAvatarHost.className = 'OpponentBotAvatar';
            Left.appendChild(BotAvatarHost);
            Left.appendChild(Prefix);
            Card.appendChild(Left);
            if (typeof window !== 'undefined' && window.ValexBotAvatarAnimator && typeof window.ValexBotAvatarAnimator.Mount === 'function') {
                window.ValexBotAvatarAnimator.Mount(BotAvatarHost, State.BotElo, true);
            } else if (typeof GetBotAvatarPath === 'function') {
                const FallbackImg = document.createElement('img');
                FallbackImg.src = GetBotAvatarPath(State.BotElo);
                FallbackImg.alt = BotName;
                BotAvatarHost.appendChild(FallbackImg);
            }
            if (Kingdom) {
                const FlagWrap = document.createElement('span');
                FlagWrap.className = 'OpponentKingdomWrap';
                const FlagImg = document.createElement('img');
                FlagImg.className = 'OpponentKingdomFlag';
                FlagImg.src = Kingdom.FlagSrc;
                FlagImg.alt = Kingdom.Name;
                FlagImg.title = `${Kingdom.Name} (${Kingdom.EloLabel})`;
                FlagWrap.appendChild(FlagImg);
                FlagWrap.appendChild(NameSpan);
                Card.appendChild(FlagWrap);
            } else {
                Card.appendChild(NameSpan);
            }
            Panel.appendChild(Card);
            const TraitRow = document.createElement('div');
            TraitRow.className = 'ReviewMetaLine OpponentTraitRow';
            if (Kingdom) {
                const KBadge = document.createElement('span');
                KBadge.className = 'BotTraitBadge';
                KBadge.textContent = Kingdom.Name;
                TraitRow.appendChild(KBadge);
            }
            TraitRow.appendChild(TraitBadge);
            if (State.Variant === 'threecheck') {
                const CheckBadge = document.createElement('span');
                CheckBadge.className = 'ReviewEvalSwing';
                CheckBadge.textContent = `Checks: W ${State.WhiteChecksGiven || Zero}/3 · B ${State.BlackChecksGiven || Zero}/3`;
                TraitRow.appendChild(CheckBadge);
            }
            Panel.appendChild(TraitRow);
            if (this.BotSpeechText) {
                const Speech = document.createElement('div');
                Speech.className = 'BotSpeechBubble';
                const SpeechSpan = document.createElement('span');
                SpeechSpan.textContent = `"${this.BotSpeechText}"`;
                const TtsBtn = document.createElement('button');
                TtsBtn.type = 'button';
                TtsBtn.className = 'BotTtsButton';
                TtsBtn.title = 'Speak bot dialogue';
                TtsBtn.setAttribute('aria-label', 'Speak bot dialogue');
                const TtsIcon = document.createElement('i');
                TtsIcon.setAttribute('data-lucide', 'volume-2');
                TtsBtn.appendChild(TtsIcon);
                TtsBtn.addEventListener('click', () => {
                    this.Feedback.SpeakBotLine(this.BotSpeechText, State.BotElo);
                });
                Speech.appendChild(SpeechSpan);
                Speech.appendChild(TtsBtn);
                Panel.appendChild(Speech);
            }
        }
        if (State.IsMultiplayer) {
            const BotAvatarHost = document.createElement('div');
            BotAvatarHost.className = 'OpponentBotAvatar';
            Left.appendChild(BotAvatarHost);
            Left.appendChild(Prefix);
            Card.appendChild(Left);
            if (typeof window !== 'undefined' && window.ValexBotAvatarAnimator && typeof window.ValexBotAvatarAnimator.Mount === 'function') {
                window.ValexBotAvatarAnimator.Mount(BotAvatarHost, State.BotElo, true);
            } else if (typeof GetBotAvatarPath === 'function') {
                const FallbackImg = document.createElement('img');
                FallbackImg.src = GetBotAvatarPath(State.BotElo);
                FallbackImg.alt = BotName;
                BotAvatarHost.appendChild(FallbackImg);
            }
            Card.appendChild(NameSpan);
            Panel.appendChild(Card);
            const FpEval = this.FairPlay ? this.FairPlay.LastEvaluation : null;
            if (FpEval) {
                const FpRow = document.createElement('div');
                FpRow.className = 'ReviewMetaLine OpponentTraitRow';
                const FpPill = document.createElement('span');
                FpPill.className = `FairPlayPill FairPlay_${FpEval.Tier}`;
                FpPill.textContent = `Fair Play: ${FpEval.Label}`;
                FpRow.appendChild(FpPill);
                if (State.Variant === 'threecheck') {
                    const CheckBadge = document.createElement('span');
                    CheckBadge.className = 'ReviewEvalSwing';
                    CheckBadge.textContent = `Checks: W ${State.WhiteChecksGiven || Zero}/3 · B ${State.BlackChecksGiven || Zero}/3`;
                    FpRow.appendChild(CheckBadge);
                }
                Panel.appendChild(FpRow);
            } else if (State.Variant === 'threecheck') {
                const CheckRow = document.createElement('div');
                CheckRow.className = 'ReviewMetaLine OpponentTraitRow';
                const CheckBadge = document.createElement('span');
                CheckBadge.className = 'ReviewEvalSwing';
                CheckBadge.textContent = `Checks: W ${State.WhiteChecksGiven || Zero}/3 · B ${State.BlackChecksGiven || Zero}/3`;
                CheckRow.appendChild(CheckBadge);
                Panel.appendChild(CheckRow);
            }
            const TelemetryJit = this.BuildJustInTimeNotice(
                'telemetry',
                'Fair Play Telemetry Notice: During live multiplayer games, Valex Chess checks tab focus and move timing locally in your browser to flag suspected engine assistance. This stays on-device for the live session.'
            );
            if (TelemetryJit) {
                Panel.appendChild(TelemetryJit);
            }
            const ReportWrap = document.createElement('div');
            ReportWrap.className = 'ReportPlayerBox';
            const ReportToggle = document.createElement('button');
            ReportToggle.type = 'button';
            ReportToggle.className = 'SecondaryButton';
            ReportToggle.textContent = this.ReportPanelOpen ? 'Cancel Report' : 'Report Player';
            ReportToggle.addEventListener('click', () => {
                this.ReportPanelOpen = !this.ReportPanelOpen;
                this.ReportSubmittedNote = '';
                this.RenderOpponentBanner(State);
            });
            ReportWrap.appendChild(ReportToggle);
            if (this.ReportPanelOpen) {
                const KidHint = document.createElement('div');
                KidHint.className = 'SettingsBgStatus';
                KidHint.textContent = 'Something feel wrong? Pick a reason below to block this player right away. If you are under 13, ask a parent or trusted adult before sending an email.';
                ReportWrap.appendChild(KidHint);
                const ReasonRow = document.createElement('div');
                ReasonRow.className = 'Controls';
                const Reasons = ['Unfair Play / Cheating', 'Mean or Bad Name', 'Not Moving / Quitting', 'Something Else'];
                for (let Index = Zero; Index < Reasons.length; Index += One) {
                    const Reason = Reasons[Index];
                    const RBtn = document.createElement('button');
                    RBtn.type = 'button';
                    RBtn.className = 'DangerButton';
                    RBtn.textContent = Reason;
                    RBtn.addEventListener('click', () => {
                        const RawOppName = this.OpponentName || 'Opponent';
                        if (typeof ValexBlockPlayer === 'function') {
                            ValexBlockPlayer(RawOppName, Reason);
                        }
                        const SavedRep = this.RecordLocalPlayerReport(RawOppName, Reason, FpEval, Array.isArray(State.History) ? State.History.length : Zero);
                        if (this.ActiveTournamentMatch && this.Tournament) {
                            this.Tournament.ReportPlayerToHost(this.ActiveTournamentMatch.Id, RawOppName, Reason);
                        }
                        this.LastSubmittedReport = SavedRep;
                        this.ReportPanelOpen = false;
                        this.ReportSubmittedNote = `Player blocked (${Reason}) — you will not match with them again. Ask a parent or adult before emailing support if you are under 13.`;
                        this.RenderOpponentBanner(State);
                    });
                    ReasonRow.appendChild(RBtn);
                }
                ReportWrap.appendChild(ReasonRow);
            }
            if (this.ReportSubmittedNote) {
                const Note = document.createElement('div');
                Note.className = 'SettingsBgStatus';
                Note.textContent = this.ReportSubmittedNote;
                ReportWrap.appendChild(Note);
                const PostRow = document.createElement('div');
                PostRow.className = 'Controls';
                if (this.LastSubmittedReport) {
                    const MailBtn = document.createElement('a');
                    MailBtn.className = 'PrimaryButton';
                    MailBtn.href = this.BuildReportMailtoUrl(this.LastSubmittedReport);
                    MailBtn.textContent = 'Send Email Report';
                    PostRow.appendChild(MailBtn);
                }
                const LeaveBtn = document.createElement('button');
                LeaveBtn.type = 'button';
                LeaveBtn.className = 'DangerButton';
                LeaveBtn.textContent = 'Leave Match';
                LeaveBtn.addEventListener('click', () => {
                    this.ReportSubmittedNote = '';
                    this.LastSubmittedReport = null;
                    this.ShowPreGameSetup();
                });
                PostRow.appendChild(LeaveBtn);
                ReportWrap.appendChild(PostRow);
            }
            Panel.appendChild(ReportWrap);
        }

        // Appends the live White and Black chess clocks when a time control is active.
        if (this.TimeControlSeconds > Zero) {
            Panel.appendChild(this.BuildClocksRow(State));
        }

        // Appends the captured pieces and material advantage breakdown.
        if (State.Material) {
            Panel.appendChild(this.BuildMaterialRow(State.Material));
        }
        this.OpponentBannerBox.appendChild(Panel);
    }

    // Builds the White and Black countdown clock badges for timed games.
    BuildClocksRow(State) {
        // Creates two clock badges highlighting the side whose clock is currently ticking.
        const Row = document.createElement('div');
        Row.className = 'ClockBarRow';
        const WhiteActive = !State.GameOver && State.Turn === 'w';
        const BlackActive = !State.GameOver && State.Turn === 'b';
        const WhiteEntry = this.BuildSingleClockBadge('White', this.WhiteClockSeconds, WhiteActive);
        const BlackEntry = this.BuildSingleClockBadge('Black', this.BlackClockSeconds, BlackActive);
        this.ClockBadges = { White: WhiteEntry, Black: BlackEntry };
        Row.appendChild(WhiteEntry.Badge);
        Row.appendChild(BlackEntry.Badge);
        return Row;
    }

    // Builds an individual side's clock badge with low-time warning styling.
    BuildSingleClockBadge(SideLabel, RemainingSeconds, IsActive) {
        // Formats the MM:SS time and applies active or low-time classes.
        const Badge = document.createElement('div');
        let ClassText = 'ClockBadge';
        if (IsActive) {
            ClassText += ' ActiveClockBadge';
        }
        if (RemainingSeconds <= LowClockWarningSeconds) {
            ClassText += ' LowTimeClockBadge';
        }
        Badge.className = ClassText;
        const LabelSpan = document.createElement('span');
        LabelSpan.textContent = SideLabel;
        const TimeSpan = document.createElement('span');
        TimeSpan.textContent = this.FormatClockTime(RemainingSeconds);
        Badge.appendChild(LabelSpan);
        Badge.appendChild(TimeSpan);
        return { Badge, TimeSpan };
    }

    // Updates the live chess clock text and badge classes in-place without rebuilding the banner DOM.
    UpdateClocksInPlace(State) {
        // Updates existing White and Black clock spans so the avatar and board never reflow on each tick.
        if (!this.ClockBadges || !this.ClockBadges.White || !this.ClockBadges.Black || !this.ClockBadges.White.Badge.isConnected) {
            this.RenderOpponentBanner(State);
            return;
        }
        const WhiteActive = !State.GameOver && State.Turn === 'w';
        const BlackActive = !State.GameOver && State.Turn === 'b';
        this.ClockBadges.White.TimeSpan.textContent = this.FormatClockTime(this.WhiteClockSeconds);
        this.ClockBadges.White.Badge.classList.toggle('ActiveClockBadge', WhiteActive);
        this.ClockBadges.White.Badge.classList.toggle('LowTimeClockBadge', this.WhiteClockSeconds <= LowClockWarningSeconds);
        this.ClockBadges.Black.TimeSpan.textContent = this.FormatClockTime(this.BlackClockSeconds);
        this.ClockBadges.Black.Badge.classList.toggle('ActiveClockBadge', BlackActive);
        this.ClockBadges.Black.Badge.classList.toggle('LowTimeClockBadge', this.BlackClockSeconds <= LowClockWarningSeconds);
    }

    // Builds the captured pieces and material lead (+N) display for White and Black.
    BuildMaterialRow(Material) {
        // Creates a row showing captured pieces and material advantage for each side.
        const Container = document.createElement('div');
        Container.className = 'MaterialBarRow';
        const WhiteAdv = Material.WhiteAdvantage > Zero ? Material.WhiteAdvantage : Zero;
        const BlackAdv = Material.WhiteAdvantage < Zero ? -Material.WhiteAdvantage : Zero;
        Container.appendChild(this.BuildSideMaterialLine('White captures:', Material.CapturedByWhite, WhiteAdv));
        Container.appendChild(this.BuildSideMaterialLine('Black captures:', Material.CapturedByBlack, BlackAdv));
        return Container;
    }

    // Builds a single side's captured piece icons and +N material advantage badge.
    BuildSideMaterialLine(LabelText, CapturedCodes, AdvantagePoints) {
        // Appends mini SVG icons for each captured piece or a dash when none are captured.
        const Line = document.createElement('div');
        Line.className = 'MaterialSideLine';
        const LeftGroup = document.createElement('div');
        LeftGroup.className = 'CapturedPiecesGroup';
        const Label = document.createElement('span');
        Label.textContent = LabelText;
        LeftGroup.appendChild(Label);
        if (!CapturedCodes || CapturedCodes.length === Zero) {
            const NoneSpan = document.createElement('span');
            NoneSpan.textContent = '—';
            LeftGroup.appendChild(NoneSpan);
        } else {
            for (let Index = Zero; Index < CapturedCodes.length; Index += One) {
                const Code = CapturedCodes[Index];
                const Asset = PieceAssetPaths[Code];
                if (Asset) {
                    const Img = document.createElement('img');
                    Img.className = 'CapturedMiniIcon';
                    Img.src = Asset;
                    Img.alt = Code;
                    LeftGroup.appendChild(Img);
                }
            }
        }
        Line.appendChild(LeftGroup);

        // Appends the +N material advantage badge when this side is ahead in material.
        if (AdvantagePoints > Zero) {
            const AdvBadge = document.createElement('span');
            AdvBadge.className = 'MaterialLeadBadge';
            AdvBadge.textContent = `+${AdvantagePoints}`;
            Line.appendChild(AdvBadge);
        }
        return Line;
    }

    // Updates ambient board and page mood states based on check, clock urgency, and outcome.
    UpdateEmotiveMood(State) {
        // Computes the active emotive mood class and plays matching audio/haptic cues.
        let NextMood = '';
        if (this.GameStarted && State) {
            const HistoryLen = State.History ? State.History.length : Zero;
            const SoundKey = State.LastMove ? `${HistoryLen}_${State.LastMove}` : '';
            const IsNewMove = SoundKey !== '' && SoundKey !== this.LastSoundMoveKey;
            if (IsNewMove) {
                this.LastSoundMoveKey = SoundKey;
                const LastSan = (State.SanHistory && State.SanHistory.length > Zero) ? State.SanHistory[State.SanHistory.length - One] : '';
                const WasCapture = typeof LastSan === 'string' && LastSan.includes('x');
                if (State.InCheck) {
                    this.Feedback.PlayCheck();
                } else if (WasCapture) {
                    this.Feedback.PlayCapture();
                } else {
                    this.Feedback.PlayMove();
                }
            }
            if (State.GameOver) {
                const ResultLower = String(State.Result || '').toLowerCase();
                const PlayerSide = State.PlayerColor === 'w' ? 'white' : 'black';
                if (!State.IsSandbox && (ResultLower.includes('you win') || ResultLower.includes(`${PlayerSide} wins`))) {
                    NextMood = 'MoodVictory';
                    if (!this.CelebratedVictory) {
                        this.CelebratedVictory = true;
                        this.Board.SpawnVictorySparks();
                        if (typeof window !== 'undefined' && window.ValexEmotive) {
                            window.ValexEmotive.TriggerMoment('checkmate_win', { AnchorEl: this.Board.PanelElement });
                        }
                    }
                    if (!this.PlayedEndFeedback) {
                        this.PlayedEndFeedback = true;
                        this.Feedback.PlayVictory();
                    }
                } else if (ResultLower.includes('draw') || ResultLower.includes('stalemate')) {
                    NextMood = 'MoodDraw';
                    if (!this.PlayedEndFeedback) {
                        this.PlayedEndFeedback = true;
                        this.Feedback.PlayDraw();
                    }
                } else if (!State.IsSandbox) {
                    NextMood = 'MoodDefeat';
                    if (!this.PlayedEndFeedback) {
                        this.PlayedEndFeedback = true;
                        this.Feedback.PlayDefeat();
                    }
                }
            } else if (State.InCheck) {
                NextMood = 'MoodCheck';
                const CheckKey = `${HistoryLen}_${State.LastMove || ''}`;
                if (CheckKey !== this.LastCheckMoveKey) {
                    this.LastCheckMoveKey = CheckKey;
                    this.Board.TriggerBoardShake();
                    if (typeof window !== 'undefined' && window.ValexEmotive) {
                        window.ValexEmotive.TriggerMoment('check', { AnchorEl: this.Board.PanelElement });
                    }
                }
            } else if (this.TimeControlSeconds > Zero) {
                const ActiveClock = State.Turn === 'w' ? this.WhiteClockSeconds : this.BlackClockSeconds;
                if (ActiveClock <= LowClockWarningSeconds) {
                    NextMood = 'MoodUrgent';
                    if (this.Feedback && typeof this.Feedback.PlayUrgentTick === 'function') {
                        this.Feedback.PlayUrgentTick();
                    }
                } else if (!State.IsSandbox && State.Turn === State.PlayerColor) {
                    NextMood = 'MoodYourTurn';
                }
            } else if (!State.IsSandbox && State.Turn === State.PlayerColor) {
                NextMood = 'MoodYourTurn';
            }
        }

        // Applies the computed mood to the board panel and ambient page backdrop only when it changes.
        this.Board.SetMood(NextMood);
        if (NextMood !== this.LastBodyMood && typeof document !== 'undefined' && document.body && document.body.classList) {
            this.LastBodyMood = NextMood;
            document.body.classList.remove('MoodCheck', 'MoodVictory', 'MoodUrgent', 'MoodDraw', 'MoodDefeat');
            if (NextMood === 'MoodCheck' || NextMood === 'MoodVictory' || NextMood === 'MoodUrgent' || NextMood === 'MoodDraw' || NextMood === 'MoodDefeat') {
                document.body.classList.add(NextMood);
            }
        }
    }

    // Checks whether premoving is currently permitted on the given game state.
    CanUsePremove(State) {
        // Allows premoves during active Bot or Multiplayer matches on the opponent's turn.
        if (!this.GameStarted || !State || State.GameOver || State.IsSandbox || this.InPuzzleMode) {
            return false;
        }
        return State.Turn !== State.PlayerColor;
    }

    // Queues a premove from FromSquare to ToSquare and highlights both squares on the board.
    QueuePremove(FromSquare, ToSquare) {
        // Stores the queued premove UCI, clears selection, and updates board visuals.
        this.QueuedPremove = FromSquare + ToSquare;
        this.PremoveOrigin = null;
        this.Selected = null;
        this.Board.ApplySelection(null);
        this.Board.SetPremoveState(this.QueuedPremove, this.State ? this.State.PlayerColor : null);
        this.Board.Render([], this.State ? this.State.LastMove : null);
        this.Feedback.PlayUiTap();
    }

    // Clears any queued premove and pending premove execution timer.
    ClearPremove() {
        // Cancels PremoveTimerId and removes premove square highlights.
        if (this.PremoveTimerId !== null) {
            clearTimeout(this.PremoveTimerId);
            this.PremoveTimerId = null;
        }
        this.QueuedPremove = null;
        this.PremoveOrigin = null;
        if (this.Board) {
            this.Board.SetPremoveState(null, null);
        }
    }

    // Executes the queued premove immediately if it is legal on the newly arrived turn.
    TryExecuteQueuedPremove(NewState) {
        // Validates the queued premove (or auto-queen promotion) against LegalMoves.
        const Candidate = this.QueuedPremove;
        this.ClearPremove();
        if (!Candidate || !NewState || !NewState.LegalMoves) {
            return;
        }
        let FinalMove = '';
        if (NewState.LegalMoves.includes(Candidate)) {
            FinalMove = Candidate;
        } else if (NewState.LegalMoves.includes(`${Candidate}q`)) {
            FinalMove = `${Candidate}q`;
        }
        if (FinalMove === '') {
            return;
        }
        this.PremoveTimerId = setTimeout(() => {
            this.PremoveTimerId = null;
            if (this.GameStarted && !this.Busy && this.IsLocalPlayerTurn()) {
                this.SendMove(FinalMove);
            }
        }, PremoveExecDelayMs);
    }

    // Cancels any pending puzzle opponent reply timer.
    ClearPuzzleTimer() {
        // Clears PuzzleReplyTimerId if currently scheduled.
        if (this.PuzzleReplyTimerId !== null) {
            clearTimeout(this.PuzzleReplyTimerId);
            this.PuzzleReplyTimerId = null;
        }
    }

    // Starts a local Daily or Random tactical puzzle session on the board.
    StartPuzzleSession(IsDaily) {
        // Resets active sessions, reveals the board, and loads a local tactical puzzle.
        this.ClearBotTimer();
        this.ClearPublicGuestTimer();
        this.ClearPremove();
        this.ClearPuzzleTimer();
        this.StopClockTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.Physics.Reset();
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.ToolsMode = '';
        this.InPuzzleBattleMode = false;
        if (this.ToolsBox) {
            this.ToolsBox.classList.add('Hidden');
            this.ToolsBox.innerHTML = '';
        }
        this.InPuzzleMode = true;
        this.InTailoredPuzzleMode = false;
        this.TailoredScanning = false;
        this.InPuzzleRushMode = false;
        this.PuzzleRushFinished = false;
        this.StopPuzzleRushClock();
        this.GameStarted = true;
        this.ReviewingGame = null;
        this.Busy = false;
        this.PuzzleSolved = false;
        this.PuzzleHadMistake = false;
        this.PuzzleStepIndex = Zero;
        this.ActivePuzzle = null;
        this.Board.SetHintSquare(null);
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.BotSelectorBox.classList.add('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.OpponentBannerBox) {
            this.OpponentBannerBox.classList.add('Hidden');
        }
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.remove('Hidden');
        if (this.ReviewGameButton) {
            this.ReviewGameButton.classList.add('Hidden');
        }
        if (this.RematchButton) {
            this.RematchButton.classList.add('Hidden');
        }
        this.StatusBox.classList.remove('Hidden');
        if (this.PuzzleBox) {
            this.PuzzleBox.classList.remove('Hidden');
        }
        this.Status.SetRoomCode('');
        this.UpdateSidebarNavActive(IsDaily ? 'daily' : 'random');
        const Puzzle = this.Puzzles.FetchPuzzle(IsDaily);
        if (!Puzzle) {
            return;
        }
        this.LoadActivePuzzle(Puzzle);
    }

    // Scans the player's archived localStorage games with Stockfish to generate tailored puzzles.
    async StartTailoredPuzzleSession(ForceRescan) {
        // Prepares puzzle mode UI and runs Stockfish game scanning on saved matches.
        this.ClearBotTimer();
        this.ClearPublicGuestTimer();
        this.ClearPremove();
        this.ClearPuzzleTimer();
        this.StopClockTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.Physics.Reset();
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.ToolsMode = '';
        this.InPuzzleBattleMode = false;
        if (this.ToolsBox) {
            this.ToolsBox.classList.add('Hidden');
            this.ToolsBox.innerHTML = '';
        }
        this.InPuzzleMode = true;
        this.InTailoredPuzzleMode = true;
        this.TailoredScanning = true;
        this.InPuzzleRushMode = false;
        this.PuzzleRushFinished = false;
        this.StopPuzzleRushClock();
        this.GameStarted = true;
        this.ReviewingGame = null;
        this.Busy = true;
        this.PuzzleSolved = false;
        this.PuzzleHadMistake = false;
        this.PuzzleHintLevel = Zero;
        this.PuzzleStepIndex = Zero;
        this.ActivePuzzle = null;
        this.Board.SetHintSquare(null);
        this.Board.ClearArrows();
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.BotSelectorBox.classList.add('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.OpponentBannerBox) {
            this.OpponentBannerBox.classList.add('Hidden');
        }
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.remove('Hidden');
        if (this.ReviewGameButton) {
            this.ReviewGameButton.classList.add('Hidden');
        }
        if (this.RematchButton) {
            this.RematchButton.classList.add('Hidden');
        }
        this.StatusBox.classList.remove('Hidden');
        if (this.PuzzleBox) {
            this.PuzzleBox.classList.remove('Hidden');
        }
        this.Status.SetRoomCode('');
        this.UpdateSidebarNavActive('tailored');
        this.Status.SetMessage('Scanning your saved games for missed tactics...');
        this.Status.Render(this.State);
        this.RenderPuzzlePanel();

        // Runs the Stockfish scanner across archived games and loads the next tailored puzzle.
        const SavedGames = this.Store.LoadGames();
        const Found = await this.Puzzles.ScanGamesForTailoredPuzzles(
            SavedGames,
            this.Bot,
            (DoneCount, TotalCount) => {
                if (this.InTailoredPuzzleMode) {
                    this.Status.SetMessage(`Scanning your games... (${DoneCount}/${TotalCount})`);
                    this.Status.Render(this.State);
                }
            },
            Boolean(ForceRescan)
        );
        if (!this.InTailoredPuzzleMode) {
            return;
        }
        this.TailoredScanning = false;
        this.TailoredPuzzleList = Found || [];
        const NextPuzzle = this.Puzzles.PickNextTailoredPuzzle(this.TailoredPuzzleList);
        if (!NextPuzzle) {
            this.Busy = false;
            this.Status.SetMessage('No missed tactics found yet — play a Bot or Multiplayer game first!');
            this.Status.Render(this.State);
            this.RenderPuzzlePanel();
            return;
        }
        this.LoadActivePuzzle(NextPuzzle);
    }

    // Starts a 3-minute, 3-strikes Puzzle Rush or head-to-head Puzzle Battle sprint.
    StartPuzzleRushSession(IsBattleMode) {
        // Resets active sessions, initializes Rush/Battle counters and clock, and loads puzzle one.
        this.ClearBotTimer();
        this.ClearPublicGuestTimer();
        this.ClearPremove();
        this.ClearPuzzleTimer();
        this.StopPuzzleRushClock();
        this.StopClockTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.Physics.Reset();
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.ToolsMode = '';
        if (this.ToolsBox) {
            this.ToolsBox.classList.add('Hidden');
            this.ToolsBox.innerHTML = '';
        }
        this.InPuzzleMode = true;
        this.InTailoredPuzzleMode = false;
        this.TailoredScanning = false;
        this.InPuzzleRushMode = true;
        this.InPuzzleBattleMode = Boolean(IsBattleMode);
        const OpponentElo = DefaultBotElo;
        this.BattleOpponentName = `${GetBotName(OpponentElo)} (${OpponentElo})`;
        this.BattleOpponentScore = Zero;
        this.BattleNextSolveSec = BattleMinSolveSec + Math.floor(Math.random() * BattleSolveRangeSec);
        this.PuzzleRushFinished = false;
        this.PuzzleRushScore = Zero;
        this.PuzzleRushStrikes = Zero;
        this.PuzzleRushSecondsLeft = PuzzleRushDurationSeconds;
        this.GameStarted = true;
        this.ReviewingGame = null;
        this.Busy = false;
        this.Board.SetHintSquare(null);
        this.Board.ClearArrows();
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.BotSelectorBox.classList.add('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.OpponentBannerBox) {
            this.OpponentBannerBox.classList.add('Hidden');
        }
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.remove('Hidden');
        if (this.ReviewGameButton) {
            this.ReviewGameButton.classList.add('Hidden');
        }
        if (this.RematchButton) {
            this.RematchButton.classList.add('Hidden');
        }
        this.StatusBox.classList.remove('Hidden');
        if (this.PuzzleBox) {
            this.PuzzleBox.classList.remove('Hidden');
        }
        this.Status.SetRoomCode('');
        this.Status.SetOpeningName('');
        this.UpdateSidebarNavActive(this.InPuzzleBattleMode ? 'battle' : 'rush');
        this.StartPuzzleRushClock();
        const FirstPuzzle = this.Puzzles.FetchRushPuzzle(Zero);
        if (FirstPuzzle) {
            this.LoadActivePuzzle(FirstPuzzle);
        }
    }

    // Starts the 1-second Puzzle Rush countdown timer.
    StartPuzzleRushClock() {
        // Schedules TickPuzzleRushClock every CooldownTickMs while Rush is active.
        this.StopPuzzleRushClock();
        if (typeof setInterval !== 'function') {
            return;
        }
        this.PuzzleRushTimerId = setInterval(() => this.TickPuzzleRushClock(), CooldownTickMs);
    }

    // Stops the active Puzzle Rush countdown timer.
    StopPuzzleRushClock() {
        // Clears PuzzleRushTimerId if currently running.
        if (this.PuzzleRushTimerId !== null) {
            if (typeof clearInterval === 'function') {
                clearInterval(this.PuzzleRushTimerId);
            }
            this.PuzzleRushTimerId = null;
        }
    }

    // Decrements the Puzzle Rush clock and finishes the run when time expires.
    TickPuzzleRushClock() {
        // Ends the Rush run at zero seconds or refreshes the Puzzle panel display.
        if (!this.InPuzzleRushMode || this.PuzzleRushFinished) {
            this.StopPuzzleRushClock();
            return;
        }
        this.PuzzleRushSecondsLeft = Math.max(Zero, this.PuzzleRushSecondsLeft - One);
        if (this.InPuzzleBattleMode) {
            this.BattleNextSolveSec -= One;
            if (this.BattleNextSolveSec <= Zero) {
                this.BattleOpponentScore += One;
                this.BattleNextSolveSec = BattleMinSolveSec + Math.floor(Math.random() * BattleSolveRangeSec);
            }
        }
        if (this.PuzzleRushSecondsLeft <= Zero) {
            this.FinishPuzzleRush('Time is up!');
            return;
        }
        this.RenderPuzzlePanel();
    }

    // Completes a Puzzle Rush or Battle run, records any new personal best, and updates the UI.
    FinishPuzzleRush(ReasonText) {
        // Stops timers, saves BestRushScore, plays end feedback, and locks puzzle input.
        this.StopPuzzleRushClock();
        this.ClearPuzzleTimer();
        this.PuzzleRushFinished = true;
        this.PuzzleSolved = true;
        this.Busy = false;
        this.Puzzles.RecordRushScore(this.PuzzleRushScore);
        if (this.Gamify) {
            const RushXp = (Number(this.PuzzleRushScore) || Zero) * GamifyXpRushPerSolve;
            let BattleBonus = Zero;
            if (this.InPuzzleBattleMode && this.PuzzleRushScore > this.BattleOpponentScore) {
                this.Gamify.State.BattleWins = (this.Gamify.State.BattleWins || Zero) + One;
                BattleBonus = GamifyXpBattleWin;
                this.ShowXpChestOverlay('Battle Chest', 65, 'Earned for winning Puzzle Battle!');
            }
            const XpRes = this.Gamify.AwardXp(RushXp + BattleBonus);
            const EvalRes = this.Gamify.EvaluateAchievements(this.CollectGamifyMetrics());
            this.PresentGamifyResult({
                XpDelta: XpRes.Delta,
                LeveledUp: XpRes.LeveledUp,
                NewLevel: XpRes.NewLevel,
                NewlyUnlocked: EvalRes.NewlyUnlocked
            }, this.InPuzzleBattleMode ? 'Puzzle Battle' : 'Puzzle Rush');
        }
        if (this.InPuzzleBattleMode) {
            const Won = this.PuzzleRushScore > this.BattleOpponentScore;
            const Tied = this.PuzzleRushScore === this.BattleOpponentScore;
            const OutcomeText = Won ? 'You win Puzzle Battle!' : (Tied ? 'Puzzle Battle tied!' : `${this.BattleOpponentName} wins Puzzle Battle!`);
            this.Status.SetMessage(`${OutcomeText} (${this.PuzzleRushScore} - ${this.BattleOpponentScore})`);
            this.Status.Render(this.State);
            if (Won) {
                this.Board.SetMood('MoodVictory');
                this.Board.SpawnVictorySparks();
                this.Feedback.PlayVictory();
            } else if (Tied) {
                this.Feedback.PlayDraw();
            } else {
                this.Feedback.PlayDefeat();
            }
            this.RenderPuzzlePanel();
            return;
        }
        this.Status.SetMessage(`Puzzle Rush over (${ReasonText}) — Score: ${this.PuzzleRushScore} | Best: ${this.Puzzles.Stats.BestRushScore}`);
        this.Status.Render(this.State);
        if (this.PuzzleRushScore > Zero) {
            this.Board.SetMood('MoodVictory');
            this.Board.SpawnVictorySparks();
            this.Feedback.PlayVictory();
        } else {
            this.Feedback.PlayDefeat();
        }
        this.RenderPuzzlePanel();
    }

    // Loads a parsed local puzzle onto the board ready for the player's first move.
    LoadActivePuzzle(Puzzle) {
        // Configures ChessGame with the puzzle FEN and sets board orientation to SideToMove.
        this.ClearPuzzleTimer();
        this.ActivePuzzle = Puzzle;
        this.PuzzleStepIndex = Zero;
        this.PuzzleSolved = false;
        this.PuzzleHadMistake = false;
        this.PuzzleHintLevel = Zero;
        this.Busy = false;
        this.Board.SetHintSquare(null);
        this.Board.ClearArrows();
        this.Game.Start(DefaultBotElo, '', One, Puzzle.SideToMove, false, false);
        this.Game.LoadFen(Puzzle.Fen);
        this.Board.SetFlipped(Puzzle.SideToMove === 'b');
        const SideLabel = Puzzle.SideToMove === 'w' ? 'White' : 'Black';
        if (Puzzle.IsTailored && Puzzle.PlayedSan) {
            this.Status.SetMessage(`${SideLabel} to move — you played ${Puzzle.PlayedSan} here. Find the stronger move!`);
        } else {
            this.Status.SetMessage(`${SideLabel} to move (${Puzzle.Theme}) — find the winning tactic!`);
        }
        this.ApplyState(this.Game.GetState());
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.remove('Hidden');
        if (this.ReviewGameButton) {
            this.ReviewGameButton.classList.add('Hidden');
        }
        if (this.RematchButton) {
            this.RematchButton.classList.add('Hidden');
        }
        this.RefreshIcons();
    }

    // Validates a player's move against the active local puzzle solution line.
    HandlePuzzlePlayerMove(MoveUci) {
        // Ignores moves while loading, waiting for opponent reply, or already solved.
        if (this.Busy || !this.ActivePuzzle || this.PuzzleSolved) {
            return;
        }
        const ExpectedUci = this.ActivePuzzle.SolutionUci[this.PuzzleStepIndex];
        const IsCorrect = MoveUci === ExpectedUci;
        if (!IsCorrect) {
            if (this.InPuzzleRushMode) {
                this.PuzzleRushStrikes += One;
                this.Board.TriggerBoardShake();
                this.Feedback.PlayIllegal();
                if (this.PuzzleRushStrikes >= MaxPuzzleRushStrikes) {
                    this.FinishPuzzleRush('3 strikes!');
                    return;
                }
                this.Status.SetMessage(`Strike ${this.PuzzleRushStrikes}/${MaxPuzzleRushStrikes}! Loading next puzzle...`);
                this.Status.Render(this.State);
                this.RenderPuzzlePanel();
                this.Busy = true;
                this.PuzzleReplyTimerId = setTimeout(() => {
                    this.PuzzleReplyTimerId = null;
                    if (!this.InPuzzleRushMode || this.PuzzleRushFinished) {
                        return;
                    }
                    const NextRush = this.Puzzles.FetchRushPuzzle(this.PuzzleRushScore);
                    if (NextRush) {
                        this.LoadActivePuzzle(NextRush);
                    }
                }, PuzzleReplyDelayMs);
                return;
            }
            if (!this.PuzzleHadMistake) {
                this.PuzzleHadMistake = true;
                const Delta = this.Puzzles.RecordFailure(this.ActivePuzzle.Rating);
                this.Status.SetMessage(`Wrong move (${Delta} Elo) — try again or click Hint!`);
            } else {
                this.Status.SetMessage('Not quite — try another move or click Hint!');
            }
            this.Board.TriggerBoardShake();
            this.Feedback.PlayIllegal();
            this.Status.Render(this.State);
            this.RenderPuzzlePanel();
            return;
        }

        // Applies the correct tactical move and checks if the puzzle is complete.
        this.PuzzleHintLevel = Zero;
        this.Board.SetHintSquare(null);
        this.Board.ClearArrows();
        this.Game.PlayerMove(MoveUci);
        this.PuzzleStepIndex += One;
        this.ApplyState(this.Game.GetState());
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.remove('Hidden');
        if (this.PuzzleStepIndex >= this.ActivePuzzle.SolutionUci.length || this.State.GameOver) {
            if (this.InPuzzleRushMode) {
                this.PuzzleRushScore += One;
                this.Puzzles.RecordRushScore(this.PuzzleRushScore);
        if (this.Gamify) {
            const RushXp = (Number(this.PuzzleRushScore) || Zero) * GamifyXpRushPerSolve;
            let BattleBonus = Zero;
            if (this.InPuzzleBattleMode && this.PuzzleRushScore > this.BattleOpponentScore) {
                this.Gamify.State.BattleWins = (this.Gamify.State.BattleWins || Zero) + One;
                BattleBonus = GamifyXpBattleWin;
                this.ShowXpChestOverlay('Battle Chest', 65, 'Earned for winning Puzzle Battle!');
            }
            const XpRes = this.Gamify.AwardXp(RushXp + BattleBonus);
            const EvalRes = this.Gamify.EvaluateAchievements(this.CollectGamifyMetrics());
            this.PresentGamifyResult({
                XpDelta: XpRes.Delta,
                LeveledUp: XpRes.LeveledUp,
                NewLevel: XpRes.NewLevel,
                NewlyUnlocked: EvalRes.NewlyUnlocked
            }, this.InPuzzleBattleMode ? 'Puzzle Battle' : 'Puzzle Rush');
        }
                this.Status.SetMessage(`Solved! Score: ${this.PuzzleRushScore} — next puzzle...`);
                this.Status.Render(this.State);
                this.Feedback.PlayVictory();
                this.RenderPuzzlePanel();
                this.Busy = true;
                this.PuzzleReplyTimerId = setTimeout(() => {
                    this.PuzzleReplyTimerId = null;
                    if (!this.InPuzzleRushMode || this.PuzzleRushFinished) {
                        return;
                    }
                    const NextRush = this.Puzzles.FetchRushPuzzle(this.PuzzleRushScore);
                    if (NextRush) {
                        this.LoadActivePuzzle(NextRush);
                    }
                }, PuzzleReplyDelayMs);
                return;
            }
            this.PuzzleSolved = true;
            this.Puzzles.RecordSolved(this.PuzzleHadMistake, this.ActivePuzzle.Rating);
            if (this.Gamify) {
                const PuzzleXp = this.InTailoredPuzzleMode ? GamifyXpTailoredPuzzle : (this.ActivePuzzle && this.ActivePuzzle.IsDaily ? GamifyXpDailyPuzzle : GamifyXpRandomPuzzle);
                const XpRes = this.Gamify.AwardXp(PuzzleXp);
                const EvalRes = this.Gamify.EvaluateAchievements(this.CollectGamifyMetrics());
                this.PresentGamifyResult({
                    XpDelta: XpRes.Delta,
                    LeveledUp: XpRes.LeveledUp,
                    NewLevel: XpRes.NewLevel,
                    NewlyUnlocked: EvalRes.NewlyUnlocked
                }, 'Puzzle Solved');
            }
            if (this.StatsView) {
                const DailyUpdate = this.StatsView.TouchDailyStreak();
                if (DailyUpdate.Changed) {
                    this.ShowStreakCelebration(DailyUpdate.PrevDays, DailyUpdate.NewDays, 'd', DailyUpdate.WasFrozen, 'Daily Streak');
                }
            }
            this.Status.SetMessage('Puzzle solved!');
            this.Status.Render(this.State);
            this.Board.SetMood('MoodVictory');
            this.Board.SpawnVictorySparks();
            this.Feedback.PlayVictory();
            this.RenderPuzzlePanel();
            return;
        }

        // Schedules the puzzle opponent's forced reply after a short beat.
        this.Busy = true;
        this.Status.SetMessage('Correct! Keep going...');
        this.Status.Render(this.State);
        this.PuzzleReplyTimerId = setTimeout(() => {
            this.PuzzleReplyTimerId = null;
            if (!this.InPuzzleMode || !this.ActivePuzzle) {
                return;
            }
            const ReplyUci = this.ActivePuzzle.SolutionUci[this.PuzzleStepIndex];
            if (ReplyUci) {
                this.Game.ApplyBotMove(ReplyUci);
                this.PuzzleStepIndex += One;
            }
            this.Busy = false;
            this.Status.SetMessage('Your turn — find the follow-up!');
            this.ApplyState(this.Game.GetState());
            this.GameControlsBox.classList.add('Hidden');
            this.MoveListBox.classList.add('Hidden');
            this.PostGameControlsBox.classList.remove('Hidden');
        }, PuzzleReplyDelayMs);
    }

    // Reveals a two-stage tactical hint: first the piece to move, then a gold move arrow.
    ShowPuzzleHint() {
        // Deducts Puzzle Elo once if unassisted, then highlights source square or full move arrow.
        if (!this.InPuzzleMode || !this.ActivePuzzle || this.PuzzleSolved || this.Busy) {
            return;
        }
        const ExpectedUci = this.ActivePuzzle.SolutionUci[this.PuzzleStepIndex];
        if (!ExpectedUci) {
            return;
        }
        if (!this.PuzzleHadMistake) {
            this.PuzzleHadMistake = true;
            this.Puzzles.RecordFailure(this.ActivePuzzle.Rating);
        }
        const HintFrom = ExpectedUci.slice(Zero, Two);
        const HintTo = ExpectedUci.slice(Two, Four);
        this.PuzzleHintLevel += One;
        this.Selected = HintFrom;
        this.Board.ApplySelection(HintFrom);
        this.Board.SetHintSquare(HintFrom);
        this.Board.Render(this.State.LegalMoves, this.State.LastMove);
        if (this.PuzzleHintLevel >= Two) {
            this.Board.Arrows = [{ From: HintFrom, To: HintTo }];
            this.Board.RenderArrows();
            this.Status.SetMessage(`Hint: play ${HintFrom.toUpperCase()} → ${HintTo.toUpperCase()}.`);
        } else {
            this.Status.SetMessage(`Hint: move the piece on ${HintFrom.toUpperCase()} (click Hint again for the exact move).`);
        }
        this.Status.Render(this.State);
        this.RenderPuzzlePanel();
    }

    // Renders the tactical puzzle panel with Puzzle Elo, streak, difficulty, and Hint/Retry/Next.
    RenderPuzzlePanel() {
        // Builds the puzzle header, Elo/streak badges, difficulty selector, and action controls.
        if (!this.PuzzleBox || !this.InPuzzleMode) {
            return;
        }
        this.PuzzleBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'puzzle');
        const TitleText = document.createElement('span');
        TitleText.textContent = this.ActivePuzzle
            ? `${this.ActivePuzzle.Title} (${this.ActivePuzzle.Rating})`
            : 'Tactical Puzzle';
        Title.appendChild(Icon);
        Title.appendChild(TitleText);
        Panel.appendChild(Title);

        // Displays Puzzle Rush clock/score/strikes OR standard Puzzle Elo/streak/solved badges.
        const StatsRow = document.createElement('div');
        StatsRow.className = 'PuzzleStatsRow';
        if (this.InPuzzleRushMode) {
            const ClockBadge = document.createElement('span');
            ClockBadge.className = this.PuzzleRushSecondsLeft <= LowClockWarningSeconds ? 'Badge BadgeCheck' : 'Badge BadgeYourTurn';
            ClockBadge.textContent = this.FormatClockTime(this.PuzzleRushSecondsLeft);
            const ScoreBadge = document.createElement('span');
            ScoreBadge.className = 'Badge';
            ScoreBadge.textContent = `Score: ${this.PuzzleRushScore}`;
            const StrikeBadge = document.createElement('span');
            StrikeBadge.className = this.PuzzleRushStrikes > Zero ? 'Badge BadgeCheck' : 'Badge';
            StrikeBadge.textContent = `Strikes: ${this.PuzzleRushStrikes}/${MaxPuzzleRushStrikes}`;
            StatsRow.appendChild(ClockBadge);
            StatsRow.appendChild(ScoreBadge);
            StatsRow.appendChild(StrikeBadge);
        } else {
            const DailyInfo = this.StatsView ? this.StatsView.GetDailyStreakInfo(this.Store.LoadGames()) : { Days: Zero, Status: 'none' };
            const StreakBadge = document.createElement('span');
            StreakBadge.className = DailyInfo.Status === 'frozen'
                ? 'Badge InlineStreakBadge StreakFrozenBadge'
                : (DailyInfo.Status === 'active'
                    ? 'Badge BadgeYourTurn InlineStreakBadge'
                    : 'Badge InlineStreakBadge StreakNoneBadge');
            const StreakIcon = document.createElement('img');
            StreakIcon.className = 'InlineStreakIcon';
            StreakIcon.src = DailyInfo.Status === 'frozen'
                ? 'Assets/Icons/StreakFrozen.svg'
                : (DailyInfo.Status === 'active' ? 'Assets/Icons/Streak.svg' : 'Assets/Icons/StreakNone.svg');
            StreakIcon.alt = '';
            const StreakText = document.createElement('span');
            StreakText.textContent = DailyInfo.Status === 'frozen'
                ? `Frozen: ${DailyInfo.Days}d`
                : `Daily: ${DailyInfo.Days}d`;
            StreakBadge.appendChild(StreakIcon);
            StreakBadge.appendChild(StreakText);
            const SolvedBadge = document.createElement('span');
            SolvedBadge.className = 'Badge';
            SolvedBadge.textContent = `Solved: ${this.Puzzles.Stats.Solved}`;
            StatsRow.appendChild(StreakBadge);
            StatsRow.appendChild(SolvedBadge);
        }
        Panel.appendChild(StatsRow);
        if (this.InPuzzleBattleMode) {
            const BattleRow = document.createElement('div');
            BattleRow.className = 'BattleScoreboard';
            BattleRow.appendChild(this.BuildAccuracyCard('You', String(this.PuzzleRushScore)));
            BattleRow.appendChild(this.BuildAccuracyCard(this.BattleOpponentName || 'Rival', String(this.BattleOpponentScore)));
            Panel.appendChild(BattleRow);
        }

        // Displays the puzzle's objective (ToDo) prompt clearly above the selectors.
        if (this.ActivePuzzle && this.ActivePuzzle.ToDo) {
            const ToDoBox = document.createElement('div');
            ToDoBox.className = 'PuzzleToDoBox';
            ToDoBox.textContent = this.ActivePuzzle.ToDo;
            Panel.appendChild(ToDoBox);
        }

        // Builds mode-specific selectors or Puzzle Rush summary & restart button.
        if (this.InPuzzleRushMode) {
            const BestLine = document.createElement('div');
            BestLine.className = 'HistoryStatus';
            BestLine.textContent = `Personal Best: ${this.Puzzles.Stats.BestRushScore || Zero}`;
            Panel.appendChild(BestLine);
            const RushControls = document.createElement('div');
            RushControls.className = 'Controls';
            const RestartBtn = document.createElement('button');
            RestartBtn.type = 'button';
            RestartBtn.className = 'PrimaryButton';
            RestartBtn.textContent = this.PuzzleRushFinished ? 'Play Again' : 'Restart Rush';
            RestartBtn.addEventListener('click', () => this.StartPuzzleRushSession());
            RushControls.appendChild(RestartBtn);
            Panel.appendChild(RushControls);
            this.PuzzleBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }
        if (!this.InTailoredPuzzleMode) {
            const EloRow = document.createElement('div');
            EloRow.className = 'SelectorRow';
            const EloLabel = document.createElement('label');
            EloLabel.textContent = 'Puzzle Elo Difficulty:';
            const EloSelect = document.createElement('select');
            for (let Index = Zero; Index < PuzzleEloTiers.length; Index += One) {
                const Tier = PuzzleEloTiers[Index];
                const Option = document.createElement('option');
                Option.value = Tier.Key;
                Option.textContent = Tier.Label;
                if (Tier.Key === this.Puzzles.Stats.EloTier) {
                    Option.selected = true;
                }
                EloSelect.appendChild(Option);
            }
            EloSelect.addEventListener('change', () => {
                this.Puzzles.SetEloTier(EloSelect.value);
                const KeepDaily = this.ActivePuzzle ? this.ActivePuzzle.IsDaily : true;
                this.StartPuzzleSession(KeepDaily);
            });
            EloRow.appendChild(EloLabel);
            EloRow.appendChild(EloSelect);
            Panel.appendChild(EloRow);

            // Builds the Theme filter dropdown populated from PuzzleBank themes.
            const ThemeRow = document.createElement('div');
            ThemeRow.className = 'SelectorRow';
            const ThemeLabel = document.createElement('label');
            ThemeLabel.textContent = 'Puzzle Theme:';
            const ThemeSelect = document.createElement('select');
            const Themes = this.Puzzles.GetAvailableThemes();
            for (let Index = Zero; Index < Themes.length; Index += One) {
                const ThemeKey = Themes[Index];
                const Option = document.createElement('option');
                Option.value = ThemeKey;
                Option.textContent = ThemeKey === 'all' ? 'All Themes' : ThemeKey;
                if (ThemeKey === this.Puzzles.Stats.ThemeFilter) {
                    Option.selected = true;
                }
                ThemeSelect.appendChild(Option);
            }
            ThemeSelect.addEventListener('change', () => {
                this.Puzzles.SetThemeFilter(ThemeSelect.value);
                const KeepDaily = this.ActivePuzzle ? this.ActivePuzzle.IsDaily : true;
                this.StartPuzzleSession(KeepDaily);
            });
            ThemeRow.appendChild(ThemeLabel);
            ThemeRow.appendChild(ThemeSelect);
            Panel.appendChild(ThemeRow);
        } else {
            const TailoredInfo = document.createElement('div');
            TailoredInfo.className = 'HistoryStatus';
            if (this.TailoredScanning) {
                TailoredInfo.textContent = 'Scanning your archived games for tactics...';
            } else if (this.TailoredPuzzleList.length === Zero) {
                TailoredInfo.textContent = 'No tailored puzzles found yet. Play a game to generate puzzles from your mistakes!';
            } else {
                TailoredInfo.textContent = `${this.TailoredPuzzleList.length} tailored puzzle(s) extracted from your games.`;
            }
            Panel.appendChild(TailoredInfo);
        }

        // Displays Hint and Retry buttons for the active puzzle.
        const ActionRow = document.createElement('div');
        ActionRow.className = 'HistoryControls';
        const HintBtn = document.createElement('button');
        HintBtn.type = 'button';
        HintBtn.className = 'HistoryButton';
        HintBtn.textContent = 'Hint';
        HintBtn.disabled = !this.ActivePuzzle || this.PuzzleSolved || this.TailoredScanning;
        HintBtn.addEventListener('click', () => this.ShowPuzzleHint());
        const RetryBtn = document.createElement('button');
        RetryBtn.type = 'button';
        RetryBtn.className = 'HistoryButton';
        RetryBtn.textContent = 'Retry';
        RetryBtn.disabled = !this.ActivePuzzle || this.TailoredScanning;
        RetryBtn.addEventListener('click', () => {
            if (this.ActivePuzzle) {
                this.LoadActivePuzzle(this.ActivePuzzle);
            }
        });
        ActionRow.appendChild(HintBtn);
        ActionRow.appendChild(RetryBtn);
        Panel.appendChild(ActionRow);

        // Displays Next Puzzle and Daily/Re-Scan switcher buttons.
        const NextRow = document.createElement('div');
        NextRow.className = 'Controls';
        const NextBtn = document.createElement('button');
        NextBtn.type = 'button';
        NextBtn.className = 'PrimaryButton';
        NextBtn.disabled = this.TailoredScanning;
        if (this.InTailoredPuzzleMode) {
            NextBtn.textContent = 'Next Tailored';
            NextBtn.addEventListener('click', () => {
                const NextItem = this.Puzzles.PickNextTailoredPuzzle(this.TailoredPuzzleList);
                if (NextItem) {
                    this.LoadActivePuzzle(NextItem);
                } else {
                    this.StartTailoredPuzzleSession(true);
                }
            });
            const RescanBtn = document.createElement('button');
            RescanBtn.type = 'button';
            RescanBtn.className = 'SecondaryButton';
            RescanBtn.disabled = this.TailoredScanning;
            RescanBtn.textContent = 'Re-Scan';
            RescanBtn.addEventListener('click', () => this.StartTailoredPuzzleSession(true));
            NextRow.appendChild(NextBtn);
            NextRow.appendChild(RescanBtn);
        } else {
            NextBtn.textContent = 'Next Puzzle';
            NextBtn.addEventListener('click', () => this.StartPuzzleSession(false));
            const DailyBtn = document.createElement('button');
            DailyBtn.type = 'button';
            DailyBtn.className = 'SecondaryButton';
            DailyBtn.textContent = 'Daily';
            DailyBtn.addEventListener('click', () => this.StartPuzzleSession(true));
            NextRow.appendChild(NextBtn);
            NextRow.appendChild(DailyBtn);
        }
        Panel.appendChild(NextRow);
        this.PuzzleBox.appendChild(Panel);
        this.RefreshIcons();
        this.SyncMobileBoardShell();
    }

    // Handles dropping a dragged piece from FromSquare onto ToSquare.
    HandlePieceDrop(FromSquare, ToSquare) {
        // Blocks manual board moves during watch-only Lesson Board Movies.
        if (this.LessonPhase === 'movie') {
            return;
        }
        // Routes drops to Retry Mistake mode when practicing a blunder from Game Review.
        if (this.RetryMistakeState && FromSquare !== ToSquare) {
            this.AttemptRetryMistakeMove(FromSquare, ToSquare);
            return;
        }

        // Queues a premove if dropped onto a valid geometric premove square on opponent's turn.
        if (this.CanUsePremove(this.State) && this.ViewedFrameIndex === this.State.Frames.length - One && FromSquare !== ToSquare) {
            const PieceChar = this.Board.PieceAt(FromSquare);
            if (this.Board.IsPieceOfColor(PieceChar, this.State.PlayerColor)) {
                const ValidTargets = this.Board.ComputePremoveTargets(FromSquare);
                if (ValidTargets.includes(ToSquare)) {
                    this.QueuePremove(FromSquare, ToSquare);
                }
            }
            return;
        }

        // Ignores drops when not the local player's turn, busy, or viewing historical moves.
        if (!this.GameStarted || !this.IsLocalPlayerTurn() || this.Busy) {
            return;
        }
        if (this.ViewedFrameIndex < this.State.Frames.length - One || FromSquare === ToSquare) {
            return;
        }

        // Attempts to execute the move or open the promotion picker if valid.
        this.Selected = FromSquare;
        const DirectMove = FromSquare + ToSquare;
        const PromotionMoves = this.State.LegalMoves.filter(
            (Item) => Item.startsWith(DirectMove) && Item.length > Four
        );
        if (PromotionMoves.length > Zero) {
            this.ShowPromotionPicker(DirectMove);
            return;
        }
        if (this.State.LegalMoves.includes(DirectMove)) {
            this.HidePromotionPicker();
            this.SendMove(DirectMove);
            return;
        }
        this.Board.TriggerBoardShake();
        this.Feedback.PlayIllegal();
    }

    // Handles clicks on any of the 64 chess board squares.
    HandleSquareClick(SquareName) {
        // Blocks manual board clicks during watch-only Lesson Board Movies.
        if (this.LessonPhase === 'movie') {
            return;
        }
        // Routes square clicks to Retry Mistake mode when practicing a blunder from Game Review.
        if (this.RetryMistakeState) {
            this.HandleRetryMistakeClick(SquareName);
            return;
        }

        // Handles click-to-premove selection with geometric premove target validation.
        if (this.CanUsePremove(this.State) && this.ViewedFrameIndex === this.State.Frames.length - One) {
            const ClickedPiece = this.Board.PieceAt(SquareName);
            const IsFriendly = this.Board.IsPieceOfColor(ClickedPiece, this.State.PlayerColor);
            if (this.PremoveOrigin === null) {
                if (IsFriendly) {
                    this.PremoveOrigin = SquareName;
                    this.Board.UpdateSelectionInPlace(SquareName);
                } else if (this.QueuedPremove) {
                    this.ClearPremove();
                    this.Board.UpdateSelectionInPlace(null);
                }
                return;
            }
            if (SquareName === this.PremoveOrigin) {
                this.ClearPremove();
                this.Board.UpdateSelectionInPlace(null);
                return;
            }
            const ValidTargets = this.Board.ComputePremoveTargets(this.PremoveOrigin);
            if (ValidTargets.includes(SquareName)) {
                this.QueuePremove(this.PremoveOrigin, SquareName);
                return;
            }
            if (IsFriendly) {
                this.PremoveOrigin = SquareName;
                this.Board.UpdateSelectionInPlace(SquareName);
                return;
            }
            this.ClearPremove();
            this.Board.UpdateSelectionInPlace(null);
            return;
        }

        // Applies Sandbox piece addition or removal when an editor tool is selected.
        if (this.GameStarted && this.State && this.State.IsSandbox && this.SandboxTool !== 'move') {
            if (this.ViewedFrameIndex < this.State.Frames.length - One) {
                return;
            }
            const PieceToPlace = this.SandboxTool === 'remove' ? '' : this.SandboxPiece;
            this.Game.SetSquarePiece(SquareName, PieceToPlace);
            this.ApplyState(this.Game.GetState());
            return;
        }

        // Ignores clicks before game start, when not player's turn, or when viewing old moves.
        if (!this.GameStarted || !this.IsLocalPlayerTurn() || this.Busy) {
            return;
        }
        if (this.ViewedFrameIndex < this.State.Frames.length - One) {
            return;
        }

        // Attempts to select a friendly piece if no square is currently selected.
        if (this.Selected === null) {
            this.TrySelect(SquareName);
            return;
        }

        // Checks whether clicking SquareName triggers pawn promotion or a standard move.
        const DirectMove = this.Selected + SquareName;
        const PromotionMoves = this.State.LegalMoves.filter(
            (Item) => Item.startsWith(DirectMove) && Item.length > Four
        );
        if (PromotionMoves.length > Zero) {
            this.ShowPromotionPicker(DirectMove);
            return;
        }
        if (this.State.LegalMoves.includes(DirectMove)) {
            this.HidePromotionPicker();
            this.SendMove(DirectMove);
            return;
        }

        // Switches selection to the newly clicked square if it was not a legal destination.
        this.HidePromotionPicker();
        this.TrySelect(SquareName);
    }

    // Selects SquareName if it has at least one legal move, or clears selection in-place without rebuilding the board DOM.
    TrySelect(SquareName) {
        // Checks whether any legal move originates from SquareName.
        const HasPieceHere = this.State.LegalMoves.some(
            (Item) => Item.slice(Zero, Two) === SquareName
        );
        if (!HasPieceHere) {
            this.Selected = null;
            this.Board.UpdateSelectionInPlace(null);
            return;
        }

        // Highlights SquareName and updates its legal destination dots in-place.
        this.Selected = SquareName;
        this.Board.LegalMoves = this.State.LegalMoves;
        this.Board.UpdateSelectionInPlace(SquareName);
    }

    // Cancels any active Stockfish game review and hides the eval bar and coach panel.
    ClearGameReviewState() {
        // Resets review state flags, clears the green best-move arrow, and hides UI boxes.
        if (this.ReviewEngine) {
            this.ReviewEngine.Cancel();
        }
        this.ActiveReviewReport = null;
        this.ReviewScanning = false;
        this.ReviewScanDone = Zero;
        this.ReviewScanTotal = Zero;
        this.RetryMistakeState = null;
        this.ReviewAiAnswer = '';
        this.ReviewAiLoading = false;
        this.StopReviewAutoPlay();
        this.StopReviewLineReplay();
        if (this.BoardReviewBarBox) {
            this.BoardReviewBarBox.classList.add('Hidden');
            this.BoardReviewBarBox.innerHTML = '';
        }
        if (this.Board) {
            this.Board.SetReviewArrow(null, null);
        }
        if (this.GameReviewBox) {
            this.GameReviewBox.classList.add('Hidden');
            this.GameReviewBox.innerHTML = '';
        }
        if (this.EvalBarBox) {
            this.EvalBarBox.classList.add('Hidden');
        }
    }

    // Resolves the coach name from the bot opponent of the reviewed game.
    ResolveReviewCoachName(SourceState) {
        // Uses the bot played against in this game, falling back to the selected bot.
        if (SourceState && !SourceState.IsMultiplayer && !SourceState.IsSandbox && SourceState.BotElo) {
            return `Coach ${GetBotName(SourceState.BotElo)} (${SourceState.BotElo} Elo)`;
        }
        if (SourceState && SourceState.Mode === 'bot' && SourceState.OpponentLabel) {
            return `Coach ${SourceState.OpponentLabel}`;
        }
        const FallbackElo = (this.Selector && this.Selector.SelectedElo) ? this.Selector.SelectedElo : DefaultBotElo;
        return `Coach ${GetBotName(FallbackElo)} (${FallbackElo} Elo)`;
    }

    // Starts a full Stockfish Game Review pass over the current finished or saved game.
    StartGameReview() {
        // Blocks Game Review if another browser tab holds an active Multiplayer/Tournament match lock.
        if (this.FairPlay && this.FairPlay.IsLockedByOtherTab()) {
            this.Status.SetMessage('Fair Play Lock: Game Review is disabled while a live Multiplayer/Tournament match is open in another tab.');
            this.Status.Render(this.State);
            return;
        }
        // Validates that a multi-frame game is available to analyze.
        const SourceState = this.ReviewingGame || this.State;
        if (!SourceState || !SourceState.Frames || SourceState.Frames.length <= One || !this.ReviewEngine) {
            return;
        }
        const CoachName = this.ResolveReviewCoachName(SourceState);
        this.ReviewScanning = true;
        this.ActiveReviewReport = null;
        this.ReviewLessonNotice = '';
        this.ReviewUpdatedLessonId = '';
        this.ReviewScanDone = Zero;
        this.ReviewScanTotal = SourceState.Frames.length;
        this.Board.SetReviewArrow(null, null);
        this.RenderGameReviewPanel();

        // Runs Stockfish across every ply and renders the completed accuracy and coach report.
        this.ReviewEngine.AnalyzeGame(
            SourceState,
            this.Openings,
            this.Bot,
            CoachName,
            (DoneCount, TotalCount) => {
                this.ReviewScanDone = DoneCount;
                this.ReviewScanTotal = TotalCount;
                this.RenderGameReviewPanel();
            },
            (Report) => {
                this.ReviewScanning = false;
                if (!Report) {
                    this.ClearGameReviewState();
                    return;
                }
                this.ActiveReviewReport = Report;
                if (SourceState.IsMultiplayer && this.FairPlay) {
                    const OppIsWhite = SourceState.PlayerColor === 'b';
                    Report.FairPlaySummary = this.FairPlay.IngestReviewReport(Report, OppIsWhite);
                } else if (SourceState.FairPlaySummary) {
                    Report.FairPlaySummary = SourceState.FairPlaySummary;
                }
                if (this.StatsView) {
                    this.StatsView.RecordReviewInsights(Report);
                }
                if (this.Gamify) {
                    const RevGameId = (this.ReviewingGame && this.ReviewingGame.Id) ? this.ReviewingGame.Id : this.ActiveGameId;
                    const GamifyRes = this.Gamify.RecordGameReview(RevGameId, Report.PlayerAccuracy, this.CollectGamifyMetrics());
                    this.PresentGamifyResult(GamifyRes, 'Game Review');
                }
                if (this.EvalBarBox) {
                    this.EvalBarBox.classList.remove('Hidden');
                }
                const TargetFrame = this.ViewedFrameIndex > Zero ? this.ViewedFrameIndex : One;
                this.SelectHistoryFrame(Math.min(TargetFrame, SourceState.Frames.length - One));
                this.SyncLessonFromGameReview(Report, SourceState);
            }
        );
    }

    // Toggles hands-free Play/Pause walkthrough of the active Game Review with spoken narration.
    ToggleReviewAutoPlay() {
        // Starts speaking and advancing through moves, or pauses immediately if already playing.
        if (!this.ActiveReviewReport) {
            return;
        }
        if (this.ReviewAutoPlaying) {
            this.StopReviewAutoPlay();
            return;
        }
        const SourceState = this.ReviewingGame || this.State;
        const MaxFrame = (SourceState && SourceState.Frames) ? (SourceState.Frames.length - One) : Zero;
        if (MaxFrame <= Zero) {
            return;
        }
        this.ReviewAutoPlaying = true;
        if (this.ViewedFrameIndex >= MaxFrame) {
            this.SelectHistoryFrame(One);
        } else {
            this.SyncReviewForViewedFrame();
        }
    }

    // Stops Game Review auto-play timer and cancels active speech synthesis.
    StopReviewAutoPlay() {
        // Clears ReviewAutoTimerId, stops TTS speech, and refreshes Play/Pause button states.
        this.ReviewAutoPlaying = false;
        if (this.ReviewAutoTimerId) {
            clearTimeout(this.ReviewAutoTimerId);
            this.ReviewAutoTimerId = null;
        }
        if (this.Feedback) {
            this.Feedback.StopSpeech();
        }
        this.RenderBoardReviewBar();
        if (this.ActiveReviewReport) {
            this.RenderGameReviewPanel();
        }
    }

    // Advances to the next move in Game Review after the current move's speech completes.
    ScheduleNextReviewAutoStep() {
        // Steps forward by 1 frame after ReviewSpeechPauseMs, stopping cleanly at the final move.
        if (!this.ReviewAutoPlaying || !this.ActiveReviewReport) {
            return;
        }
        const SourceState = this.ReviewingGame || this.State;
        const MaxFrame = (SourceState && SourceState.Frames) ? (SourceState.Frames.length - One) : Zero;
        if (this.ViewedFrameIndex >= MaxFrame) {
            this.StopReviewAutoPlay();
            return;
        }
        if (this.ReviewAutoTimerId) {
            clearTimeout(this.ReviewAutoTimerId);
        }
        this.ReviewAutoTimerId = setTimeout(() => {
            this.ReviewAutoTimerId = null;
            if (!this.ReviewAutoPlaying || !this.ActiveReviewReport) {
                return;
            }
            this.SelectHistoryFrame(Math.min(MaxFrame, this.ViewedFrameIndex + One));
        }, ReviewSpeechPauseMs);
    }

    // Renders the compact Play/Pause & Prev/Next Review bar directly underneath the board (zero mobile scroll).
    RenderBoardReviewBar() {
        // Shows Prev, Play/Pause, Next, and plain-English move description right below the board.
        if (!this.BoardReviewBarBox) {
            return;
        }
        if (!this.ActiveReviewReport) {
            this.BoardReviewBarBox.classList.add('Hidden');
            this.BoardReviewBarBox.innerHTML = '';
            return;
        }
        const SourceState = this.ReviewingGame || this.State;
        const MaxFrame = (SourceState && SourceState.Frames) ? (SourceState.Frames.length - One) : Zero;
        const MoveReview = this.ActiveReviewReport.MoveReviews[this.ViewedFrameIndex] || null;
        this.BoardReviewBarBox.classList.remove('Hidden');
        this.BoardReviewBarBox.innerHTML = '';

        const Controls = document.createElement('div');
        Controls.className = 'BoardReviewControls';
        const PrevBtn = document.createElement('button');
        PrevBtn.type = 'button';
        PrevBtn.className = 'HistoryButton';
        PrevBtn.disabled = this.ViewedFrameIndex <= Zero;
        PrevBtn.setAttribute('aria-label', 'Previous move');
        const PrevIcon = document.createElement('i');
        PrevIcon.setAttribute('data-lucide', 'chevron-left');
        PrevBtn.appendChild(PrevIcon);
        PrevBtn.addEventListener('click', () => {
            this.StopReviewAutoPlay();
            this.SelectHistoryFrame(Math.max(Zero, this.ViewedFrameIndex - One));
        });

        const PlayBtn = document.createElement('button');
        PlayBtn.type = 'button';
        PlayBtn.className = 'PrimaryButton';
        const PlayIcon = document.createElement('i');
        PlayIcon.setAttribute('data-lucide', this.ReviewAutoPlaying ? 'pause' : 'play');
        const PlayLabel = document.createElement('span');
        PlayLabel.textContent = this.ReviewAutoPlaying ? 'Pause' : 'Play';
        PlayBtn.appendChild(PlayIcon);
        PlayBtn.appendChild(PlayLabel);
        PlayBtn.addEventListener('click', () => this.ToggleReviewAutoPlay());

        const NextBtn = document.createElement('button');
        NextBtn.type = 'button';
        NextBtn.className = 'HistoryButton';
        NextBtn.disabled = this.ViewedFrameIndex >= MaxFrame;
        NextBtn.setAttribute('aria-label', 'Next move');
        const NextIcon = document.createElement('i');
        NextIcon.setAttribute('data-lucide', 'chevron-right');
        NextBtn.appendChild(NextIcon);
        NextBtn.addEventListener('click', () => {
            this.StopReviewAutoPlay();
            this.SelectHistoryFrame(Math.min(MaxFrame, this.ViewedFrameIndex + One));
        });

        Controls.appendChild(PrevBtn);
        Controls.appendChild(PlayBtn);
        Controls.appendChild(NextBtn);
        this.BoardReviewBarBox.appendChild(Controls);

        const Summary = document.createElement('span');
        Summary.className = 'BoardReviewMoveText';
        if (MoveReview) {
            const PlainMove = MoveReview.PlayedPlain || GameReviewEngine.DescribeSanMove(MoveReview.PlayedSan);
            const Actor = MoveReview.HeaderLabel || (MoveReview.MoverIsWhite ? 'White' : 'Black');
            Summary.textContent = `${Actor}: ${PlainMove} · ${MoveReview.Classification.Label}`;
        } else {
            Summary.textContent = 'Starting position — tap Play to listen';
        }
        this.BoardReviewBarBox.appendChild(Summary);
        this.RefreshIcons();
        this.SyncMobileBoardShell();
    }

    // Opens the mobile slide-up bottom sheet revealing the full SideColumn panel (Details, Ask Coach, or Moves).
    OpenMobileSheet(TitleText) {
        if (!this.WorkspaceLayout) {
            return;
        }
        if (this.MobileSheetTitleBox) {
            this.MobileSheetTitleBox.textContent = TitleText || 'Details';
        }
        if (this.MobileSheetHeaderBox) {
            this.MobileSheetHeaderBox.classList.remove('Hidden');
        }
        if (this.MobileSheetBackdropBox) {
            this.MobileSheetBackdropBox.classList.remove('Hidden');
        }
        this.WorkspaceLayout.classList.add('MobileSheetOpen');
        this.RefreshIcons();
    }

    // Closes the mobile slide-up bottom sheet and returns to the zero-scroll board view.
    CloseMobileSheet() {
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('MobileSheetOpen');
        }
        if (this.MobileSheetHeaderBox) {
            this.MobileSheetHeaderBox.classList.add('Hidden');
        }
        if (this.MobileSheetBackdropBox) {
            this.MobileSheetBackdropBox.classList.add('Hidden');
        }
    }

    // Builds the compact mobile Top Strip and sticky Bottom Dock for Game Reviews, Active Lessons, Live Games, and Puzzles (leaving Tools scrolling normally).
    SyncMobileBoardShell() {
        if (!this.WorkspaceLayout || !this.MobileTopStripBox || !this.MobileBottomDockBox) {
            return;
        }
        const BoardVisible = Boolean(this.BoardColumnBox && !this.BoardColumnBox.classList.contains('Hidden'));
        const IsTools = Boolean(this.ToolsMode);
        const IsReview = Boolean(this.ActiveReviewReport);
        const IsActiveLesson = Boolean(this.LessonPhase && this.LessonPhase !== 'roadmap');
        const IsPuzzle = Boolean(this.InPuzzleMode);
        const IsLiveGame = Boolean(this.GameStarted && !IsTools && !IsReview && !IsActiveLesson && !IsPuzzle && !(this.State && this.State.IsSandbox));
        const UseZeroScroll = BoardVisible && !IsTools && (IsReview || IsActiveLesson || IsPuzzle || IsLiveGame);

        this.WorkspaceLayout.classList.toggle('MobileZeroScrollMode', UseZeroScroll);
        if (!UseZeroScroll) {
            this.MobileTopStripBox.classList.add('Hidden');
            this.MobileBottomDockBox.classList.add('Hidden');
            this.MobileTopStripBox.innerHTML = '';
            this.MobileBottomDockBox.innerHTML = '';
            this.CloseMobileSheet();
            return;
        }

        this.MobileTopStripBox.classList.remove('Hidden');
        this.MobileBottomDockBox.classList.remove('Hidden');
        this.MobileTopStripBox.innerHTML = '';
        this.MobileBottomDockBox.innerHTML = '';

        const MakeDockBtn = (Label, ClassName, IconName, OnClick, IsIconOnly, IsDisabled) => {
            const Btn = document.createElement('button');
            Btn.type = 'button';
            Btn.className = ClassName + (IsIconOnly ? ' MobileDockIconBtn' : '');
            Btn.disabled = Boolean(IsDisabled);
            if (IconName) {
                const Ic = document.createElement('i');
                Ic.setAttribute('data-lucide', IconName);
                Btn.appendChild(Ic);
            }
            if (!IsIconOnly && Label) {
                const Sp = document.createElement('span');
                Sp.textContent = Label;
                Btn.appendChild(Sp);
            } else if (Label) {
                Btn.setAttribute('aria-label', Label);
                Btn.title = Label;
            }
            Btn.addEventListener('click', OnClick);
            return Btn;
        };

        const MakeFlipBtn = () => MakeDockBtn('Flip Board', 'SecondaryButton', 'repeat', () => {
            if (!this.Board) {
                return;
            }
            this.Board.SetFlipped(!this.Board.Flipped);
            this.Board.Render(this.Board.LegalMoves, this.Board.LastMove);
            if (typeof this.Board.OnFlipBoard === 'function') {
                this.Board.OnFlipBoard(this.Board.Flipped);
            }
        }, true, false);

        // 1. Game Review Mobile Shell
        if (IsReview) {
            const SourceState = this.ReviewingGame || this.State;
            const MaxIdx = SourceState && SourceState.Frames ? SourceState.Frames.length - One : Zero;
            const MoveReview = this.ActiveReviewReport.MoveReviews[this.ViewedFrameIndex] || null;
            const TopRow = document.createElement('div');
            TopRow.className = 'MobileTopStripRow';
            const LeftTitle = document.createElement('span');
            LeftTitle.className = 'MobileTopStripTitle';
            LeftTitle.textContent = MoveReview
                ? `${MoveReview.MoveNumber}${MoveReview.IsWhiteMove ? '.' : '...'} ${MoveReview.PlayedSan}`
                : 'Game Review';
            TopRow.appendChild(LeftTitle);
            if (MoveReview && MoveReview.Classification) {
                const Pill = document.createElement('span');
                Pill.className = `ReviewClassPill ${MoveReview.Classification.CssClass || ''}`;
                Pill.textContent = MoveReview.Classification.Label;
                TopRow.appendChild(Pill);
            }
            const Desc = document.createElement('div');
            Desc.className = 'MobileTopStripText';
            Desc.textContent = MoveReview
                ? (MoveReview.AiCoachText || MoveReview.CoachText || `Best: ${MoveReview.BestMoveSan || '—'}`).replace(/\*\*/g, '')
                : `White ${this.ActiveReviewReport.WhiteAccuracy}% · Black ${this.ActiveReviewReport.BlackAccuracy}% — tap Next to step through.`;
            this.MobileTopStripBox.appendChild(TopRow);
            this.MobileTopStripBox.appendChild(Desc);
            this.MobileTopStripBox.onclick = () => this.OpenMobileSheet('Game Review Details');

            const DockRow = document.createElement('div');
            DockRow.className = 'MobileDockRow MobileReviewDockRow';
            DockRow.appendChild(MakeDockBtn('Previous move', 'SecondaryButton', 'chevron-left', () => {
                this.StopReviewAutoPlay();
                this.SelectHistoryFrame(Math.max(Zero, this.ViewedFrameIndex - One));
            }, true, this.ViewedFrameIndex <= Zero));
            DockRow.appendChild(MakeDockBtn(this.ReviewAutoPlaying ? 'Pause' : 'Play', 'PrimaryButton', this.ReviewAutoPlaying ? 'pause' : 'play', () => this.ToggleReviewAutoPlay(), true, false));
            DockRow.appendChild(MakeDockBtn('Next move', 'SecondaryButton', 'chevron-right', () => {
                this.StopReviewAutoPlay();
                this.SelectHistoryFrame(Math.min(MaxIdx, this.ViewedFrameIndex + One));
            }, true, this.ViewedFrameIndex >= MaxIdx));

            // Compact three-dots overflow menu holding Retry, Details, and Flip Board.
            const MoreWrap = document.createElement('div');
            MoreWrap.className = 'MobileDockMoreWrap';
            const MoreMenu = document.createElement('div');
            MoreMenu.className = 'MobileDockMoreMenu Hidden';
            if (MoveReview && MoveReview.Classification && (MoveReview.Classification.Key === 'mistake' || MoveReview.Classification.Key === 'blunder' || MoveReview.Classification.Key === 'inaccuracy')) {
                MoreMenu.appendChild(MakeDockBtn('Retry Mistake', 'SecondaryButton', 'rotate-ccw', () => {
                    MoreMenu.classList.add('Hidden');
                    this.StartRetryMistake(MoveReview);
                }, false, false));
            }
            MoreMenu.appendChild(MakeDockBtn('Review Details', 'SecondaryButton', 'bar-chart-2', () => {
                MoreMenu.classList.add('Hidden');
                this.OpenMobileSheet('Game Review Details');
            }, false, false));
            MoreMenu.appendChild(MakeDockBtn('Flip Board', 'SecondaryButton', 'repeat', () => {
                MoreMenu.classList.add('Hidden');
                if (!this.Board) {
                    return;
                }
                this.Board.SetFlipped(!this.Board.Flipped);
                this.Board.Render(this.Board.LegalMoves, this.Board.LastMove);
                if (typeof this.Board.OnFlipBoard === 'function') {
                    this.Board.OnFlipBoard(this.Board.Flipped);
                }
            }, false, false));

            const MoreBtn = MakeDockBtn('More options', 'SecondaryButton', 'more-horizontal', (Ev) => {
                if (Ev && typeof Ev.stopPropagation === 'function') {
                    Ev.stopPropagation();
                }
                MoreMenu.classList.toggle('Hidden');
            }, true, false);
            MoreWrap.appendChild(MoreMenu);
            MoreWrap.appendChild(MoreBtn);
            DockRow.appendChild(MoreWrap);

            this.MobileBottomDockBox.appendChild(DockRow);
            this.RefreshIcons();
            return;
        }

        // 2. Active Lessons / Openings / Theory Lab Mobile Shell
        if (IsActiveLesson) {
            const Entry = this.ActiveLessonEntry;
            const CoachLabel = Entry && Entry.Course ? Entry.Course.CoachName : 'Coach';
            const TopRow = document.createElement('div');
            TopRow.className = 'MobileTopStripRow';
            const LeftTitle = document.createElement('span');
            LeftTitle.className = 'MobileTopStripTitle';
            LeftTitle.textContent = Entry && Entry.Lesson ? Entry.Lesson.Title : 'Valex Academy';
            const PhaseBadge = document.createElement('span');
            PhaseBadge.className = 'Badge BadgeYourTurn';
            let PromptCopy = this.LessonStepFeedback || '';
            if (this.LessonPhase === 'movie' && Entry && Entry.Lesson.Movie) {
                const Beat = Entry.Lesson.Movie[this.MovieBeatIndex] || Entry.Lesson.Movie[Zero];
                PhaseBadge.textContent = `Movie ${this.MovieBeatIndex + One}/${Entry.Lesson.Movie.length}`;
                PromptCopy = (Beat && Beat.Narration) || Entry.Lesson.Summary || '';
            } else if (this.LessonPhase === 'walkthrough' && Entry) {
                const Step = Entry.Lesson.Steps[this.LessonStepIndex] || Entry.Lesson.Steps[Zero];
                PhaseBadge.textContent = `Step ${this.LessonStepIndex + One}/${Entry.Lesson.Steps.length}`;
                PromptCopy = PromptCopy || (Step && Step.Prompt) || '';
            } else if (this.LessonPhase === 'drill') {
                const Check = this.ActiveDrillPlan && typeof this.ComputeDrillChecklist === 'function'
                    ? this.ComputeDrillChecklist(this.ActiveDrillPlan, this.State)
                    : null;
                PhaseBadge.textContent = Check ? `Challenge ${Check.DoneCount}/${Check.Items.length}` : 'Skill Challenge';
                PromptCopy = PromptCopy || (this.ActiveDrillPlan && this.ActiveDrillPlan.Summary) || 'Play accurate moves to complete the challenge.';
            } else if (this.LessonPhase === 'complete') {
                PhaseBadge.textContent = 'Completed!';
                PromptCopy = PromptCopy || 'Great work! Ready for the next lesson.';
            } else {
                PhaseBadge.textContent = CoachLabel;
            }
            TopRow.appendChild(LeftTitle);
            TopRow.appendChild(PhaseBadge);
            const Desc = document.createElement('div');
            Desc.className = 'MobileTopStripText';
            Desc.textContent = String(PromptCopy || '').replace(/\*\*|`/g, '');
            this.MobileTopStripBox.appendChild(TopRow);
            this.MobileTopStripBox.appendChild(Desc);
            this.MobileTopStripBox.onclick = () => this.OpenMobileSheet(Entry && Entry.Lesson ? Entry.Lesson.Title : 'Lesson Details');

            const DockRow = document.createElement('div');
            DockRow.className = 'MobileDockRow';
            DockRow.appendChild(MakeDockBtn('Back', 'SecondaryButton', 'arrow-left', () => this.OpenLessonsRoadmap(), false, false));
            if (this.LessonPhase === 'movie') {
                const Beats = (Entry && Entry.Lesson.Movie) || [];
                const IsLastBeat = this.MovieBeatIndex + One >= Beats.length;
                DockRow.appendChild(MakeDockBtn(IsLastBeat ? 'Start Practice' : 'Next Slide', 'PrimaryButton', 'chevron-right', () => {
                    if (IsLastBeat) {
                        this.StopLessonBoardMovie();
                        this.LessonPhase = 'walkthrough';
                        this.LoadCurrentWalkthroughStep();
                    } else {
                        this.MovieBeatIndex += One;
                        this.RenderCurrentMovieBeat();
                    }
                }, false, false));
            } else if (this.LessonPhase === 'walkthrough') {
                DockRow.appendChild(MakeDockBtn('Hint', 'SecondaryButton', 'lightbulb', () => this.ShowLessonHint(), false, false));
            } else if (this.LessonPhase === 'drill') {
                DockRow.appendChild(MakeDockBtn('Hint', 'SecondaryButton', 'lightbulb', () => this.ShowLessonHint(), false, false));
                DockRow.appendChild(MakeDockBtn('Retry', 'SecondaryButton', 'rotate-ccw', () => this.StartLessonMasteryDrill(), false, false));
            } else if (this.LessonPhase === 'complete' && Entry) {
                const NextEntry = this.Lessons.GetNextLessonEntry(Entry.Lesson.Id);
                if (NextEntry) {
                    DockRow.appendChild(MakeDockBtn('Next Lesson', 'PrimaryButton', 'chevron-right', () => this.StartLessonWalkthrough(NextEntry.Lesson.Id), false, false));
                }
            }
            DockRow.appendChild(MakeDockBtn('Coach', 'SecondaryButton', 'message-circle', () => this.OpenMobileSheet(`${CoachLabel} & Checklist`), false, false));
            DockRow.appendChild(MakeFlipBtn());
            this.MobileBottomDockBox.appendChild(DockRow);
            this.RefreshIcons();
            return;
        }

        // 3. Puzzles Mobile Shell
        if (IsPuzzle) {
            const TopRow = document.createElement('div');
            TopRow.className = 'MobileTopStripRow';
            const LeftTitle = document.createElement('span');
            LeftTitle.className = 'MobileTopStripTitle';
            LeftTitle.textContent = this.InPuzzleRushMode
                ? `Puzzle Rush · Score ${this.RushScore}`
                : (this.ActivePuzzle ? `Puzzle · ${this.ActivePuzzle.Rating || 1000} Elo` : 'Puzzles');
            const TurnBadge = document.createElement('span');
            TurnBadge.className = 'Badge BadgeYourTurn';
            const PlayerIsWhite = this.State && this.State.PlayerColor === 'w';
            TurnBadge.textContent = this.InPuzzleRushMode
                ? `${Math.max(Zero, 3 - this.RushStrikes)} ♥`
                : (PlayerIsWhite ? 'White to move' : 'Black to move');
            TopRow.appendChild(LeftTitle);
            TopRow.appendChild(TurnBadge);
            const Desc = document.createElement('div');
            Desc.className = 'MobileTopStripText';
            Desc.textContent = this.PuzzleStatusMessage || (this.ActivePuzzle && this.ActivePuzzle.Theme ? `Theme: ${this.ActivePuzzle.Theme}` : 'Find the best move!');
            this.MobileTopStripBox.appendChild(TopRow);
            this.MobileTopStripBox.appendChild(Desc);
            this.MobileTopStripBox.onclick = () => this.OpenMobileSheet('Puzzle Info');

            const DockRow = document.createElement('div');
            DockRow.className = 'MobileDockRow';
            if (!this.InPuzzleRushMode) {
                DockRow.appendChild(MakeDockBtn('Hint', 'SecondaryButton', 'lightbulb', () => this.ShowPuzzleHint(), false, this.PuzzleSolved));
                DockRow.appendChild(MakeDockBtn('Next', 'PrimaryButton', 'chevron-right', () => {
                    if (this.InTailoredPuzzlesMode) {
                        const NextItem = this.TailoredQueue.shift() || null;
                        if (NextItem) {
                            this.LoadActivePuzzle(NextItem);
                        } else {
                            this.StartTailoredPuzzleSession(true);
                        }
                    } else {
                        this.StartPuzzleSession(false);
                    }
                }, false, false));
            }
            DockRow.appendChild(MakeDockBtn('Info', 'SecondaryButton', 'sliders', () => this.OpenMobileSheet('Puzzle Controls'), false, false));
            DockRow.appendChild(MakeFlipBtn());
            this.MobileBottomDockBox.appendChild(DockRow);
            this.RefreshIcons();
            return;
        }

        // 4. Live Game (Vs Bot / Multiplayer) Mobile Shell
        const St = this.State || {};
        const OppTitle = St.IsMultiplayer
            ? (this.OpponentName || 'Opponent')
            : `${GetBotName(St.BotElo || DefaultBotElo)} (${St.BotElo || DefaultBotElo})`;
        const TopRow = document.createElement('div');
        TopRow.className = 'MobileTopStripRow';
        const LeftGroup = document.createElement('div');
        LeftGroup.className = 'OpponentBannerLeft';
        if (!St.IsMultiplayer) {
            const BotRating = St.BotElo || DefaultBotElo;
            const Av = document.createElement('div');
            Av.className = 'MobileTopAvatar';
            Av.setAttribute('aria-label', OppTitle);
            if (typeof window !== 'undefined' && window.ValexBotAvatarAnimator && typeof window.ValexBotAvatarAnimator.Mount === 'function') {
                window.ValexBotAvatarAnimator.Mount(Av, BotRating, true);
            } else {
                const StaticImg = document.createElement('img');
                StaticImg.src = `Assets/Bots/${GetBotName(BotRating)}.svg`;
                StaticImg.alt = OppTitle;
                Av.appendChild(StaticImg);
            }
            LeftGroup.appendChild(Av);
        }
        const OppNameEl = document.createElement('span');
        OppNameEl.className = 'MobileTopStripTitle';
        OppNameEl.textContent = OppTitle;
        LeftGroup.appendChild(OppNameEl);
        TopRow.appendChild(LeftGroup);
        const TurnPill = document.createElement('span');
        TurnPill.className = St.GameOver ? 'Badge' : (this.IsLocalPlayerTurn() ? 'Badge BadgeYourTurn' : 'Badge');
        TurnPill.textContent = St.GameOver ? (St.Result || 'Game Over') : (this.IsLocalPlayerTurn() ? 'Your Turn' : 'Thinking...');
        TopRow.appendChild(TurnPill);
        this.MobileTopStripBox.appendChild(TopRow);
        if (this.BotSpeechText && !St.IsMultiplayer) {
            const SpeechEl = document.createElement('div');
            SpeechEl.className = 'MobileTopStripText';
            SpeechEl.textContent = this.BotSpeechText;
            this.MobileTopStripBox.appendChild(SpeechEl);
        }
        this.MobileTopStripBox.onclick = () => this.OpenMobileSheet('Match Details & Moves');

        // Compact single-line horizontal move ticker inside Bottom Dock
        const MovesArr = St.SanHistory || St.History || [];
        if (MovesArr.length > Zero) {
            const Ticker = document.createElement('div');
            Ticker.className = 'MobileMoveTicker';
            for (let MIdx = Zero; MIdx < MovesArr.length; MIdx += One) {
                const Chip = document.createElement('button');
                Chip.type = 'button';
                Chip.className = 'MobileMoveChip' + ((MIdx + One) === this.ViewedFrameIndex ? ' Active' : '');
                const MoveNum = Math.floor(MIdx / Two) + One;
                Chip.textContent = (MIdx % Two === Zero) ? `${MoveNum}.${MovesArr[MIdx]}` : MovesArr[MIdx];
                const TargetIdx = MIdx + One;
                Chip.addEventListener('click', () => this.SelectHistoryFrame(TargetIdx));
                Ticker.appendChild(Chip);
            }
            this.MobileBottomDockBox.appendChild(Ticker);
            Ticker.scrollLeft = Ticker.scrollWidth;
        }

        const DockRow = document.createElement('div');
        DockRow.className = 'MobileDockRow';
        if (St.GameOver) {
            const CanReview = !this.InPuzzleMode && St.Frames && St.Frames.length > One;
            if (CanReview) {
                DockRow.appendChild(MakeDockBtn('Review', 'PrimaryButton', 'sparkles', () => this.StartGameReview(), false, false));
            }
            if (St.IsMultiplayer) {
                DockRow.appendChild(MakeDockBtn('Rematch', 'SecondaryButton', 'repeat', () => this.HandleRematchClick(), false, false));
            }
            DockRow.appendChild(MakeDockBtn('New', 'SecondaryButton', 'refresh-cw', () => {
                const NewBtn = document.getElementById('NewGameButton');
                if (NewBtn) {
                    NewBtn.click();
                } else {
                    this.ShowPreGameSetup();
                }
            }, false, false));
        } else {
            DockRow.appendChild(MakeDockBtn('Undo', 'SecondaryButton', 'rotate-ccw', () => this.Undo(), false, Boolean(this.UndoButton && this.UndoButton.disabled)));
            DockRow.appendChild(MakeDockBtn('Draw', 'SecondaryButton', 'handshake', () => this.HandleAskForDraw(), false, Boolean(this.DrawButton && this.DrawButton.disabled)));
            DockRow.appendChild(MakeDockBtn('Resign', 'DangerButton', 'flag', () => this.HandleResign(), false, Boolean(this.ResignButton && this.ResignButton.disabled)));
            DockRow.appendChild(MakeDockBtn('Moves', 'SecondaryButton', 'list', () => this.OpenMobileSheet('Move List & Status'), false, false));
        }
        DockRow.appendChild(MakeFlipBtn());
        this.MobileBottomDockBox.appendChild(DockRow);
        this.RefreshIcons();
    }

    // Synchronizes the live eval bar, coach explanation card, spoken TTS narration, and best-move arrow.
    SyncReviewForViewedFrame() {
        // Exits if no completed Game Review report is active.
        if (!this.ActiveReviewReport) {
            return;
        }
        if (this.ReviewAutoTimerId) {
            clearTimeout(this.ReviewAutoTimerId);
            this.ReviewAutoTimerId = null;
        }
        this.UpdateEvalBarForFrame(this.ViewedFrameIndex);
        this.StopReviewLineReplay();
        this.ReviewAiAnswer = '';
        const MoveReview = this.ActiveReviewReport.MoveReviews[this.ViewedFrameIndex] || null;
        if (MoveReview && !MoveReview.AiCoachText) {
            this.RequestAiReviewExplanation(MoveReview);
        }
        this.RenderBoardReviewBar();
        this.RenderGameReviewPanel();
        if (MoveReview && MoveReview.BestMoveUci && MoveReview.BestMoveUci.length >= Four) {
            this.Board.SetReviewArrow(MoveReview.BestMoveUci.slice(Zero, Two), MoveReview.BestMoveUci.slice(Two, Four));
        } else {
            this.Board.SetReviewArrow(null, null);
        }

        // Automatically speaks the current move's plain-English coach explanation via Web Speech API.
        if (MoveReview && this.Feedback) {
            const SourceState = this.ReviewingGame || this.State;
            const BotElo = SourceState ? (SourceState.BotElo || DefaultBotElo) : DefaultBotElo;
            const SpokenText = MoveReview.AiCoachText || MoveReview.CoachText;
            const Spoken = this.Feedback.SpeakBotLine(SpokenText, BotElo, () => {
                if (this.ReviewAutoPlaying) {
                    this.ScheduleNextReviewAutoStep();
                }
            });
            if (!Spoken && this.ReviewAutoPlaying) {
                this.ReviewAutoTimerId = setTimeout(() => {
                    this.ReviewAutoTimerId = null;
                    this.ScheduleNextReviewAutoStep();
                }, ReviewAutoFallbackMs);
            }
        } else if (this.ReviewAutoPlaying) {
            this.ScheduleNextReviewAutoStep();
        }
    }

    // Updates the vertical live evaluation bar height, orientation, and score label.
    UpdateEvalBarForFrame(FrameIndex) {
        // Exits if the eval bar or active review evaluations are unavailable.
        if (!this.EvalBarBox || !this.EvalBarFill || !this.ActiveReviewReport) {
            return;
        }
        const Evals = this.ActiveReviewReport.FrameEvals || [];
        const FrameEval = Evals[FrameIndex] || null;
        if (!FrameEval) {
            return;
        }
        const WhitePct = this.ReviewEngine.ComputeEvalBarPercent(FrameEval.WhiteCp, FrameEval.WhiteMatePlies);
        const LabelText = this.ReviewEngine.FormatEvalLabel(FrameEval.WhiteCp, FrameEval.WhiteMatePlies);
        const IsFlipped = Boolean(this.Board && this.Board.Flipped);
        this.EvalBarBox.classList.toggle('EvalBarFlipped', IsFlipped);
        this.EvalBarBox.style.setProperty('--EvalWhitePct', `${WhitePct}%`);
        this.EvalBarFill.style.height = `${WhitePct}%`;

        // Places the score readout at White's end when White is ahead, or Black's end otherwise.
        const WhiteAhead = FrameEval.WhiteCp >= Zero;
        const LabelAtTop = IsFlipped ? WhiteAhead : !WhiteAhead;
        if (this.EvalBarTopLabel) {
            this.EvalBarTopLabel.textContent = LabelAtTop ? LabelText : '';
        }
        if (this.EvalBarBottomLabel) {
            this.EvalBarBottomLabel.textContent = LabelAtTop ? '' : LabelText;
        }
    }

    // Renders the Game Review progress bar, accuracy cards, coach commentary, and classification counts.
    RenderGameReviewPanel() {
        // Hides the panel when neither scanning nor displaying a completed report.
        if (!this.GameReviewBox) {
            return;
        }
        if (!this.ReviewScanning && !this.ActiveReviewReport) {
            this.GameReviewBox.classList.add('Hidden');
            this.GameReviewBox.innerHTML = '';
            return;
        }
        this.GameReviewBox.classList.remove('Hidden');
        this.GameReviewBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';

        // Builds the coach header showing the active bot coach and close/cancel action.
        const Header = document.createElement('div');
        Header.className = 'ReviewCoachHeader';
        const Identity = document.createElement('div');
        Identity.className = 'ReviewCoachIdentity';
        const BotIcon = document.createElement('i');
        BotIcon.setAttribute('data-lucide', 'bot');
        const TitleSpan = document.createElement('span');
        const SourceState = this.ReviewingGame || this.State;
        TitleSpan.textContent = this.ActiveReviewReport
            ? this.ActiveReviewReport.CoachName
            : this.ResolveReviewCoachName(SourceState);
        Identity.appendChild(BotIcon);
        Identity.appendChild(TitleSpan);
        Header.appendChild(Identity);
        if (this.ActiveReviewReport && !this.ReviewScanning) {
            const HeaderPlayBtn = document.createElement('button');
            HeaderPlayBtn.type = 'button';
            HeaderPlayBtn.className = 'HistoryButton';
            const HPlayIcon = document.createElement('i');
            HPlayIcon.setAttribute('data-lucide', this.ReviewAutoPlaying ? 'pause' : 'play');
            const HPlayLabel = document.createElement('span');
            HPlayLabel.textContent = this.ReviewAutoPlaying ? 'Pause' : 'Play';
            HeaderPlayBtn.appendChild(HPlayIcon);
            HeaderPlayBtn.appendChild(HPlayLabel);
            HeaderPlayBtn.addEventListener('click', () => this.ToggleReviewAutoPlay());
            Header.appendChild(HeaderPlayBtn);
        }
        Panel.appendChild(Header);

        // Displays a live Stockfish scan progress bar while analysis is running.
        if (this.ReviewScanning) {
            const Ratio = this.ReviewScanTotal > Zero
                ? Math.round((this.ReviewScanDone / this.ReviewScanTotal) * ReviewFullPercent)
                : Zero;
            const StatusText = document.createElement('div');
            StatusText.className = 'ReviewCoachText';
            StatusText.textContent = `Analyzing move ${this.ReviewScanDone} of ${this.ReviewScanTotal}...`;
            const Track = document.createElement('div');
            Track.className = 'ReviewProgressTrack';
            const Fill = document.createElement('div');
            Fill.className = 'ReviewProgressFill';
            Fill.style.width = `${Ratio}%`;
            Track.appendChild(Fill);
            const CancelBtn = document.createElement('button');
            CancelBtn.type = 'button';
            CancelBtn.className = 'SecondaryButton';
            CancelBtn.textContent = 'Cancel Review';
            CancelBtn.addEventListener('click', () => this.ClearGameReviewState());
            Panel.appendChild(StatusText);
            Panel.appendChild(Track);
            Panel.appendChild(CancelBtn);
            this.GameReviewBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        // Renders White and Black Accuracy % cards and the clickable Advantage Graph.
        const Report = this.ActiveReviewReport;
        const AccGrid = document.createElement('div');
        AccGrid.className = 'ReviewAccuracyGrid';
        AccGrid.appendChild(this.BuildAccuracyCard(Report.WhiteLabel || 'White Accuracy', `${Report.WhiteAccuracy}%`));
        AccGrid.appendChild(this.BuildAccuracyCard(Report.BlackLabel || 'Black Accuracy', `${Report.BlackAccuracy}%`));
        Panel.appendChild(AccGrid);
        Panel.appendChild(this.BuildEvalGraphElement(Report));

        // Renders the plain-English coach commentary bubble with eval swing, lines, and Retry Mistake.
        const MoveReview = Report.MoveReviews[this.ViewedFrameIndex] || null;
        const Bubble = document.createElement('div');
        Bubble.className = 'ReviewCoachBubble';
        if (this.RetryMistakeState) {
            const RetryTitle = document.createElement('strong');
            RetryTitle.textContent = 'Practice Key Moment';
            const RetryMsg = document.createElement('div');
            RetryMsg.className = 'ReviewCoachText';
            RetryMsg.textContent = this.RetryMistakeState.FeedbackText;
            const RetryBtns = document.createElement('div');
            RetryBtns.className = 'RetryMistakeRow';
            if (!this.RetryMistakeState.Solved) {
                const ShowBtn = document.createElement('button');
                ShowBtn.type = 'button';
                ShowBtn.className = 'SecondaryButton';
                ShowBtn.textContent = 'Show Answer';
                ShowBtn.addEventListener('click', () => {
                    const BestUci = this.RetryMistakeState.BestMoveUci;
                    if (BestUci && BestUci.length >= Four) {
                        this.Board.SetReviewArrow(BestUci.slice(Zero, Two), BestUci.slice(Two, Four));
                    }
                    const BestPlain = GameReviewEngine.DescribeSanMove(this.RetryMistakeState.BestMoveSan);
                    this.RetryMistakeState.FeedbackText = `Best move was ${BestPlain}. Play it on the board or exit retry.`;
                    this.RenderGameReviewPanel();
                });
                RetryBtns.appendChild(ShowBtn);
            }
            const ExitBtn = document.createElement('button');
            ExitBtn.type = 'button';
            ExitBtn.className = 'PrimaryButton';
            ExitBtn.textContent = this.RetryMistakeState.Solved ? 'Continue Review' : 'Exit Retry';
            ExitBtn.addEventListener('click', () => this.CancelRetryMistake());
            RetryBtns.appendChild(ExitBtn);
            Bubble.appendChild(RetryTitle);
            Bubble.appendChild(RetryMsg);
            Bubble.appendChild(RetryBtns);
        } else if (MoveReview) {
            const MoveRow = document.createElement('div');
            MoveRow.className = 'ReviewCoachMoveRow';
            const MoveLabel = document.createElement('strong');
            const ActorTag = MoveReview.HeaderLabel || (MoveReview.MoverIsWhite ? 'White' : 'Black');
            const PlainPlayed = MoveReview.PlayedPlain || GameReviewEngine.DescribeSanMove(MoveReview.PlayedSan);
            MoveLabel.textContent = `${ActorTag}: ${PlainPlayed}`;
            const Pill = document.createElement('span');
            Pill.className = `ReviewClassPill ReviewClass_${MoveReview.Classification.Key}`;
            Pill.textContent = `${MoveReview.Classification.Label} ${MoveReview.Classification.Symbol}`;
            MoveRow.appendChild(MoveLabel);
            MoveRow.appendChild(Pill);
            const MetaLine = document.createElement('div');
            MetaLine.className = 'ReviewMetaLine';
            const SwingBadge = document.createElement('span');
            SwingBadge.className = 'ReviewEvalSwing';
            SwingBadge.textContent = `Eval: ${MoveReview.EvalBeforeLabel} → ${MoveReview.EvalLabel}`;
            MetaLine.appendChild(SwingBadge);
            const AccBadge = document.createElement('span');
            AccBadge.textContent = `Move accuracy: ${MoveReview.Accuracy}%`;
            MetaLine.appendChild(AccBadge);
            const CoachBody = document.createElement('div');
            CoachBody.className = 'ReviewCoachText';
            this.AiCoach.RenderMarkdownInto(CoachBody, MoveReview.AiCoachText || MoveReview.CoachText);
            Bubble.appendChild(MoveRow);
            Bubble.appendChild(MetaLine);
            Bubble.appendChild(CoachBody);
            if (MoveReview.BestLineText) {
                const BestLine = document.createElement('div');
                BestLine.className = 'ReviewLineHint';
                BestLine.textContent = `Best line: ${MoveReview.BestLineText}`;
                Bubble.appendChild(BestLine);
            }
            if (MoveReview.RefutationLineText) {
                const RefLine = document.createElement('div');
                RefLine.className = 'ReviewLineHint';
                RefLine.textContent = `Threat / reply: ${MoveReview.RefutationLineText}`;
                Bubble.appendChild(RefLine);
            }

            // Adds interactive Show Me Why, Play Best Line, and Speak coaching controls.
            const ShowRow = document.createElement('div');
            ShowRow.className = 'RetryMistakeRow';
            if (MoveReview.RefutationPvMoves && MoveReview.RefutationPvMoves.length > Zero && MoveReview.AfterFen) {
                const WhyBtn = document.createElement('button');
                WhyBtn.type = 'button';
                WhyBtn.className = 'SecondaryButton';
                WhyBtn.textContent = 'Show Me Why';
                WhyBtn.addEventListener('click', () => this.PlayReviewLineOnBoard(MoveReview.AfterFen, MoveReview.RefutationPvMoves));
                ShowRow.appendChild(WhyBtn);
            }
            if (MoveReview.BestPvMoves && MoveReview.BestPvMoves.length > Zero && MoveReview.BeforeFen) {
                const BestBtn = document.createElement('button');
                BestBtn.type = 'button';
                BestBtn.className = 'SecondaryButton';
                BestBtn.textContent = 'Play Best Line';
                BestBtn.addEventListener('click', () => this.PlayReviewLineOnBoard(MoveReview.BeforeFen, MoveReview.BestPvMoves));
                ShowRow.appendChild(BestBtn);
            }
            const SpeakBtn = document.createElement('button');
            SpeakBtn.type = 'button';
            SpeakBtn.className = 'BotTtsButton';
            SpeakBtn.title = 'Read coach note aloud';
            const SpeakIcon = document.createElement('i');
            SpeakIcon.setAttribute('data-lucide', 'volume-2');
            SpeakBtn.appendChild(SpeakIcon);
            SpeakBtn.addEventListener('click', () => {
                this.Feedback.SpeakBotLine(MoveReview.AiCoachText || MoveReview.CoachText, DefaultBotElo);
            });
            ShowRow.appendChild(SpeakBtn);
            Bubble.appendChild(ShowRow);

            // Gates "Ask Coach Why?" behind explicit AI Coach opt-in and shows a Personal Data warning.
            const ReviewAiOptedIn = typeof ValexIsAiCoachOptedIn === 'function' ? ValexIsAiCoachOptedIn() : false;
            if (!ReviewAiOptedIn) {
                const OptBox = document.createElement('div');
                OptBox.className = 'PrivacyWarningNote';
                OptBox.textContent = 'AI Coach is off by default. Enabling sends chess positions and redacted free-text prompts to a third-party cloud AI provider (OpenRouter Inc., which may process outside the UK under UK GDPR transfer safeguards). Never enter personal data.';
                const RevAgeRow = document.createElement('label');
                RevAgeRow.className = 'SettingsBgActions';
                const RevAgeChk = document.createElement('input');
                RevAgeChk.type = 'checkbox';
                const RevAgeTxt = document.createElement('span');
                RevAgeTxt.className = 'SettingsBgStatus';
                RevAgeTxt.textContent = 'I confirm I am 13+ or have parent/guardian permission to enable the AI Coach.';
                RevAgeRow.appendChild(RevAgeChk);
                RevAgeRow.appendChild(RevAgeTxt);
                const EnableBtn = document.createElement('button');
                EnableBtn.type = 'button';
                EnableBtn.className = 'SecondaryButton';
                EnableBtn.textContent = 'Enable AI Coach';
                EnableBtn.disabled = true;
                RevAgeChk.addEventListener('change', () => {
                    EnableBtn.disabled = !RevAgeChk.checked;
                });
                EnableBtn.addEventListener('click', () => {
                    if (typeof ValexSetAiCoachOptIn === 'function') {
                        ValexSetAiCoachOptIn(true);
                    }
                    this.RenderGameReviewPanel();
                });
                Bubble.appendChild(OptBox);
                Bubble.appendChild(RevAgeRow);
                Bubble.appendChild(EnableBtn);
            } else {
                const AskRow = document.createElement('div');
                AskRow.className = 'ReviewAskRow';
                const AskInput = document.createElement('input');
                AskInput.type = 'text';
                AskInput.className = 'TextInput';
                AskInput.placeholder = 'Ask Coach why... (do not enter personal data)';
                const AskBtn = document.createElement('button');
                AskBtn.type = 'button';
                AskBtn.className = 'SecondaryButton';
                AskBtn.disabled = this.ReviewAiLoading;
                AskBtn.textContent = this.ReviewAiLoading ? '...' : 'Ask';
                const SubmitAsk = () => {
                    const Q = String(AskInput.value || '').trim();
                    if (Q) {
                        this.SubmitReviewAskWhy(MoveReview, Q);
                    }
                };
                AskBtn.addEventListener('click', SubmitAsk);
                AskInput.addEventListener('keydown', (Ev) => {
                    if (Ev.key === 'Enter') {
                        SubmitAsk();
                    }
                });
                AskRow.appendChild(AskInput);
                AskRow.appendChild(AskBtn);
                Bubble.appendChild(AskRow);
                const ReviewWarn = document.createElement('div');
                ReviewWarn.className = 'PrivacyWarningNote';
                ReviewWarn.textContent = 'Do not enter personal data (real names, emails, phone numbers, or passwords) into the coach.';
                Bubble.appendChild(ReviewWarn);
                const GuidanceFoot = document.createElement('div');
                GuidanceFoot.className = 'AiGuidanceNote';
                GuidanceFoot.textContent = Report.GuidanceDisclaimer || 'Automated coaching guidance only — may be inaccurate and is not professional advice or a definitive ruling.';
                Bubble.appendChild(GuidanceFoot);
            }
            if (this.ReviewAiAnswer) {
                const AnsBox = document.createElement('div');
                AnsBox.className = 'BotSpeechBubble';
                this.AiCoach.RenderMarkdownInto(AnsBox, this.ReviewAiAnswer);
                Bubble.appendChild(AnsBox);
                const RepAiRow = document.createElement('div');
                RepAiRow.className = 'SettingsBgActions';
                const RepAiBtn = document.createElement('a');
                RepAiBtn.className = 'SecondaryButton';
                const AiSubj = encodeURIComponent('Valex Chess AI Response Report');
                const AiBody = encodeURIComponent(
                    `Valex Chess AI Response Report\nTimestamp (UTC): ${new Date().toISOString()}\n`
                    + 'What felt wrong or unhelpful about the AI reply? (Please do not include personal data; if under 13, ask a parent or trusted adult before emailing.)\n'
                );
                RepAiBtn.href = `mailto:support@dletten.com?subject=${AiSubj}&body=${AiBody}`;
                RepAiBtn.textContent = 'Report AI Response';
                RepAiRow.appendChild(RepAiBtn);
                Bubble.appendChild(RepAiRow);
            }
            const CanRetry = MoveReview.MoverIsPlayer
                && Boolean(MoveReview.BestMoveUci)
                && (MoveReview.Classification.Key === 'inaccuracy'
                    || MoveReview.Classification.Key === 'mistake'
                    || MoveReview.Classification.Key === 'miss'
                    || MoveReview.Classification.Key === 'blunder');
            if (CanRetry) {
                const RetryRow = document.createElement('div');
                RetryRow.className = 'RetryMistakeRow';
                const RetryBtn = document.createElement('button');
                RetryBtn.type = 'button';
                RetryBtn.className = 'PrimaryButton';
                RetryBtn.textContent = 'Retry Mistake';
                RetryBtn.addEventListener('click', () => this.StartRetryMistake(MoveReview));
                RetryRow.appendChild(RetryBtn);
                Bubble.appendChild(RetryRow);
            }
        } else {
            const IntroBody = document.createElement('div');
            IntroBody.className = 'ReviewCoachText';
            IntroBody.textContent = 'Starting position. Step through moves with the arrows or click any move below for feedback.';
            Bubble.appendChild(IntroBody);
        }
        Panel.appendChild(Bubble);

        // Renders the compact move classification summary counts across the game.
        const SummaryKeys = ['brilliant', 'great', 'best', 'inaccuracy', 'mistake', 'miss', 'blunder'];
        const SummaryRow = document.createElement('div');
        SummaryRow.className = 'ReviewSummaryGrid';
        for (let Index = Zero; Index < SummaryKeys.length; Index += One) {
            const Key = SummaryKeys[Index];
            const Total = (Report.WhiteCounts[Key] || Zero) + (Report.BlackCounts[Key] || Zero);
            if (Total <= Zero) {
                continue;
            }
            const Meta = ReviewClassMeta[Key];
            const Chip = document.createElement('span');
            Chip.className = 'ReviewSummaryChip';
            const Dot = document.createElement('span');
            Dot.className = `MoveClassBadge ReviewClass_${Key}`;
            Dot.textContent = Meta.Symbol;
            const Text = document.createElement('span');
            Text.textContent = `${Meta.Short}: ${Total}`;
            Chip.appendChild(Dot);
            Chip.appendChild(Text);
            SummaryRow.appendChild(Chip);
        }
        if (SummaryRow.children.length > Zero) {
            Panel.appendChild(SummaryRow);
        }
        if (Report.FairPlaySummary) {
            const Fp = Report.FairPlaySummary;
            const FpCard = document.createElement('div');
            FpCard.className = 'FairPlayReportCard';
            const FpHead = document.createElement('div');
            FpHead.className = 'LessonCourseHeader';
            const FpTitle = document.createElement('strong');
            FpTitle.textContent = 'Fair Play Report';
            const FpBadge = document.createElement('span');
            FpBadge.className = `FairPlayPill FairPlay_${Fp.Tier}`;
            FpBadge.textContent = Fp.Label;
            FpHead.appendChild(FpTitle);
            FpHead.appendChild(FpBadge);
            FpCard.appendChild(FpHead);
            const FpMeta = document.createElement('div');
            FpMeta.className = 'LessonCourseMeta';
            FpMeta.textContent = `Engine Match: ${Fp.EngineMatchPct}% · Timing CV: ${Fp.TimingCv} · Tab Switches: ${Fp.TabSwitches} · Rating: ${Fp.RatingVoided ? 'Voided' : 'Counted'}`;
            FpCard.appendChild(FpMeta);
            Panel.appendChild(FpCard);
        }
        if (this.ReviewLessonNotice) {
            const LessonSyncBox = document.createElement('div');
            LessonSyncBox.className = 'LessonCoachCard';
            const SyncText = document.createElement('div');
            SyncText.className = 'ReviewCoachText';
            this.AiCoach.RenderMarkdownInto(SyncText, this.ReviewLessonNotice);
            LessonSyncBox.appendChild(SyncText);
            if (this.ReviewUpdatedLessonId) {
                const OpenBtn = document.createElement('button');
                OpenBtn.type = 'button';
                OpenBtn.className = 'PrimaryButton';
                OpenBtn.textContent = 'Open Updated Lesson';
                const TargetLessonId = this.ReviewUpdatedLessonId;
                OpenBtn.addEventListener('click', () => this.StartLessonWalkthrough(TargetLessonId));
                LessonSyncBox.appendChild(OpenBtn);
            }
            Panel.appendChild(LessonSyncBox);
        }
        this.GameReviewBox.appendChild(Panel);
        this.RefreshIcons();
    }

    // Builds an individual accuracy readout card for White or Black.
    BuildAccuracyCard(SideLabel, PercentText) {
        // Creates the card container with side title and bold accuracy percentage.
        const Card = document.createElement('div');
        Card.className = 'ReviewAccuracyCard';
        const Side = document.createElement('span');
        Side.className = 'ReviewAccuracySide';
        Side.textContent = SideLabel;
        const Value = document.createElement('span');
        Value.className = 'ReviewAccuracyValue';
        Value.textContent = PercentText;
        Card.appendChild(Side);
        Card.appendChild(Value);
        return Card;
    }

    // Formats a bracketed variant tag for non-standard chess variants.
    FormatVariantTag(VariantName) {
        // Maps variant codes to display labels, returning empty string for standard chess.
        const Key = VariantName === true ? 'chess960' : String(VariantName || 'standard');
        const Label = VariantLabelMap[Key];
        return Label ? ` [${Label}]` : '';
    }

    // Collects a live snapshot of player metrics for unified XP & Achievement evaluation.
    CollectGamifyMetrics() {
        // Aggregates games, streaks, puzzles, insights, and lesson progress into one metrics object.
        const AllGames = this.Store ? this.Store.LoadGames() : [];
        const StatsData = this.StatsView ? this.StatsView.ComputeStats(AllGames, null) : { Wins: Zero, GamesPlayed: Zero, GameStreak: Zero, StreakDays: Zero };
        const Insights = this.StatsView ? this.StatsView.LoadInsights() : { ReviewsCount: Zero };
        const SavedPuzzleStats = this.Puzzles && this.Puzzles.Stats ? this.Puzzles.Stats : null;
        const LessonProg = this.Lessons ? this.Lessons.LoadProgress() : { CompletedIds: [] };
        let Checkmates = Zero;
        for (let Index = Zero; Index < AllGames.length; Index += One) {
            const Rec = AllGames[Index];
            if (Rec && Rec.GameOver && !Rec.IsSandbox) {
                const Out = this.StatsView ? this.StatsView.ClassifyRecordOutcome(Rec) : '';
                if (Out === 'win' && String(Rec.Result || '').toLowerCase().includes('checkmate')) {
                    Checkmates += One;
                }
            }
        }
        const KingdomProg = typeof ComputeValexKingdomProgress === 'function'
            ? ComputeValexKingdomProgress(AllGames).Metrics
            : { VerdantDefeated: Zero, AzureDefeated: Zero, SunspireDefeated: Zero, CrimsonDefeated: Zero };
        return {
            Wins: StatsData.Wins || Zero,
            GamesPlayed: StatsData.GamesPlayed || Zero,
            Checkmates: Checkmates,
            GameStreak: StatsData.GameStreak || Zero,
            DailyStreak: StatsData.StreakDays || Zero,
            PuzzlesSolved: SavedPuzzleStats ? (SavedPuzzleStats.Solved || Zero) : Zero,
            BestRush: SavedPuzzleStats ? (SavedPuzzleStats.BestRushScore || Zero) : Zero,
            ReviewsCount: Insights.ReviewsCount || Zero,
            LessonsCompleted: (LessonProg.CompletedIds || []).length,
            VerdantDefeated: KingdomProg.VerdantDefeated || Zero,
            AzureDefeated: KingdomProg.AzureDefeated || Zero,
            SunspireDefeated: KingdomProg.SunspireDefeated || Zero,
            CrimsonDefeated: KingdomProg.CrimsonDefeated || Zero
        };
    }

    // Records a Pigment Alchemist customisation trigger and pops a toast if unlocked.
    TriggerCustomisationReward() {
        // Evaluates Pigment Alchemist achievement after theme/pigment edits.
        if (!this.Gamify) {
            return;
        }
        const Res = this.Gamify.RecordCustomisation(this.CollectGamifyMetrics());
        this.PresentGamifyResult(Res, 'Theme Customised');
    }

    // Displays a sleek live toast notification for Level Ups, Achievements, or XP awards.
    ShowGamifyToast(TitleText, SubText, IconName) {
        // Renders #GamifyToast at top-right and auto-hides after 3.5 seconds.
        if (!this.GamifyToastEl) {
            return;
        }
        if (this.GamifyToastTimerId) {
            clearTimeout(this.GamifyToastTimerId);
            this.GamifyToastTimerId = null;
        }
        this.GamifyToastEl.innerHTML = '';
        if (IconName === 'xp_flask') {
            const FlaskImg = document.createElement('img');
            FlaskImg.className = 'GamifyToastIcon';
            FlaskImg.src = 'Assets/Icons/XpFlask.svg';
            FlaskImg.alt = '';
            this.GamifyToastEl.appendChild(FlaskImg);
        } else {
            const Icon = document.createElement('i');
            Icon.setAttribute('data-lucide', IconName || 'sparkles');
            Icon.className = 'GamifyToastIcon';
            this.GamifyToastEl.appendChild(Icon);
        }
        const Body = document.createElement('div');
        Body.className = 'GamifyToastBody';
        const Title = document.createElement('div');
        Title.className = 'GamifyToastTitle';
        Title.textContent = TitleText;
        const Sub = document.createElement('div');
        Sub.className = 'GamifyToastSub';
        Sub.textContent = SubText;
        Body.appendChild(Title);
        Body.appendChild(Sub);
        this.GamifyToastEl.appendChild(Body);
        this.GamifyToastEl.classList.remove('Hidden');
        this.RefreshIcons();
        const ToastDurationMs = 3500;
        this.GamifyToastTimerId = setTimeout(() => {
            if (this.GamifyToastEl) {
                this.GamifyToastEl.classList.add('Hidden');
            }
        }, ToastDurationMs);
    }

    // Presents the highest-priority toast from a Gamification result (Trophy > Level Up > +XP).
    PresentGamifyResult(Res, ContextLabel) {
        // Shows Achievement Unlocked, Level Up, or +XP feedback cleanly.
        if (!Res) {
            return;
        }
        if (Array.isArray(Res.NewlyUnlocked) && Res.NewlyUnlocked.length > Zero) {
            const First = Res.NewlyUnlocked[Zero];
            this.ShowGamifyToast(`Trophy Unlocked: ${First.Name}`, `+${First.Xp} XP · Badge "${First.Badge}" earned`, First.Icon);
            return;
        }
        if (Res.LeveledUp && Res.NewLevel) {
            const Info = this.Gamify ? this.Gamify.GetLevelInfo() : { Rank: '' };
            this.ShowGamifyToast(`Level ${Res.NewLevel} Reached!`, `${Info.Rank} · +${Res.XpDelta} XP`, 'award');
            return;
        }
        if (Res.XpDelta > Zero) {
            this.ShowGamifyToast(`+${Res.XpDelta} Valex XP`, ContextLabel || 'Progress saved', 'xp_flask');
        }
    }

    // Opens the Personal Stats & Elo Dashboard view from the sidebar.
    OpenStatsDashboard() {
        // Closes mobile drawer, clears active views, and renders fresh stats + trophies from localStorage.
        this.CloseMobileSidebar();
        this.ClearGameReviewState();
        this.ShowPreGameSetup();
        if (this.BotSelectorBox) {
            this.BotSelectorBox.classList.add('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('AcademyWideLayout');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.remove('Hidden');
            const AllGames = this.Store.LoadGames();
            const SavedPuzzleStats = this.Puzzles && this.Puzzles.Stats ? this.Puzzles.Stats : null;
            const PuzzleStats = {
                Solved: SavedPuzzleStats ? SavedPuzzleStats.Solved : Zero,
                BestRush: SavedPuzzleStats ? SavedPuzzleStats.BestRushScore : Zero
            };
            const GamifyMetrics = this.CollectGamifyMetrics();
            if (this.Gamify) {
                this.Gamify.EvaluateAchievements(GamifyMetrics);
            }
            this.StatsView.Render(AllGames, PuzzleStats, this.Gamify, GamifyMetrics);
        }
        this.UpdateSidebarNavActive('stats');
        this.RefreshIcons();
    }

    // Resets Valex Elo and FIDE Elo back to their starting 100 baseline.
    HandleResetElo() {
        // Updates the Elo reset timestamp and refreshes the Stats panel.
        if (this.StatsView) {
            this.StatsView.ResetEloBaseline();
        }
        this.OpenStatsDashboard();
    }

    // Updates reactive bot dialogue based on the latest move's tactical events.
    UpdateBotReactiveSpeech(NewState) {
        // Exits outside bot matches or when the same move has already triggered a line.
        if (!this.GameStarted || !NewState || NewState.IsMultiplayer || NewState.IsSandbox || this.InPuzzleMode) {
            return;
        }
        const PlyCount = NewState.History ? NewState.History.length : Zero;
        if (PlyCount === Zero) {
            return;
        }
        const SpeechKey = `${PlyCount}|${NewState.GameOver ? One : Zero}|${NewState.LastMove || ''}`;
        if (SpeechKey === this.LastSpeechMoveKey) {
            return;
        }
        this.LastSpeechMoveKey = SpeechKey;
        const Elo = NewState.BotElo || DefaultBotElo;
        const SetBotExpression = (MoodName, IsTransient) => {
            if (typeof window !== 'undefined' && window.ValexBotAvatarAnimator && typeof window.ValexBotAvatarAnimator.SetMood === 'function') {
                window.ValexBotAvatarAnimator.SetMood(MoodName, Boolean(IsTransient));
            }
        };
        if (NewState.GameOver) {
            const Outcome = this.StatsView.ClassifyRecordOutcome(NewState);
            const Trigger = Outcome === 'win' ? 'PlayerWin' : (Outcome === 'draw' ? 'Draw' : 'BotWin');
            SetBotExpression(Outcome === 'win' ? 'defeated' : (Outcome === 'loss' ? 'smug' : 'idle'), false);
            this.BotSpeechText = PickBotDialogue(Elo, Trigger);
            this.Feedback.SpeakBotLine(this.BotSpeechText, Elo);
            return;
        }
        const BotJustMoved = NewState.Turn === NewState.PlayerColor;
        const LastSan = (NewState.SanHistory && NewState.SanHistory.length > Zero)
            ? NewState.SanHistory[NewState.SanHistory.length - One]
            : '';
        if (NewState.InCheck) {
            SetBotExpression(BotJustMoved ? 'smug' : 'sweating', true);
            this.BotSpeechText = PickBotDialogue(Elo, BotJustMoved ? 'BotCheck' : 'PlayerCheck');
            this.Feedback.SpeakBotLine(this.BotSpeechText, Elo);
        } else if (LastSan.includes('x')) {
            const HeavyCapture = LastSan.startsWith('Q') || LastSan.startsWith('R');
            SetBotExpression(BotJustMoved ? (HeavyCapture ? 'smug' : 'happy') : (HeavyCapture ? 'sweating' : 'shocked'), true);
            this.BotSpeechText = PickBotDialogue(Elo, BotJustMoved ? 'BotCapture' : 'PlayerCapture');
            this.Feedback.SpeakBotLine(this.BotSpeechText, Elo);
        } else {
            SetBotExpression(BotJustMoved ? 'idle' : 'thinking', false);
        }
    }

    // Builds the clickable SVG Advantage Graph showing White/Black Win% across every ply.
    BuildEvalGraphElement(Report) {
        // Computes SVG polygon points from FrameEvals Win% and binds click-to-jump navigation.
        const Wrap = document.createElement('div');
        Wrap.className = 'ReviewEvalGraphWrap';
        const Evals = Report.FrameEvals || [];
        const Count = Evals.length;
        if (Count <= One) {
            return Wrap;
        }
        const Svg = document.createElementNS(SvgNamespace, 'svg');
        Svg.setAttribute('class', 'ReviewEvalGraphSvg');
        Svg.setAttribute('viewBox', `${Zero} ${Zero} ${EvalGraphViewW} ${EvalGraphViewH}`);
        Svg.setAttribute('preserveAspectRatio', 'none');
        const Points = [];
        for (let Index = Zero; Index < Count; Index += One) {
            const X = (Index / (Count - One)) * EvalGraphViewW;
            const WinPct = Evals[Index] ? Evals[Index].WinPercent : EvalGraphMidY;
            const Y = EvalGraphViewH - WinPct;
            Points.push(`${X},${Y}`);
        }
        const Area = document.createElementNS(SvgNamespace, 'polygon');
        Area.setAttribute('fill', 'rgb(241, 245, 249)');
        Area.setAttribute('points', `${Zero},${EvalGraphViewH} ${Points.join(' ')} ${EvalGraphViewW},${EvalGraphViewH}`);
        Svg.appendChild(Area);
        const Mid = document.createElementNS(SvgNamespace, 'line');
        Mid.setAttribute('x1', String(Zero));
        Mid.setAttribute('y1', String(EvalGraphMidY));
        Mid.setAttribute('x2', String(EvalGraphViewW));
        Mid.setAttribute('y2', String(EvalGraphMidY));
        Mid.setAttribute('stroke', 'rgba(155, 165, 159, 0.45)');
        Mid.setAttribute('stroke-width', String(One));
        Svg.appendChild(Mid);
        const CursorX = (Math.min(this.ViewedFrameIndex, Count - One) / (Count - One)) * EvalGraphViewW;
        const Marker = document.createElementNS(SvgNamespace, 'line');
        Marker.setAttribute('x1', String(CursorX));
        Marker.setAttribute('y1', String(Zero));
        Marker.setAttribute('x2', String(CursorX));
        Marker.setAttribute('y2', String(EvalGraphViewH));
        Marker.setAttribute('stroke', 'rgb(5, 155, 250)');
        Marker.setAttribute('stroke-width', String(EvalGraphDotR));
        Svg.appendChild(Marker);
        Wrap.appendChild(Svg);
        Wrap.addEventListener('click', (Event) => {
            const Rect = Wrap.getBoundingClientRect();
            if (!Rect.width) {
                return;
            }
            const Ratio = Math.max(Zero, Math.min(One, (Event.clientX - Rect.left) / Rect.width));
            const TargetIndex = Math.round(Ratio * (Count - One));
            this.SelectHistoryFrame(TargetIndex);
        });
        return Wrap;
    }

    // Launches interactive Retry Mistake mode on the position right before a player blunder.
    StartRetryMistake(MoveReview) {
        // Loads the pre-mistake FEN onto a scratch board and unlocks interactive play.
        const SourceState = this.ReviewingGame || this.State;
        const PreIndex = MoveReview.FrameIndex - One;
        if (!SourceState || !SourceState.Frames || PreIndex < Zero) {
            return;
        }
        const PreFrame = SourceState.Frames[PreIndex];
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(PreFrame.Fen)) {
            return;
        }
        const LegalMoves = Scratch.GenerateLegalMoves(Scratch.WhiteTurn);
        this.RetryMistakeState = {
            FrameIndex: MoveReview.FrameIndex,
            BeforeFen: PreFrame.Fen,
            BestMoveUci: MoveReview.BestMoveUci,
            BestMoveSan: MoveReview.BestMoveSan,
            LegalMoves: LegalMoves,
            SelectedSquare: null,
            Solved: false,
            FeedbackText: `You played ${MoveReview.PlayedSan} (${MoveReview.Classification.Label}). Find a better move on the board!`
        };
        this.Board.SetReviewArrow(null, null);
        this.Board.ApplyState({
            Fen: PreFrame.Fen,
            LegalMoves: LegalMoves,
            LastMove: PreFrame.LastMove || null,
            CheckedKingSquare: PreFrame.CheckedKingSquare || null,
            CheckmatedKingSquare: null,
            EnPassantSquare: null,
            VisibleSquares: null
        }, true);
        this.RenderGameReviewPanel();
    }

    // Exits Retry Mistake mode and returns to normal Game Review navigation.
    CancelRetryMistake() {
        // Restores the reviewed frame and clears interactive retry state.
        const ReturnFrame = this.RetryMistakeState ? this.RetryMistakeState.FrameIndex : this.ViewedFrameIndex;
        this.RetryMistakeState = null;
        this.SelectHistoryFrame(ReturnFrame);
    }

    // Handles square clicks while practicing a blunder in Retry Mistake mode.
    HandleRetryMistakeClick(SquareName) {
        // Selects a piece or attempts a retry move on the second click.
        const Retry = this.RetryMistakeState;
        if (!Retry || Retry.Solved) {
            return;
        }
        if (Retry.SelectedSquare === null) {
            const HasMove = Retry.LegalMoves.some((Item) => Item.slice(Zero, Two) === SquareName);
            if (HasMove) {
                Retry.SelectedSquare = SquareName;
                this.Board.LegalMoves = Retry.LegalMoves;
                this.Board.UpdateSelectionInPlace(SquareName);
            }
            return;
        }
        if (Retry.SelectedSquare === SquareName) {
            Retry.SelectedSquare = null;
            this.Board.UpdateSelectionInPlace(null);
            return;
        }
        const FromSq = Retry.SelectedSquare;
        Retry.SelectedSquare = null;
        this.AttemptRetryMistakeMove(FromSq, SquareName);
    }

    // Checks whether the user's attempted retry move matches Stockfish's best move.
    AttemptRetryMistakeMove(FromSquare, ToSquare) {
        // Validates move legality and compares against the recommended best move.
        const Retry = this.RetryMistakeState;
        if (!Retry || Retry.Solved) {
            return;
        }
        let Candidate = FromSquare + ToSquare;
        if (!Retry.LegalMoves.includes(Candidate) && Retry.LegalMoves.includes(`${Candidate}q`)) {
            Candidate = `${Candidate}q`;
        }
        if (!Retry.LegalMoves.includes(Candidate)) {
            this.Board.UpdateSelectionInPlace(null);
            return;
        }
        const PlayedSan = this.ReviewEngine.UciToSan(Retry.BeforeFen, Candidate);
        if (Candidate === Retry.BestMoveUci) {
            const Scratch = new ChessGame();
            Scratch.Initialize();
            Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
            Scratch.LoadFen(Retry.BeforeFen);
            Scratch.PlayerMove(Candidate);
            Retry.Solved = true;
            Retry.FeedbackText = `Nailed it! ${PlayedSan} is the winning improvement!`;
            this.Feedback.PlayVictory();
            this.Board.SetReviewArrow(Candidate.slice(Zero, Two), Candidate.slice(Two, Four));
            this.Board.ApplyState(Scratch.GetState(), false);
            this.RenderGameReviewPanel();
            return;
        }
        this.Board.TriggerBoardShake();
        this.Feedback.PlayIllegal();
        Retry.FeedbackText = `Not quite — ${PlayedSan} isn't the top move here. Try again or click Show Answer!`;
        this.Board.ApplySelection(null);
        this.Board.Render(Retry.LegalMoves, null);
        this.RenderGameReviewPanel();
    }

    // Opens the Multi-Line Self-Analysis Board (Stockfish MultiPV = 3) with live Eval Bar.
    StartAnalysisBoard(InitialFen) {
        // Blocks Analysis Board when another tab holds an active Multiplayer or Tournament match lock.
        if (this.FairPlay && this.FairPlay.IsLockedByOtherTab()) {
            this.Status.SetMessage('Fair Play Lock: Analysis Board is locked while a live Multiplayer/Tournament match is open in another tab.');
            this.Status.Render(this.State);
            return;
        }
        // Launches a free-play board with live 3-line engine analysis.
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.ToolsMode = 'analysis';
        this.AnalysisLines = [];
        this.SandboxTool = 'move';
        this.SandboxPiece = '';
        this.ConfigureMatchClock(Zero, Zero);
        this.ActivateMatchSession(DefaultBotElo, '', One, 'w', false, true, 'standard', InitialFen || '');
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.ToolsBox) {
            this.ToolsBox.classList.remove('Hidden');
        }
        if (this.EvalBarBox) {
            this.EvalBarBox.classList.remove('Hidden');
        }
        this.Status.SetRoomCode('');
        this.Status.SetMessage('Analysis Board — drag pieces freely to explore the top 3 lines.');
        this.UpdateSidebarNavActive('analysis');
        this.ApplyState(this.Game.GetState());
    }

    // Queries Stockfish MultiPV=3 for FenString and updates the Analysis Board lines and Eval Bar.
    RunLiveAnalysisPass(FenString) {
        // Debounces stale searches via AnalysisRunId and renders top 3 SAN lines.
        this.AnalysisRunId += One;
        const RunId = this.AnalysisRunId;
        this.AnalysisLines = [];
        this.RenderToolsPanel();
        const WhiteToMove = this.ReviewEngine.IsWhiteTurnFromFen(FenString);
        this.Bot.AnalyzeMultiPvAsync(FenString, (RawLines) => {
            if (RunId !== this.AnalysisRunId || this.ToolsMode !== 'analysis') {
                return;
            }
            const Sign = WhiteToMove ? One : -One;
            this.AnalysisLines = (RawLines || []).map((Item) => {
                const WhiteCp = (Item.ScoreCp || Zero) * Sign;
                const WhiteMate = (Item.MatePlies !== null && Item.MatePlies !== undefined)
                    ? Item.MatePlies * Sign
                    : null;
                return {
                    Rank: Item.Rank,
                    WhiteCp: WhiteCp,
                    WhiteMate: WhiteMate,
                    EvalLabel: this.ReviewEngine.FormatEvalLabel(WhiteCp, WhiteMate),
                    FirstMoveUci: (Item.PvMoves && Item.PvMoves.length > Zero) ? Item.PvMoves[Zero] : '',
                    SanLine: this.ReviewEngine.PvToSanLine(FenString, Item.PvMoves, AnalysisPvPlies)
                };
            });
            if (this.AnalysisLines.length > Zero) {
                const Top = this.AnalysisLines[Zero];
                if (this.EvalBarBox) {
                    this.EvalBarBox.classList.toggle('Hidden', this.AnalysisShowEvalBar === false);
                }
                if (this.AnalysisShowEvalBar !== false) {
                    this.UpdateLiveEvalBarValues(Top.WhiteCp, Top.WhiteMate);
                }
                if (this.AnalysisShowArrows !== false && Top.FirstMoveUci && Top.FirstMoveUci.length >= Four) {
                    this.Board.SetReviewArrow(Top.FirstMoveUci.slice(Zero, Two), Top.FirstMoveUci.slice(Two, Four));
                } else {
                    this.Board.SetReviewArrow(null, null);
                }
            }
            this.RenderToolsPanel();
        });
    }

    // Updates the live Eval Bar directly from a White-perspective centipawn and mate evaluation.
    UpdateLiveEvalBarValues(WhiteCp, WhiteMatePlies) {
        // Syncs fill height, board orientation, and top/bottom numeric score readouts.
        if (!this.EvalBarBox || !this.EvalBarFill) {
            return;
        }
        const WhitePct = this.ReviewEngine.ComputeEvalBarPercent(WhiteCp, WhiteMatePlies);
        const LabelText = this.ReviewEngine.FormatEvalLabel(WhiteCp, WhiteMatePlies);
        const IsFlipped = Boolean(this.Board && this.Board.Flipped);
        this.EvalBarBox.classList.toggle('EvalBarFlipped', IsFlipped);
        this.EvalBarBox.style.setProperty('--EvalWhitePct', `${WhitePct}%`);
        this.EvalBarFill.style.height = `${WhitePct}%`;
        const WhiteAhead = WhiteCp >= Zero;
        const LabelAtTop = IsFlipped ? WhiteAhead : !WhiteAhead;
        if (this.EvalBarTopLabel) {
            this.EvalBarTopLabel.textContent = LabelAtTop ? LabelText : '';
        }
        if (this.EvalBarBottomLabel) {
            this.EvalBarBottomLabel.textContent = LabelAtTop ? '' : LabelText;
        }
    }

    // Opens the interactive Opening Explorer with master W/D/L bars and clickable book continuations.
    StartOpeningExplorer() {
        // Blocks Opening Explorer when another tab holds an active Multiplayer or Tournament match lock.
        if (this.FairPlay && this.FairPlay.IsLockedByOtherTab()) {
            this.Status.SetMessage('Fair Play Lock: Opening Explorer is locked while a live Multiplayer/Tournament match is open in another tab.');
            this.Status.Render(this.State);
            return;
        }
        // Launches a free-play board synced with OpeningExplorerEngine.
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.ToolsMode = 'explorer';
        this.SandboxTool = 'move';
        this.SandboxPiece = '';
        this.ConfigureMatchClock(Zero, Zero);
        this.ActivateMatchSession(DefaultBotElo, '', One, 'w', false, true, 'standard', '');
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.ToolsBox) {
            this.ToolsBox.classList.remove('Hidden');
        }
        this.Status.SetRoomCode('');
        this.Status.SetMessage('Opening Explorer — click book moves or play on the board to explore theory.');
        this.UpdateSidebarNavActive('explorer');
        this.ApplyState(this.Game.GetState());
    }

    // Launches a curated Endgame or Checkmate Drill against Stockfish.
    StartEndgameDrills(DrillIndex) {
        // Loads the selected EndgameDrillBank position as a live match against Stockfish.
        const SafeIndex = Math.max(Zero, Math.min(EndgameDrillBank.length - One, Number(DrillIndex) || Zero));
        const Drill = EndgameDrillBank[SafeIndex];
        this.ActiveDrillIndex = SafeIndex;
        this.ClearPublicGuestTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.ToolsMode = 'drill';
        this.BotSpeechText = PickBotDialogue(Drill.BotElo, 'GameStart');
        this.LastSpeechMoveKey = '';
        this.ConfigureMatchClock(Zero, Zero);
        this.ActivateMatchSession(Drill.BotElo, '', One, Drill.PlayerColor, false, false, 'standard', Drill.Fen);
        if (this.ToolsBox) {
            this.ToolsBox.classList.remove('Hidden');
        }
        this.Status.SetRoomCode('');
        this.Status.SetMessage(`Endgame Drill: ${Drill.Title}`);
        this.UpdateSidebarNavActive('drills');
        this.ApplyState(this.Game.GetState());
    }

    // Renders the active Tools panel (Multi-Line Analysis Board, Opening Explorer, or Endgame Drills).
    RenderToolsPanel() {
        // Exits if ToolsPanel is not mounted or no tool mode is active.
        if (!this.ToolsBox || !this.ToolsMode) {
            return;
        }
        this.ToolsBox.classList.remove('Hidden');
        this.ToolsBox.innerHTML = '';
        this.SyncMobileBoardShell();
        const Panel = document.createElement('div');
        Panel.className = 'Panel';

        // Renders the Multi-Line Stockfish Analysis Board panel.
        if (this.ToolsMode === 'analysis') {
            const Title = document.createElement('h3');
            const Icon = document.createElement('i');
            Icon.setAttribute('data-lucide', 'microscope');
            const Label = document.createElement('span');
            Label.textContent = 'Analysis Board (MultiPV 3)';
            Title.appendChild(Icon);
            Title.appendChild(Label);
            Panel.appendChild(Title);
            const List = document.createElement('div');
            List.className = 'AnalysisLineList';
            if (this.AnalysisLines.length === Zero) {
                const Wait = document.createElement('div');
                Wait.className = 'ReviewCoachText';
                Wait.textContent = 'Calculating top 3 engine lines...';
                List.appendChild(Wait);
            } else {
                for (let Index = Zero; Index < this.AnalysisLines.length; Index += One) {
                    const Entry = this.AnalysisLines[Index];
                    const Btn = document.createElement('button');
                    Btn.type = 'button';
                    Btn.className = 'AnalysisLineCard';
                    const EvalBadge = document.createElement('span');
                    EvalBadge.className = 'ReviewEvalSwing';
                    EvalBadge.textContent = Entry.EvalLabel;
                    const MovesSpan = document.createElement('span');
                    MovesSpan.className = 'AnalysisLineMoves';
                    MovesSpan.textContent = Entry.SanLine || Entry.FirstMoveUci;
                    Btn.appendChild(EvalBadge);
                    Btn.appendChild(MovesSpan);
                    Btn.addEventListener('click', () => {
                        if (Entry.FirstMoveUci && this.Game.PlayerMove(Entry.FirstMoveUci)) {
                            this.ApplyState(this.Game.GetState());
                        }
                    });
                    List.appendChild(Btn);
                }
            }
            Panel.appendChild(List);
            const Controls = document.createElement('div');
            Controls.className = 'Controls';
            const ArrowsOn = this.AnalysisShowArrows !== false;
            const ArrowToggleBtn = document.createElement('button');
            ArrowToggleBtn.type = 'button';
            ArrowToggleBtn.className = ArrowsOn ? 'PrimaryButton' : 'SecondaryButton';
            ArrowToggleBtn.textContent = ArrowsOn ? 'Arrows: On' : 'Arrows: Off';
            ArrowToggleBtn.addEventListener('click', () => {
                this.AnalysisShowArrows = !ArrowsOn;
                if (!this.AnalysisShowArrows) {
                    this.Board.SetReviewArrow(null, null);
                } else if (this.AnalysisLines.length > Zero && this.AnalysisLines[Zero].FirstMoveUci && this.AnalysisLines[Zero].FirstMoveUci.length >= Four) {
                    const BestUci = this.AnalysisLines[Zero].FirstMoveUci;
                    this.Board.SetReviewArrow(BestUci.slice(Zero, Two), BestUci.slice(Two, Four));
                }
                this.RenderToolsPanel();
            });
            const EvalOn = this.AnalysisShowEvalBar !== false;
            const EvalToggleBtn = document.createElement('button');
            EvalToggleBtn.type = 'button';
            EvalToggleBtn.className = EvalOn ? 'PrimaryButton' : 'SecondaryButton';
            EvalToggleBtn.textContent = EvalOn ? 'Eval Bar: On' : 'Eval Bar: Off';
            EvalToggleBtn.addEventListener('click', () => {
                this.AnalysisShowEvalBar = !EvalOn;
                if (this.EvalBarBox) {
                    this.EvalBarBox.classList.toggle('Hidden', !this.AnalysisShowEvalBar);
                }
                if (this.AnalysisShowEvalBar && this.AnalysisLines.length > Zero) {
                    const Top = this.AnalysisLines[Zero];
                    this.UpdateLiveEvalBarValues(Top.WhiteCp, Top.WhiteMate);
                }
                this.RenderToolsPanel();
            });
            const ResetBtn = document.createElement('button');
            ResetBtn.type = 'button';
            ResetBtn.className = 'SecondaryButton';
            ResetBtn.textContent = 'Reset Board';
            ResetBtn.addEventListener('click', () => this.StartAnalysisBoard(''));
            Controls.appendChild(ArrowToggleBtn);
            Controls.appendChild(EvalToggleBtn);
            Controls.appendChild(ResetBtn);
            Panel.appendChild(Controls);
            this.ToolsBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        // Renders the interactive Opening Explorer panel with search, variations, and master W/D/L bars.
        if (this.ToolsMode === 'explorer') {
            const SanHist = (this.State && this.State.SanHistory) || [];
            const Title = document.createElement('h3');
            const Icon = document.createElement('i');
            Icon.setAttribute('data-lucide', 'book-open');
            const Label = document.createElement('span');
            const CurrentOpening = this.Openings.DetectOpening(SanHist, (this.State && this.State.Fen) || '');
            Label.textContent = CurrentOpening || `Opening Explorer (${this.Openings.GetOpeningCount()} openings)`;
            Title.appendChild(Icon);
            Title.appendChild(Label);
            Panel.appendChild(Title);

            // Search box for finding any opening or variation across all loaded ECO lines.
            const SearchWrap = document.createElement('div');
            SearchWrap.className = 'ReviewAskRow ExplorerSearchWrap';
            const SearchInput = document.createElement('input');
            SearchInput.type = 'text';
            SearchInput.className = 'TextInput';
            SearchInput.placeholder = 'Search openings & variations (e.g. Catalan, Najdorf, E06)...';
            SearchInput.value = this.ExplorerSearchQuery || '';
            const ClearSearchBtn = document.createElement('button');
            ClearSearchBtn.type = 'button';
            ClearSearchBtn.className = 'SecondaryButton';
            ClearSearchBtn.textContent = 'Clear';
            SearchWrap.appendChild(SearchInput);
            if (this.ExplorerSearchQuery) {
                SearchWrap.appendChild(ClearSearchBtn);
            }
            Panel.appendChild(SearchWrap);

            const List = document.createElement('div');
            List.className = 'AnalysisLineList ExplorerResultsList';

            const PlayOpeningMoves = (MovesStr) => {
                this.ExplorerSearchQuery = '';
                this.Game.Start(DefaultBotElo, '', One, 'w', false, true, 'standard', '');
                const Tokens = String(MovesStr || '').trim().split(/\s+/);
                for (let Step = Zero; Step < Tokens.length; Step += One) {
                    const Uci = this.Explorer.ResolveBookSanToUci(this.Game, Tokens[Step]);
                    if (!Uci || !this.Game.PlayerMove(Uci)) {
                        break;
                    }
                }
                this.ApplyState(this.Game.GetState());
            };

            const RenderExplorerList = () => {
                List.innerHTML = '';
                const Query = String(this.ExplorerSearchQuery || '').trim();
                if (Query.length > Zero) {
                    const Hits = this.Explorer.SearchOpenings(Query, 25);
                    if (Hits.length === Zero) {
                        const NoHit = document.createElement('div');
                        NoHit.className = 'ReviewCoachText';
                        NoHit.textContent = `No openings or variations matched "${Query}".`;
                        List.appendChild(NoHit);
                        return;
                    }
                    for (let Index = Zero; Index < Hits.length; Index += One) {
                        const Entry = Hits[Index];
                        const HitBtn = document.createElement('button');
                        HitBtn.type = 'button';
                        HitBtn.className = 'ExplorerMoveRow';
                        const Top = document.createElement('div');
                        Top.className = 'ExplorerMoveTop';
                        const Left = document.createElement('strong');
                        Left.textContent = Entry.Eco ? `${Entry.Eco} · ${Entry.Name}` : Entry.Name;
                        Top.appendChild(Left);
                        const MovesSub = document.createElement('div');
                        MovesSub.className = 'ExplorerMovesSub';
                        MovesSub.textContent = Entry.Moves;
                        HitBtn.appendChild(Top);
                        HitBtn.appendChild(MovesSub);
                        HitBtn.addEventListener('click', () => PlayOpeningMoves(Entry.Moves));
                        List.appendChild(HitBtn);
                    }
                    return;
                }

                // Does not list openings until the player makes at least one move on the board.
                if (SanHist.length === Zero) {
                    const PromptMsg = document.createElement('div');
                    PromptMsg.className = 'ReviewCoachText';
                    PromptMsg.textContent = 'Play a move on the board (or search above for any opening or variation) to explore continuations.';
                    List.appendChild(PromptMsg);
                    return;
                }

                const NextMoves = this.Explorer.GetContinuations(SanHist);
                if (NextMoves.length === Zero) {
                    // Finds up to 3 deeper variations (or sibling variations at max depth) in the same opening family.
                    const RawOpeningName = CurrentOpening.includes('·')
                        ? CurrentOpening.split('·')[One].trim()
                        : CurrentOpening;
                    const FamilyBase = RawOpeningName.split(':')[Zero].trim();
                    const FamilyHits = FamilyBase ? this.Explorer.SearchOpenings(FamilyBase, 25) : [];
                    let Related = FamilyHits
                        .filter((E) => E.Moves && E.Moves.split(/\s+/).length > SanHist.length)
                        .slice(Zero, Three);
                    let HeadingLabel = `3 Variations Beyond ${FamilyBase}:`;
                    if (Related.length === Zero && FamilyHits.length > Zero) {
                        Related = FamilyHits
                            .filter((E) => E.Name && E.Name.toLowerCase() !== RawOpeningName.toLowerCase())
                            .slice(Zero, Three);
                        HeadingLabel = `3 Related ${FamilyBase} Variations:`;
                    }
                    if (Related.length > Zero) {
                        const VarHeading = document.createElement('div');
                        VarHeading.className = 'SettingsBgStatus';
                        VarHeading.textContent = HeadingLabel;
                        List.appendChild(VarHeading);
                        for (let VIdx = Zero; VIdx < Related.length; VIdx += One) {
                            const VarEntry = Related[VIdx];
                            const VarBtn = document.createElement('button');
                            VarBtn.type = 'button';
                            VarBtn.className = 'ExplorerMoveRow';
                            const Top = document.createElement('div');
                            Top.className = 'ExplorerMoveTop';
                            const Left = document.createElement('strong');
                            Left.textContent = VarEntry.Eco ? `${VarEntry.Eco} · ${VarEntry.Name}` : VarEntry.Name;
                            Top.appendChild(Left);
                            const MovesSub = document.createElement('div');
                            MovesSub.className = 'ExplorerMovesSub';
                            MovesSub.textContent = VarEntry.Moves;
                            VarBtn.appendChild(Top);
                            VarBtn.appendChild(MovesSub);
                            VarBtn.addEventListener('click', () => PlayOpeningMoves(VarEntry.Moves));
                            List.appendChild(VarBtn);
                        }
                    } else {
                        const EndMsg = document.createElement('div');
                        EndMsg.className = 'ReviewCoachText';
                        EndMsg.textContent = 'End of book theory for this line — click Start Position or search above to explore another opening.';
                        List.appendChild(EndMsg);
                    }
                } else {
                    for (let Index = Zero; Index < NextMoves.length; Index += One) {
                        const Item = NextMoves[Index];
                        const RowBtn = document.createElement('button');
                        RowBtn.type = 'button';
                        RowBtn.className = 'ExplorerMoveRow';
                        const Top = document.createElement('div');
                        Top.className = 'ExplorerMoveTop';
                        const Left = document.createElement('strong');
                        Left.textContent = `${Item.San} — ${Item.OpeningName}`;
                        const Right = document.createElement('span');
                        Right.className = 'StatsOpeningMeta';
                        Right.textContent = `${Item.WhitePct}% / ${Item.DrawPct}% / ${Item.BlackPct}%`;
                        Top.appendChild(Left);
                        Top.appendChild(Right);
                        const Bar = document.createElement('div');
                        Bar.className = 'ExplorerWdlBar';
                        const WSeg = document.createElement('div');
                        WSeg.className = 'ExplorerWdlWhite';
                        WSeg.style.width = `${Item.WhitePct}%`;
                        const DSeg = document.createElement('div');
                        DSeg.className = 'ExplorerWdlDraw';
                        DSeg.style.width = `${Item.DrawPct}%`;
                        const BSeg = document.createElement('div');
                        BSeg.className = 'ExplorerWdlBlack';
                        BSeg.style.width = `${Item.BlackPct}%`;
                        Bar.appendChild(WSeg);
                        Bar.appendChild(DSeg);
                        Bar.appendChild(BSeg);
                        RowBtn.appendChild(Top);
                        RowBtn.appendChild(Bar);
                        RowBtn.addEventListener('click', () => {
                            const Uci = this.Explorer.ResolveBookSanToUci(this.Game, Item.San);
                            if (Uci && this.Game.PlayerMove(Uci)) {
                                this.ApplyState(this.Game.GetState());
                            }
                        });
                        List.appendChild(RowBtn);
                    }
                }
            };

            SearchInput.addEventListener('input', () => {
                this.ExplorerSearchQuery = SearchInput.value;
                RenderExplorerList();
            });
            ClearSearchBtn.addEventListener('click', () => {
                this.ExplorerSearchQuery = '';
                this.RenderToolsPanel();
            });
            RenderExplorerList();
            Panel.appendChild(List);
            const Controls = document.createElement('div');
            Controls.className = 'Controls';
            const ResetBtn = document.createElement('button');
            ResetBtn.type = 'button';
            ResetBtn.className = 'SecondaryButton';
            ResetBtn.textContent = 'Start Position';
            ResetBtn.addEventListener('click', () => {
                this.ExplorerSearchQuery = '';
                this.StartOpeningExplorer();
            });
            Controls.appendChild(ResetBtn);
            Panel.appendChild(Controls);
            this.ToolsBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        // Renders the Endgame & Checkmate Drills selector and objective panel.
        const Drill = EndgameDrillBank[this.ActiveDrillIndex] || EndgameDrillBank[Zero];
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'target');
        const Label = document.createElement('span');
        Label.textContent = `${Drill.Title} (${Drill.Category})`;
        Title.appendChild(Icon);
        Title.appendChild(Label);
        Panel.appendChild(Title);
        const GoalBox = document.createElement('div');
        GoalBox.className = 'PuzzleToDoBox';
        GoalBox.textContent = `Goal: ${Drill.Goal}`;
        Panel.appendChild(GoalBox);
        const SelectRow = document.createElement('div');
        SelectRow.className = 'SelectorRow';
        const SelectLabel = document.createElement('label');
        SelectLabel.textContent = 'Select Endgame Drill:';
        const Select = document.createElement('select');
        for (let Index = Zero; Index < EndgameDrillBank.length; Index += One) {
            const Entry = EndgameDrillBank[Index];
            const Opt = document.createElement('option');
            Opt.value = String(Index);
            Opt.textContent = `${Entry.Title} (${Entry.Category})`;
            if (Index === this.ActiveDrillIndex) {
                Opt.selected = true;
            }
            Select.appendChild(Opt);
        }
        Select.addEventListener('change', () => this.StartEndgameDrills(Number(Select.value)));
        SelectRow.appendChild(SelectLabel);
        SelectRow.appendChild(Select);
        Panel.appendChild(SelectRow);
        const ActionRow = document.createElement('div');
        ActionRow.className = 'Controls';
        const RetryBtn = document.createElement('button');
        RetryBtn.type = 'button';
        RetryBtn.className = 'SecondaryButton';
        RetryBtn.textContent = 'Retry Drill';
        RetryBtn.addEventListener('click', () => this.StartEndgameDrills(this.ActiveDrillIndex));
        const NextBtn = document.createElement('button');
        NextBtn.type = 'button';
        NextBtn.className = 'PrimaryButton';
        NextBtn.textContent = 'Next Drill';
        NextBtn.addEventListener('click', () => {
            const NextIdx = (this.ActiveDrillIndex + One) % EndgameDrillBank.length;
            this.StartEndgameDrills(NextIdx);
        });
        ActionRow.appendChild(RetryBtn);
        ActionRow.appendChild(NextBtn);
        Panel.appendChild(ActionRow);
        this.ToolsBox.appendChild(Panel);
        this.RefreshIcons();
    }

    // Reads an optional ?Tournament= invite code from the browser query string.
    GetTournamentFromUrl() {
        // Parses window.location.search for the Tournament parameter.
        if (typeof window === 'undefined' || !window.location || typeof URLSearchParams !== 'function') {
            return '';
        }
        const Params = new URLSearchParams(window.location.search || '');
        const Raw = Params.get('Tournament');
        return Raw ? this.Tournament.ExtractCode(Raw) : '';
    }

    // Opens the Host / Join Knockout Tournament view from the sidebar or an invite link.
    OpenTournamentPanel(PrefillCode) {
        // Closes mobile drawer, clears other pre-game panels, and shows TournamentPanel.
        this.CloseMobileSidebar();
        this.ClearGameReviewState();
        this.ShowPreGameSetup();
        if (PrefillCode) {
            this.TournamentPrefillCode = PrefillCode;
        }
        if (this.BotSelectorBox) {
            this.BotSelectorBox.classList.add('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('AcademyWideLayout');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        this.LessonPhase = '';
        this.ActiveLessonEntry = null;
        this.LessonDrillChecking = false;
        if (this.LessonsBox) {
            this.LessonsBox.classList.add('Hidden');
            this.LessonsBox.innerHTML = '';
        }
        if (this.TournamentBox) {
            this.TournamentBox.classList.remove('Hidden');
        }
        this.UpdateSidebarNavActive('tournament');
        this.RenderTournamentPanel();
    }

    // Handles tournament state updates: auto-launches assigned matches and updates live spectating.
    HandleTournamentUpdate(TState, LiveBoards) {
        // Exits if no tournament is active.
        if (!TState) {
            return;
        }

        // Auto-launches the local player's active knockout match when a new round begins.
        if (TState.Status === 'active') {
            const MyMatch = this.Tournament.GetMyActiveMatch();
            if (MyMatch && (!this.ActiveTournamentMatch || this.ActiveTournamentMatch.Id !== MyMatch.Id)) {
                this.LaunchTournamentMatch(MyMatch, TState);
            }
        }

        // Refreshes the spectated board if watching a live tournament match.
        const SpecId = this.Tournament.SpectatingMatchId;
        if (SpecId && LiveBoards && LiveBoards[SpecId] && !this.ActiveTournamentMatch) {
            const Snap = LiveBoards[SpecId];
            if (this.BoardColumnBox) {
                this.BoardColumnBox.classList.remove('Hidden');
            }
            if (this.WorkspaceLayout) {
                this.WorkspaceLayout.classList.remove('PreGameLayout');
            }
            this.Board.ApplyHistoricalFrame({
                Fen: Snap.Fen,
                LastMove: Snap.LastMove || null,
                CheckedKingSquare: null,
                CheckmatedKingSquare: null
            });
            this.StatusBox.classList.remove('Hidden');
            this.Status.SetMessage(`Spectating: ${Snap.WhiteName} vs ${Snap.BlackName} ${Snap.StatusText ? `— ${Snap.StatusText}` : ''}`);
            this.Status.Render({ Turn: 'w', GameOver: false, Result: '' });
        }
        this.RenderTournamentPanel();
    }

    // Connects White (host) and Black (guest) into their assigned knockout match room.
    LaunchTournamentMatch(Match, TState) {
        // Starts the deterministic multiplayer room for this bracket pairing.
        this.ActiveTournamentMatch = Match;
        this.Tournament.SpectatingMatchId = '';
        const AmWhite = Match.WhiteId === this.Tournament.PeerId;
        const MyName = this.Tournament.LocalName || (AmWhite ? Match.WhiteName : Match.BlackName);
        if (AmWhite) {
            this.Network.CreateRoom('w', MyName, TState.TimeSeconds, TState.IncrementSeconds, Match.RoomCode, '', TState.Variant);
        } else {
            setTimeout(() => {
                if (this.ActiveTournamentMatch && this.ActiveTournamentMatch.Id === Match.Id) {
                    this.Network.JoinRoom(Match.RoomCode, MyName);
                }
            }, PuzzleReplyDelayMs);
        }
    }

    // Broadcasts live moves for spectators and reports tournament match results on game over.
    SyncActiveTournamentMatchState(NewState) {
        // Exits unless playing an active tournament multiplayer game.
        if (!this.ActiveTournamentMatch || !NewState || !NewState.IsMultiplayer || !this.Tournament.State) {
            return;
        }
        const Match = this.ActiveTournamentMatch;
        this.Tournament.PublishLiveBoardSnapshot(
            Match.Id,
            NewState.Fen,
            NewState.LastMove,
            Match.WhiteName,
            Match.BlackName,
            NewState.GameOver ? NewState.Result : ''
        );
        if (NewState.GameOver) {
            const Lower = String(NewState.Result || '').toLowerCase();
            let WinnerId = Match.WhiteId;
            let WinnerName = Match.WhiteName;
            let LoserId = Match.BlackId;
            if (Lower.includes('black wins')) {
                WinnerId = Match.BlackId;
                WinnerName = Match.BlackName;
                LoserId = Match.WhiteId;
            }
            this.ActiveTournamentMatch = null;
            this.Tournament.ReportMatchResult(Match.Id, WinnerId, WinnerName, LoserId, NewState.Result);
        }
    }

    // Renders the Tournament setup, lobby, or live knockout bracket & spectate controls.
    RenderTournamentPanel() {
        // Exits if TournamentPanel is not mounted.
        if (!this.TournamentBox) {
            return;
        }
        const TState = this.Tournament.State;
        if (!TState && this.TournamentBox.classList.contains('Hidden')) {
            return;
        }
        this.TournamentBox.classList.remove('Hidden');
        this.TournamentBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'trophy');
        const TitleText = document.createElement('span');
        TitleText.textContent = TState ? `Tournament ${TState.Code}` : 'Host or Join Tournament';
        Title.appendChild(Icon);
        Title.appendChild(TitleText);
        Panel.appendChild(Title);

        // Renders the Tournament setup, lobby, or live knockout bracket & spectate controls.
        const Stack = document.createElement('div');
        Stack.className = 'TournamentStack';
        if (!TState) {
            const NameRow = document.createElement('div');
            NameRow.className = 'SelectorRow';
            const NameLabel = document.createElement('label');
            NameLabel.textContent = 'Your name:';
            const NameInput = document.createElement('input');
            NameInput.type = 'text';
            NameInput.className = 'TextInput';
            NameInput.placeholder = 'Enter your display name';
            NameInput.value = this.TournamentPlayerName;
            NameInput.addEventListener('input', () => {
                this.TournamentPlayerName = NameInput.value;
            });
            NameRow.appendChild(NameLabel);
            NameRow.appendChild(NameInput);
            Stack.appendChild(NameRow);

            // Lets the host choose whether to play in the bracket or spectate only.
            const RoleRow = document.createElement('div');
            RoleRow.className = 'SelectorRow';
            const RoleLabel = document.createElement('label');
            RoleLabel.textContent = 'Host mode:';
            const RoleSelect = document.createElement('select');
            const PlayOpt = document.createElement('option');
            PlayOpt.value = 'play';
            PlayOpt.textContent = 'Participate as Player';
            const SpecOpt = document.createElement('option');
            SpecOpt.value = 'spectate';
            SpecOpt.textContent = 'Spectate Only';
            if (this.TournamentHostParticipates) {
                PlayOpt.selected = true;
            } else {
                SpecOpt.selected = true;
            }
            RoleSelect.appendChild(PlayOpt);
            RoleSelect.appendChild(SpecOpt);
            RoleSelect.addEventListener('change', () => {
                this.TournamentHostParticipates = RoleSelect.value === 'play';
            });
            RoleRow.appendChild(RoleLabel);
            RoleRow.appendChild(RoleSelect);
            Stack.appendChild(RoleRow);

            // Adds a full-width Host Tournament button row.
            const HostRow = document.createElement('div');
            HostRow.className = 'Controls';
            const HostBtn = document.createElement('button');
            HostBtn.type = 'button';
            HostBtn.className = 'PrimaryButton';
            const HostIcon = document.createElement('i');
            HostIcon.setAttribute('data-lucide', 'plus-circle');
            const HostLabel = document.createElement('span');
            HostLabel.textContent = 'Host Tournament';
            HostBtn.appendChild(HostIcon);
            HostBtn.appendChild(HostLabel);
            HostBtn.addEventListener('click', async () => {
                const Raw = String(this.TournamentPlayerName || '').trim();
                if (!Raw) {
                    this.TournamentNotice = 'Enter your name first.';
                    this.RenderTournamentPanel();
                    return;
                }
                const Clean = this.AiCoach ? await this.AiCoach.SanitizeDisplayName(Raw) : Raw;
                this.TournamentPlayerName = Clean;
                this.TournamentNotice = '';
                this.Tournament.HostTournament(Clean, this.TournamentHostParticipates, Zero, Zero, 'standard');
            });
            HostRow.appendChild(HostBtn);
            Stack.appendChild(HostRow);

            // Adds the Join Tournament code input and button.
            const OrDiv = document.createElement('div');
            OrDiv.className = 'DividerLabel';
            OrDiv.textContent = '— or join an existing tournament —';
            Stack.appendChild(OrDiv);
            const JoinRow = document.createElement('div');
            JoinRow.className = 'InlineInputRow';
            const JoinInput = document.createElement('input');
            JoinInput.type = 'text';
            JoinInput.className = 'TextInput';
            JoinInput.placeholder = 'Code or invite link';
            JoinInput.value = this.TournamentPrefillCode;
            JoinInput.addEventListener('input', () => {
                this.TournamentPrefillCode = JoinInput.value;
            });
            const JoinBtn = document.createElement('button');
            JoinBtn.type = 'button';
            JoinBtn.className = 'SecondaryButton';
            JoinBtn.textContent = 'Join';
            JoinBtn.addEventListener('click', async () => {
                const Raw = String(this.TournamentPlayerName || '').trim();
                if (!Raw) {
                    this.TournamentNotice = 'Enter your name first.';
                    this.RenderTournamentPanel();
                    return;
                }
                const Clean = this.AiCoach ? await this.AiCoach.SanitizeDisplayName(Raw) : Raw;
                this.TournamentPlayerName = Clean;
                if (!this.Tournament.JoinTournament(JoinInput.value, Clean)) {
                    this.TournamentNotice = 'Invalid tournament code.';
                    this.RenderTournamentPanel();
                    return;
                }
                this.TournamentNotice = '';
            });
            JoinRow.appendChild(JoinInput);
            JoinRow.appendChild(JoinBtn);
            Stack.appendChild(JoinRow);
            const FpDisclose = this.BuildJustInTimeNotice(
                'multiplayer',
                'Privacy Notice (Multiplayer & Tournaments): Joining online play shares your sanitised display name, ephemeral room code, and chess moves via PeerJS Cloud & ntfy.sh for the live session only, plus local on-device Fair Play checks.'
            );
            if (FpDisclose) {
                Stack.appendChild(FpDisclose);
            }
            if (this.TournamentNotice) {
                const Note = document.createElement('div');
                Note.className = 'HistoryStatus';
                Note.textContent = this.TournamentNotice;
                Stack.appendChild(Note);
            }
            Panel.appendChild(Stack);
            this.TournamentBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        // Renders Champion banner if tournament has finished.
        if (TState.Status === 'finished' && TState.ChampionName) {
            const Champ = document.createElement('div');
            Champ.className = 'TournamentChampionBanner';
            const TrophyImg = document.createElement('img');
            TrophyImg.className = 'TournamentTrophyArt';
            TrophyImg.alt = 'Tournament Trophy';
            TrophyImg.src = 'Assets/Trophies/ChampionTrophy.svg';
            TrophyImg.addEventListener('error', () => {
                TrophyImg.style.display = 'none';
            });
            const ChampText = document.createElement('span');
            ChampText.textContent = `Champion: ${TState.ChampionName}!`;
            Champ.appendChild(TrophyImg);
            Champ.appendChild(ChampText);
            Stack.appendChild(Champ);
        }

        // Renders a Back to Bracket bar whenever actively spectating a live board.
        if (this.Tournament.SpectatingMatchId && !this.ActiveTournamentMatch) {
            const SpecBar = document.createElement('div');
            SpecBar.className = 'TournamentSpectateBar';
            const SpecTitle = document.createElement('div');
            SpecTitle.className = 'StatsSectionTitle';
            SpecTitle.textContent = 'Spectating Live Match';
            const BackRow = document.createElement('div');
            BackRow.className = 'Controls';
            const BackBtn = document.createElement('button');
            BackBtn.type = 'button';
            BackBtn.className = 'SecondaryButton';
            const BackIcon = document.createElement('i');
            BackIcon.setAttribute('data-lucide', 'arrow-left');
            const BackLabel = document.createElement('span');
            BackLabel.textContent = 'Back to Bracket';
            BackBtn.appendChild(BackIcon);
            BackBtn.appendChild(BackLabel);
            BackBtn.addEventListener('click', () => this.StopSpectatingMatch());
            BackRow.appendChild(BackBtn);
            SpecBar.appendChild(SpecTitle);
            SpecBar.appendChild(BackRow);
            Stack.appendChild(SpecBar);
        }

        // Renders Tournament Lobby with clean Invite Card, Players Box, and full-width controls.
        if (TState.Status === 'lobby' || TState.Status === 'connecting') {
            const CodeCard = document.createElement('div');
            CodeCard.className = 'TournamentCodeCard';
            const CodeHeader = document.createElement('div');
            CodeHeader.className = 'TournamentCodeHeader';
            const CodeText = document.createElement('span');
            CodeText.className = 'TournamentCodeValue';
            CodeText.textContent = TState.Code;
            const ModeBadge = document.createElement('span');
            ModeBadge.className = 'Badge';
            ModeBadge.textContent = this.Tournament.IsLocalSpectator() ? 'Host: Spectating' : 'Host: Playing';
            CodeHeader.appendChild(CodeText);
            if (this.Tournament.IsHost) {
                CodeHeader.appendChild(ModeBadge);
            }
            const CopyRow = document.createElement('div');
            CopyRow.className = 'Controls';
            const ShareUrl = this.Tournament.BuildShareLink(TState.Code);
            const CopyBtn = document.createElement('button');
            CopyBtn.type = 'button';
            CopyBtn.className = 'SecondaryButton';
            const CopyIcon = document.createElement('i');
            CopyIcon.setAttribute('data-lucide', 'copy');
            const CopyLabel = document.createElement('span');
            CopyLabel.textContent = 'Copy Invite Link';
            CopyBtn.appendChild(CopyIcon);
            CopyBtn.appendChild(CopyLabel);
            CopyBtn.addEventListener('click', () => {
                this.Selector.CopyTextToClipboard(ShareUrl, 'Invite link copied!');
                this.TournamentNotice = 'Tournament invite link copied!';
                this.RenderTournamentPanel();
            });
            CopyRow.appendChild(CopyBtn);
            CodeCard.appendChild(CodeHeader);
            CodeCard.appendChild(CopyRow);
            Stack.appendChild(CodeCard);

            // Displays the joined player roster and even-count readiness status.
            const Count = TState.Players.length;
            const ValidCount = this.Tournament.IsValidPlayerCount(Count);
            const RosterBox = document.createElement('div');
            RosterBox.className = 'StatsSectionBox';
            const RosterTitle = document.createElement('div');
            RosterTitle.className = 'StatsSectionTitle';
            RosterTitle.textContent = `Players Joined (${Count})`;
            const StatusLine = document.createElement('div');
            StatusLine.className = 'TournamentEmptyNote';
            StatusLine.textContent = TState.Status === 'connecting'
                ? 'Connecting to tournament host...'
                : (ValidCount
                    ? 'Ready to start! (Even count, 4+ players)'
                    : 'Need at least 4 players and an even count (4, 6, 8, 10...).');
            RosterBox.appendChild(RosterTitle);
            RosterBox.appendChild(StatusLine);
            if (Count > Zero) {
                const Roster = document.createElement('div');
                Roster.className = 'TournamentPlayerList';
                for (let Index = Zero; Index < TState.Players.length; Index += One) {
                    const Chip = document.createElement('span');
                    Chip.className = 'TournamentPlayerChip';
                    Chip.textContent = TState.Players[Index].Name;
                    Roster.appendChild(Chip);
                }
                RosterBox.appendChild(Roster);
            }
            Stack.appendChild(RosterBox);

            // Displays Start Tournament and Leave Tournament neatly side-by-side.
            const FooterRow = document.createElement('div');
            FooterRow.className = 'Controls';
            if (this.Tournament.IsHost) {
                const StartBtn = document.createElement('button');
                StartBtn.type = 'button';
                StartBtn.className = 'PrimaryButton';
                StartBtn.disabled = !ValidCount;
                const StartIcon = document.createElement('i');
                StartIcon.setAttribute('data-lucide', 'play');
                const StartLabel = document.createElement('span');
                StartLabel.textContent = 'Start';
                StartBtn.appendChild(StartIcon);
                StartBtn.appendChild(StartLabel);
                StartBtn.addEventListener('click', () => {
                    const Res = this.Tournament.StartTournament();
                    if (!Res.Ok) {
                        this.TournamentNotice = Res.Reason;
                        this.RenderTournamentPanel();
                    }
                });
                FooterRow.appendChild(StartBtn);
            }
            FooterRow.appendChild(this.BuildLeaveTournamentButton());
            Stack.appendChild(FooterRow);
        } else {
            // Renders every knockout round and match card with live Watch / Switch buttons.
            if (this.Tournament.IsLocalSpectator() && !this.Tournament.SpectatingMatchId) {
                const SpecHint = document.createElement('div');
                SpecHint.className = 'PuzzleToDoBox';
                SpecHint.textContent = 'Spectator Mode — click Watch Live on any active match below.';
                Stack.appendChild(SpecHint);
            }
            const Rounds = TState.Rounds || [];
            for (let RIdx = Zero; RIdx < Rounds.length; RIdx += One) {
                const Round = Rounds[RIdx];
                const RBox = document.createElement('div');
                RBox.className = 'TournamentRoundBox';
                const RTitle = document.createElement('div');
                RTitle.className = 'StatsSectionTitle';
                RTitle.textContent = `Round ${Round.Number}`;
                RBox.appendChild(RTitle);
                for (let MIdx = Zero; MIdx < Round.Matches.length; MIdx += One) {
                    const Match = Round.Matches[MIdx];
                    const MCard = document.createElement('div');
                    MCard.className = Match.Status === 'playing' ? 'TournamentMatchCard TournamentMatchActive' : 'TournamentMatchCard';
                    const MLabel = document.createElement('span');
                    const DisplayWhite = (typeof ValexIsPlayerBlocked === 'function' && ValexIsPlayerBlocked(Match.WhiteName)) ? 'Blocked Player' : Match.WhiteName;
                    const DisplayBlack = (typeof ValexIsPlayerBlocked === 'function' && ValexIsPlayerBlocked(Match.BlackName)) ? 'Blocked Player' : Match.BlackName;
                    MLabel.textContent = `${DisplayWhite} vs ${DisplayBlack} — ${Match.ResultText}`;
                    MCard.appendChild(MLabel);
                    if (Match.PlayerReport && Match.Status === 'playing') {
                        const RepPill = document.createElement('span');
                        RepPill.className = 'FairPlayPill FairPlay_flagged';
                        RepPill.textContent = `Reported: ${Match.PlayerReport.Reason}`;
                        MCard.appendChild(RepPill);
                        if (this.Tournament.IsHost) {
                            const ReportedId = Match.PlayerReport.ReportedName === Match.WhiteName ? Match.WhiteId : Match.BlackId;
                            const RepDqBtn = document.createElement('button');
                            RepDqBtn.type = 'button';
                            RepDqBtn.className = 'DangerButton';
                            RepDqBtn.textContent = `Disqualify ${Match.PlayerReport.ReportedName}`;
                            RepDqBtn.addEventListener('click', () => {
                                this.Tournament.HostDisqualifyPlayer(Match.Id, ReportedId);
                            });
                            MCard.appendChild(RepDqBtn);
                        }
                    }
                    if (Match.FairPlay && Match.Status === 'playing') {
                        const WorstTier = (Match.FairPlay.WhiteTier === 'flagged' || Match.FairPlay.BlackTier === 'flagged')
                            ? 'flagged'
                            : ((Match.FairPlay.WhiteTier === 'caution' || Match.FairPlay.BlackTier === 'caution') ? 'caution' : 'verified');
                        const FpTag = document.createElement('span');
                        FpTag.className = `FairPlayPill FairPlay_${WorstTier}`;
                        FpTag.textContent = WorstTier === 'flagged' ? 'Fair Play: Flagged' : (WorstTier === 'caution' ? 'Fair Play: Caution' : 'Fair Play: Verified');
                        MCard.appendChild(FpTag);
                        if (this.Tournament.IsHost && WorstTier !== 'verified') {
                            const SuspectId = Match.FairPlay.WhiteScore >= Match.FairPlay.BlackScore ? Match.WhiteId : Match.BlackId;
                            const SuspectName = SuspectId === Match.WhiteId ? Match.WhiteName : Match.BlackName;
                            const DqBtn = document.createElement('button');
                            DqBtn.type = 'button';
                            DqBtn.className = 'DangerButton';
                            DqBtn.textContent = `Disqualify ${SuspectName}`;
                            DqBtn.addEventListener('click', () => {
                                this.Tournament.HostDisqualifyPlayer(Match.Id, SuspectId);
                            });
                            MCard.appendChild(DqBtn);
                        }
                    }
                    if (Match.Status === 'playing' && !this.ActiveTournamentMatch) {
                        const IsWatching = this.Tournament.SpectatingMatchId === Match.Id;
                        const WatchBtn = document.createElement('button');
                        WatchBtn.type = 'button';
                        WatchBtn.className = IsWatching ? 'PrimaryButton' : 'HistoryButton';
                        WatchBtn.textContent = IsWatching ? 'Watching' : 'Watch Live';
                        WatchBtn.addEventListener('click', () => {
                            this.Tournament.SpectatingMatchId = Match.Id;
                            this.HandleTournamentUpdate(this.Tournament.State, this.Tournament.LiveBoards);
                        });
                        MCard.appendChild(WatchBtn);
                    }
                    RBox.appendChild(MCard);
                }
                Stack.appendChild(RBox);
            }
            const LeaveRow = document.createElement('div');
            LeaveRow.className = 'Controls';
            LeaveRow.appendChild(this.BuildLeaveTournamentButton());
            Stack.appendChild(LeaveRow);
        }

        if (this.TournamentNotice) {
            const Note = document.createElement('div');
            Note.className = 'HistoryStatus';
            Note.textContent = this.TournamentNotice;
            Stack.appendChild(Note);
        }
        Panel.appendChild(Stack);
        this.TournamentBox.appendChild(Panel);
        this.RefreshIcons();
    }

    // Stops spectating the current live match and returns to the Tournament Bracket view.
    StopSpectatingMatch() {
        // Clears SpectatingMatchId, hides the spectated board, and refreshes the bracket panel.
        this.Tournament.SpectatingMatchId = '';
        if (!this.ActiveTournamentMatch) {
            if (this.BoardColumnBox) {
                this.BoardColumnBox.classList.add('Hidden');
            }
            if (this.WorkspaceLayout) {
                this.WorkspaceLayout.classList.add('PreGameLayout');
            }
            if (this.StatusBox) {
                this.StatusBox.classList.add('Hidden');
            }
        }
        this.RenderTournamentPanel();
    }

    // Builds the Leave Tournament danger button used in both lobby and bracket views.
    BuildLeaveTournamentButton() {
        // Creates the button with icon and wires clean tournament teardown.
        const LeaveBtn = document.createElement('button');
        LeaveBtn.type = 'button';
        LeaveBtn.className = 'DangerButton';
        const LeaveIcon = document.createElement('i');
        LeaveIcon.setAttribute('data-lucide', 'log-out');
        const LeaveLabel = document.createElement('span');
        LeaveLabel.textContent = 'Leave';
        LeaveBtn.appendChild(LeaveIcon);
        LeaveBtn.appendChild(LeaveLabel);
        LeaveBtn.addEventListener('click', () => {
            this.ActiveTournamentMatch = null;
            this.Tournament.LeaveTournament();
            this.ShowPreGameSetup();
        });
        return LeaveBtn;
    }

    // Opens the Elo-based Lessons course roadmap with strict linear unlocking.
    OpenLessonsRoadmap() {
        // Clears active games/panels and renders all 4 Elo courses inside LessonsPanel.
        this.CloseMobileSidebar();
        this.ClearGameReviewState();
        this.ShowPreGameSetup();
        this.LessonPhase = 'roadmap';
        this.ActiveLessonEntry = null;
        this.AcademyTrackMode = this.AcademyTrackMode || 'lessons';
        this.TailoredInsightsExpanded = false;
        this.AiCreatorExpanded = false;
        this.TopicMasteryExpanded = false;
        this.ExpandedBandMap = null;
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('AcademyWideLayout');
        }
        if (this.BotSelectorBox) {
            this.BotSelectorBox.classList.add('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.add('AcademyWideLayout');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        if (this.TournamentBox && !this.Tournament.State) {
            this.TournamentBox.classList.add('Hidden');
        }
        if (this.LessonsBox) {
            this.LessonsBox.classList.remove('Hidden');
        }
        this.UpdateSidebarNavActive('lessons');
        this.RenderLessonsPanel();
        this.MaybeAutoGenerateCourseFromGames();
    }

    // Starts Phase 1 (Interactive Walkthrough) for an unlocked lesson by LessonId.
    StartLessonWalkthrough(LessonId) {
        // Verifies unlock status (including Elo/Test-Out band unlocks) and loads the lesson briefing.
        const CurrentElo = this.StatsView.ComputeStats(this.Store.LoadGames(), null).MergedElo;
        if (!this.Lessons.IsLessonUnlocked(LessonId, CurrentElo)) {
            return;
        }
        const Entry = this.Lessons.FindLessonEntry(LessonId);
        if (!Entry) {
            return;
        }
        this.ClearBotTimer();
        this.ClearPublicGuestTimer();
        this.ClearPremove();
        this.ClearPuzzleTimer();
        this.StopPuzzleRushClock();
        this.StopClockTimer();
        this.Lobby.LeaveQueue();
        this.Network.Disconnect();
        if (this.FairPlay) {
            this.FairPlay.StopMatch();
        }
        this.Physics.Reset();
        this.HidePromotionPicker();
        this.HideDrawOfferPrompt();
        this.ClearGameReviewState();
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.ActiveLessonEntry = Entry;
        this.LessonPhase = 'movie';
        this.LessonStepIndex = Zero;
        this.LessonStepFeedback = '';
        this.LessonStepPassed = false;
        this.LessonAiAnswer = '';
        this.LessonAiLoading = false;
        this.LessonGenerating = false;
        this.LessonGenStatus = '';
        this.LessonHintsUsed = Zero;
        this.LessonHintStage = Zero;
        this.LessonAdvanceTimerId = null;
        this.LastLessonReward = null;
        this.StopLessonBoardMovie();
        this.LessonDrillChecking = false;
        this.InPuzzleMode = false;
        this.ToolsMode = '';
        this.GameStarted = true;
        this.ReviewingGame = null;
        this.Busy = false;
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.BotSelectorBox.classList.add('Hidden');
        if (this.GamesArchiveBox) {
            this.GamesArchiveBox.classList.add('Hidden');
        }
        if (this.SettingsBox) {
            this.SettingsBox.classList.add('Hidden');
        }
        if (this.StatsBox) {
            this.StatsBox.classList.add('Hidden');
        }
        if (this.ToolsBox) {
            this.ToolsBox.classList.add('Hidden');
        }
        if (this.SandboxBox) {
            this.SandboxBox.classList.add('Hidden');
        }
        if (this.OpponentBannerBox) {
            this.OpponentBannerBox.classList.add('Hidden');
        }
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.StatusBox.classList.remove('Hidden');
        if (this.LessonsBox) {
            this.LessonsBox.classList.remove('Hidden');
        }
        this.UpdateSidebarNavActive('lessons');
        this.StartLessonBoardMovie();
    }

    // Loads the current interactive walkthrough step onto the board with highlights and arrows.
    LoadCurrentWalkthroughStep() {
        // Exits if no active lesson is loaded, or advances to Mastery Drill when steps finish.
        if (!this.ActiveLessonEntry) {
            return;
        }
        const Steps = this.ActiveLessonEntry.Lesson.Steps || [];
        if (this.LessonStepIndex >= Steps.length) {
            this.StartLessonMasteryDrill();
            return;
        }
        const Step = Steps[this.LessonStepIndex];
        this.LessonSeqIndex = Zero;
        this.LessonHintStage = Zero;
        this.LessonStepPassed = false;
        this.Busy = false;
        this.ClearLessonAdvanceTimer();
        const SideToMove = this.ReviewEngine.IsWhiteTurnFromFen(Step.Fen) ? 'w' : 'b';
        this.Game.Start(this.ActiveLessonEntry.Course.CoachElo, '', One, SideToMove, false, false);
        this.Game.LoadFen(Step.Fen);
        this.Board.SetFlipped(SideToMove === 'b');
        this.Board.SetHintSquare(Step.HighlightSquare || null);
        this.Board.ClearArrows();
        if (Step.ArrowFrom && Step.ArrowTo) {
            this.Board.SetReviewArrow(Step.ArrowFrom, Step.ArrowTo);
        } else {
            this.Board.SetReviewArrow(null, null);
        }
        this.Status.SetRoomCode('');
        this.Status.SetOpeningName('');
        this.Status.SetMessage(`${this.ActiveLessonEntry.Course.CoachName}: Step ${this.LessonStepIndex + One} of ${Steps.length}`);
        this.ApplyState(this.Game.GetState());
        if (Step && Step.Prompt && this.Feedback) {
            this.Feedback.SpeakBotLine(Step.Prompt, this.ActiveLessonEntry.Course.CoachElo);
        }
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.RenderLessonsPanel();
    }

    // Validates a player's move during a Lesson interactive walkthrough (supports multi-move sequences & visual refutation).
    HandleLessonWalkthroughMove(MoveUci) {
        // Checks MoveUci against the active sequence turn; animates opponent replies or visual wrong-move refutations.
        if (!this.ActiveLessonEntry || this.LessonPhase !== 'walkthrough' || this.Busy) {
            return;
        }
        const Steps = this.ActiveLessonEntry.Lesson.Steps || [];
        const Step = Steps[this.LessonStepIndex];
        if (!Step) {
            return;
        }
        const SeqIdx = this.LessonSeqIndex || Zero;
        const HasSeq = Array.isArray(Step.Sequence) && Step.Sequence.length > Zero;
        const ActiveTurn = HasSeq ? Step.Sequence[SeqIdx] : null;
        const Expected = ActiveTurn ? (ActiveTurn.ExpectedMoves || []) : (Step.ExpectedMoves || []);
        const BeforeFen = this.Game.GetState().Fen;
        if (Expected.includes(MoveUci)) {
            this.Game.PlayerMove(MoveUci);
            this.Board.SetHintSquare(null);
            this.Board.SetReviewArrow(null, null);
            this.Feedback.PlayMove();
            this.ApplyState(this.Game.GetState());
            this.GameControlsBox.classList.add('Hidden');
            this.MoveListBox.classList.add('Hidden');
            this.PostGameControlsBox.classList.add('Hidden');
            if (ActiveTurn && ActiveTurn.ReplyUci && SeqIdx + One < Step.Sequence.length) {
                this.Busy = true;
                this.LessonStepFeedback = ActiveTurn.MidNote || 'Great move! Watch the opponent\'s reply...';
                this.RenderLessonsPanel();
                const ReplyUci = ActiveTurn.ReplyUci;
                this.ClearLessonAdvanceTimer();
                this.LessonAdvanceTimerId = setTimeout(() => {
                    if (this.LessonPhase !== 'walkthrough') {
                        return;
                    }
                    this.Game.ApplyBotMove(ReplyUci);
                    this.Feedback.PlayMove();
                    this.LessonSeqIndex = SeqIdx + One;
                    this.Busy = false;
                    this.ApplyState(this.Game.GetState());
                    this.GameControlsBox.classList.add('Hidden');
                    this.MoveListBox.classList.add('Hidden');
                    this.PostGameControlsBox.classList.add('Hidden');
                    this.RenderLessonsPanel();
                }, ReplayStepDelayMs);
                return;
            }
            this.LessonStepPassed = true;
            this.LessonStepFeedback = (ActiveTurn && ActiveTurn.CoachNote) || Step.CoachNote || 'Great move! Click Continue when you are ready.';
            this.Feedback.SpeakBotLine(this.LessonStepFeedback, this.ActiveLessonEntry.Course.CoachElo);
            this.Busy = true;
            this.ClearLessonAdvanceTimer();
            this.RenderLessonsPanel();
            return;
        }

        // Plays the wrong move on the board, animates the opponent's sharpest refutation, then rewinds cleanly.
        const TriedSan = this.ReviewEngine.UciToSan(BeforeFen, MoveUci);
        const TriedPlain = GameReviewEngine.DescribeSanMove(TriedSan);
        this.Busy = true;
        this.Board.TriggerBoardShake();
        this.Feedback.PlayIllegal();
        this.Game.PlayerMove(MoveUci);
        const WrongFen = this.Game.GetState().Fen;
        this.ApplyState(this.Game.GetState());
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.LessonStepFeedback = `**Not quite** — ${TriedPlain} misses the key idea. Checking opponent's punishment...`;
        this.RenderLessonsPanel();
        this.Bot.AnalyzePositionAsync(WrongFen, (Analysis) => {
            if (this.LessonPhase !== 'walkthrough') {
                return;
            }
            const RefutUci = Analysis && Analysis.BestMove && Analysis.BestMove.length >= Four ? Analysis.BestMove : '';
            if (RefutUci) {
                const RefutSan = this.ReviewEngine.UciToSan(WrongFen, RefutUci);
                const RefutPlain = GameReviewEngine.DescribeSanMove(RefutSan);
                this.Game.ApplyBotMove(RefutUci);
                this.Feedback.PlayCapture();
                this.ApplyState(this.Game.GetState());
                this.GameControlsBox.classList.add('Hidden');
                this.MoveListBox.classList.add('Hidden');
                this.PostGameControlsBox.classList.add('Hidden');
                this.LessonStepFeedback = `**Why ${TriedPlain} fails:** Opponent punishes with **${RefutPlain}**! Rewinding so you can try again...`;
                this.RenderLessonsPanel();
            }
            this.ClearLessonAdvanceTimer();
            this.LessonAdvanceTimerId = setTimeout(() => {
                if (this.LessonPhase !== 'walkthrough') {
                    return;
                }
                this.Game.LoadFen(BeforeFen);
                this.Busy = false;
                this.ApplyState(this.Game.GetState());
                this.GameControlsBox.classList.add('Hidden');
                this.MoveListBox.classList.add('Hidden');
                this.PostGameControlsBox.classList.add('Hidden');
                this.RenderLessonsPanel();
            }, RefutationRewindMs);
        });
        this.AiCoach.ExplainLessonMoment({
            CoachName: this.ActiveLessonEntry.Course.CoachName,
            CoachTrait: GetBotPersonality(this.ActiveLessonEntry.Course.CoachElo).Trait,
            LessonTitle: this.ActiveLessonEntry.Lesson.Title,
            Topic: this.ActiveLessonEntry.Lesson.Category,
            Fen: BeforeFen,
            PlayedSan: TriedSan,
            ExpectedSan: Expected.map((U) => this.ReviewEngine.UciToSan(BeforeFen, U)).join(' / '),
            ContextNote: Step.Prompt
        }).then((AiTip) => {
            if (AiTip && this.LessonPhase === 'walkthrough') {
                this.LessonStepFeedback = AiTip;
                this.RenderLessonsPanel();
            }
        });
    }

    // Builds a real, verifiable skill-based Mastery Challenge plan tailored to the active lesson's category.
    BuildDrillSkillPlan(Entry) {
        const Lesson = Entry && Entry.Lesson ? Entry.Lesson : {};
        const Drill = Lesson.Drill || {};
        const Cat = String(Lesson.Category || 'Strategy');
        const TitleLower = String(Lesson.Title || '').toLowerCase();
        const IsOpening = Cat === 'Opening' || TitleLower.includes('center') || TitleLower.includes('develop') || TitleLower.includes('castle') || TitleLower.includes('basics');
        const IsTactic = Cat === 'Tactics' || Cat === 'Traps' || TitleLower.includes('fork') || TitleLower.includes('pin') || TitleLower.includes('skewer');
        const IsMate = Cat === 'Checkmate' || Drill.ObjectiveType === 'mate' || TitleLower.includes('mate');
        const IsEscape = Cat === 'Escapes' || TitleLower.includes('escape') || TitleLower.includes('defense');
        const StartFen = IsOpening
            ? 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
            : (Drill.Fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
        const Color = IsOpening ? 'w' : (Drill.PlayerColor || 'w');
        const BotElo = Math.min(Drill.BotElo || 350, IsOpening ? 450 : (Drill.BotElo || 650));

        if (IsMate) {
            return {
                Mode: 'mate',
                StartFen: StartFen,
                PlayerColor: Color,
                BotElo: BotElo,
                GoalHeadline: 'Deliver checkmate (or win decisive material) against the coach.'
            };
        }
        if (IsOpening) {
            return {
                Mode: 'opening',
                StartFen: StartFen,
                PlayerColor: Color,
                BotElo: BotElo,
                GoalHeadline: 'Play from the starting position: claim the center, develop 2 minor pieces, and keep your pieces safe.'
            };
        }
        if (IsTactic) {
            return {
                Mode: 'tactic',
                StartFen: StartFen,
                PlayerColor: Color,
                BotElo: BotElo,
                GoalHeadline: 'Demonstrate the tactical skill: win at least +2 points of material (or checkmate) cleanly.'
            };
        }
        if (IsEscape) {
            return {
                Mode: 'escape',
                StartFen: StartFen,
                PlayerColor: Color,
                BotElo: BotElo,
                GoalHeadline: 'Escape the threat safely and survive 3 moves without losing material.'
            };
        }
        return {
            Mode: 'strategy',
            StartFen: StartFen,
            PlayerColor: Color,
            BotElo: BotElo,
            GoalHeadline: 'Apply the lesson skill for 3 solid moves while holding or gaining material.'
        };
    }

    // Computes the player's material advantage from State.Material (+ for ahead, - for behind).
    GetPlayerMaterialScore(State, PlayerColor) {
        if (!State || !State.Material) {
            return Zero;
        }
        const WhiteAdv = Number(State.Material.WhiteAdvantage) || Zero;
        return PlayerColor === 'b' ? -WhiteAdv : WhiteAdv;
    }

    // Evaluates deterministic, verifiable skill-checklist items directly from the live board state.
    ComputeDrillChecklist(State) {
        const Plan = this.ActiveDrillPlan;
        if (!Plan || !State) {
            return { Items: [], AllPassed: false };
        }
        const Played = this.DrillPlayerMoves || Zero;
        const CurMat = this.GetPlayerMaterialScore(State, Plan.PlayerColor);
        const MatDelta = CurMat - (this.DrillStartMaterial || Zero);
        const PlayerMovesSan = [];
        const AllSan = Array.isArray(State.SanHistory) ? State.SanHistory : [];
        const StartOffset = Plan.PlayerColor === 'w' ? Zero : One;
        for (let Idx = StartOffset; Idx < AllSan.length; Idx += (One + One)) {
            PlayerMovesSan.push(String(AllSan[Idx] || '').replace(/[+#!?]+$/g, ''));
        }

        if (Plan.Mode === 'opening') {
            const ClaimedCenter = PlayerMovesSan.some((M) => /^(?:e4|d4|c4|e5|d5|c5|[NBRQ]x?[de][45])/.test(M));
            const DevelopedCount = PlayerMovesSan.filter((M) => /^[NB]/.test(M)).length;
            const DevelopedTwo = DevelopedCount >= (One + One);
            const SafePlay = Played >= Three && MatDelta >= -One;
            const Items = [
                { Label: 'Claim the center (e4, d4, c4, or central piece)', Done: ClaimedCenter },
                { Label: `Develop 2 Knights or Bishops (${Math.min(One + One, DevelopedCount)}/2)`, Done: DevelopedTwo },
                { Label: `Play 3 safe moves without hanging a piece (${Math.min(Three, Played)}/3)`, Done: SafePlay }
            ];
            return { Items: Items, AllPassed: ClaimedCenter && DevelopedTwo && SafePlay };
        }

        if (Plan.Mode === 'tactic') {
            const WonMat = MatDelta >= (One + One);
            const WonGame = Boolean(State.GameOver && this.StatsView.ClassifyRecordOutcome(State) === 'win');
            const Items = [
                { Label: `Win +2 or more material with the tactic (Current: ${MatDelta >= Zero ? '+' : ''}${MatDelta})`, Done: WonMat || WonGame }
            ];
            return { Items: Items, AllPassed: WonMat || WonGame };
        }

        if (Plan.Mode === 'mate') {
            const WonGame = Boolean(State.GameOver && this.StatsView.ClassifyRecordOutcome(State) === 'win');
            const Crushing = MatDelta >= Seven;
            const Items = [
                { Label: 'Deliver Checkmate (or win decisive material)', Done: WonGame || Crushing }
            ];
            return { Items: Items, AllPassed: WonGame || Crushing };
        }

        if (Plan.Mode === 'escape') {
            const SafeNow = !State.InCheck;
            const Survived = Played >= Three && MatDelta >= -One && SafeNow;
            const Items = [
                { Label: 'Escape immediate check / threat', Done: SafeNow && Played >= One },
                { Label: `Survive 3 moves without losing material (${Math.min(Three, Played)}/3)`, Done: Survived }
            ];
            return { Items: Items, AllPassed: Survived };
        }

        const SolidMoves = Played >= Three;
        const HeldMat = MatDelta >= Zero;
        const Items = [
            { Label: `Play 3 purposeful moves (${Math.min(Three, Played)}/3)`, Done: SolidMoves },
            { Label: `Hold or gain material (Current: ${MatDelta >= Zero ? '+' : ''}${MatDelta})`, Done: SolidMoves && HeldMat }
        ];
        return { Items: Items, AllPassed: SolidMoves && HeldMat };
    }

    // Launches Phase 2 (Skill-Based Verifiable Mastery Challenge) for the active lesson.
    StartLessonMasteryDrill() {
        // Configures a live skill challenge from a realistic position with real-time verifiable objectives.
        if (!this.ActiveLessonEntry) {
            return;
        }
        const Plan = this.BuildDrillSkillPlan(this.ActiveLessonEntry);
        this.ActiveDrillPlan = Plan;
        this.LessonPhase = 'drill';
        this.LessonStepFeedback = '';
        this.LessonHintStage = Zero;
        this.DrillPlayerMoves = Zero;
        this.LessonDrillChecking = false;
        this.Board.SetHintSquare(null);
        this.Board.SetReviewArrow(null, null);
        this.BotSpeechText = PickBotDialogue(Plan.BotElo, 'GameStart');
        this.LastSpeechMoveKey = '';
        this.ConfigureMatchClock(Zero, Zero);
        this.Game.Start(Plan.BotElo, '', One, Plan.PlayerColor, false, false, 'standard', Plan.StartFen);
        const InitState = this.Game.GetState();
        this.DrillStartMaterial = this.GetPlayerMaterialScore(InitState, Plan.PlayerColor);
        this.Board.SetFlipped(Plan.PlayerColor === 'b');
        this.GameStarted = true;
        this.Busy = false;
        this.Status.SetMessage(`Skill Challenge: ${this.ActiveLessonEntry.Lesson.Title}`);
        this.ApplyState(InitState);
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.RenderLessonsPanel();

        // Schedules the bot's opening move if the drill FEN starts on the bot's turn.
        if (!this.State.GameOver && this.State.Turn !== Plan.PlayerColor) {
            this.ScheduleBotTurn();
        }
    }

    // Synchronously verifies skill objectives after every move and auto-verifies with AI Coach when opted in.
    EvaluateLessonDrillProgress(NewState) {
        if (!this.ActiveLessonEntry || this.LessonPhase !== 'drill' || !NewState) {
            return;
        }
        if (!this.ActiveDrillPlan) {
            this.ActiveDrillPlan = this.BuildDrillSkillPlan(this.ActiveLessonEntry);
        }
        const Plan = this.ActiveDrillPlan;
        if (NewState.GameOver) {
            const Outcome = this.StatsView.ClassifyRecordOutcome(NewState);
            if (Outcome === 'win') {
                this.CompleteActiveLesson('**Checkmate!** Skill Challenge mastered!');
            } else {
                this.LessonStepFeedback = 'Not quite — click Retry Drill to try again!';
                this.RenderLessonsPanel();
            }
            return;
        }
        const JustFinishedPlayerTurn = NewState.Turn !== Plan.PlayerColor && NewState.History.length > Zero;
        if (JustFinishedPlayerTurn) {
            this.DrillPlayerMoves = (this.DrillPlayerMoves || Zero) + One;
        }
        const Check = this.ComputeDrillChecklist(NewState);
        if (Check.AllPassed) {
            this.CompleteActiveLesson('**Skill Verified!** You hit every objective on the board — Skill Challenge complete!');
            return;
        }
        this.RenderLessonsPanel();
        const CanAutoAi = JustFinishedPlayerTurn
            && typeof ValexIsAiCoachOptedIn === 'function'
            && ValexIsAiCoachOptedIn()
            && (this.DrillPlayerMoves || Zero) >= (One + One)
            && !this.LessonDrillChecking;
        if (CanAutoAi) {
            this.VerifyDrillWithAiCoach();
        }
    }

    // Asks the AI Coach to evaluate the player's actual board moves against the lesson skill when opted in.
    async VerifyDrillWithAiCoach() {
        if (!this.ActiveLessonEntry || !this.ActiveDrillPlan || !this.State || this.LessonDrillChecking) {
            return;
        }
        this.LessonDrillChecking = true;
        this.LessonStepFeedback = 'Coach is reviewing your moves...';
        this.RenderLessonsPanel();
        const Entry = this.ActiveLessonEntry;
        const Plan = this.ActiveDrillPlan;
        const PlayedSan = (this.State.SanHistory || []).join(' ');
        const CurMat = this.GetPlayerMaterialScore(this.State, Plan.PlayerColor);
        const AiEval = await Promise.race([
            this.AiCoach.EvaluateDrillGoal({
                CoachName: Entry.Course.CoachName,
                CoachTrait: GetBotPersonality(Entry.Course.CoachElo).Trait,
                LessonTitle: Entry.Lesson.Title,
                DrillGoal: Plan.GoalHeadline,
                PlayedMovesSan: PlayedSan,
                Fen: this.State.Fen,
                StudentCp: (CurMat - (this.DrillStartMaterial || Zero)) * 100,
                TargetMoves: Three
            }).catch(() => null),
            new Promise((Resolve) => setTimeout(() => Resolve(null), 5000))
        ]);
        this.LessonDrillChecking = false;
        if (this.LessonPhase !== 'drill') {
            return;
        }
        if (AiEval && AiEval.Achieved) {
            this.CompleteActiveLesson(AiEval.Feedback || '**Coach verified your skill!** Mastery Challenge complete!');
            return;
        }
        this.LessonStepFeedback = (AiEval && AiEval.Feedback)
            ? AiEval.Feedback
            : 'Keep working through the checklist above — the challenge completes automatically as soon as every item turns green!';
        this.RenderLessonsPanel();
    }

    // Stops the drill immediately, locks the board, unlocks the next lesson, and celebrates.
    CompleteActiveLesson(CoachMessage) {
        // Halts bot replies, locks board interaction, saves XP/Stars, and shows completion UI.
        if (!this.ActiveLessonEntry) {
            return;
        }
        this.ClearBotTimer();
        this.GameStarted = false;
        this.LessonPhase = 'complete';
        this.Busy = false;
        this.Board.SetReviewArrow(null, null);
        if (this.State) {
            this.Board.ApplyState(this.State, false);
        }
        this.LastLessonReward = this.Lessons.MarkLessonCompleted(this.ActiveLessonEntry.Lesson.Id, this.LessonHintsUsed);
        if (this.Gamify) {
            const LessonXp = (this.LastLessonReward && this.LastLessonReward.XpGain) ? this.LastLessonReward.XpGain : 100;
            const XpRes = this.Gamify.AwardXp(LessonXp);
            const EvalRes = this.Gamify.EvaluateAchievements(this.CollectGamifyMetrics());
            this.PresentGamifyResult({
                XpDelta: XpRes.Delta,
                LeveledUp: XpRes.LeveledUp,
                NewLevel: XpRes.NewLevel,
                NewlyUnlocked: EvalRes.NewlyUnlocked
            }, 'Lesson Complete');
            this.ShowXpChestOverlay('Academy Chest', 45, `Completed "${this.ActiveLessonEntry.Lesson.Title}"!`);
        }
        if (this.StatsView) {
            const DailyUpdate = this.StatsView.TouchDailyStreak();
            if (DailyUpdate.Changed) {
                this.ShowStreakCelebration(DailyUpdate.PrevDays, DailyUpdate.NewDays, 'd', DailyUpdate.WasFrozen, 'Daily Streak');
            }
        }
        if (CoachMessage) {
            this.LessonStepFeedback = CoachMessage;
            this.Feedback.SpeakBotLine(CoachMessage, this.ActiveLessonEntry.Course.CoachElo);
        }
        this.Board.SetMood('MoodVictory');
        this.Board.SpawnVictorySparks();
        this.Feedback.PlayVictory();
        this.Status.SetMessage(`Lesson Complete: ${this.ActiveLessonEntry.Lesson.Title}!`);
        this.Status.Render(this.State);
        this.RenderLessonsPanel();
    }

    // Gives an Idea Hint first (Stockfish + AI Coach without spoiling the move), then exact arrow on 2nd click.
    ShowLessonHint() {
        // Uses Stockfish to find the winning idea, asking DeepSeek to give a conceptual hint first.
        if (!this.ActiveLessonEntry) {
            return;
        }
        this.LessonHintsUsed += One;
        this.LessonHintStage += One;
        const Entry = this.ActiveLessonEntry;
        const IsExactReveal = this.LessonHintStage >= Two;

        // Handles Walkthrough Idea Hint (stage 1) vs exact arrow reveal (stage 2) for current sequence turn.
        if (this.LessonPhase === 'walkthrough') {
            const Step = Entry.Lesson.Steps[this.LessonStepIndex];
            const SeqIdx = this.LessonSeqIndex || Zero;
            const ActiveTurn = (Step && Array.isArray(Step.Sequence) && Step.Sequence[SeqIdx]) ? Step.Sequence[SeqIdx] : null;
            const Best = ActiveTurn && ActiveTurn.ExpectedMoves
                ? ActiveTurn.ExpectedMoves[Zero]
                : (Step && Step.ExpectedMoves ? Step.ExpectedMoves[Zero] : '');
            const HintFen = this.Game.GetState().Fen || (Step ? Step.Fen : '');
            if (!Best || Best.length < Four) {
                return;
            }
            if (IsExactReveal) {
                this.Board.SetHintSquare(Best.slice(Zero, Two));
                this.Board.SetReviewArrow(Best.slice(Zero, Two), Best.slice(Two, Four));
                this.LessonStepFeedback = `Exact move: ${Best.slice(Zero, Two).toUpperCase()} → ${Best.slice(Two, Four).toUpperCase()}.`;
                this.RenderLessonsPanel();
                return;
            }
            const BestSan = this.ReviewEngine.UciToSan(HintFen, Best);
            this.LessonStepFeedback = `${Entry.Course.CoachName} is thinking of a hint...`;
            this.RenderLessonsPanel();
            this.AiCoach.RequestIdeaHint({
                CoachName: Entry.Course.CoachName,
                CoachTrait: GetBotPersonality(Entry.Course.CoachElo).Trait,
                Fen: HintFen,
                BestMoveSan: BestSan,
                BestLine: BestSan,
                ContextNote: Step.Prompt,
                PlayerHistoryDigest: this.BuildPlayerHistoryDigest()
            }).then((IdeaText) => {
                if (this.LessonPhase !== 'walkthrough') {
                    return;
                }
                const FinalHint = IdeaText || `Focus on the piece on ${Best.slice(Zero, Two).toUpperCase()} — what forcing threat does it unlock? (Click Hint again for exact move)`;
                this.LessonStepFeedback = FinalHint;
                this.Feedback.SpeakBotLine(FinalHint, Entry.Course.CoachElo);
                this.RenderLessonsPanel();
            });
            return;
        }

        // Handles Mastery Drill Idea Hint using live Stockfish analysis + DeepSeek conceptual hint.
        if (this.LessonPhase === 'drill' && this.State && this.State.Fen) {
            const CurrentFen = this.State.Fen;
            this.LessonStepFeedback = `${Entry.Course.CoachName} is analyzing your position...`;
            this.RenderLessonsPanel();
            this.Bot.AnalyzePositionAsync(CurrentFen, (Analysis) => {
                if (this.LessonPhase !== 'drill' || !Analysis || !Analysis.BestMove || Analysis.BestMove.length < Four) {
                    return;
                }
                const Best = Analysis.BestMove;
                const San = this.ReviewEngine.UciToSan(CurrentFen, Best);
                if (IsExactReveal) {
                    this.Board.SetReviewArrow(Best.slice(Zero, Two), Best.slice(Two, Four));
                    this.LessonStepFeedback = `Exact move: try ${San}!`;
                    this.RenderLessonsPanel();
                    return;
                }
                const PvLine = this.ReviewEngine.PvToSanLine(CurrentFen, Analysis.PvMoves, Three) || San;
                this.AiCoach.RequestIdeaHint({
                    CoachName: Entry.Course.CoachName,
                    CoachTrait: GetBotPersonality(Entry.Course.CoachElo).Trait,
                    Fen: CurrentFen,
                    BestMoveSan: San,
                    BestLine: PvLine,
                    ContextNote: Entry.Lesson.Drill.GoalText,
                    PlayerHistoryDigest: this.BuildPlayerHistoryDigest()
                }).then((IdeaText) => {
                    if (this.LessonPhase !== 'drill') {
                        return;
                    }
                    const FinalHint = IdeaText || `Look for a forcing move with your piece on ${Best.slice(Zero, Two).toUpperCase()} (click Hint again for exact arrow).`;
                    this.LessonStepFeedback = FinalHint;
                    this.Feedback.SpeakBotLine(FinalHint, Entry.Course.CoachElo);
                    this.RenderLessonsPanel();
                });
            });
        }
    }

    // Renders the Lessons Roadmap, Walkthrough Coach card, Mastery Drill card, or Completion card.
    RenderLessonsPanel() {
        // Exits if LessonsPanel is not mounted or Lessons are inactive.
        if (!this.LessonsBox || !this.LessonPhase) {
            return;
        }
        this.LessonsBox.classList.remove('Hidden');

        // Renders the two-column Academy Roadmap with a persistent animated Lessons / Openings / Theory Lab slider at the top.
        if (this.LessonPhase === 'roadmap') {
            if (this.AcademyTrackMode !== 'openings' && this.AcademyTrackMode !== 'theory') {
                this.AcademyTrackMode = 'lessons';
            }
            let Panel = this.LessonsBox.querySelector('.Panel[data-academy-shell="roadmap"]');
            let BodyWrap = Panel ? Panel.querySelector('.AcademyRoadmapBodyWrap') : null;
            if (!Panel || !BodyWrap) {
                this.LessonsBox.innerHTML = '';
                Panel = document.createElement('div');
                Panel.className = 'Panel';
                Panel.dataset.academyShell = 'roadmap';

                const HeaderBar = document.createElement('div');
                HeaderBar.className = 'AcademyHeaderBar';
                const Title = document.createElement('h3');
                const Icon = document.createElement('i');
                Icon.setAttribute('data-lucide', 'graduation-cap');
                const Label = document.createElement('span');
                Label.textContent = 'Valex Chess Academy';
                Title.appendChild(Icon);
                Title.appendChild(Label);

                const ModeTabs = document.createElement('div');
                ModeTabs.className = 'ModeTabs ThreeTabs AcademyModeTabs';
                const TrackDefs = [
                    { Mode: 'lessons', Icon: 'book-open', Label: 'Lessons' },
                    { Mode: 'openings', Icon: 'compass', Label: 'Openings' },
                    { Mode: 'theory', Icon: 'flask-conical', Label: 'Theory Lab' }
                ];
                for (let TdIdx = Zero; TdIdx < TrackDefs.length; TdIdx += One) {
                    const Def = TrackDefs[TdIdx];
                    const TabBtn = document.createElement('button');
                    TabBtn.type = 'button';
                    TabBtn.className = 'ModeTabButton';
                    TabBtn.dataset.trackMode = Def.Mode;
                    const TabIcon = document.createElement('i');
                    TabIcon.setAttribute('data-lucide', Def.Icon);
                    const TabTxt = document.createElement('span');
                    TabTxt.textContent = Def.Label;
                    TabBtn.appendChild(TabIcon);
                    TabBtn.appendChild(TabTxt);
                    TabBtn.addEventListener('click', () => {
                        if (this.AcademyTrackMode !== Def.Mode) {
                            this.AcademyTrackMode = Def.Mode;
                            this.RenderLessonsPanel();
                        }
                    });
                    ModeTabs.appendChild(TabBtn);
                }

                HeaderBar.appendChild(Title);
                HeaderBar.appendChild(ModeTabs);
                BodyWrap = document.createElement('div');
                BodyWrap.className = 'AcademyRoadmapBodyWrap';
                Panel.appendChild(HeaderBar);
                Panel.appendChild(BodyWrap);
                this.LessonsBox.appendChild(Panel);
            }

            // Updates the persistent 3-tab slider pill position and active button state so the CSS transition always animates.
            const TabsBar = Panel.querySelector('.AcademyModeTabs');
            if (TabsBar) {
                TabsBar.classList.toggle('SlideSecond', this.AcademyTrackMode === 'openings');
                TabsBar.classList.toggle('SlideThird', this.AcademyTrackMode === 'theory');
                const TabBtns = TabsBar.querySelectorAll('.ModeTabButton');
                for (let TIdx = Zero; TIdx < TabBtns.length; TIdx += One) {
                    const Btn = TabBtns[TIdx];
                    Btn.classList.toggle('ActiveModeTab', Btn.dataset.trackMode === this.AcademyTrackMode);
                }
            }
            BodyWrap.innerHTML = '';

            const RoadmapGrid = document.createElement('div');
            RoadmapGrid.className = 'AcademyRoadmapGrid';
            const LeftCol = document.createElement('div');
            LeftCol.className = 'AcademyLeftColumn';
            const RightCol = document.createElement('div');
            RightCol.className = 'AcademyRightColumn';

            // Displays Rank, XP bar, and Learning Streak on the left column.
            const RankInfo = this.Lessons.GetRankInfo();
            const Hero = document.createElement('div');
            Hero.className = 'AcademyHeroCard';
            const RankRow = document.createElement('div');
            RankRow.className = 'AcademyRankRow';
            const RankLeft = document.createElement('div');
            RankLeft.className = 'OpponentBannerLeft';
            const RankSlug = String(RankInfo.RankName || 'Novice').replace(/\s+/g, '');
            const RankImg = document.createElement('img');
            RankImg.className = 'AcademyRankEmblem';
            RankImg.alt = RankInfo.RankName;
            RankImg.src = `Assets/AcademyRankEmblems/${RankSlug}.svg`;
            RankImg.addEventListener('error', () => {
                RankImg.style.display = 'none';
            });
            const RankStrong = document.createElement('strong');
            RankStrong.className = 'InlineStreakBadge';
            const AcadXpImg = document.createElement('img');
            AcadXpImg.className = 'InlineStreakIcon';
            AcadXpImg.src = 'Assets/Icons/XpFlask.svg';
            AcadXpImg.alt = '';
            const AcadRankTxt = document.createElement('span');
            const UnifiedXp = this.Gamify ? this.Gamify.GetLevelInfo().TotalXp : RankInfo.Xp;
            AcadRankTxt.textContent = `${RankInfo.RankName} · ${UnifiedXp} XP`;
            RankStrong.appendChild(AcadXpImg);
            RankStrong.appendChild(AcadRankTxt);
            RankLeft.appendChild(RankImg);
            RankLeft.appendChild(RankStrong);
            const DailyStreak = this.StatsView ? this.StatsView.GetDailyStreakInfo(this.Store.LoadGames()) : { Days: Zero, Status: 'none' };
            const StreakBadge = document.createElement('span');
            StreakBadge.className = DailyStreak.Status === 'frozen'
                ? 'Badge InlineStreakBadge StreakFrozenBadge'
                : (DailyStreak.Status === 'active'
                    ? 'Badge BadgeYourTurn InlineStreakBadge'
                    : 'Badge InlineStreakBadge StreakNoneBadge');
            const StreakIcon = document.createElement('img');
            StreakIcon.className = 'InlineStreakIcon';
            StreakIcon.src = DailyStreak.Status === 'frozen'
                ? 'Assets/Icons/StreakFrozen.svg'
                : (DailyStreak.Status === 'active' ? 'Assets/Icons/Streak.svg' : 'Assets/Icons/StreakNone.svg');
            StreakIcon.alt = '';
            const StreakText = document.createElement('span');
            StreakText.textContent = DailyStreak.Status === 'frozen'
                ? `Frozen: ${DailyStreak.Days}d`
                : `Daily: ${DailyStreak.Days}d`;
            StreakBadge.appendChild(StreakIcon);
            StreakBadge.appendChild(StreakText);
            RankRow.appendChild(RankLeft);
            RankRow.appendChild(StreakBadge);
            const XpTrack = document.createElement('div');
            XpTrack.className = 'ReviewProgressTrack';
            const XpFill = document.createElement('div');
            XpFill.className = 'ReviewProgressFill';
            XpFill.style.width = `${RankInfo.Percent}%`;
            XpTrack.appendChild(XpFill);
            const NextRankMeta = document.createElement('div');
            NextRankMeta.className = 'LessonCourseMeta';
            NextRankMeta.textContent = `Next Rank: ${RankInfo.NextRankName} (${RankInfo.NextRankXp} XP)`;
            Hero.appendChild(RankRow);
            Hero.appendChild(XpTrack);
            Hero.appendChild(NextRankMeta);

            // Displays Daily Quests checklist inside the XP Hero card.
            const Quests = this.Lessons.Profile.Quests || {};
            const QuestItems = [
                { Label: 'Watch a Board Movie (+35 XP)', Done: Boolean(Quests.WatchMovie) },
                { Label: 'Complete a Lesson (+75 XP)', Done: Boolean(Quests.CompleteLesson) },
                { Label: '0-Hint Mastery Drill (+100 XP)', Done: Boolean(Quests.NoHintDrill) }
            ];
            for (let QIdx = Zero; QIdx < QuestItems.length; QIdx += One) {
                const QItem = QuestItems[QIdx];
                const QRow = document.createElement('div');
                QRow.className = QItem.Done ? 'AcademyQuestRow AcademyQuestDone' : 'AcademyQuestRow';
                const QText = document.createElement('span');
                QText.textContent = QItem.Label;
                const QMark = document.createElement('span');
                QMark.textContent = QItem.Done ? 'Done' : 'Active';
                QRow.appendChild(QText);
                QRow.appendChild(QMark);
                Hero.appendChild(QRow);
            }
            LeftCol.appendChild(Hero);

            // Displays Spaced Repetition Daily Review Queue when lessons are due or under 3 stars.
            const DueReviews = this.Lessons.GetDueReviewLessons();
            if (DueReviews.length > Zero) {
                const ReviewBox = document.createElement('div');
                ReviewBox.className = 'LessonCourseCard';
                const ReviewTitle = document.createElement('strong');
                ReviewTitle.textContent = `Daily Review Queue (${DueReviews.length})`;
                ReviewBox.appendChild(ReviewTitle);
                for (let DIdx = Zero; DIdx < DueReviews.length; DIdx += One) {
                    const DueItem = DueReviews[DIdx];
                    const DueBtn = document.createElement('button');
                    DueBtn.type = 'button';
                    DueBtn.className = 'LessonRow';
                    const DueLeft = document.createElement('div');
                    DueLeft.className = 'LessonRowLeft';
                    const DueName = document.createElement('span');
                    DueName.textContent = DueItem.Title;
                    const DueTag = document.createElement('span');
                    DueTag.className = 'LessonCategoryTag';
                    DueTag.textContent = `${DueItem.Category} · ${DueItem.Reason}`;
                    DueLeft.appendChild(DueName);
                    DueLeft.appendChild(DueTag);
                    const DueIcon = document.createElement('i');
                    DueIcon.setAttribute('data-lucide', 'rotate-cw');
                    DueBtn.appendChild(DueLeft);
                    DueBtn.appendChild(DueIcon);
                    DueBtn.addEventListener('click', () => this.StartLessonWalkthrough(DueItem.LessonId));
                    ReviewBox.appendChild(DueBtn);
                }
                LeftCol.appendChild(ReviewBox);
            }

            // Displays Tailored Recommendations and Mental Tricks collapsed by default as an accordion.
            const SavedGames = this.Store.LoadGames();
            const Insights = this.StatsView.LoadInsights();
            const ComputedStats = this.StatsView.ComputeStats(SavedGames, null);
            const Recs = this.Lessons.BuildWeaknessRecommendations(SavedGames, Insights, ComputedStats.MergedElo);
            const TailoredBox = document.createElement('div');
            TailoredBox.className = 'LessonCoachCard';
            const TailoredToggle = document.createElement('button');
            TailoredToggle.type = 'button';
            TailoredToggle.className = 'AcademyAccordionToggle';
            const TailoredTitle = document.createElement('span');
            TailoredTitle.textContent = 'Tailored For Your Games & Mental Tricks';
            const TailoredChevron = document.createElement('i');
            TailoredChevron.setAttribute('data-lucide', this.TailoredInsightsExpanded ? 'chevron-up' : 'chevron-down');
            TailoredToggle.appendChild(TailoredTitle);
            TailoredToggle.appendChild(TailoredChevron);
            TailoredToggle.addEventListener('click', () => {
                this.TailoredInsightsExpanded = !this.TailoredInsightsExpanded;
                this.RenderLessonsPanel();
            });
            TailoredBox.appendChild(TailoredToggle);
            if (this.TailoredInsightsExpanded) {
                const TailoredBody = document.createElement('div');
                TailoredBody.className = 'AcademyAccordionBody';
                for (let RIdx = Zero; RIdx < Recs.length; RIdx += One) {
                    const Line = document.createElement('div');
                    Line.className = 'LessonCourseMeta';
                    Line.textContent = Recs[RIdx];
                    TailoredBody.appendChild(Line);
                }
                TailoredBox.appendChild(TailoredBody);
            }
            LeftCol.appendChild(TailoredBox);

            // Displays the AI Lesson Creator card collapsed by default as an accordion on the left column.
            const GenBox = document.createElement('div');
            GenBox.className = 'LessonCourseCard';
            const GenOpen = Boolean(this.AiCreatorExpanded || this.LessonGenerating);
            const GenToggle = document.createElement('button');
            GenToggle.type = 'button';
            GenToggle.className = 'AcademyAccordionToggle';
            const GenTitle = document.createElement('span');
            GenTitle.textContent = 'AI Lesson Creator';
            const GenChevron = document.createElement('i');
            GenChevron.setAttribute('data-lucide', GenOpen ? 'chevron-up' : 'chevron-down');
            GenToggle.appendChild(GenTitle);
            GenToggle.appendChild(GenChevron);
            GenToggle.addEventListener('click', () => {
                this.AiCreatorExpanded = !this.AiCreatorExpanded;
                this.RenderLessonsPanel();
            });
            GenBox.appendChild(GenToggle);
            if (GenOpen) {
                const GenBody = document.createElement('div');
                GenBody.className = 'AcademyAccordionBody';
                const LessonsAiOptedIn = typeof ValexIsAiCoachOptedIn === 'function' ? ValexIsAiCoachOptedIn() : false;
                const AiJit = this.BuildJustInTimeNotice(
                    'ai_coach',
                    'AI Coach Privacy & Transfer Notice: Opting in sends chess positions and redacted free-text prompts to a third-party cloud AI provider (OpenRouter Inc.) under Zero Data Retention. Processing may occur outside the UK under UK GDPR transfer safeguards (UK IDTA/Addendum or adequacy). Never enter personal data.'
                );
                if (AiJit) {
                    GenBody.appendChild(AiJit);
                }
                if (!LessonsAiOptedIn) {
                    const OptMeta = document.createElement('div');
                    OptMeta.className = 'LessonCourseMeta';
                    OptMeta.textContent = 'AI Coach is off by default. Opt in to generate custom lessons and personalised coaching tips.';
                    const OptWarn = document.createElement('div');
                    OptWarn.className = 'PrivacyWarningNote';
                    OptWarn.textContent = 'Privacy warning: Never enter personal data (real names, emails, phone numbers, or passwords) into the AI Coach.';
                    const LesAgeRow = document.createElement('label');
                    LesAgeRow.className = 'SettingsBgActions';
                    const LesAgeChk = document.createElement('input');
                    LesAgeChk.type = 'checkbox';
                    const LesAgeTxt = document.createElement('span');
                    LesAgeTxt.className = 'SettingsBgStatus';
                    LesAgeTxt.textContent = 'I confirm I am 13 or older (or have parent/guardian permission) and agree to the Terms & Conditions to enable the optional AI Coach.';
                    LesAgeRow.appendChild(LesAgeChk);
                    LesAgeRow.appendChild(LesAgeTxt);
                    const OptBtn = document.createElement('button');
                    OptBtn.type = 'button';
                    OptBtn.className = 'PrimaryButton';
                    OptBtn.textContent = 'Enable AI Coach (Opt In)';
                    OptBtn.disabled = true;
                    LesAgeChk.addEventListener('change', () => {
                        OptBtn.disabled = !LesAgeChk.checked;
                    });
                    OptBtn.addEventListener('click', () => {
                        if (typeof ValexSetAiCoachOptIn === 'function') {
                            ValexSetAiCoachOptIn(true);
                        }
                        this.RenderLessonsPanel();
                    });
                    GenBody.appendChild(OptMeta);
                    GenBody.appendChild(OptWarn);
                    GenBody.appendChild(LesAgeRow);
                    GenBody.appendChild(OptBtn);
                } else {
                    const GenMeta = document.createElement('div');
                    GenMeta.className = 'LessonCourseMeta';
                    GenMeta.textContent = 'Ask the AI to create a brand-new lesson on any topic — or leave blank to target your past 10 games.';
                    const GenRow = document.createElement('div');
                    GenRow.className = 'ReviewAskRow';
                    const GenInput = document.createElement('input');
                    GenInput.type = 'text';
                    GenInput.className = 'TextInput';
                    GenInput.placeholder = 'Topic (e.g. Knight Forks, Traps, Escapes)...';
                    const GenBtn = document.createElement('button');
                    GenBtn.type = 'button';
                    GenBtn.className = 'PrimaryButton';
                    GenBtn.disabled = this.LessonGenerating;
                    GenBtn.textContent = this.LessonGenerating ? 'Creating...' : 'Add AI Lesson';
                    GenBtn.addEventListener('click', () => this.GenerateAndAddAiLesson(GenInput.value));
                    GenInput.addEventListener('keydown', (Ev) => {
                        if (Ev.key === 'Enter' && !this.LessonGenerating) {
                            this.GenerateAndAddAiLesson(GenInput.value);
                        }
                    });
                    GenRow.appendChild(GenInput);
                    GenRow.appendChild(GenBtn);
                    const GenWarn = document.createElement('div');
                    GenWarn.className = 'PrivacyWarningNote';
                    GenWarn.textContent = 'Do not enter personal data (real names, emails, phone numbers, or passwords) into the AI Coach.';
                    GenBody.appendChild(GenMeta);
                    GenBody.appendChild(GenRow);
                    GenBody.appendChild(GenWarn);
                    if (this.LessonGenStatus) {
                        const GenNote = document.createElement('div');
                        GenNote.className = 'RetryMistakeStatus';
                        GenNote.textContent = this.LessonGenStatus;
                        GenBody.appendChild(GenNote);
                    }
                }
                GenBox.appendChild(GenBody);
            }
            LeftCol.appendChild(GenBox);

            // Displays Topic Mastery Bars collapsed by default with a clickable accordion header.
            const MasteryBox = document.createElement('div');
            MasteryBox.className = 'LessonCourseCard';
            const MasteryToggle = document.createElement('button');
            MasteryToggle.type = 'button';
            MasteryToggle.className = 'AcademyAccordionToggle';
            const MasteryLabel = document.createElement('span');
            MasteryLabel.textContent = 'Topic Mastery';
            const MasteryChevron = document.createElement('i');
            MasteryChevron.setAttribute('data-lucide', this.TopicMasteryExpanded ? 'chevron-up' : 'chevron-down');
            MasteryToggle.appendChild(MasteryLabel);
            MasteryToggle.appendChild(MasteryChevron);
            MasteryToggle.addEventListener('click', () => {
                this.TopicMasteryExpanded = !this.TopicMasteryExpanded;
                this.RenderLessonsPanel();
            });
            MasteryBox.appendChild(MasteryToggle);
            if (this.TopicMasteryExpanded) {
                const MasteryGrid = document.createElement('div');
                MasteryGrid.className = 'TopicMasteryGrid';
                const MasteryBars = this.Lessons.GetTopicMasteryBars();
                for (let MIdx = Zero; MIdx < MasteryBars.length; MIdx += One) {
                    const BarItem = MasteryBars[MIdx];
                    const ItemEl = document.createElement('div');
                    ItemEl.className = 'TopicMasteryItem';
                    const Top = document.createElement('div');
                    Top.className = 'LessonCourseHeader';
                    const TName = document.createElement('span');
                    TName.textContent = BarItem.Topic;
                    const TPct = document.createElement('span');
                    TPct.className = 'StatsOpeningMeta';
                    TPct.textContent = `${BarItem.Percent}% (${BarItem.Completed}/${BarItem.Total})`;
                    Top.appendChild(TName);
                    Top.appendChild(TPct);
                    const BTrack = document.createElement('div');
                    BTrack.className = 'ReviewProgressTrack';
                    const BFill = document.createElement('div');
                    BFill.className = 'ReviewProgressFill';
                    BFill.style.width = `${BarItem.Percent}%`;
                    BTrack.appendChild(BFill);
                    ItemEl.appendChild(Top);
                    ItemEl.appendChild(BTrack);
                    MasteryGrid.appendChild(ItemEl);
                }
                MasteryBox.appendChild(MasteryGrid);
            }
            LeftCol.appendChild(MasteryBox);

            // Renders collapsible Academy cards on the right column (Lessons, Openings, or 3 Theory Lab categories).
            const CurrentElo = ComputedStats.MergedElo;
            const IsOpeningsMode = this.AcademyTrackMode === 'openings';
            const IsTheoryMode = this.AcademyTrackMode === 'theory';
            const AllCourses = IsTheoryMode && typeof this.Lessons.GetTheoryCourses === 'function'
                ? this.Lessons.GetTheoryCourses()
                : (IsOpeningsMode && typeof this.Lessons.GetOpeningCourses === 'function'
                    ? this.Lessons.GetOpeningCourses()
                    : this.Lessons.GetAllCourses());
            if (!this.ExpandedBandMap || typeof this.ExpandedBandMap !== 'object') {
                const ActiveBandIdx = typeof this.Lessons.ResolveBandIndexForElo === 'function'
                    ? this.Lessons.ResolveBandIndexForElo(CurrentElo)
                    : Zero;
                this.ExpandedBandMap = {};
                this.ExpandedBandMap[ActiveBandIdx] = true;
            }
            if (!this.ExpandedTheoryMap || typeof this.ExpandedTheoryMap !== 'object') {
                this.ExpandedTheoryMap = { 0: true };
            }
            const ActiveExpandMap = IsTheoryMode ? this.ExpandedTheoryMap : this.ExpandedBandMap;
            for (let CIdx = Zero; CIdx < AllCourses.length; CIdx += One) {
                const Course = AllCourses[CIdx];
                const Prog = IsTheoryMode && typeof this.Lessons.GetTheoryCourseProgress === 'function'
                    ? this.Lessons.GetTheoryCourseProgress(CIdx)
                    : (IsOpeningsMode && typeof this.Lessons.GetOpeningCourseProgress === 'function'
                        ? this.Lessons.GetOpeningCourseProgress(CIdx)
                        : this.Lessons.GetCourseProgress(CIdx));
                const BandUnlocked = IsTheoryMode ? true : this.Lessons.IsCourseUnlocked(CIdx, CurrentElo);
                const IsExpanded = Boolean(ActiveExpandMap[CIdx]);
                const CourseCard = document.createElement('div');
                CourseCard.className = IsExpanded ? 'LessonCourseCard' : 'LessonCourseCard AcademyBandCardCollapsed';

                const HeaderRow = document.createElement('div');
                HeaderRow.className = 'AcademyBandHeaderRow';
                const ToggleBtn = document.createElement('button');
                ToggleBtn.type = 'button';
                ToggleBtn.className = 'AcademyBandToggleBtn';
                const TitleGroup = document.createElement('div');
                TitleGroup.className = 'AcademyBandTitleGroup';
                const CTitle = document.createElement('strong');
                CTitle.textContent = `${Course.BandLabel}: ${Course.Title}`;
                const Meta = document.createElement('div');
                Meta.className = 'LessonCourseMeta';
                Meta.textContent = `${Course.CoachName} · ${Prog.Percent}% complete`;
                TitleGroup.appendChild(CTitle);
                TitleGroup.appendChild(Meta);
                const BandChevron = document.createElement('i');
                BandChevron.className = 'AcademyBandChevron';
                BandChevron.setAttribute('data-lucide', IsExpanded ? 'chevron-up' : 'chevron-down');
                ToggleBtn.appendChild(TitleGroup);
                ToggleBtn.appendChild(BandChevron);
                const BandToggleIdx = CIdx;
                ToggleBtn.addEventListener('click', () => {
                    ActiveExpandMap[BandToggleIdx] = !ActiveExpandMap[BandToggleIdx];
                    this.RenderLessonsPanel();
                });
                HeaderRow.appendChild(ToggleBtn);

                if (!BandUnlocked && CIdx > Zero) {
                    const TestBtn = document.createElement('button');
                    TestBtn.type = 'button';
                    TestBtn.className = 'SecondaryButton';
                    TestBtn.textContent = 'Test Out →';
                    const BandTarget = CIdx;
                    TestBtn.addEventListener('click', () => this.StartBandTestOut(BandTarget));
                    HeaderRow.appendChild(TestBtn);
                } else {
                    const CBadge = document.createElement('span');
                    CBadge.className = 'Badge';
                    CBadge.textContent = `${Prog.Completed}/${Prog.Total}`;
                    HeaderRow.appendChild(CBadge);
                }
                CourseCard.appendChild(HeaderRow);

                const Track = document.createElement('div');
                Track.className = 'ReviewProgressTrack';
                const Fill = document.createElement('div');
                Fill.className = 'ReviewProgressFill';
                Fill.style.width = `${Prog.Percent}%`;
                Track.appendChild(Fill);
                CourseCard.appendChild(Track);

                if (IsExpanded) {
                    const BandBody = document.createElement('div');
                    BandBody.className = 'AcademyBandBody';
                    if (!IsTheoryMode) {
                        const BandImg = document.createElement('img');
                        BandImg.className = 'AcademyBandArt';
                        BandImg.alt = Course.Title;
                        BandImg.src = `Assets/EloArt/Band${CIdx + One}.svg`;
                        BandImg.addEventListener('error', () => {
                            BandImg.style.display = 'none';
                        });
                        BandBody.appendChild(BandImg);
                    }
                    if (Course.Goal) {
                        const GoalEl = document.createElement('div');
                        GoalEl.className = 'ReviewCoachText';
                        GoalEl.textContent = `Goal: ${Course.Goal}`;
                        BandBody.appendChild(GoalEl);
                    }
                    const TreeBranch = document.createElement('div');
                    TreeBranch.className = 'SkillTreeBranch';
                    for (let LIdx = Zero; LIdx < Course.Lessons.length; LIdx += One) {
                        const Lesson = Course.Lessons[LIdx];
                        const Unlocked = this.Lessons.IsLessonUnlocked(Lesson.Id, CurrentElo);
                        const Completed = this.Lessons.IsLessonCompleted(Lesson.Id);
                        const Stars = this.Lessons.GetLessonStars(Lesson.Id);
                        const RowBtn = document.createElement('button');
                        RowBtn.type = 'button';
                        RowBtn.disabled = !Unlocked;
                        RowBtn.className = 'LessonRow' + (Completed ? ' LessonRowCompleted' : '') + (!Unlocked ? ' LessonRowLocked' : '');
                        const Left = document.createElement('div');
                        Left.className = 'LessonRowLeft';
                        const LName = document.createElement('span');
                        LName.textContent = Lesson.Title;
                        const LCat = document.createElement('span');
                        LCat.className = 'LessonCategoryTag';
                        const IsAiLesson = String(Lesson.Id || '').startsWith('ai_');
                        const IsBasicsLesson = Lesson.Id === 'basics_piece_movement';
                        const IsOpeningLesson = String(Lesson.Id || '').startsWith('op_');
                        const IsTheoryLesson = String(Lesson.Id || '').startsWith('th_');
                        const BaseTag = IsTheoryLesson
                            ? (Lesson.Tag || Lesson.Category)
                            : (IsOpeningLesson
                                ? `${Lesson.Eco ? `${Lesson.Eco} · ` : ''}${Lesson.Side || 'Opening'}`
                                : (IsBasicsLesson
                                    ? 'Basics · Optional (Skippable)'
                                    : (IsAiLesson ? `${Lesson.Category} · AI` : Lesson.Category)));
                        LCat.textContent = Stars > Zero ? `${BaseTag} · ${'★'.repeat(Stars)}` : BaseTag;
                        Left.appendChild(LName);
                        Left.appendChild(LCat);
                        const StatusIcon = document.createElement('i');
                        StatusIcon.setAttribute('data-lucide', Completed ? 'check-circle-2' : (Unlocked ? 'play-circle' : 'lock'));
                        RowBtn.appendChild(Left);
                        RowBtn.appendChild(StatusIcon);
                        RowBtn.addEventListener('click', () => this.StartLessonWalkthrough(Lesson.Id));
                        TreeBranch.appendChild(RowBtn);
                    }
                    BandBody.appendChild(TreeBranch);
                    CourseCard.appendChild(BandBody);
                }
                RightCol.appendChild(CourseCard);
            }
            RoadmapGrid.appendChild(LeftCol);
            RoadmapGrid.appendChild(RightCol);
            BodyWrap.appendChild(RoadmapGrid);
            this.RefreshIcons();
            this.CloseMobileSheet();
            this.SyncMobileBoardShell();
            return;
        }

        // Rebuilds fresh single-panel layout for non-roadmap Academy phases (testout, movie, step, drill, complete).
        this.LessonsBox.innerHTML = '';
        const Panel = document.createElement('div');
        Panel.className = 'Panel';
        const Stack = document.createElement('div');
        Stack.className = 'TournamentStack';

        // Renders the 3-position Band Placement / Test-Out Challenge view.
        if (this.LessonPhase === 'testout' && this.BandTestState) {
            const StateObj = this.BandTestState;
            const Title = document.createElement('h3');
            const Icon = document.createElement('i');
            Icon.setAttribute('data-lucide', 'award');
            const Label = document.createElement('span');
            Label.textContent = `Band Test-Out (${StateObj.BandLabel})`;
            Title.appendChild(Icon);
            Title.appendChild(Label);
            Panel.appendChild(Title);
            const Card = document.createElement('div');
            Card.className = 'LessonCoachCard';
            const Head = document.createElement('div');
            Head.className = 'LessonCourseHeader';
            const PosLabel = document.createElement('strong');
            PosLabel.textContent = `Challenge ${Math.min(StateObj.Index + One, StateObj.Positions.length)} of ${StateObj.Positions.length}`;
            const ScoreBadge = document.createElement('span');
            ScoreBadge.className = 'Badge BadgeYourTurn';
            ScoreBadge.textContent = `Score: ${StateObj.Score}/${StateObj.Positions.length}`;
            Head.appendChild(PosLabel);
            Head.appendChild(ScoreBadge);
            Card.appendChild(Head);
            const CurPos = StateObj.Positions[StateObj.Index];
            const Body = document.createElement('div');
            Body.className = 'ReviewCoachText';
            this.AiCoach.RenderMarkdownInto(Body, CurPos ? CurPos.Prompt : 'Test complete!');
            Card.appendChild(Body);
            if (this.LessonStepFeedback) {
                const Feed = document.createElement('div');
                Feed.className = 'RetryMistakeStatus';
                this.AiCoach.RenderMarkdownInto(Feed, this.LessonStepFeedback);
                Card.appendChild(Feed);
            }
            Stack.appendChild(Card);
            const BackRow = document.createElement('div');
            BackRow.className = 'Controls';
            const ExitBtn = document.createElement('button');
            ExitBtn.type = 'button';
            ExitBtn.className = 'SecondaryButton';
            ExitBtn.textContent = 'Back to Academy';
            ExitBtn.addEventListener('click', () => this.OpenLessonsRoadmap());
            BackRow.appendChild(ExitBtn);
            Stack.appendChild(BackRow);
            Panel.appendChild(Stack);
            this.LessonsBox.appendChild(Panel);
            this.RefreshIcons();
            return;
        }

        // Renders the active Lesson header (Walkthrough, Mastery Drill, or Complete).
        const Entry = this.ActiveLessonEntry;
        const Title = document.createElement('h3');
        const Icon = document.createElement('i');
        Icon.setAttribute('data-lucide', 'graduation-cap');
        const Label = document.createElement('span');
        Label.textContent = Entry.Lesson.Title;
        Title.appendChild(Icon);
        Title.appendChild(Label);
        Panel.appendChild(Title);

        const CoachCard = document.createElement('div');
        CoachCard.className = 'LessonCoachCard';
        const PhaseRow = document.createElement('div');
        PhaseRow.className = 'LessonCourseHeader';
        const CoachSpan = document.createElement('strong');
        CoachSpan.textContent = `${Entry.Course.CoachName} (${Entry.Course.BandLabel})`;
        const PhaseBadge = document.createElement('span');
        PhaseBadge.className = 'Badge BadgeYourTurn';
        PhaseBadge.textContent = this.LessonPhase === 'movie'
            ? `Coach Briefing ${this.MovieBeatIndex + One}/${(Entry.Lesson.Movie || []).length}`
            : (this.LessonPhase === 'walkthrough'
                ? `Practice ${this.LessonStepIndex + One}/${Entry.Lesson.Steps.length}`
                : (this.LessonPhase === 'drill'
                    ? (() => {
                        if (!this.ActiveDrillPlan) {
                            this.ActiveDrillPlan = this.BuildDrillSkillPlan(Entry);
                        }
                        const CurCheck = this.State ? this.ComputeDrillChecklist(this.State) : { Items: [] };
                        const DoneCount = CurCheck.Items.filter((I) => I.Done).length;
                        return `Skill Challenge · ${DoneCount}/${Math.max(One, CurCheck.Items.length)}`;
                    })()
                    : 'Completed!'));
        PhaseRow.appendChild(CoachSpan);
        PhaseRow.appendChild(PhaseBadge);
        CoachCard.appendChild(PhaseRow);

        const BodyText = document.createElement('div');
        BodyText.className = 'ReviewCoachText';
        if (this.LessonPhase === 'movie') {
            const Beats = Entry.Lesson.Movie || [];
            const Beat = Beats[this.MovieBeatIndex] || null;
            if (Beat && Beat.Title) {
                const BeatTitle = document.createElement('strong');
                BeatTitle.textContent = Beat.Title;
                CoachCard.appendChild(BeatTitle);
            }
            this.AiCoach.RenderMarkdownInto(BodyText, Beat ? Beat.Narration : Entry.Lesson.Summary);
        } else if (this.LessonPhase === 'walkthrough') {
            const Step = Entry.Lesson.Steps[this.LessonStepIndex];
            this.AiCoach.RenderMarkdownInto(BodyText, Step ? Step.Prompt : Entry.Lesson.Summary);
        } else if (this.LessonPhase === 'drill') {
            const Headline = (this.ActiveDrillPlan && this.ActiveDrillPlan.GoalHeadline)
                || (Entry.Lesson.Drill && Entry.Lesson.Drill.GoalText)
                || 'Demonstrate the lesson skill on the board.';
            BodyText.textContent = `Skill Challenge: ${Headline}`;
        } else {
            const Reward = this.LastLessonReward || { XpEarned: XpPerLessonBase, Stars: MaxStarsPerLesson };
            BodyText.textContent = `Lesson Mastered! ${'★'.repeat(Reward.Stars)} (+${Reward.XpEarned} XP) — next lesson unlocked!`;
        }
        CoachCard.appendChild(BodyText);
        if (this.LessonStepFeedback) {
            const Feed = document.createElement('div');
            Feed.className = 'RetryMistakeStatus';
            this.AiCoach.RenderMarkdownInto(Feed, this.LessonStepFeedback);
            CoachCard.appendChild(Feed);
        }

        // Always displays the live verifiable skill checklist during a drill (auto-verifies on every move).
        if (this.LessonPhase === 'drill') {
            if (!this.ActiveDrillPlan) {
                this.ActiveDrillPlan = this.BuildDrillSkillPlan(Entry);
            }
            const LiveState = this.State || (this.Game ? this.Game.GetState() : null);
            const Check = LiveState ? this.ComputeDrillChecklist(LiveState) : { Items: [] };
            if (Check.Items.length > Zero) {
                const ChecklistBox = document.createElement('div');
                ChecklistBox.className = 'SettingsSection DrillChecklistBox';
                const ClTitle = document.createElement('strong');
                ClTitle.textContent = 'Live Skill Checklist (auto-verifies on every move)';
                ChecklistBox.appendChild(ClTitle);
                for (let Idx = Zero; Idx < Check.Items.length; Idx += One) {
                    const Item = Check.Items[Idx];
                    const Row = document.createElement('div');
                    Row.className = Item.Done ? 'StatsKingdomBotChip BotDefeated' : 'StatsKingdomBotChip';
                    Row.textContent = Item.Done ? `✓ ${Item.Label}` : `○ ${Item.Label}`;
                    ChecklistBox.appendChild(Row);
                }
                CoachCard.appendChild(ChecklistBox);
            }
        }

        // Adds an interactive "Ask Coach" Q&A box inside every active lesson phase.
        if (this.LessonPhase !== 'complete') {
            const AskRow = document.createElement('div');
            AskRow.className = 'ReviewAskRow';
            const AskInput = document.createElement('input');
            AskInput.type = 'text';
            AskInput.className = 'TextInput';
            AskInput.placeholder = `Ask ${Entry.Course.CoachName} anything about this...`;
            const AskBtn = document.createElement('button');
            AskBtn.type = 'button';
            AskBtn.className = 'SecondaryButton';
            AskBtn.disabled = this.LessonAiLoading;
            AskBtn.textContent = this.LessonAiLoading ? '...' : 'Ask';
            const SubmitQ = () => {
                const Q = String(AskInput.value || '').trim();
                if (Q) {
                    this.SubmitLessonAskCoach(Q);
                }
            };
            AskBtn.addEventListener('click', SubmitQ);
            AskInput.addEventListener('keydown', (Ev) => {
                if (Ev.key === 'Enter') {
                    SubmitQ();
                }
            });
            AskRow.appendChild(AskInput);
            AskRow.appendChild(AskBtn);
            CoachCard.appendChild(AskRow);
            if (this.LessonAiAnswer) {
                const AnsBox = document.createElement('div');
                AnsBox.className = 'BotSpeechBubble';
                this.AiCoach.RenderMarkdownInto(AnsBox, this.LessonAiAnswer);
                CoachCard.appendChild(AnsBox);
            }
        }
        Stack.appendChild(CoachCard);

        // Renders user-paced Continue, Board Movie, Hint, Retry, Next Lesson, and Back controls.
        const ActionRow = document.createElement('div');
        ActionRow.className = 'Controls';
        if (this.LessonPhase === 'movie') {
            const Beats = Entry.Lesson.Movie || [];
            const IsLastBeat = this.MovieBeatIndex + One >= Beats.length;
            const NextBeatBtn = document.createElement('button');
            NextBeatBtn.type = 'button';
            NextBeatBtn.className = 'PrimaryButton';
            NextBeatBtn.textContent = IsLastBeat ? 'Start Practice →' : 'Next Slide →';
            NextBeatBtn.addEventListener('click', () => {
                if (IsLastBeat) {
                    this.StopLessonBoardMovie();
                    this.LessonPhase = 'walkthrough';
                    this.LessonStepFeedback = '';
                    this.LessonAiAnswer = '';
                    this.LoadCurrentWalkthroughStep();
                } else {
                    this.MovieBeatIndex += One;
                    this.RenderCurrentMovieBeat();
                }
            });
            ActionRow.appendChild(NextBeatBtn);
            const SkipBtn = document.createElement('button');
            SkipBtn.type = 'button';
            SkipBtn.className = 'SecondaryButton';
            SkipBtn.textContent = 'Skip to Practice';
            SkipBtn.addEventListener('click', () => {
                this.StopLessonBoardMovie();
                this.LessonPhase = 'walkthrough';
                this.LessonStepFeedback = '';
                this.LessonAiAnswer = '';
                this.LoadCurrentWalkthroughStep();
            });
            ActionRow.appendChild(SkipBtn);
        }
        if (this.LessonPhase === 'walkthrough' && this.LessonStepPassed) {
            const ContinueBtn = document.createElement('button');
            ContinueBtn.type = 'button';
            ContinueBtn.className = 'PrimaryButton';
            ContinueBtn.textContent = 'Continue →';
            ContinueBtn.addEventListener('click', () => this.AdvanceWalkthroughStep());
            ActionRow.appendChild(ContinueBtn);
        } else if (this.LessonPhase === 'walkthrough') {
            const MovieBtn = document.createElement('button');
            MovieBtn.type = 'button';
            MovieBtn.className = 'SecondaryButton';
            MovieBtn.textContent = 'Replay Briefing';
            MovieBtn.addEventListener('click', () => this.StartLessonBoardMovie());
            ActionRow.appendChild(MovieBtn);
        }
        if (this.LessonPhase === 'walkthrough' || this.LessonPhase === 'drill') {
            const HintBtn = document.createElement('button');
            HintBtn.type = 'button';
            HintBtn.className = 'SecondaryButton';
            HintBtn.textContent = 'Hint';
            HintBtn.addEventListener('click', () => this.ShowLessonHint());
            ActionRow.appendChild(HintBtn);
        }
        if (this.LessonPhase === 'drill') {
            const RetryBtn = document.createElement('button');
            RetryBtn.type = 'button';
            RetryBtn.className = 'SecondaryButton';
            RetryBtn.textContent = 'Retry Drill';
            RetryBtn.addEventListener('click', () => this.StartLessonMasteryDrill());
            ActionRow.appendChild(RetryBtn);
        }
        if (this.LessonPhase === 'complete') {
            const NextEntry = this.Lessons.GetNextLessonEntry(Entry.Lesson.Id);
            if (NextEntry) {
                const NextBtn = document.createElement('button');
                NextBtn.type = 'button';
                NextBtn.className = 'PrimaryButton';
                NextBtn.textContent = `Next: ${NextEntry.Lesson.Title}`;
                NextBtn.addEventListener('click', () => this.StartLessonWalkthrough(NextEntry.Lesson.Id));
                ActionRow.appendChild(NextBtn);
            }
        }
        const BackBtn = document.createElement('button');
        BackBtn.type = 'button';
        BackBtn.className = 'SecondaryButton';
        BackBtn.textContent = 'All Courses';
        BackBtn.addEventListener('click', () => this.OpenLessonsRoadmap());
        ActionRow.appendChild(BackBtn);
        Stack.appendChild(ActionRow);
        Panel.appendChild(Stack);
        this.LessonsBox.appendChild(Panel);
        this.RefreshIcons();
        this.SyncMobileBoardShell();
    }

    // Requests a DeepSeek v4.1 Flash AI Coach explanation for a Game Review move.
    RequestAiReviewExplanation(MoveReview) {
        // Sends Stockfish facts to /api/Coach and updates the Coach card when the reply arrives.
        if (!MoveReview || !this.ActiveReviewReport || !this.AiCoach) {
            return;
        }
        const TargetFrame = MoveReview.FrameIndex;
        const SourceState = this.ReviewingGame || this.State;
        const BotElo = SourceState ? (SourceState.BotElo || DefaultBotElo) : DefaultBotElo;
        this.AiCoach.ExplainReviewMove({
            CoachName: this.ActiveReviewReport.CoachName,
            CoachTrait: GetBotPersonality(BotElo).Trait,
            Fen: MoveReview.AfterFen || MoveReview.BeforeFen,
            ActorLabel: MoveReview.HeaderLabel,
            PlayedSan: MoveReview.PlayedSan,
            Classification: MoveReview.Classification ? MoveReview.Classification.Label : '',
            EvalBefore: MoveReview.EvalBeforeLabel,
            EvalAfter: MoveReview.EvalLabel,
            BestMoveSan: MoveReview.BestMoveSan,
            BestLine: MoveReview.BestLineText,
            RefutationLine: MoveReview.RefutationLineText,
            LocalSummary: MoveReview.CoachText,
            PlayerHistoryDigest: this.BuildPlayerHistoryDigest()
        }).then((ReplyText) => {
            if (!ReplyText || !this.ActiveReviewReport) {
                return;
            }
            MoveReview.AiCoachText = ReplyText;
            if (this.ViewedFrameIndex === TargetFrame) {
                this.RenderGameReviewPanel();
            }
        });
    }

    // Sends a user's "Ask Coach Why?" question to DeepSeek v4.1 Flash grounded in Stockfish.
    SubmitReviewAskWhy(MoveReview, QuestionText) {
        // Shows loading state, queries /api/Coach, and speaks or displays the response.
        if (!MoveReview || !this.ActiveReviewReport || this.ReviewAiLoading) {
            return;
        }
        this.ReviewAiLoading = true;
        this.ReviewAiAnswer = 'Coach is thinking...';
        this.RenderGameReviewPanel();
        const SourceState = this.ReviewingGame || this.State;
        const BotElo = SourceState ? (SourceState.BotElo || DefaultBotElo) : DefaultBotElo;
        this.AiCoach.AskCoachWhy({
            CoachName: this.ActiveReviewReport.CoachName,
            CoachTrait: GetBotPersonality(BotElo).Trait,
            Fen: MoveReview.AfterFen || MoveReview.BeforeFen,
            PlayedSan: MoveReview.PlayedSan,
            Classification: MoveReview.Classification ? MoveReview.Classification.Label : '',
            EvalBefore: MoveReview.EvalBeforeLabel,
            EvalAfter: MoveReview.EvalLabel,
            BestMoveSan: MoveReview.BestMoveSan,
            BestLine: MoveReview.BestLineText,
            RefutationLine: MoveReview.RefutationLineText,
            Question: QuestionText,
            PlayerHistoryDigest: this.BuildPlayerHistoryDigest()
        }).then((ReplyText) => {
            this.ReviewAiLoading = false;
            this.ReviewAiAnswer = ReplyText || 'AI Coach requires OPENROUTER_API_KEY configured in Vercel Environment Variables.';
            this.RenderGameReviewPanel();
        });
    }

    // Animates a Stockfish refutation or best-move PV line step-by-step on the board.
    PlayReviewLineOnBoard(StartFen, PvMoves) {
        // Steps through PvMoves on a scratch board every ReplayStepDelayMs with arrows.
        this.StopReviewLineReplay();
        if (!StartFen || !Array.isArray(PvMoves) || PvMoves.length === Zero) {
            return;
        }
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        if (!Scratch.LoadFen(StartFen)) {
            return;
        }
        this.Board.ApplyHistoricalFrame({
            Fen: StartFen,
            LastMove: null,
            CheckedKingSquare: null,
            CheckmatedKingSquare: null
        });
        let Cursor = Zero;
        const StepLine = () => {
            if (Cursor >= PvMoves.length) {
                this.ReviewReplayTimerId = null;
                return;
            }
            const Uci = PvMoves[Cursor];
            Cursor += One;
            if (!Uci || Uci.length < Four || !Scratch.PlayerMove(Uci)) {
                this.ReviewReplayTimerId = null;
                return;
            }
            const StateSnap = Scratch.GetState();
            this.Board.SetReviewArrow(Uci.slice(Zero, Two), Uci.slice(Two, Four));
            this.Board.ApplyHistoricalFrame({
                Fen: StateSnap.Fen,
                LastMove: Uci,
                CheckedKingSquare: StateSnap.CheckedKingSquare,
                CheckmatedKingSquare: StateSnap.CheckmatedKingSquare
            });
            this.Feedback.PlayMove();
            this.ReviewReplayTimerId = setTimeout(StepLine, ReplayStepDelayMs);
        };
        this.ReviewReplayTimerId = setTimeout(StepLine, PuzzleReplyDelayMs);
    }

    // Stops any active Game Review PV line animation.
    StopReviewLineReplay() {
        // Clears ReviewReplayTimerId if currently scheduled.
        if (this.ReviewReplayTimerId !== null) {
            clearTimeout(this.ReviewReplayTimerId);
            this.ReviewReplayTimerId = null;
        }
    }

    // Plays the adaptive interactive Coach Briefing & animated Board Movie with auto-advance.
    StartLessonBoardMovie() {
        // Adapts Beat 1 using the player's past 10 games via DeepSeek and auto-advances slides.
        if (!this.ActiveLessonEntry || !this.ActiveLessonEntry.Lesson.Movie) {
            this.LessonPhase = 'walkthrough';
            this.LoadCurrentWalkthroughStep();
            return;
        }
        this.StopLessonBoardMovie();
        const Beats = this.ActiveLessonEntry.Lesson.Movie;
        if (Beats.length === Zero) {
            this.LessonPhase = 'walkthrough';
            this.LoadCurrentWalkthroughStep();
            return;
        }
        this.LessonPhase = 'movie';
        this.MovieBeatIndex = Zero;
        const MovieResult = this.Lessons.RecordMovieWatched();
        const XpGain = MovieResult ? MovieResult.XpGain : Zero;
        if (this.StatsView) {
            const DailyUpdate = this.StatsView.TouchDailyStreak();
            if (DailyUpdate.Changed) {
                this.ShowStreakCelebration(DailyUpdate.PrevDays, DailyUpdate.NewDays, 'd', DailyUpdate.WasFrozen, 'Daily Streak');
            }
        }
        this.LessonStepFeedback = XpGain > Zero ? `Daily Quest complete! +${XpGain} XP` : '';
        const Entry = this.ActiveLessonEntry;
        const HistoryDigest = this.BuildPlayerHistoryDigest();
        const SavedTricks = this.Lessons.GetMentalTricks();
        const TricksDigest = SavedTricks.map((Item) => `- (${Item.Category}) ${Item.Text}`).join('\n');
        if (HistoryDigest || TricksDigest) {
            this.AiCoach.AdaptLessonToPlayer({
                CoachName: Entry.Course.CoachName,
                CoachTrait: GetBotPersonality(Entry.Course.CoachElo).Trait,
                LessonTitle: Entry.Lesson.Title,
                Topic: Entry.Lesson.Category,
                Fen: Beats[Zero].Fen,
                ContextNote: Beats[Zero].Narration,
                PlayerHistoryDigest: HistoryDigest,
                MentalTricksDigest: TricksDigest
            }).then((AdaptedIntro) => {
                if (AdaptedIntro && Entry.Lesson.Movie && Entry.Lesson.Movie[Zero]) {
                    Entry.Lesson.Movie[Zero].Narration = AdaptedIntro;
                    if (this.LessonPhase === 'movie' && this.MovieBeatIndex === Zero) {
                        this.RenderLessonsPanel();
                    }
                }
            });
        }
        this.RenderCurrentMovieBeat();
    }

    // Renders the current Coach Briefing beat, animates its demo move, and speaks narration.
    RenderCurrentMovieBeat() {
        // Displays the beat's position, arrows, TTS narration, and optional demo move at user pace.
        this.StopLessonBoardMovie();
        if (!this.ActiveLessonEntry || this.LessonPhase !== 'movie') {
            return;
        }
        const Beats = this.ActiveLessonEntry.Lesson.Movie || [];
        const Beat = Beats[this.MovieBeatIndex];
        if (!Beat) {
            this.LessonPhase = 'walkthrough';
            this.LessonStepFeedback = '';
            this.LoadCurrentWalkthroughStep();
            return;
        }
        const Scratch = new ChessGame();
        Scratch.Initialize();
        Scratch.Start(DefaultBotElo, '', One, 'w', false, true);
        Scratch.LoadFen(Beat.Fen);
        const SideWhite = this.ReviewEngine.IsWhiteTurnFromFen(Beat.Fen);
        this.Board.SetFlipped(!SideWhite);
        this.Board.SetHintSquare(Beat.HighlightSquare || null);
        this.Board.SetReviewArrow(Beat.ArrowFrom || null, Beat.ArrowTo || null);
        this.Board.ApplyHistoricalFrame({
            Fen: Beat.Fen,
            LastMove: null,
            CheckedKingSquare: null,
            CheckmatedKingSquare: null
        });
        this.Status.SetMessage(`${this.ActiveLessonEntry.Course.CoachName}: ${Beat.Title || 'Lesson Briefing'}`);
        this.Status.Render({ Turn: SideWhite ? 'w' : 'b', GameOver: false, Result: '' });
        this.Feedback.SpeakBotLine(Beat.Narration, this.ActiveLessonEntry.Course.CoachElo);
        this.RenderLessonsPanel();

        // Loops the beat's demo move continuously like a video while this Board Movie slide is active.
        const DemoMoveUci = (Beat.MoveUci && Beat.MoveUci.length >= Four)
            ? Beat.MoveUci
            : ((Beat.ArrowFrom && Beat.ArrowTo) ? `${Beat.ArrowFrom}${Beat.ArrowTo}` : '');
        if (DemoMoveUci && DemoMoveUci.length >= Four) {
            const MovieStartDelayMs = 950;
            const MovieHoldAfterMs = 1750;
            const RunMovieLoop = () => {
                if (this.LessonPhase !== 'movie') {
                    return;
                }
                const LoopScratch = new ChessGame();
                LoopScratch.Initialize();
                LoopScratch.Start(DefaultBotElo, '', One, 'w', false, true);
                LoopScratch.LoadFen(Beat.Fen);
                this.Board.SetHintSquare(Beat.HighlightSquare || null);
                this.Board.SetReviewArrow(Beat.ArrowFrom || null, Beat.ArrowTo || null);
                this.Board.ApplyHistoricalFrame({
                    Fen: Beat.Fen,
                    LastMove: null,
                    CheckedKingSquare: null,
                    CheckmatedKingSquare: null
                });
                this.MovieTimerId = setTimeout(() => {
                    if (this.LessonPhase !== 'movie') {
                        return;
                    }
                    if (LoopScratch.PlayerMove(DemoMoveUci)) {
                        const NextSnap = LoopScratch.GetState();
                        this.Board.ApplyHistoricalFrame({
                            Fen: NextSnap.Fen,
                            LastMove: DemoMoveUci,
                            CheckedKingSquare: NextSnap.CheckedKingSquare,
                            CheckmatedKingSquare: NextSnap.CheckmatedKingSquare
                        });
                        this.Feedback.PlayMove();
                    }
                    this.MovieTimerId = setTimeout(() => {
                        RunMovieLoop();
                    }, MovieHoldAfterMs);
                }, MovieStartDelayMs);
            };
            this.MovieTimerId = setTimeout(() => {
                if (this.LessonPhase !== 'movie') {
                    return;
                }
                if (Scratch.PlayerMove(DemoMoveUci)) {
                    const NextSnap = Scratch.GetState();
                    this.Board.ApplyHistoricalFrame({
                        Fen: NextSnap.Fen,
                        LastMove: DemoMoveUci,
                        CheckedKingSquare: NextSnap.CheckedKingSquare,
                        CheckmatedKingSquare: NextSnap.CheckmatedKingSquare
                    });
                    this.Feedback.PlayMove();
                }
                this.MovieTimerId = setTimeout(() => {
                    RunMovieLoop();
                }, MovieHoldAfterMs);
            }, MovieStartDelayMs);
        }
    }

    // Advances to the next walkthrough step cleanly and cancels any pending auto-advance timer.
    AdvanceWalkthroughStep() {
        // Resets step flags and loads the next walkthrough step or Mastery Drill.
        this.ClearLessonAdvanceTimer();
        this.Busy = false;
        this.LessonStepPassed = false;
        this.LessonStepIndex += One;
        this.LessonStepFeedback = '';
        this.LessonAiAnswer = '';
        this.LoadCurrentWalkthroughStep();
    }

    // Cancels any pending walkthrough auto-advance timeout.
    ClearLessonAdvanceTimer() {
        // Clears LessonAdvanceTimerId when active.
        if (this.LessonAdvanceTimerId !== null) {
            clearTimeout(this.LessonAdvanceTimerId);
            this.LessonAdvanceTimerId = null;
        }
    }

    // Summarizes the player's last 10 saved games and Deep Insights for AI Coach personalization.
    BuildPlayerHistoryDigest() {
        // Compiles recent openings, outcomes, move counts, phase accuracy, and blundered pieces.
        const Recent = this.Store.LoadGames().slice(Zero, PastGamesDigestLimit);
        const Insights = this.StatsView.LoadInsights();
        const Lines = [];
        for (let Index = Zero; Index < Recent.length; Index += One) {
            const G = Recent[Index];
            const Side = G.PlayerColor === 'b' ? 'Black' : 'White';
            const Outcome = this.StatsView.ClassifyRecordOutcome(G) || 'ongoing';
            const Opening = G.OpeningName || 'Unclassified';
            const Preview = (G.SanHistory || []).slice(Zero, PastGamesSanPreview).join(' ');
            Lines.push(`Opening accuracy avg: ${Math.round(Insights.OpeningSum / Insights.OpeningCount)}%.`);
        }
        if (Insights.MiddlegameCount > Zero) {
            Lines.push(`Middlegame accuracy avg: ${Math.round(Insights.MiddlegameSum / Insights.MiddlegameCount)}%.`);
        }
        if (Insights.EndgameCount > Zero) {
            Lines.push(`Endgame accuracy avg: ${Math.round(Insights.EndgameSum / Insights.EndgameCount)}%.`);
        }
        return Lines.join('\n');
    }

    // Answers a student's free-text "Ask Coach" question during a lesson using DeepSeek v4.1 Flash.
    SubmitLessonAskCoach(QuestionText) {
        // Queries /api/Coach with the current lesson FEN and past-10-games digest.
        if (!this.ActiveLessonEntry || this.LessonAiLoading) {
            return;
        }
        this.LessonAiLoading = true;
        this.LessonAiAnswer = `${this.ActiveLessonEntry.Course.CoachName} is thinking...`;
        this.RenderLessonsPanel();
        const Entry = this.ActiveLessonEntry;
        const Step = Entry.Lesson.Steps[this.LessonStepIndex] || Entry.Lesson.Steps[Zero];
        const CurrentFen = (this.State && this.State.Fen) ? this.State.Fen : (Step ? Step.Fen : '');
        const ExpectedSan = (Step && Step.ExpectedMoves)
            ? Step.ExpectedMoves.map((U) => this.ReviewEngine.UciToSan(Step.Fen, U)).join(' / ')
            : '';
        this.AiCoach.ExplainLessonMoment({
            CoachName: Entry.Course.CoachName,
            CoachTrait: GetBotPersonality(Entry.Course.CoachElo).Trait,
            LessonTitle: Entry.Lesson.Title,
            Topic: Entry.Lesson.Category,
            Fen: CurrentFen,
            ExpectedSan: ExpectedSan,
            ContextNote: Step ? Step.Prompt : Entry.Lesson.Summary,
            Question: QuestionText,
            PlayerHistoryDigest: this.BuildPlayerHistoryDigest()
        }).then((ReplyText) => {
            this.LessonAiLoading = false;
            this.LessonAiAnswer = ReplyText || 'Add OPENROUTER_API_KEY in Vercel Environment Variables to enable live AI Coach Q&A!';
            if (ReplyText) {
                this.Feedback.SpeakBotLine(ReplyText, Entry.Course.CoachElo);
            }
            this.RenderLessonsPanel();
        });
    }

    // Stops any running Lesson Board Movie timer and cancels active TTS narration.
    StopLessonBoardMovie() {
        // Clears MovieTimerId and stops speechSynthesis cleanly.
        if (this.MovieTimerId !== null) {
            clearTimeout(this.MovieTimerId);
            this.MovieTimerId = null;
        }
        if (this.Feedback && typeof this.Feedback.StopSpeech === 'function') {
            this.Feedback.StopSpeech();
        }
    }

    // Starts a 3-position Placement Test-Out challenge to unlock a higher Elo band immediately.
    StartBandTestOut(BandIndex) {
        // Loads 3 signature positions from BandIndex - 1 onto the board; passing 2 of 3 unlocks BandIndex.
        const Positions = this.Lessons.BuildBandTestPositions(BandIndex);
        if (Positions.length === Zero) {
            return;
        }
        const TargetCourse = LessonCourses[BandIndex] || LessonCourses[Zero];
        this.ClearBotTimer();
        this.ClearLessonAdvanceTimer();
        this.StopLessonBoardMovie();
        this.BandTestState = {
            BandIndex: BandIndex,
            BandLabel: TargetCourse.BandLabel,
            Positions: Positions,
            Index: Zero,
            Score: Zero
        };
        this.LessonPhase = 'testout';
        this.LessonStepFeedback = 'Solve at least **2 of 3** positions to unlock this entire Elo band!';
        this.ActiveLessonEntry = null;
        this.GameStarted = true;
        this.Busy = false;
        if (this.BoardColumnBox) {
            this.BoardColumnBox.classList.remove('Hidden');
        }
        if (this.WorkspaceLayout) {
            this.WorkspaceLayout.classList.remove('PreGameLayout');
            this.WorkspaceLayout.classList.remove('AcademyWideLayout');
        }
        this.BotSelectorBox.classList.add('Hidden');
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.StatusBox.classList.remove('Hidden');
        this.LoadCurrentBandTestPosition();
    }

    // Loads the current Band Test-Out challenge position onto the board.
    LoadCurrentBandTestPosition() {
        // Applies the current test position FEN or finishes the test when all 3 are done.
        if (!this.BandTestState) {
            return;
        }
        const Pos = this.BandTestState.Positions[this.BandTestState.Index];
        if (!Pos) {
            const Passed = this.BandTestState.Score >= Two;
            if (Passed) {
                this.Lessons.UnlockBand(this.BandTestState.BandIndex);
                this.LessonGenStatus = `Band Test-Out passed (${this.BandTestState.Score}/3)! ${this.BandTestState.BandLabel} is now unlocked!`;
            } else {
                this.LessonGenStatus = `Scored ${this.BandTestState.Score}/3 — need 2/3 to test out. Try again anytime!`;
            }
            this.BandTestState = null;
            this.OpenLessonsRoadmap();
            return;
        }
        const SideToMove = this.ReviewEngine.IsWhiteTurnFromFen(Pos.Fen) ? 'w' : 'b';
        this.Game.Start(DefaultBotElo, '', One, SideToMove, false, false);
        this.Game.LoadFen(Pos.Fen);
        this.Board.SetFlipped(SideToMove === 'b');
        this.Board.SetHintSquare(Pos.HighlightSquare || null);
        this.Board.SetReviewArrow(null, null);
        this.Status.SetMessage(`Band Test-Out: ${this.BandTestState.Index + One}/${this.BandTestState.Positions.length}`);
        this.ApplyState(this.Game.GetState());
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.RenderLessonsPanel();
    }

    // Evaluates a player's move during the 3-position Band Placement Test-Out challenge.
    HandleBandTestMove(MoveUci) {
        // Scores the move against ExpectedMoves and advances to the next test position.
        if (!this.BandTestState || this.Busy) {
            return;
        }
        const Pos = this.BandTestState.Positions[this.BandTestState.Index];
        if (!Pos) {
            return;
        }
        const Correct = (Pos.ExpectedMoves || []).includes(MoveUci);
        if (Correct) {
            this.Game.PlayerMove(MoveUci);
            this.Feedback.PlayMove();
            this.BandTestState.Score += One;
            this.LessonStepFeedback = '**Correct!** Moving to next test position...';
        } else {
            this.Board.TriggerBoardShake();
            this.Feedback.PlayIllegal();
            this.LessonStepFeedback = '**Missed that one!** Moving to next test position...';
        }
        this.Busy = true;
        this.ApplyState(this.Game.GetState());
        this.GameControlsBox.classList.add('Hidden');
        this.MoveListBox.classList.add('Hidden');
        this.PostGameControlsBox.classList.add('Hidden');
        this.RenderLessonsPanel();
        this.ClearLessonAdvanceTimer();
        this.LessonAdvanceTimerId = setTimeout(() => {
            if (!this.BandTestState || this.LessonPhase !== 'testout') {
                return;
            }
            this.BandTestState.Index += One;
            this.Busy = false;
            this.LoadCurrentBandTestPosition();
        }, ReplayStepDelayMs);
    }

    // Displays a full-screen animated swipe-up streak celebration whenever a streak increases or unfreezes.
    ShowStreakCelebration(PrevValue, NextValue, SuffixText, WasFrozen, KindLabel) {
        // Renders the full-screen flame, rolling odometer counter, streak message, and Continue button.
        if (!this.StreakToastBox) {
            return;
        }
        const Suffix = String(SuffixText || '');
        const TitleText = WasFrozen ? `${KindLabel} Unfrozen!` : `${KindLabel} Increased!`;
        const SubText = WasFrozen
            ? `Welcome back — your ${KindLabel.toLowerCase()} is unfrozen at ${NextValue}${Suffix}!`
            : `Your ${KindLabel.toLowerCase()} climbed from ${PrevValue}${Suffix} to ${NextValue}${Suffix}!`;
        this.StreakToastBox.innerHTML = '';
        this.StreakToastBox.classList.remove('Hidden');

        const CloseStreak = () => {
            if (this.StreakToastBox) {
                this.StreakToastBox.classList.add('Hidden');
                this.StreakToastBox.innerHTML = '';
            }
            if (this.PendingChestReward) {
                const NextChest = this.PendingChestReward;
                this.PendingChestReward = null;
                this.ShowXpChestOverlay(NextChest.Title, NextChest.Xp, NextChest.Reason);
            }
        };

        const Card = document.createElement('div');
        Card.className = WasFrozen ? 'StreakCelebrationCard StreakUnfrozen' : 'StreakCelebrationCard';
        Card.addEventListener('click', (Ev) => Ev.stopPropagation());
        const Flame = document.createElement('img');
        Flame.className = 'StreakToastFlame';
        Flame.src = 'Assets/Icons/Streak.svg';
        Flame.alt = '';
        const Slot = document.createElement('div');
        Slot.className = 'StreakNumberSlot';
        const OldSpan = document.createElement('span');
        OldSpan.className = 'StreakNumberOld';
        OldSpan.textContent = `${PrevValue}${Suffix}`;
        const NewSpan = document.createElement('span');
        NewSpan.className = 'StreakNumberNew';
        NewSpan.textContent = `${NextValue}${Suffix}`;
        Slot.appendChild(OldSpan);
        Slot.appendChild(NewSpan);

        const Body = document.createElement('div');
        Body.className = 'StreakToastBody';
        const Title = document.createElement('div');
        Title.className = 'StreakToastTitle';
        Title.textContent = TitleText;
        const Sub = document.createElement('div');
        Sub.className = 'StreakToastSub';
        Sub.textContent = SubText;
        Body.appendChild(Title);
        Body.appendChild(Sub);

        const ContinueBtn = document.createElement('button');
        ContinueBtn.type = 'button';
        ContinueBtn.className = 'PrimaryButton';
        ContinueBtn.textContent = 'Continue';
        ContinueBtn.addEventListener('click', CloseStreak);

        Card.appendChild(Flame);
        Card.appendChild(Slot);
        Card.appendChild(Body);
        Card.appendChild(ContinueBtn);
        this.StreakToastBox.onclick = CloseStreak;
        this.StreakToastBox.appendChild(Card);
    }

    // Displays a full-screen interactive XP Treasure Chest overlay that bursts open to award bonus Valex XP.
    ShowXpChestOverlay(ChestTitle, BonusXp, ReasonText) {
        // Queues behind an open streak celebration if needed, otherwise renders an interactive closed-to-open chest modal.
        if (!this.ChestOverlayBox) {
            return;
        }
        if (this.StreakToastBox && !this.StreakToastBox.classList.contains('Hidden')) {
            this.PendingChestReward = { Title: ChestTitle, Xp: BonusXp, Reason: ReasonText };
            return;
        }
        const SafeTitle = String(ChestTitle || 'Victory Chest');
        const SafeXp = Math.max(25, Math.round(Number(BonusXp) || 50));
        const SafeReason = String(ReasonText || 'Earned for your victory!');
        let Opened = false;

        this.ChestOverlayBox.innerHTML = '';
        this.ChestOverlayBox.classList.remove('Hidden');
        if (this.Feedback && typeof this.Feedback.PlayChestAnticipation === 'function') {
            this.Feedback.PlayChestAnticipation();
        }

        const CloseChest = () => {
            if (this.Feedback && typeof this.Feedback.StopChestAnticipation === 'function') {
                this.Feedback.StopChestAnticipation();
            }
            if (this.ChestOverlayBox) {
                this.ChestOverlayBox.classList.add('Hidden');
                this.ChestOverlayBox.innerHTML = '';
            }
        };

        const Card = document.createElement('div');
        Card.className = 'ChestModalCard';
        Card.addEventListener('click', (Ev) => Ev.stopPropagation());

        const ChestBtn = document.createElement('button');
        ChestBtn.type = 'button';
        ChestBtn.className = 'ChestArtBtn';
        ChestBtn.setAttribute('aria-label', 'Open XP Chest');
        const ChestImg = document.createElement('img');
        ChestImg.className = 'ChestArtImg ChestArtClosed';
        ChestImg.src = 'Assets/Icons/XpChestClosed.svg';
        ChestImg.alt = SafeTitle;
        ChestBtn.appendChild(ChestImg);

        const Title = document.createElement('div');
        Title.className = 'StreakToastTitle';
        Title.textContent = SafeTitle;
        const Sub = document.createElement('div');
        Sub.className = 'StreakToastSub';
        Sub.textContent = SafeReason;

        const RewardSlot = document.createElement('div');
        RewardSlot.className = 'ChestXpWrap Hidden';

        const ActionBtn = document.createElement('button');
        ActionBtn.type = 'button';
        ActionBtn.className = 'PrimaryButton';
        ActionBtn.textContent = 'Tap to Open';

        const OpenChest = () => {
            if (Opened) {
                CloseChest();
                return;
            }
            Opened = true;
            if (this.Feedback && typeof this.Feedback.StopChestAnticipation === 'function') {
                this.Feedback.StopChestAnticipation();
            }
            ChestImg.src = 'Assets/Icons/XpChestOpen.svg';
            ChestImg.classList.remove('ChestArtClosed');
            ChestImg.classList.add('ChestArtOpened');
            if (this.Feedback && typeof this.Feedback.PlayChestOpen === 'function') {
                this.Feedback.PlayChestOpen();
            } else if (this.Feedback && typeof this.Feedback.PlayVictory === 'function') {
                this.Feedback.PlayVictory();
            }
            if (typeof window !== 'undefined' && window.ValexEmotive) {
                window.ValexEmotive.TriggerMoment('trophy_unlock', { AnchorEl: ChestBtn });
            }
            const AwardRes = this.Gamify ? this.Gamify.AwardXp(SafeXp) : { Delta: SafeXp, LeveledUp: false, NewLevel: One };
            const Info = this.Gamify ? this.Gamify.GetLevelInfo() : { TotalXp: SafeXp, Level: One, Rank: 'Novice', CurrentLevelXp: SafeXp, NextLevelXp: 150, ProgressPct: 35 };

            RewardSlot.innerHTML = '';
            const GainRow = document.createElement('div');
            GainRow.className = 'ChestRewardRow';
            const FlaskImg = document.createElement('img');
            FlaskImg.src = 'Assets/Icons/XpFlask.svg';
            FlaskImg.alt = '';
            const GainTxt = document.createElement('span');
            GainTxt.textContent = `+${SafeXp} Valex XP`;
            GainRow.appendChild(FlaskImg);
            GainRow.appendChild(GainTxt);

            const Meta = document.createElement('div');
            Meta.className = 'XpMetaRow';
            const LeftM = document.createElement('span');
            LeftM.textContent = AwardRes.LeveledUp ? `LEVEL UP! Lv ${Info.Level} · ${Info.Rank}` : `Lv ${Info.Level} · ${Info.Rank}`;
            const RightM = document.createElement('span');
            RightM.textContent = `${Info.CurrentLevelXp} / ${Info.NextLevelXp} XP`;
            Meta.appendChild(LeftM);
            Meta.appendChild(RightM);

            const Bar = document.createElement('div');
            Bar.className = 'XpProgressBar';
            const Fill = document.createElement('div');
            Fill.className = 'XpProgressFill';
            Fill.style.width = `${Info.ProgressPct}%`;
            Bar.appendChild(Fill);

            RewardSlot.appendChild(GainRow);
            RewardSlot.appendChild(Meta);
            RewardSlot.appendChild(Bar);
            RewardSlot.classList.remove('Hidden');
            Sub.textContent = AwardRes.LeveledUp ? `You reached Level ${Info.Level}!` : 'Bonus XP added to your account!';
            ActionBtn.textContent = 'Claim & Continue';
        };

        ChestBtn.addEventListener('click', OpenChest);
        ActionBtn.addEventListener('click', OpenChest);
        Card.appendChild(ChestBtn);
        Card.appendChild(Title);
        Card.appendChild(Sub);
        Card.appendChild(RewardSlot);
        Card.appendChild(ActionBtn);
        this.ChestOverlayBox.onclick = () => {
            if (Opened) {
                CloseChest();
            } else {
                OpenChest();
            }
        };
        this.ChestOverlayBox.appendChild(Card);
    }

    // Automatically updates Academy lessons and mental tricks from a completed Game Review.
    SyncLessonFromGameReview(Report, SourceState) {
        // Finds the player's biggest review mistake with a verified Stockfish best move and builds/updates a lesson.
        if (!Report || !SourceState || SourceState.IsSandbox || !this.Lessons || !this.AiCoach) {
            return;
        }
        const Reviews = Report.MoveReviews || [];
        const SeverityRank = { blunder: Five, miss: Three, mistake: Three, inaccuracy: One };
        let KeyMistake = null;
        let BestSeverity = Zero;
        let MistakeLines = [];
        for (let Index = Zero; Index < Reviews.length; Index += One) {
            const Item = Reviews[Index];
            if (!Item || !Item.MoverIsPlayer || !Item.Classification) {
                continue;
            }
            const Sev = SeverityRank[Item.Classification.Key] || Zero;
            if (Sev > Zero && Item.BestMoveUci && Item.BestMoveUci.length >= Four && Item.BeforeFen) {
                MistakeLines.push(`${Item.PlayedSan} (${Item.Classification.Label}, best ${Item.BestMoveSan || Item.BestMoveUci})`);
                if (Sev > BestSeverity || (Sev === BestSeverity && KeyMistake && Item.Accuracy < KeyMistake.Accuracy)) {
                    BestSeverity = Sev;
                    KeyMistake = Item;
                }
            }
        }
        if (!KeyMistake) {
            return;
        }
        const SourceGameId = SourceState.Id || this.ActiveGameId || `rev_${Date.now()}`;
        const BotElo = SourceState.BotElo || DefaultBotElo;
        const TargetFen = KeyMistake.BeforeFen;
        const BestUci = KeyMistake.BestMoveUci;
        const BestSan = KeyMistake.BestMoveSan || this.ReviewEngine.UciToSan(TargetFen, BestUci);
        const BestLine = KeyMistake.BestLineText || BestSan;
        const PlayerIsWhite = KeyMistake.MoverIsWhite;
        const FallbackTrick = KeyMistake.Classification.Key === 'blunder'
            ? 'Before moving, ask "What does my opponent want?" and scan for forks, undefended pieces, and counter-attacks.'
            : 'Use backwards thinking: picture your winning target first, then look for a forcing counter-attack or in-between move.';
        this.AiCoach.BuildLessonFromReview({
            CoachName: Report.CoachName,
            CoachTrait: GetBotPersonality(BotElo).Trait,
            Fen: TargetFen,
            PlayedSan: KeyMistake.PlayedSan,
            Classification: KeyMistake.Classification.Label,
            BestMoveSan: BestSan,
            BestLine: BestLine,
            RefutationLine: KeyMistake.RefutationLineText || '',
            MistakeSummary: MistakeLines.slice(Zero, Five).join('; '),
            PlayerHistoryDigest: this.BuildPlayerHistoryDigest()
        }).then((AiJson) => {
            const LessonTitle = (AiJson && AiJson.Title)
                ? AiJson.Title
                : `Fix ${KeyMistake.PlayedSan}: Spot ${BestSan}`;
            const Category = (AiJson && AiJson.Category) ? AiJson.Category : 'Tactics';
            const MentalTrick = (AiJson && AiJson.MentalTrick) ? AiJson.MentalTrick : FallbackTrick;
            const Summary = (AiJson && AiJson.Summary)
                ? AiJson.Summary
                : `Turn your ${KeyMistake.Classification.Label.toLowerCase()} (${KeyMistake.PlayedSan}) into a sharp habit: ${MentalTrick}`;
            const StepPrompt = (AiJson && AiJson.StepPrompt)
                ? AiJson.StepPrompt
                : `Remember your mental trick: ${MentalTrick} Find the stronger move here!`;
            const CoachNote = (AiJson && AiJson.CoachNote)
                ? AiJson.CoachNote
                : `Great fix! ${BestSan} (${BestLine}) applies the mental trick cleanly.`;
            const DrillGoal = (AiJson && AiJson.DrillGoal)
                ? AiJson.DrillGoal
                : 'Play 3 accurate moves from your game position using your new mental trick.';
            const AiSlides = (AiJson && Array.isArray(AiJson.Slides) && AiJson.Slides.length >= Three) ? AiJson.Slides : null;
            const MovieBeats = AiSlides
                ? [
                    { Title: AiSlides[Zero].Title || '1. What Happened In Your Game', Fen: TargetFen, MoveUci: '', ArrowFrom: BestUci.slice(Zero, Two), ArrowTo: BestUci.slice(Two, Four), HighlightSquare: BestUci.slice(Zero, Two), Narration: AiSlides[Zero].Narration || Summary },
                    { Title: AiSlides[One].Title || '2. The Winning Idea', Fen: TargetFen, MoveUci: BestUci, ArrowFrom: BestUci.slice(Zero, Two), ArrowTo: BestUci.slice(Two, Four), HighlightSquare: BestUci.slice(Zero, Two), Narration: AiSlides[One].Narration || CoachNote },
                    { Title: AiSlides[Two].Title || '3. Mental Checklist', Fen: TargetFen, MoveUci: '', ArrowFrom: '', ArrowTo: '', HighlightSquare: BestUci.slice(Zero, Two), Narration: AiSlides[Two].Narration || MentalTrick }
                ]
                : [
                    { Title: '1. What Happened In Your Game', Fen: TargetFen, MoveUci: '', ArrowFrom: BestUci.slice(Zero, Two), ArrowTo: BestUci.slice(Two, Four), HighlightSquare: BestUci.slice(Zero, Two), Narration: Summary },
                    { Title: '2. The Winning Idea', Fen: TargetFen, MoveUci: BestUci, ArrowFrom: BestUci.slice(Zero, Two), ArrowTo: BestUci.slice(Two, Four), HighlightSquare: BestUci.slice(Zero, Two), Narration: CoachNote },
                    { Title: '3. Mental Checklist', Fen: TargetFen, MoveUci: '', ArrowFrom: '', ArrowTo: '', HighlightSquare: BestUci.slice(Zero, Two), Narration: MentalTrick }
                ];
            const PlayerStats = this.StatsView.ComputeStats(this.Store.LoadGames(), null);
            const ReviewLesson = {
                Id: `ai_rev_${Date.now()}`,
                SourceGameId: SourceGameId,
                TargetElo: PlayerStats.MergedElo,
                Title: LessonTitle,
                Category: Category,
                Summary: Summary,
                MentalTrick: MentalTrick,
                Movie: MovieBeats,
                Steps: [
                    {
                        Type: 'play',
                        Fen: TargetFen,
                        Prompt: StepPrompt,
                        CoachNote: CoachNote,
                        ExpectedMoves: [BestUci],
                        HighlightSquare: BestUci.slice(Zero, Two)
                    }
                ],
                Drill: {
                    Fen: TargetFen,
                    PlayerColor: PlayerIsWhite ? 'w' : 'b',
                    BotElo: Math.max(DefaultBotElo, BotElo),
                    ObjectiveType: 'advantage',
                    TargetMoves: LessonDrillDefaultMoves,
                    TargetCp: LessonDrillHoldCp,
                    GoalText: DrillGoal
                }
            };
            const SavedEntry = this.Lessons.AddAiGeneratedLesson(ReviewLesson);
            if (!SavedEntry) {
                return;
            }
            this.ReviewUpdatedLessonId = SavedEntry.Lesson.Id;
            this.ReviewLessonNotice = `Academy updated with "${SavedEntry.Lesson.Title}" · Mental Trick: ${MentalTrick}`;
            if (this.ActiveReviewReport === Report) {
                this.RenderGameReviewPanel();
            }
        });
    }

    // Automatically generates a personalized AI course lesson from the player's last 10 games.
    MaybeAutoGenerateCourseFromGames() {
        // Triggers once per newly played game so the AI course stays fresh without manual prompting.
        if (this.LessonGenerating) {
            return;
        }
        const RecentGames = this.Store.LoadGames();
        if (RecentGames.length === Zero) {
            return;
        }
        const LatestGameId = RecentGames[Zero].Id || '';
        const LastBuiltId = (this.Lessons.Profile && this.Lessons.Profile.LastAutoCourseGameId) || '';
        if (!LatestGameId || LatestGameId === LastBuiltId) {
            return;
        }
        this.Lessons.MarkAutoCourseBuilt(LatestGameId);
        this.GenerateAndAddAiLesson('', true);
    }

    // Generates a brand-new Stockfish-verified AI lesson via DeepSeek and adds it to the Academy.
    GenerateAndAddAiLesson(TopicInput, IsAutoBackground) {
        // Picks a position from the player's last 10 games or a thematic seed, then verifies with Stockfish.
        if (this.LessonGenerating) {
            return;
        }
        const CleanTopic = String(TopicInput || '').trim();
        this.LessonGenerating = true;
        this.LessonGenStatus = 'Analyzing position and authoring your personalized lesson...';
        this.RenderLessonsPanel();

        // Selects a real midgame position from the player's recent games when no specific topic is requested.
        let TargetFen = '';
        let DefaultCategory = 'Tactics';
        if (!CleanTopic) {
            const RecentGames = this.Store.LoadGames().slice(Zero, PastGamesDigestLimit);
            for (let Index = Zero; Index < RecentGames.length; Index += One) {
                const Frames = RecentGames[Index] && RecentGames[Index].Frames ? RecentGames[Index].Frames : [];
                if (Frames.length >= Five) {
                    const MidIdx = Math.floor(Frames.length / Two);
                    TargetFen = Frames[MidIdx].Fen;
                    break;
                }
            }
        }
        if (!TargetFen) {
            const Seed = this.Lessons.PickSeedFenForTopic(CleanTopic);
            TargetFen = Seed.Fen;
            DefaultCategory = Seed.Category;
        }

        // Runs Stockfish first to guarantee 100% legal best move and PV, then asks DeepSeek to write the lesson.
        this.Bot.AnalyzePositionAsync(TargetFen, (Analysis) => {
            if (!Analysis || !Analysis.BestMove || Analysis.BestMove.length < Four) {
                this.LessonGenerating = false;
                this.LessonGenStatus = 'Could not analyze position — please try again.';
                this.RenderLessonsPanel();
                return;
            }
            const BestUci = Analysis.BestMove;
            const BestSan = this.ReviewEngine.UciToSan(TargetFen, BestUci);
            const BestLine = this.ReviewEngine.PvToSanLine(TargetFen, Analysis.PvMoves, Three) || BestSan;
            const PlayerIsWhite = this.ReviewEngine.IsWhiteTurnFromFen(TargetFen);
            const HistoryDigest = this.BuildPlayerHistoryDigest();
            this.AiCoach.GenerateCustomLesson({
                CoachName: 'AI Grandmaster Coach',
                CoachTrait: 'Tactical',
                RequestedTopic: CleanTopic || 'Your Recent Games & Weaknesses',
                Fen: TargetFen,
                BestMoveSan: BestSan,
                BestLine: BestLine,
                PlayerHistoryDigest: HistoryDigest
            }).then((AiJson) => {
                this.LessonGenerating = false;
                const Category = (AiJson && AiJson.Category) ? AiJson.Category : DefaultCategory;
                const LessonTitle = typeof this.Lessons.BuildDescriptiveAiLessonTitle === 'function'
                    ? this.Lessons.BuildDescriptiveAiLessonTitle({ Title: AiJson && AiJson.Title, Category: Category }, BestSan, CleanTopic)
                    : ((AiJson && AiJson.Title) ? AiJson.Title : `Tactical Strike: Spot ${BestSan}`);
                const Summary = (AiJson && AiJson.Summary) ? AiJson.Summary : `Master the key tactical idea in this position (${BestLine}).`;
                const StepPrompt = (AiJson && AiJson.StepPrompt) ? AiJson.StepPrompt : 'Study the tension on the board and find the strongest forcing idea!';
                const CoachNote = (AiJson && AiJson.CoachNote) ? AiJson.CoachNote : `Great find! ${BestSan} seizes the initiative (${BestLine}).`;
                const DrillGoal = (AiJson && AiJson.DrillGoal) ? AiJson.DrillGoal : 'Play 3 accurate moves against the coach to prove you mastered this position.';
                const AiSlides = (AiJson && Array.isArray(AiJson.Slides) && AiJson.Slides.length >= Three) ? AiJson.Slides : null;
                const MovieBeats = AiSlides
                    ? [
                        { Title: AiSlides[Zero].Title || '1. Why This Matters', Fen: TargetFen, MoveUci: '', ArrowFrom: BestUci.slice(Zero, Two), ArrowTo: BestUci.slice(Two, Four), HighlightSquare: BestUci.slice(Zero, Two), Narration: AiSlides[Zero].Narration || Summary },
                        { Title: AiSlides[One].Title || '2. The Hidden Idea', Fen: TargetFen, MoveUci: BestUci, ArrowFrom: BestUci.slice(Zero, Two), ArrowTo: BestUci.slice(Two, Four), HighlightSquare: BestUci.slice(Zero, Two), Narration: AiSlides[One].Narration || CoachNote },
                        { Title: AiSlides[Two].Title || '3. Your Game Plan', Fen: TargetFen, MoveUci: '', ArrowFrom: '', ArrowTo: '', HighlightSquare: BestUci.slice(Zero, Two), Narration: AiSlides[Two].Narration || StepPrompt }
                    ]
                    : null;
                const PlayerStats = this.StatsView.ComputeStats(this.Store.LoadGames(), null);
                const NewLesson = {
                    Id: `ai_${Date.now()}`,
                    TargetElo: PlayerStats.MergedElo,
                    Title: LessonTitle,
                    Category: Category,
                    Summary: Summary,
                    Movie: MovieBeats,
                    Steps: [
                        {
                            Type: 'play',
                            Fen: TargetFen,
                            Prompt: StepPrompt,
                            CoachNote: CoachNote,
                            ExpectedMoves: [BestUci],
                            HighlightSquare: BestUci.slice(Zero, Two)
                        }
                    ],
                    Drill: {
                        Fen: TargetFen,
                        PlayerColor: PlayerIsWhite ? 'w' : 'b',
                        BotElo: 1400,
                        ObjectiveType: 'advantage',
                        TargetMoves: LessonDrillDefaultMoves,
                        TargetCp: LessonDrillHoldCp,
                        GoalText: DrillGoal
                    }
                };
                const SavedEntry = this.Lessons.AddAiGeneratedLesson(NewLesson);
                if (!SavedEntry) {
                    this.LessonGenStatus = 'Generated position failed legality check — try again.';
                    this.RenderLessonsPanel();
                    return;
                }
                this.LessonGenStatus = IsAutoBackground
                    ? `AI auto-created "${SavedEntry.Lesson.Title}" from your last 10 games!`
                    : `Added "${SavedEntry.Lesson.Title}"! Launching now...`;
                if (IsAutoBackground) {
                    this.RenderLessonsPanel();
                } else {
                    this.StartLessonWalkthrough(SavedEntry.Lesson.Id);
                }
            });
        });
    }
    // Builds a pre-filled, PII-free mailto:support@dletten.com incident report link.
    BuildReportMailtoUrl(ReportEntry) {
        // Formats Reason, Opponent Display Name, Fair Play telemetry, UTC time, and ply count cleanly.
        const Safe = ReportEntry || {};
        const Subject = encodeURIComponent(`Valex Chess Player Report: ${Safe.Reason || 'Incident'}`);
        const Lines = [
            'Valex Chess Player Incident Report',
            `Reason: ${Safe.Reason || 'Other'}`,
            `Reported Display Name: ${Safe.Opponent || 'Opponent'}`,
            `Timestamp (UTC): ${Safe.At || new Date().toISOString()}`,
            `Fair Play Tier: ${Safe.FairPlayTier || 'unknown'} (Score: ${Safe.FairPlayScore || Zero})`,
            `Move Plies: ${Safe.Plies || Zero}`,
            '',
            'Additional details (please do not include personal data):'
        ];
        return `mailto:support@dletten.com?subject=${Subject}&body=${encodeURIComponent(Lines.join('\n'))}`;
    }

    // Saves a local multiplayer player report into centralised localStorage for user reference.
    RecordLocalPlayerReport(OpponentName, Reason, FairPlaySummary, PlyCount) {
        // Appends a timestamped report entry to ValexStorageKeys.PlayerReports safely and returns it.
        const Entry = {
            At: new Date().toISOString(),
            Opponent: String(OpponentName || 'Opponent'),
            Reason: String(Reason || 'Other'),
            FairPlayTier: FairPlaySummary ? FairPlaySummary.Tier : 'unknown',
            FairPlayScore: FairPlaySummary ? FairPlaySummary.Score : Zero,
            Plies: Number(PlyCount) || Zero
        };
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return Entry;
        }
        const Key = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.PlayerReports : 'ValexChessPlayerReports_v1';
        try {
            const Raw = localStorage.getItem(Key);
            const List = Raw ? JSON.parse(Raw) : [];
            const SafeList = Array.isArray(List) ? List : [];
            SafeList.unshift(Entry);
            localStorage.setItem(Key, JSON.stringify(SafeList.slice(Zero, 50)));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
        return Entry;
    }

    // Builds a concise first-use just-in-time privacy notice with a direct link to Privacy.html and a dismiss button.
    BuildJustInTimeNotice(Scope, MessageText, OnDismiss) {
        // Returns null once the user has acknowledged Scope, otherwise returns a clean inline notice box.
        if (typeof ValexHasSeenJitNotice === 'function' && ValexHasSeenJitNotice(Scope)) {
            return null;
        }
        const Box = document.createElement('div');
        Box.className = 'FairPlayDisclosureBox';
        const Txt = document.createElement('div');
        Txt.textContent = MessageText;
        const Row = document.createElement('div');
        Row.className = 'SettingsBgActions';
        const Link = document.createElement('a');
        Link.className = 'SecondaryButton';
        Link.href = 'Privacy.html';
        Link.target = '_blank';
        Link.rel = 'noopener noreferrer';
        Link.textContent = 'Full Privacy Notice';
        const OkBtn = document.createElement('button');
        OkBtn.type = 'button';
        OkBtn.className = 'PrimaryButton';
        OkBtn.textContent = 'Got it';
        OkBtn.addEventListener('click', () => {
            if (typeof ValexMarkJitNoticeSeen === 'function') {
                ValexMarkJitNoticeSeen(Scope);
            }
            Box.remove();
            if (typeof OnDismiss === 'function') {
                OnDismiss();
            }
        });
        Row.appendChild(OkBtn);
        Row.appendChild(Link);
        Box.appendChild(Txt);
        Box.appendChild(Row);
        return Box;
    }

    // Displays the shared blocking Cookie Consent and Privacy/Terms Acceptance banners when required.
    RenderConsentBannerIfNeeded() {
        // Delegates to JS/LegalBanners.js so Index.html and Play.html share identical change-date detection.
        if (typeof window !== 'undefined' && typeof window.ValexRunLegalBanners === 'function') {
            window.ValexRunLegalBanners();
        }
    }

    // Boots the application once the HTML document has finished loading.
}

window.addEventListener('DOMContentLoaded', () => {
    // Creates and starts the main game controller instance.
    const App = new Controller();
    App.Initialize();
    App.Start();
    App.RenderConsentBannerIfNeeded();
    window.ValexApp = App;

    // Starts silent background auto-sync if this device is permanently paired with another device.
    if (typeof DeviceSyncManager === 'function' && App.Settings) {
        if (!App.DeviceSync) {
            App.DeviceSync = new DeviceSyncManager();
        }
        const ApplyAutoBundle = async (Bundle) => {
            const Ok = await App.Settings.ImportFullBackup(Bundle);
            if (Ok) {
                if (typeof ValexResetLocalProfile === 'function') {
                    ValexResetLocalProfile();
                }
                if (App.Gamify && typeof App.Gamify.LoadState === 'function') {
                    App.Gamify.State = App.Gamify.LoadState();
                }
                App.SyncCustomPiecesToApp();
                App.RenderSavedGamesSidebar();
                if (App.StatsView && typeof App.StatsView.ComputeStats === 'function' && App.Store) {
                    App.StatsView.ComputeStats(App.Store.LoadAll());
                }
            }
            return Ok;
        };
        App.DeviceSync.StartPairedAutoSync(() => App.Settings.ExportFullBackup(), ApplyAutoBundle);
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && App.DeviceSync && App.DeviceSync.GetSavedPair()) {
                App.DeviceSync.StartPairedAutoSync(() => App.Settings.ExportFullBackup(), ApplyAutoBundle);
            }
        });
    }

    // Registers the PWA service worker when running over HTTP or HTTPS.
    const IsHttp = window.location && (window.location.protocol === 'https:' || window.location.protocol === 'http:');
    if (IsHttp && typeof navigator !== 'undefined' && navigator.serviceWorker && typeof navigator.serviceWorker.register === 'function') {
        navigator.serviceWorker.register('ServiceWorker.js').catch(() => {});
    }
});
