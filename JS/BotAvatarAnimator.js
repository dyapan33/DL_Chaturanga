// Animates inline cartoon bot SVG avatars with meaningful game expressions, focused gaze, blinking, and real SVG lip-sync.
(function InitValexBotAvatarAnimator() {
    const Zero = 0;
    const One = 1;
    const Three = 3;
    const Five = 5;
    const BlinkDurationMs = 135;
    const MinBlinkDelayMs = 2750;
    const BlinkJitterMs = 2550;
    const TalkTickMs = 115;
    const ThinkScanMs = 1350;
    const MoodHoldMs = 2350;
    const MaxFallbackTalkMs = 5500;
    const MinFallbackTalkMs = 1350;
    const MsPerSpeechChar = 65;

    // Defines high-contrast open/close mouth shapes (rx, ry) so lip-sync is unmistakable even at 45px.
    const TalkShapes = [
        { Closed: true },
        { Rx: 3.4, Ry: 2.1, Teeth: true, Tongue: false },
        { Rx: 4.1, Ry: 3.4, Teeth: true, Tongue: true },
        { Rx: 2.7, Ry: 3.1, Teeth: false, Tongue: true },
        { Rx: 3.8, Ry: 2.5, Teeth: true, Tongue: true },
        { Closed: true },
        { Rx: 3.6, Ry: 3.2, Teeth: true, Tongue: true }
    ];

    const SvgTextCache = new Map();
    const ActiveTargets = new Set();
    let IsGlobalTalking = false;
    let GlobalMood = 'idle';
    let FallbackTalkTimerId = null;
    let MoodResetTimerId = null;
    let MountIdCounter = Zero;

    // Rewrites every id="..." and url(#...) inside RawSvg with a unique suffix so hidden duplicate SVGs never blank visible ones.
    function ScopeSvgIds(RawSvg, Suffix) {
        const FoundIds = new Set();
        RawSvg.replace(/\bid="([^"]+)"/g, (Match, IdVal) => {
            FoundIds.add(IdVal);
            return Match;
        });
        let ScopedSvg = RawSvg;
        FoundIds.forEach((IdVal) => {
            const UniqueId = `${IdVal}_${Suffix}`;
            const Safe = IdVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            ScopedSvg = ScopedSvg.replace(new RegExp(`\\bid="${Safe}"`, 'g'), `id="${UniqueId}"`);
            ScopedSvg = ScopedSvg.replace(new RegExp(`url\\(#${Safe}\\)`, 'g'), `url(#${UniqueId})`);
            ScopedSvg = ScopedSvg.replace(new RegExp(`href="#${Safe}"`, 'g'), `href="#${UniqueId}"`);
        });
        return ScopedSvg;
    }

    // Fetches and caches an inline SVG string for BotElo.
    async function LoadBotSvgMarkup(BotElo) {
        const Src = typeof GetBotAvatarPath === 'function' ? GetBotAvatarPath(BotElo) : 'Assets/Bots/Ella.svg';
        if (SvgTextCache.has(Src)) {
            return SvgTextCache.get(Src);
        }
        if (typeof fetch !== 'function') {
            return '';
        }
        try {
            const Res = await fetch(Src);
            if (!Res.ok) {
                return '';
            }
            const Markup = await Res.text();
            SvgTextCache.set(Src, Markup);
            return Markup;
        } catch (Error) {
            return '';
        }
    }

    // Attaches blink, meaningful gaze, facial expression, and SVG lip-sync controllers to HostEl.
    function AttachAvatarLoop(HostEl, EnableTalkSync) {
        const HeadEl = HostEl.querySelector('.BotHeadGroup');
        const EyeLeftEl = HostEl.querySelector('.BotEyeLeft');
        const EyeRightEl = HostEl.querySelector('.BotEyeRight');
        const PupilEl = HostEl.querySelector('.BotPupilGroup');
        const PupilLeftEl = HostEl.querySelector('.BotPupilLeft');
        const PupilRightEl = HostEl.querySelector('.BotPupilRight');
        const EyelidEl = HostEl.querySelector('.BotEyelidGroup');
        const BrowLeftEl = HostEl.querySelector('.BotBrowLeft');
        const BrowRightEl = HostEl.querySelector('.BotBrowRight');
        const MouthIdleEl = HostEl.querySelector('.BotMouthIdle');
        const MouthSadEl = HostEl.querySelector('.BotMouthSad');
        const MouthHappyEl = HostEl.querySelector('.BotMouthHappy');
        const MouthShockEl = HostEl.querySelector('.BotMouthShock');
        const MouthTalkEl = HostEl.querySelector('.BotMouthTalk');
        const MouthCavityEl = HostEl.querySelector('.BotMouthCavity');
        const MouthTeethEl = HostEl.querySelector('.BotMouthTeeth');
        const MouthTongueEl = HostEl.querySelector('.BotMouthTongue');
        const SvgRootEl = HostEl.querySelector('svg');
        const SvgNs = 'http://www.w3.org/2000/svg';
        const MoodGlowClasses = [
            'BotMoodGlow_happy',
            'BotMoodGlow_shocked',
            'BotMoodGlow_smug',
            'BotMoodGlow_sweating',
            'BotMoodGlow_impressed',
            'BotMoodGlow_defeated'
        ];
        const HeadAnimClasses = [
            'BotHeadSweating',
            'BotHeadShocked',
            'BotHeadHappy',
            'BotHeadSmug',
            'BotHeadDefeated'
        ];
        let OverlayGroupEl = null;

        // Creates or returns a reusable SVG overlay group for procedural sweat drops, shock lines, and sparkles.
        function EnsureOverlayGroup() {
            if (OverlayGroupEl && OverlayGroupEl.isConnected) {
                return OverlayGroupEl;
            }
            if (!SvgRootEl || typeof document === 'undefined' || typeof document.createElementNS !== 'function') {
                return null;
            }
            const Group = document.createElementNS(SvgNs, 'g');
            Group.setAttribute('class', 'BotEmotiveOverlay');
            SvgRootEl.appendChild(Group);
            OverlayGroupEl = Group;
            return OverlayGroupEl;
        }

        // Clears procedural SVG mood overlays and resets eye/pupil scale transforms.
        function ClearOverlays() {
            if (OverlayGroupEl) {
                OverlayGroupEl.innerHTML = '';
            }
            if (EyeLeftEl) {
                EyeLeftEl.style.transform = '';
            }
            if (EyeRightEl) {
                EyeRightEl.style.transform = '';
            }
            if (PupilLeftEl) {
                PupilLeftEl.style.transform = '';
                PupilLeftEl.classList.remove('BotPupilPanicJitter');
            }
            if (PupilRightEl) {
                PupilRightEl.style.transform = '';
                PupilRightEl.classList.remove('BotPupilPanicJitter');
            }
            if (PupilEl) {
                PupilEl.classList.remove('BotPupilTinyLegacy');
            }
            if (HeadEl) {
                for (let Idx = Zero; Idx < HeadAnimClasses.length; Idx += One) {
                    HeadEl.classList.remove(HeadAnimClasses[Idx]);
                }
            }
        }

        // Widens eyes and shrinks pupils to unmistakable Duolingo panic pinpoints.
        function SetEyeDrama(EyeScale, PupilScale, EnableJitter) {
            if (EyeLeftEl) {
                EyeLeftEl.style.transform = EyeScale !== One ? `scale(${EyeScale})` : '';
            }
            if (EyeRightEl) {
                EyeRightEl.style.transform = EyeScale !== One ? `scale(${EyeScale})` : '';
            }
            if (PupilLeftEl && PupilRightEl) {
                PupilLeftEl.style.transform = PupilScale !== One ? `scale(${PupilScale})` : '';
                PupilRightEl.style.transform = PupilScale !== One ? `scale(${PupilScale})` : '';
            }
        }

        // Injects a large, high-contrast glossy blue sweat drop sliding down the temple + panic lines.
        function ShowSweatOverlay() {
            const Group = EnsureOverlayGroup();
            if (!Group) {
                return;
            }
            Group.innerHTML = [
                '<g class="BotSvgSweatDrop">',
                '<path d="M51 11 C55 18 58 22 58 26.5 C58 30.8 54.8 34 51 34 C47.2 34 44 30.8 44 26.5 C44 22 47 18 51 11 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="1.5"/>',
                '<ellipse cx="48.5" cy="24.5" rx="1.8" ry="3.2" transform="rotate(-15 48.5 24.5)" fill="#FFFFFF" opacity="0.9"/>',
                '</g>',
                '<path class="BotSvgStressLines" d="M8 14 L13 18 M6 22 L12 23" stroke="#F87171" stroke-width="2.1" stroke-linecap="round"/>'
            ].join('');
        }

        // Injects bold comic shock burst lines around the head for dramatic shock reactions.
        function ShowShockOverlay() {
            const Group = EnsureOverlayGroup();
            if (!Group) {
                return;
            }
            Group.innerHTML = [
                '<g class="BotSvgShockBurst">',
                '<path d="M8 11 L15 17 M5 21 L12 22 M56 11 L49 17 M59 21 L52 22" stroke="#FACC15" stroke-width="2.5" stroke-linecap="round"/>',
                '<circle cx="53" cy="9" r="2.2" fill="#EF4444"/>',
                '</g>'
            ].join('');
        }

        // Injects big twinkling golden 4-point star glints for impressed reactions.
        function ShowSparkleOverlay() {
            const Group = EnsureOverlayGroup();
            if (!Group) {
                return;
            }
            Group.innerHTML = [
                '<path class="BotSvgSparkle" d="M11 8 L13.5 14 L19.5 16.5 L13.5 19 L11 25 L8.5 19 L2.5 16.5 L8.5 14 Z" fill="#FACC15" stroke="#B45309" stroke-width="0.9"/>',
                '<path class="BotSvgSparkle" d="M53 6 L54.8 10.5 L59.5 12.2 L54.8 14 L53 18.5 L51.2 14 L46.5 12.2 L51.2 10.5 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="0.8"/>'
            ].join('');
        }

        // Injects a cute gloomy rain cloud above the head for defeated reactions.
        function ShowDefeatedOverlay() {
            const Group = EnsureOverlayGroup();
            if (!Group) {
                return;
            }
            Group.innerHTML = [
                '<g class="BotSvgSadCloud">',
                '<path d="M40 13 C40 9.5 43 7 46.5 7 C48.2 7 49.8 7.8 50.8 9 C51.6 8.5 52.5 8.2 53.5 8.2 C56.5 8.2 59 10.5 59 13.5 C59 16.2 56.8 18 54 18 L43 18 C41.2 18 40 16 40 13 Z" fill="#64748B" stroke="#334155" stroke-width="1.1"/>',
                '<path d="M44 20 L43 24 M49.5 20 L48.5 25 M55 20 L54 24" stroke="#38BDF8" stroke-width="1.5" stroke-linecap="round"/>',
                '</g>'
            ].join('');
        }

        // Updates the optional glow class on HostEl to match the active bot mood.
        function ApplyHostMoodGlow(MoodName) {
            if (!HostEl || !HostEl.classList) {
                return;
            }
            for (let Idx = Zero; Idx < MoodGlowClasses.length; Idx += One) {
                HostEl.classList.remove(MoodGlowClasses[Idx]);
            }
            if (MoodName && MoodName !== 'idle' && MoodName !== 'thinking') {
                HostEl.classList.add(`BotMoodGlow_${MoodName}`);
            }
        }

        let BlinkTimerId = null;
        let TalkTimerId = null;
        let ThinkTimerId = null;
        let TalkStep = Zero;
        let ThinkSide = One;
        let LocalTalking = false;

        // Shows exactly one mouth layer ('idle', 'sad', 'happy', 'shock', or 'talk') cleanly using both display and opacity.
        function ShowMouth(Mode) {
            const ApplyVis = (El, Visible) => {
                if (!El) {
                    return;
                }
                El.style.display = Visible ? '' : 'none';
                El.style.opacity = Visible ? '1' : '0';
                El.setAttribute('visibility', Visible ? 'visible' : 'hidden');
            };
            const UseSad = Mode === 'sad' && Boolean(MouthSadEl);
            ApplyVis(MouthIdleEl, Mode === 'idle' || (Mode === 'sad' && !UseSad));
            ApplyVis(MouthSadEl, UseSad);
            ApplyVis(MouthHappyEl, Mode === 'happy');
            ApplyVis(MouthShockEl, Mode === 'shock');
            ApplyVis(MouthTalkEl, Mode === 'talk');
        }

        // Moves both pupils cleanly using SVG transform attributes (safe inside clipped groups).
        function SetGaze(ShiftX, ShiftY) {
            if (PupilEl) {
                PupilEl.setAttribute('transform', `translate(${ShiftX} ${ShiftY})`);
            }
        }

        // Positions left and right eyebrows around their own centers so every bot SVG aligns accurately.
        function SetBrows(LeftCssTransform, RightCssTransform) {
            if (BrowLeftEl) {
                BrowLeftEl.removeAttribute('transform');
                BrowLeftEl.style.transform = LeftCssTransform || '';
            }
            if (BrowRightEl) {
                BrowRightEl.removeAttribute('transform');
                BrowRightEl.style.transform = RightCssTransform || '';
            }
        }

        // Sets subtle head posture via CSS transform on BotHeadGroup.
        function SetHeadPose(ShiftY, RotateDeg) {
            if (HeadEl) {
                HeadEl.style.transform = `translateY(${ShiftY}px) rotate(${RotateDeg}deg)`;
            }
        }

        // Stops the board-scanning gaze loop used during thinking mode.
        function StopThinkScan() {
            if (ThinkTimerId !== null) {
                clearInterval(ThinkTimerId);
                ThinkTimerId = null;
            }
        }

        // Applies the current meaningful facial expression (idle, thinking, happy, shocked, smug, sweating, impressed, or defeated).
        function ApplyMoodPose(MoodName) {
            StopThinkScan();
            ClearOverlays();
            ApplyHostMoodGlow(MoodName);
            const EmotiveOff = typeof window !== 'undefined' && window.ValexEmotive && !window.ValexEmotive.IsActive();
            if (LocalTalking) {
                return;
            }
            if (EmotiveOff) {
                ShowMouth(MoodName === 'happy' || MoodName === 'impressed' ? 'happy' : (MoodName === 'shocked' ? 'shock' : 'idle'));
                SetGaze(Zero, Zero);
                SetBrows('', '');
                SetHeadPose(Zero, Zero);
                return;
            }
            if (MoodName === 'thinking') {
                ShowMouth('idle');
                SetGaze(-0.9, 0.9);
                SetBrows('translateY(0.5px) rotate(7deg)', 'translateY(0.5px) rotate(-7deg)');
                SetHeadPose(0.5, -1.5);
                ThinkTimerId = setInterval(() => {
                    if (!HostEl.isConnected || LocalTalking || GlobalMood !== 'thinking') {
                        StopThinkScan();
                        return;
                    }
                    ThinkSide = -ThinkSide;
                    SetGaze(ThinkSide > Zero ? 0.9 : -0.9, 0.9);
                }, ThinkScanMs);
                return;
            }
            if (MoodName === 'happy') {
                ShowMouth('happy');
                SetGaze(Zero, -0.5);
                SetEyeDrama(1.07, 1.07, false);
                SetBrows('translateY(-1.5px) rotate(-9deg)', 'translateY(-1.5px) rotate(9deg)');
                SetHeadPose(-1.5, 3);
                if (HeadEl) {
                    HeadEl.classList.add('BotHeadHappy');
                }
                return;
            }
            if (MoodName === 'smug') {
                ShowMouth('happy');
                SetGaze(1.5, -0.3);
                SetEyeDrama(0.91, 0.95, false);
                SetBrows('translateY(0.9px) rotate(13deg)', 'translateY(-1.9px) rotate(-13deg)');
                SetHeadPose(-1.1, 5);
                if (HeadEl) {
                    HeadEl.classList.add('BotHeadSmug');
                }
                return;
            }
            if (MoodName === 'impressed') {
                ShowMouth('happy');
                SetGaze(Zero, -0.7);
                SetEyeDrama(1.15, 1.11, false);
                SetBrows('translateY(-1.9px) rotate(-11deg)', 'translateY(-1.9px) rotate(11deg)');
                SetHeadPose(-1.9, 3);
                if (HeadEl) {
                    HeadEl.classList.add('BotHeadHappy');
                }
                ShowSparkleOverlay();
                return;
            }
            if (MoodName === 'sweating') {
                ShowMouth('shock');
                SetGaze(Zero, Zero);
                SetEyeDrama(1.23, 0.41, true);
                SetBrows('translateY(-1.7px) rotate(-19deg)', 'translateY(-1.7px) rotate(19deg)');
                SetHeadPose(Zero, Zero);
                if (HeadEl) {
                    HeadEl.classList.add('BotHeadSweating');
                }
                ShowSweatOverlay();
                return;
            }
            if (MoodName === 'defeated') {
                ShowMouth('sad');
                SetGaze(Zero, 1.1);
                SetEyeDrama(1, 0.95, false);
                SetBrows('translateY(0.9px) rotate(-15deg)', 'translateY(0.9px) rotate(15deg)');
                SetHeadPose(1.5, -3);
                if (HeadEl) {
                    HeadEl.classList.add('BotHeadDefeated');
                }
                ShowDefeatedOverlay();
                return;
            }
            if (MoodName === 'shocked') {
                ShowMouth('shock');
                SetGaze(Zero, Zero);
                SetEyeDrama(1.25, 0.39, true);
                SetBrows('translateY(-2.3px) rotate(-15deg)', 'translateY(-2.3px) rotate(15deg)');
                SetHeadPose(-1.5, -3);
                if (HeadEl) {
                    HeadEl.classList.add('BotHeadShocked');
                }
                ShowShockOverlay();
                return;
            }
            // Default 'idle' pose: steady eye contact with the player and relaxed expression.
            ShowMouth('idle');
            SetGaze(Zero, Zero);
            SetBrows('', '');
            SetHeadPose(Zero, Zero);
        }

        // Tears down all timers when the avatar element leaves the DOM.
        function Cleanup() {
            if (BlinkTimerId !== null) {
                clearTimeout(BlinkTimerId);
                BlinkTimerId = null;
            }
            if (TalkTimerId !== null) {
                clearInterval(TalkTimerId);
                TalkTimerId = null;
            }
            StopThinkScan();
            ActiveTargets.delete(Controller);
        }

        // Triggers a natural periodic blink without moving the eyes randomly.
        function ScheduleNextBlink() {
            const WaitMs = MinBlinkDelayMs + Math.floor(Math.random() * BlinkJitterMs);
            BlinkTimerId = setTimeout(() => {
                if (!HostEl.isConnected) {
                    Cleanup();
                    return;
                }
                if (EyelidEl && GlobalMood !== 'shocked') {
                    EyelidEl.style.display = 'inline';
                    setTimeout(() => {
                        if (EyelidEl) {
                            EyelidEl.style.display = 'none';
                        }
                    }, BlinkDurationMs);
                }
                ScheduleNextBlink();
            }, WaitMs);
        }

        // Animates the SVG mouth geometry open and closed in syllable rhythm while speaking.
        function SetTalking(IsTalking) {
            if (!HostEl.isConnected) {
                Cleanup();
                return;
            }
            LocalTalking = Boolean(IsTalking);
            if (!LocalTalking) {
                if (TalkTimerId !== null) {
                    clearInterval(TalkTimerId);
                    TalkTimerId = null;
                }
                ApplyMoodPose(GlobalMood);
                return;
            }
            StopThinkScan();
            if (TalkTimerId !== null) {
                return;
            }
            // Locks gaze onto the player while speaking so the bot addresses them directly.
            SetGaze(Zero, -0.15);
            TalkStep = One;
            const StepMouth = () => {
                if (!HostEl.isConnected) {
                    Cleanup();
                    return;
                }
                const Shape = TalkShapes[TalkStep % TalkShapes.length];
                TalkStep += One;
                if (Shape.Closed) {
                    ShowMouth('idle');
                    SetHeadPose(Zero, Zero);
                    SetBrows('', '');
                } else {
                    ShowMouth('talk');
                    if (MouthCavityEl) {
                        MouthCavityEl.setAttribute('rx', String(Shape.Rx));
                        MouthCavityEl.setAttribute('ry', String(Shape.Ry));
                    }
                    if (MouthTeethEl) {
                        MouthTeethEl.style.display = Shape.Teeth ? '' : 'none';
                    }
                    if (MouthTongueEl) {
                        MouthTongueEl.style.display = Shape.Tongue ? '' : 'none';
                    }
                    const LiftBrows = (TalkStep % Three) === Zero;
                    SetBrows(
                        LiftBrows ? 'translateY(-0.9px)' : '',
                        LiftBrows ? 'translateY(-0.9px)' : ''
                    );
                    const TiltDeg = (TalkStep % Five) === Zero ? 1.1 : -0.7;
                    SetHeadPose(-0.9, TiltDeg);
                }
            };
            StepMouth();
            TalkTimerId = setInterval(StepMouth, TalkTickMs);
        }

        const Controller = {
            EnableTalkSync: Boolean(EnableTalkSync),
            SetTalking: SetTalking,
            ApplyMoodPose: ApplyMoodPose,
            Cleanup: Cleanup
        };
        ActiveTargets.add(Controller);
        if (EnableTalkSync && IsGlobalTalking) {
            SetTalking(true);
        } else {
            ApplyMoodPose(EnableTalkSync ? GlobalMood : 'idle');
        }
        ScheduleNextBlink();
    }

    // Mounts an animated inline SVG portrait for BotElo inside HostEl (safe even before HostEl is appended to DOM).
    async function MountBotAvatar(HostEl, BotElo, EnableTalkSync) {
        if (!HostEl) {
            return;
        }
        const Src = typeof GetBotAvatarPath === 'function' ? GetBotAvatarPath(BotElo) : 'Assets/Bots/Ella.svg';
        HostEl.dataset.botAvatarSrc = Src;

        // Shows an immediate <img> placeholder while fetching SVG markup so portraits never appear blank.
        if (!SvgTextCache.has(Src) && !HostEl.querySelector('svg')) {
            const Placeholder = document.createElement('img');
            Placeholder.src = Src;
            Placeholder.alt = '';
            HostEl.innerHTML = '';
            HostEl.appendChild(Placeholder);
        }

        const Markup = await LoadBotSvgMarkup(BotElo);
        if (HostEl.dataset.botAvatarSrc !== Src) {
            return;
        }
        if (Markup && Markup.indexOf('<svg') >= Zero) {
            MountIdCounter += One;
            HostEl.innerHTML = ScopeSvgIds(Markup, `m${MountIdCounter}`);
            AttachAvatarLoop(HostEl, Boolean(EnableTalkSync));
        } else {
            const Img = document.createElement('img');
            Img.src = Src;
            Img.alt = '';
            HostEl.innerHTML = '';
            HostEl.appendChild(Img);
        }
    }

    // Updates the global facial expression across all live in-game bot avatars.
    function SetGlobalMood(MoodName, HoldTransient) {
        if (MoodResetTimerId !== null) {
            clearTimeout(MoodResetTimerId);
            MoodResetTimerId = null;
        }
        GlobalMood = MoodName || 'idle';
        const EmotiveOn = typeof window === 'undefined' || !window.ValexEmotive || window.ValexEmotive.IsActive();
        if (typeof window !== 'undefined' && window.ValexFeedback) {
            if (EmotiveOn && typeof window.ValexFeedback.PlayBotExpressionSound === 'function') {
                window.ValexFeedback.PlayBotExpressionSound(GlobalMood, MoodHoldMs);
            } else if (typeof window.ValexFeedback.StopTensionMusic === 'function') {
                window.ValexFeedback.StopTensionMusic();
            }
        }
        ActiveTargets.forEach((Target) => {
            if (Target.EnableTalkSync) {
                Target.ApplyMoodPose(GlobalMood);
            }
        });
        const TransientMoods = ['happy', 'shocked', 'smug', 'sweating', 'impressed'];
        if (HoldTransient && TransientMoods.includes(GlobalMood)) {
            MoodResetTimerId = setTimeout(() => {
                MoodResetTimerId = null;
                if (TransientMoods.includes(GlobalMood)) {
                    SetGlobalMood('idle', false);
                }
            }, MoodHoldMs);
        }
    }

    // Triggers a timed lip-sync animation for a bot speech line even if TTS audio is muted.
    function PulseSpeechForText(SpeechText) {
        if (FallbackTalkTimerId !== null) {
            clearTimeout(FallbackTalkTimerId);
            FallbackTalkTimerId = null;
        }
        const Len = String(SpeechText || '').trim().length;
        const DurationMs = Math.min(MaxFallbackTalkMs, Math.max(MinFallbackTalkMs, Len * MsPerSpeechChar));
        IsGlobalTalking = true;
        ActiveTargets.forEach((Target) => {
            if (Target.EnableTalkSync) {
                Target.SetTalking(true);
            }
        });
        FallbackTalkTimerId = setTimeout(() => {
            FallbackTalkTimerId = null;
            IsGlobalTalking = false;
            ActiveTargets.forEach((Target) => {
                if (Target.EnableTalkSync) {
                    Target.SetTalking(false);
                }
            });
        }, DurationMs);
    }

    // Listens for live bot speech and expression events from JS/Feedback.js and JS/Main.js.
    if (typeof window !== 'undefined') {
        window.addEventListener('ValexBotSpeechState', (Event) => {
            const Talking = Boolean(Event && Event.detail && Event.detail.Talking);
            if (FallbackTalkTimerId !== null) {
                clearTimeout(FallbackTalkTimerId);
                FallbackTalkTimerId = null;
            }
            IsGlobalTalking = Talking;
            ActiveTargets.forEach((Target) => {
                if (Target.EnableTalkSync) {
                    Target.SetTalking(IsGlobalTalking);
                }
            });
            if (Talking && Event && Event.detail && Event.detail.Text) {
                const Len = String(Event.detail.Text).length;
                const SafetyMs = Math.min(MaxFallbackTalkMs, Math.max(MinFallbackTalkMs, Len * MsPerSpeechChar));
                FallbackTalkTimerId = setTimeout(() => {
                    FallbackTalkTimerId = null;
                    if (IsGlobalTalking) {
                        IsGlobalTalking = false;
                        ActiveTargets.forEach((Target) => {
                            if (Target.EnableTalkSync) {
                                Target.SetTalking(false);
                            }
                        });
                    }
                }, SafetyMs);
            }
        });
        window.addEventListener('ValexBotExpressionState', (Event) => {
            const Mood = Event && Event.detail && Event.detail.Mood ? Event.detail.Mood : 'idle';
            const Transient = Boolean(Event && Event.detail && Event.detail.Transient);
            SetGlobalMood(Mood, Transient);
        });
        window.ValexBotAvatarAnimator = {
            Mount: MountBotAvatar,
            SetMood: SetGlobalMood,
            PulseSpeech: PulseSpeechForText
        };
    }
})();
