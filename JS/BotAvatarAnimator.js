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
        const PupilEl = HostEl.querySelector('.BotPupilGroup');
        const EyelidEl = HostEl.querySelector('.BotEyelidGroup');
        const BrowLeftEl = HostEl.querySelector('.BotBrowLeft');
        const BrowRightEl = HostEl.querySelector('.BotBrowRight');
        const MouthIdleEl = HostEl.querySelector('.BotMouthIdle');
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
        let OverlayGroupEl = null;

        // Creates or returns a reusable SVG overlay group for procedural sweat drops and sparkles.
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

        // Clears procedural SVG mood overlays (sweat drop, sparkles) from the avatar.
        function ClearOverlays() {
            if (OverlayGroupEl) {
                OverlayGroupEl.innerHTML = '';
            }
        }

        // Injects a tiny animated SVG sweat drop onto the bot's temple for nervous moments.
        function ShowSweatOverlay() {
            const Group = EnsureOverlayGroup();
            if (!Group) {
                return;
            }
            Group.innerHTML = '<path class="BotSvgSweatDrop" d="M47 17 C49 21 51 23 51 25 C51 27.5 49.2 29 47 29 C44.8 29 43 27.5 43 25 C43 23 45 21 47 17 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="0.9"/>';
        }

        // Injects twinkling star glints near the bot's head for impressed reactions.
        function ShowSparkleOverlay() {
            const Group = EnsureOverlayGroup();
            if (!Group) {
                return;
            }
            Group.innerHTML = '<path class="BotSvgSparkle" d="M13 13 L14.5 16.5 L18 18 L14.5 19.5 L13 23 L11.5 19.5 L8 18 L11.5 16.5 Z" fill="#FACC15"/><path class="BotSvgSparkle" d="M51 11 L52 13.5 L54.5 14.5 L52 15.5 L51 18 L50 15.5 L47.5 14.5 L50 13.5 Z" fill="#38BDF8"/>';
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

        // Shows exactly one mouth layer ('idle', 'happy', 'shock', or 'talk') cleanly using both display and opacity.
        function ShowMouth(Mode) {
            const ApplyVis = (El, Visible) => {
                if (!El) {
                    return;
                }
                El.style.display = Visible ? '' : 'none';
                El.style.opacity = Visible ? '1' : '0';
                El.setAttribute('visibility', Visible ? 'visible' : 'hidden');
            };
            ApplyVis(MouthIdleEl, Mode === 'idle');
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

        // Positions left and right eyebrows to convey thinking, happiness, shock, or calm focus.
        function SetBrows(LeftTransform, RightTransform) {
            if (BrowLeftEl) {
                BrowLeftEl.setAttribute('transform', LeftTransform);
            }
            if (BrowRightEl) {
                BrowRightEl.setAttribute('transform', RightTransform);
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
                SetBrows('translate(0 0.5) rotate(7 6.2 0)', 'translate(0 0.5) rotate(-7 17.8 0)');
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
                SetGaze(Zero, -0.3);
                SetBrows('translate(0 -0.9) rotate(-5 6.2 0)', 'translate(0 -0.9) rotate(5 17.8 0)');
                SetHeadPose(-0.9, 1.5);
                return;
            }
            if (MoodName === 'smug') {
                ShowMouth('happy');
                SetGaze(0.9, -0.3);
                SetBrows('translate(0 0.3) rotate(5 6.2 0)', 'translate(0 -1.3) rotate(9 17.8 0)');
                SetHeadPose(-0.7, 3);
                return;
            }
            if (MoodName === 'impressed') {
                ShowMouth('happy');
                SetGaze(Zero, -0.5);
                SetBrows('translate(0 -1.5) rotate(-7 6.2 0)', 'translate(0 -1.5) rotate(7 17.8 0)');
                SetHeadPose(-1.1, 1.5);
                ShowSparkleOverlay();
                return;
            }
            if (MoodName === 'sweating') {
                ShowMouth('shock');
                SetGaze(-0.7, 0.5);
                SetBrows('translate(0 -0.5) rotate(-11 6.2 0)', 'translate(0 -0.5) rotate(11 17.8 0)');
                SetHeadPose(0.7, -1.5);
                ShowSweatOverlay();
                return;
            }
            if (MoodName === 'defeated') {
                ShowMouth('idle');
                SetGaze(Zero, 1.3);
                SetBrows('translate(0 0.7) rotate(-9 6.2 0)', 'translate(0 0.7) rotate(9 17.8 0)');
                SetHeadPose(1.5, -3);
                return;
            }
            if (MoodName === 'shocked') {
                ShowMouth('shock');
                SetGaze(Zero, Zero);
                SetBrows('translate(0 -1.3) rotate(-9 6.2 0)', 'translate(0 -1.3) rotate(9 17.8 0)');
                SetHeadPose(-0.7, -1.5);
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
            if (!HostEl.isConnected) {
                Cleanup();
                return;
            }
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
                        LiftBrows ? 'translate(0 -0.7)' : '',
                        LiftBrows ? 'translate(0 -0.7)' : ''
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

    // Mounts an animated inline SVG portrait for BotElo inside HostEl.
    async function MountBotAvatar(HostEl, BotElo, EnableTalkSync) {
        if (!HostEl) {
            return;
        }
        const Src = typeof GetBotAvatarPath === 'function' ? GetBotAvatarPath(BotElo) : 'Assets/Bots/Ella.svg';
        HostEl.dataset.botAvatarSrc = Src;
        const Markup = await LoadBotSvgMarkup(BotElo);
        if (!HostEl.isConnected || HostEl.dataset.botAvatarSrc !== Src) {
            return;
        }
        if (Markup && Markup.indexOf('<svg') >= Zero) {
            HostEl.innerHTML = Markup;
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
