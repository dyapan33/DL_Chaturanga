// Defines audio synthesis frequencies, durations, gains, TTS tuning, and vibration patterns.
const AudioFloorGain = 0.001;
const TtsPitchChaotic = 1.15;
const TtsPitchNeutral = 1;
const TtsPitchMaster = 0.85;
const TtsRateChaotic = 1.11;
const TtsRateNeutral = 1.03;
const TtsRateMaster = 0.95;
const TtsChaoticMaxElo = 600;
const TtsMasterMinElo = 1900;
const MoveBaseFreq = 195;
const MoveEndFreq = 95;
const MoveClickFreq = 650;
const MoveDurationSec = 0.07;
const MoveGain = 0.25;
const CaptureBaseFreq = 155;
const CaptureEndFreq = 65;
const CaptureSnapFreq = 950;
const CaptureDurationSec = 0.11;
const CaptureGain = 0.35;
const CheckFreqOne = 590;
const CheckFreqTwo = 790;
const CheckStepSec = 0.09;
const CheckDurationSec = 0.19;
const CheckGain = 0.21;
const IllegalFreqOne = 135;
const IllegalFreqTwo = 115;
const IllegalDurationSec = 0.09;
const IllegalGain = 0.21;
const VictoryNotes = [525, 665, 790, 1050];
const DefeatNotes = [395, 335, 265];
const DrawNotes = [440, 555];
const ChordStepSec = 0.11;
const ChordDurationSec = 0.29;
const ChordGain = 0.19;
const UiTapFreq = 510;
const UiTapDurationSec = 0.03;
const UiTapGain = 0.09;
const VibrateTapMs = 25;
const VibrateMoveMs = 35;
const VibrateCaptureMs = 65;
const VibrateCheckPattern = [55, 45, 75];
const VibrateIllegalPattern = [35, 35, 35];
const VibrateVictoryPattern = [55, 55, 55, 55, 110];
const VibrateDefeatMs = 115;
const VibrateDrawMs = 55;
const BrilliantNotes = [665, 835, 995, 1335];
const BlunderNotes = [245, 185];
const CelebrationNotes = [585, 735, 885, 1175];
const UrgentTickFreq = 315;
const UrgentTickDurationSec = 0.05;
const UrgentTickGain = 0.07;
const UrgentTickMinGapMs = 950;
const TensionPulseStepSec = 0.35;
const TensionPulseCount = 7;
const TensionBassFreq = 95;
const TensionBassEndFreq = 55;
const TensionBassGain = 0.21;
const TensionBassDurSec = 0.17;
const TensionPluckNotes = [295, 311, 295, 261];
const TensionPluckDurSec = 0.11;
const TensionPluckGain = 0.09;
const ChestShimmerNotes = [525, 665, 790, 995, 790, 665];
const ChestShimmerStepMs = 230;
const ChestShimmerDurSec = 0.19;
const ChestShimmerGain = 0.09;
const GaspChirpStartFreq = 395;
const GaspChirpEndFreq = 835;
const GaspChirpDurSec = 0.17;
const GaspNoiseDurSec = 0.19;
const GaspNoiseFilterStart = 650;
const GaspNoiseFilterEnd = 1950;
const GaspGain = 0.23;
const SadNotes = [395, 375, 355, 315];
const SadStepSec = 0.19;
const SadNoteDurSec = 0.25;
const SadFinalDurSec = 0.55;
const SadGain = 0.19;
const HappyNotes = [525, 665, 885];
const HappyStepSec = 0.07;
const HappyDurSec = 0.17;
const HappyGain = 0.19;
const SmugStartFreq = 495;
const SmugPeakFreq = 695;
const SmugEndFreq = 585;
const SmugStepSec = 0.09;
const SmugGain = 0.19;
const ThinkPluckOne = 355;
const ThinkPluckTwo = 415;
const ThinkPluckDurSec = 0.07;
const ThinkPluckGain = 0.09;
const ExpressionSoundMinGapMs = 350;
const SoundPackGain = 0.75;
const ChestWaitGain = 0.45;
const SoundAssetMap = {
    move: 'Assets/Sounds/Move.wav',
    capture: 'Assets/Sounds/Capture.wav',
    check: 'Assets/Sounds/Check.wav',
    illegal: 'Assets/Sounds/Illegal.wav',
    uitap: 'Assets/Sounds/UiTap.wav',
    victory: 'Assets/Sounds/Victory.wav',
    defeat: 'Assets/Sounds/Defeat.wav',
    draw: 'Assets/Sounds/Draw.wav',
    brilliant: 'Assets/Sounds/Brilliant.wav',
    chestwait: 'Assets/Sounds/ChestWait.wav',
    chestopen: 'Assets/Sounds/ChestOpen.wav',
    botgasp: 'Assets/Sounds/BotGasp.wav',
    botsweat: 'Assets/Sounds/BotSweat.wav',
    botsad: 'Assets/Sounds/BotSad.wav',
    bothappy: 'Assets/Sounds/BotHappy.wav',
    botsmug: 'Assets/Sounds/BotSmug.wav'
};
const VibrateBrilliantPattern = [35, 35, 55];
const VibrateBlunderMs = 85;
const VibrateCelebrationPattern = [45, 35, 45, 35, 95];
const IosHapticOffscreenPx = -9999;

// Synthesizes tactile Web Audio sound effects and triggers Android + iOS mobile haptics.
class FeedbackManager {
    Initialize() {
        // Initializes lazy AudioContext state, iOS haptic switch, and early unlock listeners.
        this.AudioCtx = null;
        this.Enabled = true;
        this.IosHapticLabel = null;
        this.TensionNodes = [];
        this.TensionStopTimerId = null;
        this.ChestLoopTimerId = null;
        this.ChestBufferSource = null;
        this.SoundBuffers = new Map();
        this.SoundLoading = new Map();
        this.BindEarlyUnlock();
        if (typeof window !== 'undefined') {
            window.ValexFeedback = this;
        }
    }

    // Lazily fetches and decodes a studio WAV asset into an AudioBuffer for zero-latency playback.
    LoadSoundAsset(SoundKey) {
        // Caches decoded AudioBuffers in SoundBuffers and deduplicates concurrent fetches.
        const Url = SoundAssetMap[SoundKey];
        if (!Url || typeof fetch !== 'function') {
            return Promise.resolve(null);
        }
        if (this.SoundBuffers && this.SoundBuffers.has(SoundKey)) {
            return Promise.resolve(this.SoundBuffers.get(SoundKey));
        }
        if (this.SoundLoading && this.SoundLoading.has(SoundKey)) {
            return this.SoundLoading.get(SoundKey);
        }
        const Ctx = this.EnsureAudioContext();
        if (!Ctx || typeof Ctx.decodeAudioData !== 'function') {
            return Promise.resolve(null);
        }
        const Task = fetch(Url)
            .then((Res) => (Res.ok ? Res.arrayBuffer() : null))
            .then((Buf) => (Buf ? Ctx.decodeAudioData(Buf.slice(Zero)) : null))
            .then((Decoded) => {
                if (Decoded) {
                    this.SoundBuffers.set(SoundKey, Decoded);
                }
                this.SoundLoading.delete(SoundKey);
                return Decoded;
            })
            .catch(() => {
                this.SoundLoading.delete(SoundKey);
                return null;
            });
        this.SoundLoading.set(SoundKey, Task);
        return Task;
    }

    // Plays a decoded WAV sound effect if ready, returning true when played and triggering preload otherwise.
    PlaySoundAsset(SoundKey, GainLevel, LoopFlag) {
        // Uses AudioBufferSourceNode for crisp, low-latency studio WAV playback.
        if (!this.Enabled || this.Muted) {
            return false;
        }
        const Ctx = this.EnsureAudioContext();
        if (!Ctx) {
            return false;
        }
        const Decoded = this.SoundBuffers ? this.SoundBuffers.get(SoundKey) : null;
        if (!Decoded) {
            this.LoadSoundAsset(SoundKey);
            return false;
        }
        const StartBuffer = () => {
            const Source = Ctx.createBufferSource();
            Source.buffer = Decoded;
            Source.loop = Boolean(LoopFlag);
            const Gain = Ctx.createGain();
            Gain.gain.setValueAtTime(GainLevel || SoundPackGain, Ctx.currentTime);
            Source.connect(Gain);
            Gain.connect(Ctx.destination);
            Source.start(Ctx.currentTime);
            if (LoopFlag) {
                this.ChestBufferSource = Source;
            }
        };
        if (Ctx.state === 'suspended' && typeof Ctx.resume === 'function') {
            Ctx.resume().then(StartBuffer).catch(() => {});
        } else {
            StartBuffer();
        }
        return true;
    }

    // Preloads core and expression WAV files quietly after the first user interaction unlocks audio.
    PreloadSoundPack() {
        // Decodes all SoundAssetMap entries once AudioContext is active.
        if (this.SoundPackPreloaded) {
            return;
        }
        this.SoundPackPreloaded = true;
        const Keys = Object.keys(SoundAssetMap);
        for (let Idx = Zero; Idx < Keys.length; Idx += One) {
            this.LoadSoundAsset(Keys[Idx]);
        }
    }

    // Unlocks Web Audio on the first pointerdown, touchstart, or keydown before click fires.
    BindEarlyUnlock() {
        // Attaches one-time gesture listeners so AudioContext is running before the first click.
        if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
            return;
        }
        const Unlock = () => {
            this.EnsureAudioContext();
            this.PreloadSoundPack();
        };
        document.addEventListener('pointerdown', Unlock, { passive: true });
        document.addEventListener('touchstart', Unlock, { passive: true });
        document.addEventListener('keydown', Unlock, { passive: true });
    }

    // Lazily creates and resumes the Web Audio API context on user interaction.
    EnsureAudioContext() {
        // Returns the active AudioContext or null if unsupported by the browser.
        if (!this.Enabled || typeof window === 'undefined') {
            return null;
        }
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (typeof Ctor !== 'function') {
            return null;
        }
        if (!this.AudioCtx) {
            try {
                this.AudioCtx = new Ctor();
            } catch (Error) {
                return null;
            }
        }
        if (this.AudioCtx && this.AudioCtx.state === 'suspended' && typeof this.AudioCtx.resume === 'function') {
            this.AudioCtx.resume().catch(() => {});
        }
        return this.AudioCtx;
    }

    // Triggers mobile haptics via navigator.vibrate (Android) or switch Taptic (iOS 17.4+).
    Vibrate(Pattern) {
        // Uses navigator.vibrate when supported, otherwise falls back to iOS switch Taptic.
        if (!this.Enabled) {
            return;
        }
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            try {
                const Accepted = navigator.vibrate(Pattern);
                if (Accepted) {
                    return;
                }
            } catch (Error) {
                // Falls through to iOS switch haptic fallback.
            }
        }
        this.TriggerIosHaptic();
    }

    // Triggers a native iOS Safari 17.4+ Taptic pulse via an off-screen checkbox switch.
    TriggerIosHaptic() {
        // Lazily mounts a hidden <label><input type="checkbox" switch></label> and clicks it.
        if (typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function') {
            return;
        }
        try {
            if (!this.IosHapticLabel) {
                const Label = document.createElement('label');
                Label.style.position = 'fixed';
                Label.style.left = `${IosHapticOffscreenPx}px`;
                Label.style.top = `${IosHapticOffscreenPx}px`;
                Label.style.opacity = String(Zero);
                Label.style.pointerEvents = 'none';
                const Input = document.createElement('input');
                Input.type = 'checkbox';
                Input.setAttribute('switch', '');
                Label.appendChild(Input);
                document.body.appendChild(Label);
                this.IosHapticLabel = Label;
            }
            this.IosHapticLabel.click();
        } catch (Error) {
            // Ignores DOM errors in non-browser environments.
        }
    }

    // Schedules a single synthesized tone, waiting for AudioContext.resume if suspended.
    PlayTone(StartFreq, EndFreq, DelaySec, DurationSec, PeakGain, WaveType) {
        // Defers tone scheduling until resume resolves so the very first click is never muted.
        const Ctx = this.EnsureAudioContext();
        if (!Ctx) {
            return;
        }
        if (Ctx.state === 'suspended' && typeof Ctx.resume === 'function') {
            Ctx.resume()
                .then(() => this.ScheduleTone(Ctx, StartFreq, EndFreq, DelaySec, DurationSec, PeakGain, WaveType))
                .catch(() => {});
            return;
        }
        this.ScheduleTone(Ctx, StartFreq, EndFreq, DelaySec, DurationSec, PeakGain, WaveType);
    }

    // Builds and starts an oscillator with pitch glide and exponential decay on Ctx.
    ScheduleTone(Ctx, StartFreq, EndFreq, DelaySec, DurationSec, PeakGain, WaveType) {
        // Connects an oscillator and gain envelope to Ctx.destination.
        const Now = Ctx.currentTime + (DelaySec || Zero);
        const Osc = Ctx.createOscillator();
        const Gain = Ctx.createGain();
        Osc.type = WaveType || 'triangle';
        Osc.frequency.setValueAtTime(StartFreq, Now);
        if (EndFreq && EndFreq !== StartFreq) {
            Osc.frequency.exponentialRampToValueAtTime(EndFreq, Now + DurationSec);
        }
        Gain.gain.setValueAtTime(PeakGain, Now);
        Gain.gain.exponentialRampToValueAtTime(AudioFloorGain, Now + DurationSec);
        Osc.connect(Gain);
        Gain.connect(Ctx.destination);
        Osc.start(Now);
        Osc.stop(Now + DurationSec);
    }

    // Plays a warm wooden piece-placement click and light mobile vibration.
    PlayMove() {
        // Uses studio Move.wav when decoded, falling back to synthesized wooden thump.
        if (!this.PlaySoundAsset('move', SoundPackGain, false)) {
            this.PlayTone(MoveBaseFreq, MoveEndFreq, Zero, MoveDurationSec, MoveGain, 'triangle');
            this.PlayTone(MoveClickFreq, MoveBaseFreq, Zero, UiTapDurationSec, UiTapGain, 'sine');
        }
        this.Vibrate(VibrateMoveMs);
    }

    // Plays a punchier wooden capture impact and firmer mobile vibration.
    PlayCapture() {
        // Uses studio Capture.wav when decoded, falling back to synthesized capture snap.
        if (!this.PlaySoundAsset('capture', SoundPackGain, false)) {
            this.PlayTone(CaptureBaseFreq, CaptureEndFreq, Zero, CaptureDurationSec, CaptureGain, 'triangle');
            this.PlayTone(CaptureSnapFreq, MoveBaseFreq, Zero, MoveDurationSec, MoveGain, 'sawtooth');
        }
        this.Vibrate(VibrateCaptureMs);
    }

    // Plays an urgent two-tone check alert and double-pulse mobile vibration.
    PlayCheck() {
        // Uses studio Check.wav when decoded, falling back to ascending warning tones.
        if (!this.PlaySoundAsset('check', SoundPackGain, false)) {
            this.PlayTone(CheckFreqOne, CheckFreqOne, Zero, CheckDurationSec, CheckGain, 'triangle');
            this.PlayTone(CheckFreqTwo, CheckFreqTwo, CheckStepSec, CheckDurationSec, CheckGain, 'triangle');
        }
        this.Vibrate(VibrateCheckPattern);
    }

    // Plays a muted friction double-bump for an illegal move drop.
    PlayIllegal() {
        // Uses studio Illegal.wav when decoded, falling back to low descending thud.
        if (!this.PlaySoundAsset('illegal', SoundPackGain, false)) {
            this.PlayTone(IllegalFreqOne, IllegalFreqTwo, Zero, IllegalDurationSec, IllegalGain, 'sine');
        }
        this.Vibrate(VibrateIllegalPattern);
    }

    // Plays an uplifting major arpeggio and celebratory triple-tap vibration on victory.
    PlayVictory() {
        // Uses studio Victory.wav when decoded, falling back to harmonic chimes.
        if (!this.PlaySoundAsset('victory', SoundPackGain, false)) {
            for (let Index = Zero; Index < VictoryNotes.length; Index += One) {
                const Freq = VictoryNotes[Index];
                this.PlayTone(Freq, Freq, Index * ChordStepSec, ChordDurationSec, ChordGain, 'triangle');
            }
        }
        this.Vibrate(VibrateVictoryPattern);
    }

    // Plays a gentle descending minor cadence and soft pulse on defeat.
    PlayDefeat() {
        // Uses studio Defeat.wav when decoded, falling back to calm closing cadence.
        if (!this.PlaySoundAsset('defeat', SoundPackGain, false)) {
            for (let Index = Zero; Index < DefeatNotes.length; Index += One) {
                const Freq = DefeatNotes[Index];
                this.PlayTone(Freq, Freq, Index * ChordStepSec, ChordDurationSec, ChordGain, 'sine');
            }
        }
        this.Vibrate(VibrateDefeatMs);
    }

    // Plays a balanced two-note harmonic chime and gentle pulse on a draw.
    PlayDraw() {
        // Uses studio Draw.wav when decoded, falling back to neutral draw cue.
        if (!this.PlaySoundAsset('draw', SoundPackGain, false)) {
            for (let Index = Zero; Index < DrawNotes.length; Index += One) {
                const Freq = DrawNotes[Index];
                this.PlayTone(Freq, Freq, Index * ChordStepSec, ChordDurationSec, ChordGain, 'sine');
            }
        }
        this.Vibrate(VibrateDrawMs);
    }

    // Plays a subtle detent tap for move stepping or UI clicks.
    PlayUiTap() {
        // Uses studio UiTap.wav when decoded, falling back to soft high-frequency tick.
        if (!this.PlaySoundAsset('uitap', 0.45, false)) {
            this.PlayTone(UiTapFreq, MoveBaseFreq, Zero, UiTapDurationSec, UiTapGain, 'sine');
        }
        this.Vibrate(VibrateTapMs);
    }

    // Plays a shimmering ascending chord and crisp double-tap haptic for a brilliant move.
    PlayBrilliant() {
        // Uses studio Brilliant.wav when decoded, falling back to bright triangle harmonics.
        if (!this.PlaySoundAsset('brilliant', SoundPackGain, false)) {
            for (let Index = Zero; Index < BrilliantNotes.length; Index += One) {
                const Freq = BrilliantNotes[Index];
                this.PlayTone(Freq, Freq, Index * CheckStepSec, ChordDurationSec, ChordGain, 'triangle');
            }
        }
        this.Vibrate(VibrateBrilliantPattern);
    }

    // Plays a gentle muted downward interval for a blunder or missed tactic.
    PlayBlunder() {
        // Steps through BlunderNotes with soft sine tones.
        for (let Index = Zero; Index < BlunderNotes.length; Index += One) {
            const Freq = BlunderNotes[Index];
            this.PlayTone(Freq, Freq, Index * ChordStepSec, CheckDurationSec, IllegalGain, 'sine');
        }
        this.Vibrate(VibrateBlunderMs);
    }

    // Plays a warm sparkly arpeggio for puzzle solves, streaks, and celebrations.
    PlayCelebrationChime() {
        // Steps through CelebrationNotes with lively staggered chimes.
        for (let Index = Zero; Index < CelebrationNotes.length; Index += One) {
            const Freq = CelebrationNotes[Index];
            this.PlayTone(Freq, Freq, Index * CheckStepSec, ChordDurationSec, ChordGain, 'triangle');
        }
        this.Vibrate(VibrateCelebrationPattern);
    }

    // Plays a soft rate-limited heartbeat tick during low-clock urgency.
    PlayUrgentTick() {
        // Enforces UrgentTickMinGapMs so low-clock ticks stay calm and rhythmic.
        const NowMs = Date.now();
        if (this.LastUrgentTickMs && (NowMs - this.LastUrgentTickMs) < UrgentTickMinGapMs) {
            return;
        }
        this.LastUrgentTickMs = NowMs;
        this.PlayTone(UrgentTickFreq, MoveEndFreq, Zero, UrgentTickDurationSec, UrgentTickGain, 'sine');
    }

    // Stops any currently playing suspense tension music cleanly.
    StopTensionMusic() {
        // Clears scheduled cleanup and stops active tension oscillators without clicks.
        if (this.TensionStopTimerId !== null) {
            clearTimeout(this.TensionStopTimerId);
            this.TensionStopTimerId = null;
        }
        if (Array.isArray(this.TensionNodes)) {
            for (let Idx = Zero; Idx < this.TensionNodes.length; Idx += One) {
                try {
                    this.TensionNodes[Idx].stop();
                } catch (Error) {
                    // Ignores already-stopped oscillators.
                }
            }
            this.TensionNodes = [];
        }
    }

    // Plays a gentle, warm cartoon suspense pulse (soft sine heartbeat + muted marimba plucks) for sweating moments.
    PlayTensionMusic(DurationMs) {
        // Respects mute/enabled state and uses only soft sine/triangle tones (no harsh sawtooth buzz).
        if (!this.Enabled || this.Muted) {
            return;
        }
        const Ctx = this.EnsureAudioContext();
        if (!Ctx) {
            return;
        }
        const StartMusic = () => {
            this.StopTensionMusic();

            const TotalMs = Number(DurationMs) > Zero ? Number(DurationMs) : 2350;
            const TotalSec = TotalMs / 1000;
            const Start = Ctx.currentTime;
            const Created = [];

            // Schedules soft warm sine heartbeat thumps + playful muted suspense plucks.
            for (let Step = Zero; Step < TensionPulseCount; Step += One) {
                const Offset = Step * TensionPulseStepSec;
                if (Offset >= TotalSec) {
                    break;
                }
                const BassOsc = Ctx.createOscillator();
                const BassGain = Ctx.createGain();
                BassOsc.type = 'sine';
                BassOsc.frequency.setValueAtTime(TensionBassFreq, Start + Offset);
                BassOsc.frequency.exponentialRampToValueAtTime(TensionBassEndFreq, Start + Offset + TensionBassDurSec);
                BassGain.gain.setValueAtTime(TensionBassGain, Start + Offset);
                BassGain.gain.exponentialRampToValueAtTime(AudioFloorGain, Start + Offset + TensionBassDurSec);
                BassOsc.connect(BassGain);
                BassGain.connect(Ctx.destination);
                BassOsc.start(Start + Offset);
                BassOsc.stop(Start + Offset + TensionBassDurSec);
                Created.push(BassOsc);

                const PluckFreq = TensionPluckNotes[Step % TensionPluckNotes.length];
                const PluckOsc = Ctx.createOscillator();
                const PluckGain = Ctx.createGain();
                PluckOsc.type = 'triangle';
                PluckOsc.frequency.setValueAtTime(PluckFreq, Start + Offset + 0.15);
                PluckGain.gain.setValueAtTime(TensionPluckGain, Start + Offset + 0.15);
                PluckGain.gain.exponentialRampToValueAtTime(AudioFloorGain, Start + Offset + 0.15 + TensionPluckDurSec);
                PluckOsc.connect(PluckGain);
                PluckGain.connect(Ctx.destination);
                PluckOsc.start(Start + Offset + 0.15);
                PluckOsc.stop(Start + Offset + 0.15 + TensionPluckDurSec);
                Created.push(PluckOsc);
            }

            this.TensionNodes = Created;
            this.TensionStopTimerId = setTimeout(() => {
                this.TensionStopTimerId = null;
                this.TensionNodes = [];
            }, TotalMs + 150);
        };
        if (Ctx.state === 'suspended' && typeof Ctx.resume === 'function') {
            Ctx.resume().then(StartMusic).catch(() => {});
        } else {
            StartMusic();
        }
    }

    // Plays a gentle, sparkling harp/marimba anticipation shimmer while waiting to open a Victory Chest.
    PlayChestAnticipation() {
        // Loops studio ChestWait.wav when ready, falling back to synthesized shimmer loop.
        this.StopChestAnticipation();
        if (!this.Enabled || this.Muted) {
            return;
        }
        if (this.PlaySoundAsset('chestwait', ChestWaitGain, true)) {
            return;
        }
        let StepIdx = Zero;
        const Tick = () => {
            if (!this.Enabled || this.Muted) {
                this.StopChestAnticipation();
                return;
            }
            const Freq = ChestShimmerNotes[StepIdx % ChestShimmerNotes.length];
            StepIdx += One;
            this.PlayTone(Freq, Freq * 1.01, Zero, ChestShimmerDurSec, ChestShimmerGain, 'sine');
        };
        Tick();
        this.ChestLoopTimerId = setInterval(Tick, ChestShimmerStepMs);
    }

    // Plays a juicy treasure chest pop and golden sparkle fanfare when opened.
    PlayChestOpen() {
        // Stops anticipation loop and plays studio ChestOpen.wav (or Victory fallback).
        this.StopChestAnticipation();
        if (!this.PlaySoundAsset('chestopen', SoundPackGain, false)) {
            this.PlayVictory();
        }
        this.Vibrate(VibrateCelebrationPattern);
    }

    // Stops the Victory Chest waiting anticipation loop cleanly.
    StopChestAnticipation() {
        // Stops both looping WAV buffer source and interval timer fallback.
        if (this.ChestBufferSource) {
            try {
                this.ChestBufferSource.stop();
            } catch (Error) {
                // Ignores already-stopped buffer sources.
            }
            this.ChestBufferSource = null;
        }
        if (this.ChestLoopTimerId !== null) {
            clearInterval(this.ChestLoopTimerId);
            this.ChestLoopTimerId = null;
        }
    }

    // Synthesizes a short bandpass-filtered white noise burst (used for breathy gasp effects).
    PlayFilteredNoise(StartFreq, EndFreq, DurationSec, PeakGain) {
        // Creates a brief noise buffer routed through a sweeping bandpass filter into Ctx.destination.
        const Ctx = this.EnsureAudioContext();
        if (!Ctx) {
            return;
        }
        const ScheduleNoise = () => {
            const FrameCount = Math.max(One, Math.floor(Ctx.sampleRate * DurationSec));
            const NoiseBuf = Ctx.createBuffer(One, FrameCount, Ctx.sampleRate);
            const Data = NoiseBuf.getChannelData(Zero);
            for (let Idx = Zero; Idx < FrameCount; Idx += One) {
                Data[Idx] = (Math.random() * 2) - One;
            }

            const Source = Ctx.createBufferSource();
            Source.buffer = NoiseBuf;
            const Filter = Ctx.createBiquadFilter();
            Filter.type = 'bandpass';
            Filter.Q.value = 3.5;
            const Now = Ctx.currentTime;
            Filter.frequency.setValueAtTime(StartFreq, Now);
            Filter.frequency.exponentialRampToValueAtTime(EndFreq, Now + DurationSec);

            const Gain = Ctx.createGain();
            Gain.gain.setValueAtTime(AudioFloorGain, Now);
            Gain.gain.linearRampToValueAtTime(PeakGain, Now + (DurationSec * 0.35));
            Gain.gain.exponentialRampToValueAtTime(AudioFloorGain, Now + DurationSec);

            Source.connect(Filter);
            Filter.connect(Gain);
            Gain.connect(Ctx.destination);
            Source.start(Now);
            Source.stop(Now + DurationSec);
        };
        if (Ctx.state === 'suspended' && typeof Ctx.resume === 'function') {
            Ctx.resume().then(ScheduleNoise).catch(() => {});
        } else {
            ScheduleNoise();
        }
    }

    // Plays a distinct Duolingo-style synthesized audio reaction for every bot facial expression.
    PlayBotExpressionSound(MoodName, HoldMs) {
        // Respects mute state and lets active tension music finish rather than cutting it off on idle/thinking.
        if (!this.Enabled || this.Muted || !MoodName || MoodName === 'idle') {
            return;
        }
        const NowMs = Date.now();
        if (this.LastExpressionSoundMs && (NowMs - this.LastExpressionSoundMs) < ExpressionSoundMinGapMs && this.LastExpressionMood === MoodName) {
            return;
        }
        this.LastExpressionSoundMs = NowMs;
        this.LastExpressionMood = MoodName;

        if (MoodName === 'sweating') {
            if (!this.PlaySoundAsset('botsweat', 0.65, false)) {
                this.PlayTensionMusic(HoldMs);
            }
            return;
        }
        if (MoodName === 'defeated') {
            this.StopTensionMusic();
        }
        if (MoodName === 'shocked') {
            if (!this.PlaySoundAsset('botgasp', 0.65, false)) {
                this.PlayFilteredNoise(GaspNoiseFilterStart, GaspNoiseFilterEnd, GaspNoiseDurSec, GaspGain);
                this.PlayTone(GaspChirpStartFreq, GaspChirpEndFreq, Zero, GaspChirpDurSec, GaspGain, 'sine');
            }
            return;
        }
        if (MoodName === 'defeated') {
            if (!this.PlaySoundAsset('botsad', 0.65, false)) {
                for (let Idx = Zero; Idx < SadNotes.length; Idx += One) {
                    const IsLast = Idx === SadNotes.length - One;
                    const Freq = SadNotes[Idx];
                    const EndF = IsLast ? (Freq - 25) : Freq;
                    this.PlayTone(Freq, EndF, Idx * SadStepSec, IsLast ? SadFinalDurSec : SadNoteDurSec, SadGain, 'triangle');
                }
            }
            return;
        }
        if (MoodName === 'happy') {
            if (!this.PlaySoundAsset('bothappy', 0.65, false)) {
                for (let Idx = Zero; Idx < HappyNotes.length; Idx += One) {
                    const Freq = HappyNotes[Idx];
                    this.PlayTone(Freq, Freq, Idx * HappyStepSec, HappyDurSec, HappyGain, 'triangle');
                }
            }
            return;
        }
        if (MoodName === 'smug') {
            if (!this.PlaySoundAsset('botsmug', 0.65, false)) {
                this.PlayTone(SmugStartFreq, SmugPeakFreq, Zero, SmugStepSec, SmugGain, 'triangle');
                this.PlayTone(SmugPeakFreq, SmugEndFreq, SmugStepSec, HappyDurSec, SmugGain, 'sine');
            }
            return;
        }
        if (MoodName === 'impressed') {
            // Synthesizes a starry high-pitched sparkle arpeggio.
            this.PlayBrilliant();
            return;
        }
        if (MoodName === 'thinking') {
            // Synthesizes a whisper-soft pondering 2-note pluck.
            this.PlayTone(ThinkPluckOne, ThinkPluckOne, Zero, ThinkPluckDurSec, ThinkPluckGain, 'sine');
            this.PlayTone(ThinkPluckTwo, ThinkPluckTwo, ThinkPluckDurSec, ThinkPluckDurSec, ThinkPluckGain, 'sine');
        }
    }

    // Broadcasts bot talking state so live SVG portraits animate mouth and eyes in sync with speech.
    EmitSpeechState(IsTalking, SpeechText) {
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
            window.dispatchEvent(new CustomEvent('ValexBotSpeechState', {
                detail: { Talking: Boolean(IsTalking), Text: SpeechText || '' }
            }));
        }
    }

    // Resolves a gender-matched voice profile (hexgrad/Kokoro-82M voice + HF Space fallback + browser Web Speech) per bot.
    GetBotVoiceProfile(BotElo) {
        const Rating = Number(BotElo) || DefaultBotElo;
        const BotName = typeof GetBotName === 'function' ? GetBotName(Rating) : '';
        const RosterVoices = {
            Ella: { Gender: 'f', KokoroVoice: 'af_bella', Speaker: 'Sohee', StylePreset: 'Excited', Pitch: 1.25, Rate: 1.09, VoiceIdx: Zero },
            Bramble: { Gender: 'm', KokoroVoice: 'am_puck', Speaker: 'Aiden', StylePreset: 'Cheerful', Pitch: 1.09, Rate: 1.07, VoiceIdx: Zero },
            Pippin: { Gender: 'm', KokoroVoice: 'am_liam', Speaker: 'Dylan', StylePreset: 'Excited', Pitch: 1.15, Rate: 1.11, VoiceIdx: One },
            Clover: { Gender: 'f', KokoroVoice: 'af_sky', Speaker: 'Vivian', StylePreset: 'Cheerful', Pitch: 1.19, Rate: 1.05, VoiceIdx: One },
            Tumble: { Gender: 'm', KokoroVoice: 'am_echo', Speaker: 'Ryan', StylePreset: 'Energetic', Pitch: 1.07, Rate: 1.09, VoiceIdx: Three },
            Barnaby: { Gender: 'm', KokoroVoice: 'bm_george', Speaker: 'Uncle_Fu', StylePreset: 'Warm', Pitch: 0.85, Rate: 0.95, VoiceIdx: Zero },
            Marigold: { Gender: 'f', KokoroVoice: 'af_heart', Speaker: 'Serena', StylePreset: 'Warm', Pitch: 1.13, Rate: 1.01, VoiceIdx: Three },
            Zephyr: { Gender: 'm', KokoroVoice: 'am_michael', Speaker: 'Ryan', StylePreset: 'Energetic', Pitch: 1.05, Rate: 1.07, VoiceIdx: One },
            Juniper: { Gender: 'f', KokoroVoice: 'af_nova', Speaker: 'Vivian', StylePreset: 'Warm', Pitch: 1.15, Rate: 1.03, VoiceIdx: Zero },
            Caspian: { Gender: 'm', KokoroVoice: 'bm_daniel', Speaker: 'Aiden', StylePreset: 'Natural', Pitch: 0.99, Rate: 1.01, VoiceIdx: Three },
            Rowan: { Gender: 'm', KokoroVoice: 'am_adam', Speaker: 'Dylan', StylePreset: 'Warm', Pitch: 1.01, Rate: 1.01, VoiceIdx: Zero },
            Sylvie: { Gender: 'f', KokoroVoice: 'bf_emma', Speaker: 'Serena', StylePreset: 'Cheerful', Pitch: 1.17, Rate: 1.05, VoiceIdx: One },
            Gideon: { Gender: 'm', KokoroVoice: 'am_eric', Speaker: 'Eric', StylePreset: 'Natural', Pitch: 0.93, Rate: 0.99, VoiceIdx: One },
            Lyra: { Gender: 'f', KokoroVoice: 'af_sarah', Speaker: 'Ono_Anna', StylePreset: 'Calm', Pitch: 1.11, Rate: 0.99, VoiceIdx: Three },
            Dorian: { Gender: 'm', KokoroVoice: 'bm_fable', Speaker: 'Dylan', StylePreset: 'Natural', Pitch: 0.97, Rate: 1.01, VoiceIdx: Three },
            Astrid: { Gender: 'f', KokoroVoice: 'bf_alice', Speaker: 'Vivian', StylePreset: 'Calm', Pitch: 1.05, Rate: 0.97, VoiceIdx: Zero },
            Lucian: { Gender: 'm', KokoroVoice: 'am_fenrir', Speaker: 'Eric', StylePreset: 'Energetic', Pitch: 0.95, Rate: 1.03, VoiceIdx: Zero },
            Thalia: { Gender: 'f', KokoroVoice: 'af_jessica', Speaker: 'Sohee', StylePreset: 'Warm', Pitch: 1.09, Rate: 0.99, VoiceIdx: One },
            Alaric: { Gender: 'm', KokoroVoice: 'bm_lewis', Speaker: 'Uncle_Fu', StylePreset: 'Dramatic', Pitch: 0.85, Rate: 0.93, VoiceIdx: One },
            Vesper: { Gender: 'f', KokoroVoice: 'af_river', Speaker: 'Serena', StylePreset: 'Calm', Pitch: 1.01, Rate: 0.95, VoiceIdx: Three },
            Cassian: { Gender: 'm', KokoroVoice: 'am_michael', Speaker: 'Ryan', StylePreset: 'Natural', Pitch: 0.97, Rate: 1.01, VoiceIdx: Three },
            Isolde: { Gender: 'f', KokoroVoice: 'bf_lily', Speaker: 'Vivian', StylePreset: 'Dramatic', Pitch: 1.01, Rate: 0.95, VoiceIdx: Zero },
            Orion: { Gender: 'm', KokoroVoice: 'am_onyx', Speaker: 'Aiden', StylePreset: 'Energetic', Pitch: 0.95, Rate: 1.03, VoiceIdx: Zero },
            Seraphina: { Gender: 'f', KokoroVoice: 'af_kore', Speaker: 'Serena', StylePreset: 'Dramatic', Pitch: 1.03, Rate: 0.95, VoiceIdx: One },
            Kaelen: { Gender: 'm', KokoroVoice: 'am_fenrir', Speaker: 'Dylan', StylePreset: 'Dramatic', Pitch: 0.91, Rate: 0.97, VoiceIdx: One },
            Valkyrie: { Gender: 'f', KokoroVoice: 'af_aoede', Speaker: 'Ono_Anna', StylePreset: 'Dramatic', Pitch: 0.99, Rate: 0.97, VoiceIdx: Three },
            Hyperion: { Gender: 'm', KokoroVoice: 'am_onyx', Speaker: 'Uncle_Fu', StylePreset: 'Dramatic', Pitch: 0.83, Rate: 0.91, VoiceIdx: Three },
            Chronos: { Gender: 'f', KokoroVoice: 'bf_isabella', Speaker: 'Vivian', StylePreset: 'Calm', Pitch: 0.93, Rate: 0.87, VoiceIdx: Zero }
        };
        if (BotName && RosterVoices[BotName]) {
            return RosterVoices[BotName];
        }
        if (Rating <= TtsChaoticMaxElo) {
            return { Gender: 'f', KokoroVoice: 'af_bella', Speaker: 'Sohee', StylePreset: 'Cheerful', Pitch: TtsPitchChaotic, Rate: TtsRateChaotic, VoiceIdx: 0 };
        }
        if (Rating >= TtsMasterMinElo) {
            return { Gender: 'f', KokoroVoice: 'bf_isabella', Speaker: 'Vivian', StylePreset: 'Calm', Pitch: 0.95, Rate: TtsRateMaster, VoiceIdx: 0 };
        }
        return { Gender: 'm', KokoroVoice: 'am_adam', Speaker: 'Ryan', StylePreset: 'Warm', Pitch: TtsPitchNeutral, Rate: TtsRateNeutral, VoiceIdx: 0 };
    }

    // Normalises elongated interjections and slang so TTS speaks them naturally instead of phonetically.
    NormalizeSpeechPronunciation(Text) {
        let Clean = String(Text || '').replace(/[*_`#>]+/g, '').replace(/\s+/g, ' ').trim();
        Clean = Clean.replace(/\bNoo+\b/gi, 'No...');
        Clean = Clean.replace(/\bWhoa+\b/gi, 'Whoa');
        Clean = Clean.replace(/\bOoh+\b/gi, 'Oh');
        Clean = Clean.replace(/\bGG\b/gi, 'Good game');
        Clean = Clean.replace(/([a-zA-Z])\1{2,}/g, '$1');
        return Clean;
    }

    // Picks an English SpeechSynthesisVoice matching Gender ('f' or 'm') cleanly across Windows, macOS, and iOS.
    PickBrowserVoiceByGender(Gender, VoiceIdx) {
        if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== 'function') {
            return null;
        }
        const AllVoices = window.speechSynthesis.getVoices() || [];
        const EnVoices = AllVoices.filter((V) => V && String(V.lang || '').toLowerCase().startsWith('en'));
        if (EnVoices.length === Zero) {
            return null;
        }
        const FemaleHints = ['zira', 'hazel', 'sonia', 'libby', 'aria', 'jenny', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'susan', 'eva', 'katy', 'emma', 'amy', 'female', 'google uk english female', 'google us english'];
        const MaleHints = ['david', 'george', 'mark', 'ryan', 'guy', 'daniel', 'alex', 'oliver', 'james', 'arthur', 'fred', 'male', 'google uk english male'];
        const TargetHints = Gender === 'f' ? FemaleHints : MaleHints;
        const Matched = EnVoices.filter((V) => {
            const Lower = String(V.name || '').toLowerCase();
            return TargetHints.some((Hint) => Lower.includes(Hint));
        });
        const Pool = Matched.length > Zero ? Matched : EnVoices;
        return Pool[(Number(VoiceIdx) || Zero) % Pool.length];
    }

    // Speaks a bot or coach dialogue line via optional HF Space TTS (/api/Tts) with instant Web Speech fallback.
    SpeakBotLine(Text, BotElo, OnEnded) {
        // Triggers visual lip-sync even when audio is muted so bot dialogue still animates the mouth.
        if (!Text || typeof window === 'undefined') {
            return false;
        }
        if (this.Muted) {
            if (window.ValexBotAvatarAnimator && typeof window.ValexBotAvatarAnimator.PulseSpeech === 'function') {
                window.ValexBotAvatarAnimator.PulseSpeech(String(Text));
            }
            return false;
        }
        this.StopSpeech();
        const Humanized = (typeof GameReviewEngine === 'function' && typeof GameReviewEngine.HumanizeChessText === 'function')
            ? GameReviewEngine.HumanizeChessText(Text)
            : String(Text);
        const CleanSpeech = this.NormalizeSpeechPronunciation(Humanized);
        if (!CleanSpeech) {
            return false;
        }

        const Profile = this.GetBotVoiceProfile(BotElo);
        const UseRemoteTts = typeof fetch === 'function';
        if (UseRemoteTts) {
            const Token = (this.SpeechToken || Zero) + One;
            this.SpeechToken = Token;
            if (!this.TtsBlobCache) {
                this.TtsBlobCache = new Map();
            }
            const CacheKey = `${Profile.KokoroVoice || Profile.Speaker}|${Profile.Rate}|${CleanSpeech}`;
            const PlayNeuralBlob = (AudioBlob) => {
                if (this.Muted || this.SpeechToken !== Token) {
                    return;
                }
                if (!AudioBlob || AudioBlob.size === Zero) {
                    this.SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded);
                    return;
                }
                this.TtsBlobCache.set(CacheKey, AudioBlob);
                const BlobUrl = URL.createObjectURL(AudioBlob);
                const Player = new Audio(BlobUrl);
                this.ActiveTtsAudio = Player;
                this.ActiveTtsUrl = BlobUrl;
                let Fired = false;
                const Finish = () => {
                    if (this.ActiveTtsUrl === BlobUrl) {
                        URL.revokeObjectURL(BlobUrl);
                        this.ActiveTtsUrl = '';
                    }
                    if (this.ActiveTtsAudio === Player) {
                        this.ActiveTtsAudio = null;
                    }
                    if (!Fired && typeof OnEnded === 'function') {
                        Fired = true;
                        OnEnded();
                    }
                    this.EmitSpeechState(false);
                };
                Player.onplay = () => {
                    this.EmitSpeechState(true, CleanSpeech);
                };
                Player.onended = Finish;
                Player.onerror = () => {
                    Finish();
                    this.SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded);
                };
                Player.play().catch(() => {
                    Finish();
                    this.SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded);
                });
            };
            if (this.TtsBlobCache.has(CacheKey)) {
                PlayNeuralBlob(this.TtsBlobCache.get(CacheKey));
                return true;
            }
            const IsMobileDevice = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobi/i.test(String(navigator.userAgent || ''));
            const TtsEndpoint = IsMobileDevice ? '/api/Tts?engine=kokoro' : '/api/Tts';
            const FallbackToRemoteOrBrowser = () => {
                fetch(TtsEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        Text: CleanSpeech,
                        Engine: IsMobileDevice ? 'kokoro' : 'qwen',
                        Voice: Profile.KokoroVoice || 'af_heart',
                        Speed: Profile.Rate || One,
                        Speaker: Profile.Speaker,
                        StylePreset: Profile.StylePreset
                    })
                })
                    .then((Res) => (Res.ok ? Res.blob() : null))
                    .then((AudioBlob) => PlayNeuralBlob(AudioBlob))
                    .catch(() => {
                        if (!this.Muted && this.SpeechToken === Token) {
                            this.SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded);
                        }
                    });
            };
            if (window.ValexKokoroTts && typeof window.ValexKokoroTts.IsReady === 'function' && window.ValexKokoroTts.IsReady()) {
                window.ValexKokoroTts.SynthesizeBlob(CleanSpeech, Profile.KokoroVoice, Profile.Rate)
                    .then((LocalBlob) => {
                        if (LocalBlob && LocalBlob.size > Zero) {
                            PlayNeuralBlob(LocalBlob);
                        } else {
                            FallbackToRemoteOrBrowser();
                        }
                    })
                    .catch(() => FallbackToRemoteOrBrowser());
                return true;
            }
            FallbackToRemoteOrBrowser();
            return true;
        }
        return this.SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded);
    }

    // Speaks CleanSpeech using the browser's built-in Web Speech API with per-bot voice selection and pitch/rate.
    SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded) {
        if (!window.speechSynthesis || typeof SpeechSynthesisUtterance !== 'function') {
            return false;
        }
        try {
            window.speechSynthesis.cancel();
            const Utterance = new SpeechSynthesisUtterance(CleanSpeech);
            Utterance.pitch = Profile.Pitch;
            Utterance.rate = Profile.Rate;
            const ChosenVoice = this.PickBrowserVoiceByGender(Profile.Gender, Profile.VoiceIdx);
            if (ChosenVoice) {
                Utterance.voice = ChosenVoice;
            }
            const StartedAtMs = Date.now();
            const MinVisualTalkMs = 1550;
            let Fired = false;
            const Done = () => {
                const Elapsed = Date.now() - StartedAtMs;
                const Remaining = Math.max(Zero, MinVisualTalkMs - Elapsed);
                if (Remaining > Zero) {
                    setTimeout(() => this.EmitSpeechState(false), Remaining);
                } else {
                    this.EmitSpeechState(false);
                }
                if (!Fired && typeof OnEnded === 'function') {
                    Fired = true;
                    OnEnded();
                }
            };
            Utterance.onstart = () => {
                this.EmitSpeechState(true, CleanSpeech);
            };
            Utterance.onend = Done;
            Utterance.onerror = Done;
            this.EmitSpeechState(true, CleanSpeech);
            window.speechSynthesis.speak(Utterance);
            return true;
        } catch (Error) {
            return false;
        }
    }

    // Cancels any active remote audio playback and browser speechSynthesis utterance immediately.
    StopSpeech() {
        this.SpeechToken = (this.SpeechToken || Zero) + One;
        this.EmitSpeechState(false);
        if (this.ActiveTtsAudio) {
            try {
                this.ActiveTtsAudio.pause();
                this.ActiveTtsAudio.currentTime = Zero;
            } catch (Error) {
                // Ignores playback stop errors.
            }
            this.ActiveTtsAudio = null;
        }
        if (this.ActiveTtsUrl) {
            try {
                URL.revokeObjectURL(this.ActiveTtsUrl);
            } catch (Error) {
                // Ignores object URL cleanup errors.
            }
            this.ActiveTtsUrl = '';
        }
        if (typeof window !== 'undefined' && window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
            try {
                window.speechSynthesis.cancel();
            } catch (Error) {
                // Ignores speech cancellation errors.
            }
        }
    }
}
