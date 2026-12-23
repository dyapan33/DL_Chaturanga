// Animates inline cartoon bot SVG avatars with natural blinking, expressive eye movement, head bob, and speech lip-sync.
(function InitValexBotAvatarAnimator() {
    const Zero = 0;
    const One = 1;
    const BlinkDurationMs = 135;
    const MinBlinkDelayMs = 2350;
    const BlinkJitterMs = 2950;
    const TalkTickMs = 115;
    const MinMouthScale = 0.55;
    const MouthScaleRange = 0.7;
    const EyeShiftMaxPx = 2.5;
    const HeadBobMaxPx = 1.5;

    const SvgTextCache = new Map();
    const ActiveTalkTargets = new Set();
    let IsGlobalTalking = false;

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

    // Attaches blink, eye-dart, head-bob, and lip-sync timers to an inlined bot SVG host element.
    function AttachAvatarLoop(HostEl, EnableTalkSync) {
        const HeadEl = HostEl.querySelector('.BotHeadGroup');
        const PupilEl = HostEl.querySelector('.BotPupilGroup');
        const EyelidEl = HostEl.querySelector('.BotEyelidGroup');
        const MouthIdleEl = HostEl.querySelector('.BotMouthIdle');
        const MouthTalkEl = HostEl.querySelector('.BotMouthTalk');

        let BlinkTimerId = null;
        let TalkTimerId = null;
        let TalkPhase = Zero;

        // Resets mouth, pupils, and head smoothly back to resting expression.
        function ResetRestingPose() {
            if (MouthIdleEl) {
                MouthIdleEl.style.opacity = '1';
            }
            if (MouthTalkEl) {
                MouthTalkEl.style.opacity = '0';
                MouthTalkEl.style.transform = 'scaleY(1)';
            }
            if (PupilEl) {
                PupilEl.style.transform = 'translate(0px, 0px)';
            }
            if (HeadEl) {
                HeadEl.style.transform = 'translateY(0px) rotate(0deg)';
            }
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
            ActiveTalkTargets.delete(Controller);
        }

        // Triggers a natural blink and subtle idle eye glance on a randomised schedule.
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
                if (EyelidEl) {
                    EyelidEl.style.opacity = '1';
                    setTimeout(() => {
                        if (EyelidEl) {
                            EyelidEl.style.opacity = '0';
                        }
                    }, BlinkDurationMs);
                }
                if (!IsGlobalTalking && PupilEl) {
                    const GlanceX = ((Math.random() * (One + One)) - One) * EyeShiftMaxPx;
                    PupilEl.style.transform = `translate(${GlanceX.toFixed(1)}px, 0px)`;
                }
                ScheduleNextBlink();
            }, WaitMs);
        }

        // Starts or stops syllable-rhythm mouth, eye, and head talking animations.
        function SetTalking(IsTalking) {
            if (!HostEl.isConnected) {
                Cleanup();
                return;
            }
            if (!IsTalking) {
                if (TalkTimerId !== null) {
                    clearInterval(TalkTimerId);
                    TalkTimerId = null;
                }
                ResetRestingPose();
                return;
            }
            if (TalkTimerId !== null) {
                return;
            }
            TalkTimerId = setInterval(() => {
                if (!HostEl.isConnected) {
                    Cleanup();
                    return;
                }
                TalkPhase += One;
                const MouthOpen = (TalkPhase % (One + One)) === One;
                if (MouthIdleEl && MouthTalkEl) {
                    if (MouthOpen) {
                        const ScaleY = MinMouthScale + (Math.random() * MouthScaleRange);
                        MouthIdleEl.style.opacity = '0';
                        MouthTalkEl.style.opacity = '1';
                        MouthTalkEl.style.transform = `scaleY(${ScaleY.toFixed(2)})`;
                    } else {
                        MouthIdleEl.style.opacity = '1';
                        MouthTalkEl.style.opacity = '0';
                    }
                }
                if (PupilEl && (TalkPhase % Three) === Zero) {
                    const LookX = ((Math.random() * (One + One)) - One) * EyeShiftMaxPx;
                    const LookY = ((Math.random() * (One + One)) - One) * One;
                    PupilEl.style.transform = `translate(${LookX.toFixed(1)}px, ${LookY.toFixed(1)}px)`;
                }
                if (HeadEl) {
                    const BobY = MouthOpen ? -HeadBobMaxPx : Zero;
                    const TiltDeg = ((Math.random() * (One + One)) - One) * 1.5;
                    HeadEl.style.transform = `translateY(${BobY}px) rotate(${TiltDeg.toFixed(1)}deg)`;
                }
            }, TalkTickMs);
        }

        const Controller = { SetTalking: SetTalking, Cleanup: Cleanup };
        if (EnableTalkSync) {
            ActiveTalkTargets.add(Controller);
            if (IsGlobalTalking) {
                SetTalking(true);
            }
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

    // Listens for live bot speech state events from JS/Feedback.js to drive mouth and eye animations.
    if (typeof window !== 'undefined') {
        window.addEventListener('ValexBotSpeechState', (Event) => {
            IsGlobalTalking = Boolean(Event && Event.detail && Event.detail.Talking);
            ActiveTalkTargets.forEach((Target) => {
                Target.SetTalking(IsGlobalTalking);
            });
        });
        window.ValexBotAvatarAnimator = {
            Mount: MountBotAvatar
        };
    }
})();
