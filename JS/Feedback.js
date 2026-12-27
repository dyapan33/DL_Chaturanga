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
        this.BindEarlyUnlock();
    }

    // Unlocks Web Audio on the first pointerdown, touchstart, or keydown before click fires.
    BindEarlyUnlock() {
        // Attaches one-time gesture listeners so AudioContext is running before the first click.
        if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
            return;
        }
        const Unlock = () => {
            this.EnsureAudioContext();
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
        // Combines a low wooden thump with a crisp short surface click.
        this.PlayTone(MoveBaseFreq, MoveEndFreq, Zero, MoveDurationSec, MoveGain, 'triangle');
        this.PlayTone(MoveClickFreq, MoveBaseFreq, Zero, UiTapDurationSec, UiTapGain, 'sine');
        this.Vibrate(VibrateMoveMs);
    }

    // Plays a punchier wooden capture impact and firmer mobile vibration.
    PlayCapture() {
        // Combines a deeper impact thud with a crisp high-frequency wood snap.
        this.PlayTone(CaptureBaseFreq, CaptureEndFreq, Zero, CaptureDurationSec, CaptureGain, 'triangle');
        this.PlayTone(CaptureSnapFreq, MoveBaseFreq, Zero, MoveDurationSec, MoveGain, 'sawtooth');
        this.Vibrate(VibrateCaptureMs);
    }

    // Plays an urgent two-tone check alert and double-pulse mobile vibration.
    PlayCheck() {
        // Triggers two ascending warning tones and an urgent haptic pattern.
        this.PlayTone(CheckFreqOne, CheckFreqOne, Zero, CheckDurationSec, CheckGain, 'triangle');
        this.PlayTone(CheckFreqTwo, CheckFreqTwo, CheckStepSec, CheckDurationSec, CheckGain, 'triangle');
        this.Vibrate(VibrateCheckPattern);
    }

    // Plays a muted friction double-bump for an illegal move drop.
    PlayIllegal() {
        // Triggers a low descending thud and short stuttered haptic buzz.
        this.PlayTone(IllegalFreqOne, IllegalFreqTwo, Zero, IllegalDurationSec, IllegalGain, 'sine');
        this.Vibrate(VibrateIllegalPattern);
    }

    // Plays an uplifting major arpeggio and celebratory triple-tap vibration on victory.
    PlayVictory() {
        // Steps through VictoryNotes with staggered harmonic chimes.
        for (let Index = Zero; Index < VictoryNotes.length; Index += One) {
            const Freq = VictoryNotes[Index];
            this.PlayTone(Freq, Freq, Index * ChordStepSec, ChordDurationSec, ChordGain, 'triangle');
        }
        this.Vibrate(VibrateVictoryPattern);
    }

    // Plays a gentle descending minor cadence and soft pulse on defeat.
    PlayDefeat() {
        // Steps through DefeatNotes for a calm closing cadence.
        for (let Index = Zero; Index < DefeatNotes.length; Index += One) {
            const Freq = DefeatNotes[Index];
            this.PlayTone(Freq, Freq, Index * ChordStepSec, ChordDurationSec, ChordGain, 'sine');
        }
        this.Vibrate(VibrateDefeatMs);
    }

    // Plays a balanced two-note harmonic chime and gentle pulse on a draw.
    PlayDraw() {
        // Steps through DrawNotes for a neutral draw cue.
        for (let Index = Zero; Index < DrawNotes.length; Index += One) {
            const Freq = DrawNotes[Index];
            this.PlayTone(Freq, Freq, Index * ChordStepSec, ChordDurationSec, ChordGain, 'sine');
        }
        this.Vibrate(VibrateDrawMs);
    }

    // Plays a subtle detent tap for move stepping or UI clicks.
    PlayUiTap() {
        // Triggers a soft high-frequency tick and light 10ms mobile pulse.
        this.PlayTone(UiTapFreq, MoveBaseFreq, Zero, UiTapDurationSec, UiTapGain, 'sine');
        this.Vibrate(VibrateTapMs);
    }

    // Plays a shimmering ascending chord and crisp double-tap haptic for a brilliant move.
    PlayBrilliant() {
        // Steps through BrilliantNotes with bright triangle harmonics.
        for (let Index = Zero; Index < BrilliantNotes.length; Index += One) {
            const Freq = BrilliantNotes[Index];
            this.PlayTone(Freq, Freq, Index * CheckStepSec, ChordDurationSec, ChordGain, 'triangle');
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

    // Broadcasts bot talking state so live SVG portraits animate mouth and eyes in sync with speech.
    EmitSpeechState(IsTalking, SpeechText) {
        if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
            window.dispatchEvent(new CustomEvent('ValexBotSpeechState', {
                detail: { Talking: Boolean(IsTalking), Text: SpeechText || '' }
            }));
        }
    }

    // Resolves a gender-matched voice profile (HF Qwen3-TTS speaker/style + browser Web Speech fallback) per bot.
    GetBotVoiceProfile(BotElo) {
        const Rating = Number(BotElo) || DefaultBotElo;
        const BotName = typeof GetBotName === 'function' ? GetBotName(Rating) : '';
        const RosterVoices = {
            Ella: { Gender: 'f', Speaker: 'Sohee', StylePreset: 'Excited', Pitch: 1.25, Rate: 1.09, VoiceIdx: Zero },
            Bramble: { Gender: 'm', Speaker: 'Aiden', StylePreset: 'Cheerful', Pitch: 1.09, Rate: 1.07, VoiceIdx: Zero },
            Pippin: { Gender: 'm', Speaker: 'Dylan', StylePreset: 'Excited', Pitch: 1.15, Rate: 1.11, VoiceIdx: One },
            Clover: { Gender: 'f', Speaker: 'Vivian', StylePreset: 'Cheerful', Pitch: 1.19, Rate: 1.05, VoiceIdx: One },
            Tumble: { Gender: 'm', Speaker: 'Ryan', StylePreset: 'Energetic', Pitch: 1.07, Rate: 1.09, VoiceIdx: Three },
            Barnaby: { Gender: 'm', Speaker: 'Uncle_Fu', StylePreset: 'Warm', Pitch: 0.85, Rate: 0.95, VoiceIdx: Zero },
            Marigold: { Gender: 'f', Speaker: 'Serena', StylePreset: 'Warm', Pitch: 1.13, Rate: 1.01, VoiceIdx: Three },
            Zephyr: { Gender: 'm', Speaker: 'Ryan', StylePreset: 'Energetic', Pitch: 1.05, Rate: 1.07, VoiceIdx: One },
            Juniper: { Gender: 'f', Speaker: 'Vivian', StylePreset: 'Warm', Pitch: 1.15, Rate: 1.03, VoiceIdx: Zero },
            Caspian: { Gender: 'm', Speaker: 'Aiden', StylePreset: 'Natural', Pitch: 0.99, Rate: 1.01, VoiceIdx: Three },
            Rowan: { Gender: 'm', Speaker: 'Dylan', StylePreset: 'Warm', Pitch: 1.01, Rate: 1.01, VoiceIdx: Zero },
            Sylvie: { Gender: 'f', Speaker: 'Serena', StylePreset: 'Cheerful', Pitch: 1.17, Rate: 1.05, VoiceIdx: One },
            Gideon: { Gender: 'm', Speaker: 'Eric', StylePreset: 'Natural', Pitch: 0.93, Rate: 0.99, VoiceIdx: One },
            Lyra: { Gender: 'f', Speaker: 'Ono_Anna', StylePreset: 'Calm', Pitch: 1.11, Rate: 0.99, VoiceIdx: Three },
            Dorian: { Gender: 'm', Speaker: 'Dylan', StylePreset: 'Natural', Pitch: 0.97, Rate: 1.01, VoiceIdx: Three },
            Astrid: { Gender: 'f', Speaker: 'Vivian', StylePreset: 'Calm', Pitch: 1.05, Rate: 0.97, VoiceIdx: Zero },
            Lucian: { Gender: 'm', Speaker: 'Eric', StylePreset: 'Energetic', Pitch: 0.95, Rate: 1.03, VoiceIdx: Zero },
            Thalia: { Gender: 'f', Speaker: 'Sohee', StylePreset: 'Warm', Pitch: 1.09, Rate: 0.99, VoiceIdx: One },
            Alaric: { Gender: 'm', Speaker: 'Uncle_Fu', StylePreset: 'Dramatic', Pitch: 0.85, Rate: 0.93, VoiceIdx: One },
            Vesper: { Gender: 'f', Speaker: 'Serena', StylePreset: 'Calm', Pitch: 1.01, Rate: 0.95, VoiceIdx: Three },
            Cassian: { Gender: 'm', Speaker: 'Ryan', StylePreset: 'Natural', Pitch: 0.97, Rate: 1.01, VoiceIdx: Three },
            Isolde: { Gender: 'f', Speaker: 'Vivian', StylePreset: 'Dramatic', Pitch: 1.01, Rate: 0.95, VoiceIdx: Zero },
            Orion: { Gender: 'm', Speaker: 'Aiden', StylePreset: 'Energetic', Pitch: 0.95, Rate: 1.03, VoiceIdx: Zero },
            Seraphina: { Gender: 'f', Speaker: 'Serena', StylePreset: 'Dramatic', Pitch: 1.03, Rate: 0.95, VoiceIdx: One },
            Kaelen: { Gender: 'm', Speaker: 'Dylan', StylePreset: 'Dramatic', Pitch: 0.91, Rate: 0.97, VoiceIdx: One },
            Valkyrie: { Gender: 'f', Speaker: 'Ono_Anna', StylePreset: 'Dramatic', Pitch: 0.99, Rate: 0.97, VoiceIdx: Three },
            Hyperion: { Gender: 'm', Speaker: 'Uncle_Fu', StylePreset: 'Dramatic', Pitch: 0.83, Rate: 0.91, VoiceIdx: Three },
            Chronos: { Gender: 'f', Speaker: 'Vivian', StylePreset: 'Calm', Pitch: 0.93, Rate: 0.87, VoiceIdx: Zero }
        };
        if (BotName && RosterVoices[BotName]) {
            return RosterVoices[BotName];
        }
        if (Rating <= TtsChaoticMaxElo) {
            return { Gender: 'f', Speaker: 'Sohee', StylePreset: 'Cheerful', Pitch: TtsPitchChaotic, Rate: TtsRateChaotic, VoiceIdx: 0 };
        }
        if (Rating >= TtsMasterMinElo) {
            return { Gender: 'f', Speaker: 'Vivian', StylePreset: 'Calm', Pitch: 0.95, Rate: TtsRateMaster, VoiceIdx: 0 };
        }
        return { Gender: 'm', Speaker: 'Ryan', StylePreset: 'Warm', Pitch: TtsPitchNeutral, Rate: TtsRateNeutral, VoiceIdx: 0 };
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
            const CacheKey = `${Profile.Speaker}|${Profile.StylePreset}|${CleanSpeech}`;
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
            fetch('/api/Tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ Text: CleanSpeech, Speaker: Profile.Speaker, StylePreset: Profile.StylePreset })
            })
                .then((Res) => (Res.ok ? Res.blob() : null))
                .then((AudioBlob) => PlayNeuralBlob(AudioBlob))
                .catch(() => {
                    if (!this.Muted && this.SpeechToken === Token) {
                        this.SpeakWithBrowserSynthesis(CleanSpeech, Profile, OnEnded);
                    }
                });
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
