// Coordinates tactile micro-interactions, dynamic emotive moments, floating callouts, and reduced-motion harmony across Valex Chess.
(function InitValexEmotiveEngine() {
    const Zero = 0;
    const One = 1;
    const Three = 3;
    const Five = 5;
    const Seven = 7;
    const Nine = 9;
    const Eleven = 11;
    const Fifteen = 15;
    const TwentyOne = 21;
    const FullCircleDeg = 360;
    const HalfScale = 0.5;
    const RippleCleanupMs = 550;
    const BurstCleanupMs = 950;
    const CalloutCleanupMs = 1550;
    const FlashCleanupMs = 750;
    const MinBurstDistPx = 35;
    const RangeBurstDistPx = 65;
    const MinBurstSizePx = 5;
    const RangeBurstSizePx = 7;
    const FullBurstCount = 21;
    const SubtleBurstCount = 9;
    const SquareBurstFullCount = 11;
    const SquareBurstSubtleCount = 5;
    const ValidLevels = ['full', 'subtle', 'off'];
    const TactileSelector = [
        '.PrimaryButton',
        '.SecondaryButton',
        '.DangerButton',
        '.SidebarActionBtn',
        '.SidebarIconButton',
        '.PigmentSwatchBtn',
        '.BoardPalettePill',
        '.SettingsTabBtn',
        '.ModeTabButton',
        '.HistoryButton'
    ].join(', ');

    let ConfiguredLevel = 'full';
    let ReducedMotion = false;
    let FlashTimerId = null;

    // Reads the persisted EmotiveLevel from localStorage when available.
    function ReadStoredLevel() {
        const StorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Settings : 'ValexChessSettings_v1';
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return 'full';
        }
        try {
            const Raw = localStorage.getItem(StorageKey);
            if (!Raw) {
                return 'full';
            }
            const Parsed = JSON.parse(Raw);
            const Candidate = Parsed && Parsed.EmotiveLevel;
            return ValidLevels.includes(Candidate) ? Candidate : 'full';
        } catch (Error) {
            return 'full';
        }
    }

    // Detects system prefers-reduced-motion preference safely.
    function DetectReducedMotion() {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
            return false;
        }
        try {
            return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        } catch (Error) {
            return false;
        }
    }

    // Computes the active emotive level after applying prefers-reduced-motion.
    function GetEffectiveLevel() {
        if (ConfiguredLevel === 'off' || ReducedMotion) {
            return 'off';
        }
        return ConfiguredLevel === 'subtle' ? 'subtle' : 'full';
    }

    // Applies the effective data-emotive attribute onto document.documentElement.
    function ApplyDocumentAttribute() {
        if (typeof document === 'undefined' || !document.documentElement) {
            return;
        }
        const Effective = GetEffectiveLevel();
        document.documentElement.setAttribute('data-emotive', Effective);
    }

    // Synchronizes ConfiguredLevel from SettingsManager and updates the DOM immediately.
    function SyncLevel(NextLevel) {
        ConfiguredLevel = ValidLevels.includes(NextLevel) ? NextLevel : 'full';
        ApplyDocumentAttribute();
    }

    // Returns whether animations and particle effects are currently enabled.
    function IsActive() {
        return GetEffectiveLevel() !== 'off';
    }

    // Spawns a subtle tactile press ripple inside TargetEl at pointer coordinates.
    function SpawnTactileRipple(TargetEl, ClientX, ClientY) {
        if (!TargetEl || GetEffectiveLevel() === 'off') {
            return;
        }
        const Rect = TargetEl.getBoundingClientRect();
        if (!Rect || Rect.width <= Zero || Rect.height <= Zero) {
            return;
        }

        const LocalX = typeof ClientX === 'number' && ClientX > Zero ? (ClientX - Rect.left) : (Rect.width * HalfScale);
        const LocalY = typeof ClientY === 'number' && ClientY > Zero ? (ClientY - Rect.top) : (Rect.height * HalfScale);
        const Ripple = document.createElement('span');
        Ripple.className = 'EmotiveTactileRipple';
        Ripple.style.left = `${Math.round(LocalX)}px`;
        Ripple.style.top = `${Math.round(LocalY)}px`;

        const PrevPosition = window.getComputedStyle ? window.getComputedStyle(TargetEl).position : '';
        if (PrevPosition === 'static') {
            TargetEl.style.position = 'relative';
        }
        TargetEl.classList.add('EmotiveRippleHost');
        TargetEl.appendChild(Ripple);

        setTimeout(() => {
            if (Ripple.parentNode) {
                Ripple.parentNode.removeChild(Ripple);
            }
        }, RippleCleanupMs);
    }

    // Resolves theme-derived particle colors so bursts harmonize with custom pigments.
    function ResolveBurstPalette(Variant) {
        if (Variant === 'brilliant') {
            return ['var(--ClassBrilliantColor)', 'var(--AccentHover)', 'var(--PureWhite)'];
        }
        if (Variant === 'check' || Variant === 'blunder') {
            return ['var(--CheckPulseColor)', 'var(--DangerHover)', 'var(--OverColor)'];
        }
        if (Variant === 'victory' || Variant === 'trophy' || Variant === 'streak') {
            return ['var(--VictoryColor)', 'var(--AccentHover)', 'var(--ClassBrilliantColor)', 'var(--PureWhite)'];
        }
        return ['var(--Accent)', 'var(--AccentHover)', 'var(--VictoryColor)', 'var(--PureWhite)'];
    }

    // Spawns radial celebratory or impact particles anchored to HostEl.
    function SpawnCelebrationBurst(HostEl, Variant, CustomCount) {
        const Level = GetEffectiveLevel();
        if (!HostEl || Level === 'off' || typeof document === 'undefined') {
            return;
        }

        const DefaultCount = Level === 'subtle' ? SubtleBurstCount : FullBurstCount;
        const Count = typeof CustomCount === 'number' && CustomCount > Zero ? CustomCount : DefaultCount;
        const Palette = ResolveBurstPalette(Variant);
        const Layer = document.createElement('div');
        Layer.className = 'EmotiveBurstLayer';
        Layer.setAttribute('aria-hidden', 'true');

        for (let Idx = Zero; Idx < Count; Idx += One) {
            const Dot = document.createElement('span');
            Dot.className = 'EmotiveBurstParticle';
            const AngleRad = ((FullCircleDeg / Count) * Idx + Math.floor(Math.random() * Fifteen)) * (Math.PI / 180);
            const DistPx = MinBurstDistPx + Math.floor(Math.random() * RangeBurstDistPx);
            const Dx = Math.round(Math.cos(AngleRad) * DistPx);
            const Dy = Math.round(Math.sin(AngleRad) * DistPx) - Eleven;
            const SizePx = MinBurstSizePx + Math.floor(Math.random() * RangeBurstSizePx);
            const ColorVal = Palette[Idx % Palette.length];

            Dot.style.width = `${SizePx}px`;
            Dot.style.height = `${SizePx}px`;
            Dot.style.background = ColorVal;
            Dot.style.setProperty('--BurstDx', `${Dx}px`);
            Dot.style.setProperty('--BurstDy', `${Dy}px`);
            Dot.style.animationDelay = `${(Idx % Five) * TwentyOne}ms`;
            Layer.appendChild(Dot);
        }

        const PrevPosition = window.getComputedStyle ? window.getComputedStyle(HostEl).position : '';
        if (PrevPosition === 'static') {
            HostEl.style.position = 'relative';
        }
        HostEl.appendChild(Layer);

        setTimeout(() => {
            if (Layer.parentNode) {
                Layer.parentNode.removeChild(Layer);
            }
        }, BurstCleanupMs);
    }

    // Spawns a tighter radial burst directly inside a single board square on capture or check.
    function SpawnSquareBurst(SquareEl, Variant) {
        const Level = GetEffectiveLevel();
        if (!SquareEl || Level === 'off') {
            return;
        }
        const Count = Level === 'subtle' ? SquareBurstSubtleCount : SquareBurstFullCount;
        SpawnCelebrationBurst(SquareEl, Variant || 'accent', Count);
    }

    // Displays a short-lived floating emotive callout chip anchored near HostEl.
    function SpawnBoardCallout(HostEl, Text, Variant) {
        const Level = GetEffectiveLevel();
        if (!HostEl || !Text || Level === 'off' || typeof document === 'undefined') {
            return;
        }

        const Existing = HostEl.querySelector('.EmotiveBoardCallout');
        if (Existing && Existing.parentNode) {
            Existing.parentNode.removeChild(Existing);
        }

        const Chip = document.createElement('div');
        const VariantClass = Variant ? ` EmotiveCallout_${Variant}` : '';
        Chip.className = `EmotiveBoardCallout${VariantClass}`;
        Chip.textContent = String(Text);
        Chip.setAttribute('aria-hidden', 'true');

        const PrevPosition = window.getComputedStyle ? window.getComputedStyle(HostEl).position : '';
        if (PrevPosition === 'static') {
            HostEl.style.position = 'relative';
        }
        HostEl.appendChild(Chip);

        setTimeout(() => {
            if (Chip.parentNode) {
                Chip.parentNode.removeChild(Chip);
            }
        }, CalloutCleanupMs);
    }

    // Flashes a temporary body mood class for dramatic short-lived beats (brilliant or blunder).
    function FlashBodyMood(MoodClass) {
        if (typeof document === 'undefined' || !document.body || GetEffectiveLevel() === 'off') {
            return;
        }
        if (FlashTimerId !== null) {
            clearTimeout(FlashTimerId);
            FlashTimerId = null;
        }
        document.body.classList.remove('MoodBrilliant', 'MoodBlunderFlash');
        if (MoodClass) {
            document.body.classList.add(MoodClass);
            FlashTimerId = setTimeout(() => {
                FlashTimerId = null;
                if (document.body) {
                    document.body.classList.remove(MoodClass);
                }
            }, FlashCleanupMs);
        }
    }

    // Orchestrates synchronized visual, avatar, and audio feedback for high-emotion moments.
    function TriggerMoment(MomentName, Options) {
        const Opts = Options || {};
        const AnchorEl = Opts.AnchorEl || document.getElementById('BoardPanel') || document.body;
        const Feedback = Opts.Feedback || null;
        const Level = GetEffectiveLevel();

        if (MomentName === 'brilliant') {
            FlashBodyMood('MoodBrilliant');
            SpawnCelebrationBurst(AnchorEl, 'brilliant');
            SpawnBoardCallout(AnchorEl, Opts.Label || 'Brilliant !!', 'brilliant');
            if (Feedback && typeof Feedback.PlayBrilliant === 'function') {
                Feedback.PlayBrilliant();
            }
            return;
        }

        if (MomentName === 'great') {
            SpawnBoardCallout(AnchorEl, Opts.Label || 'Great Move !', 'great');
            if (Feedback && typeof Feedback.PlayCelebrationChime === 'function') {
                Feedback.PlayCelebrationChime();
            }
            return;
        }

        if (MomentName === 'blunder') {
            FlashBodyMood('MoodBlunderFlash');
            if (Level === 'full') {
                SpawnBoardCallout(AnchorEl, Opts.Label || 'Tough Slip', 'blunder');
            }
            if (Feedback && typeof Feedback.PlayBlunder === 'function') {
                Feedback.PlayBlunder();
            }
            return;
        }

        if (MomentName === 'check') {
            if (Level === 'full') {
                SpawnBoardCallout(AnchorEl, Opts.Label || 'Check!', 'check');
            }
            return;
        }

        if (MomentName === 'checkmate_win' || MomentName === 'puzzle_solved' || MomentName === 'mini_puzzle_solved') {
            SpawnCelebrationBurst(AnchorEl, 'victory');
            const DefaultLabel = MomentName === 'mini_puzzle_solved' ? 'Checkmate!' : (MomentName === 'puzzle_solved' ? 'Solved!' : 'Victory!');
            SpawnBoardCallout(AnchorEl, Opts.Label || DefaultLabel, 'victory');
            if (Feedback && typeof Feedback.PlayCelebrationChime === 'function') {
                Feedback.PlayCelebrationChime();
            }
            return;
        }

        if (MomentName === 'streak_up' || MomentName === 'trophy_unlock') {
            const Variant = MomentName === 'streak_up' ? 'streak' : 'trophy';
            SpawnCelebrationBurst(AnchorEl, Variant);
            if (Feedback && typeof Feedback.PlayCelebrationChime === 'function') {
                Feedback.PlayCelebrationChime();
            }
        }
    }

    // Attaches delegated tactile ripple and spring press listeners across the document.
    function BindTactileListeners() {
        if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
            return;
        }
        document.addEventListener('pointerdown', (EventObj) => {
            if (GetEffectiveLevel() === 'off' || !EventObj || !EventObj.target || typeof EventObj.target.closest !== 'function') {
                return;
            }
            const Hit = EventObj.target.closest(TactileSelector);
            if (!Hit || Hit.disabled) {
                return;
            }
            SpawnTactileRipple(Hit, EventObj.clientX, EventObj.clientY);
        }, { passive: true });
    }

    // Initializes stored level, reduced-motion listener, and tactile event delegation.
    function Initialize() {
        ConfiguredLevel = ReadStoredLevel();
        ReducedMotion = DetectReducedMotion();
        ApplyDocumentAttribute();
        BindTactileListeners();

        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
            try {
                const MediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
                const OnChange = (Evt) => {
                    ReducedMotion = Boolean(Evt && Evt.matches);
                    ApplyDocumentAttribute();
                };
                if (typeof MediaQuery.addEventListener === 'function') {
                    MediaQuery.addEventListener('change', OnChange);
                }
            } catch (Error) {
                // Ignores unsupported media listener environments.
            }
        }
    }

    Initialize();

    if (typeof window !== 'undefined') {
        window.ValexEmotive = {
            SyncLevel,
            GetEffectiveLevel,
            IsActive,
            SpawnTactileRipple,
            SpawnCelebrationBurst,
            SpawnSquareBurst,
            SpawnBoardCallout,
            FlashBodyMood,
            TriggerMoment
        };
    }
})();
