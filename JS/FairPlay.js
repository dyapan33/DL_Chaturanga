// Defines Fair Play thresholds, multi-tab lock keys, and integrity-sealing constants.
const FairPlayChannelName = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.FairPlayMatchLock : 'ValexFairPlayMatchLock_v1';
const FairPlayLockStorageKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.FairPlayLock : 'ValexFairPlayLock_v1';
const FairPlayLockTtlMs = 9500;
const FairPlayLockHeartbeatMs = 3500;
const FairPlayMinBlurMs = 1500;
const FairPlayMinRatedPlies = 15;
const FairPlayMinTimingSamples = Five;
const FairPlayEngineSampleEvery = Five;
const FairPlayCautionScore = 40;
const FairPlayFlaggedScore = 75;
const FairPlayMaxScore = 100;
const FairPlayPercentFull = 100;
const FairPlayLowVarianceCv = 0.25;
const FairPlayMedVarianceCv = 0.35;
const FairPlayMinAvgThinkMs = 1500;
const FairPlayMaxAvgThinkMs = 9500;
const FairPlayHighMatchPct = 85;
const FairPlayExtremeMatchPct = 91;
const FairPlayBlurCautionCount = Three;
const FairPlayBlurHighCount = Five;
const FairPlayWeightEngineHigh = 35;
const FairPlayWeightEngineExtreme = 45;
const FairPlayWeightTimingLow = 35;
const FairPlayWeightTimingMed = 15;
const FairPlayWeightBlurMed = 15;
const FairPlayWeightBlurHigh = 25;
const FairPlayWeightPaste = 15;
const FairPlaySingleSignalCap = 45;
const FairPlayLocalReminderBlurs = Three;
const FairPlayHashInit = 2166136261;
const FairPlayHashPrime = 16777619;
const FairPlayHashSalt = 'ValexFairPlaySeal_v1|';
const FairPlaySealRadix = 31;
const FairPlayTabIdLen = Nine;

// Monitors Fair Play signals: behavioral telemetry, multi-tab Analysis lock, timing variance, engine correlation, and record sealing.
class FairPlayMonitor {
    Initialize() {
        // Initializes tab identity, BroadcastChannel lock listener, and active match state.
        this.TabId = this.CreateTabId();
        this.Active = false;
        this.IsMultiplayer = false;
        this.IsTournament = false;
        this.LocalColor = 'w';
        this.IsLocalTurn = false;
        this.LocalTurnStartedAt = Zero;
        this.LocalBlurStartedAt = Zero;
        this.LocalBlurCount = Zero;
        this.LocalFocusLossMs = Zero;
        this.LocalPasteCount = Zero;
        this.LocalReminderShown = false;
        this.OppTurnStartedAt = Zero;
        this.OppThinkTimesMs = [];
        this.OppReportedBlurs = Zero;
        this.OppReportedFocusLossMs = Zero;
        this.OppReportedPastes = Zero;
        this.OppEngineSamples = Zero;
        this.OppEngineTopMatches = Zero;
        this.OppEngineCpLossSum = Zero;
        this.OppNonBookPlies = Zero;
        this.LastEvaluation = this.BuildDefaultSummary();
        this.ExternalLockUntil = Zero;
        this.ExternalLockTabId = '';
        this.HeartbeatTimerId = null;
        this.OnLocalReminder = null;
        this.OnPulseReady = null;
        this.OnStatusUpdated = null;
        this.Channel = null;
        this.BindGlobalListeners();
    }

    // Generates a random tab identifier for BroadcastChannel multi-tab locking.
    CreateTabId() {
        // Combines timestamp and random alphanumeric characters.
        const Alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let Out = `Tab_${Date.now()}_`;
        for (let Index = Zero; Index < FairPlayTabIdLen; Index += One) {
            Out += Alphabet[Math.floor(Math.random() * Alphabet.length)];
        }
        return Out;
    }

    // Binds browser visibility, focus, paste, and cross-tab BroadcastChannel listeners.
    BindGlobalListeners() {
        // Safely attaches listeners only when running inside a browser DOM environment.
        if (typeof window === 'undefined' || typeof document === 'undefined') {
            return;
        }
        if (typeof BroadcastChannel === 'function') {
            try {
                this.Channel = new BroadcastChannel(FairPlayChannelName);
                this.Channel.onmessage = (Event) => this.HandleLockMessage(Event ? Event.data : null);
            } catch (Error) {
                this.Channel = null;
            }
        }
        window.addEventListener('storage', (Event) => {
            if (Event && Event.key === FairPlayLockStorageKey && Event.newValue) {
                try {
                    this.HandleLockMessage(JSON.parse(Event.newValue));
                } catch (Error) {
                    // Ignores malformed storage payloads cleanly.
                }
            }
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.HandleLocalFocusLost();
            } else {
                this.HandleLocalFocusRegained();
            }
        });
        window.addEventListener('blur', () => this.HandleLocalFocusLost());
        window.addEventListener('focus', () => this.HandleLocalFocusRegained());
        window.addEventListener('paste', () => {
            if (this.Active && this.IsLocalTurn) {
                this.LocalPasteCount += One;
                this.EmitLocalPulse();
            }
        });
    }

    // Processes an ActiveMatchLock message emitted by another Valex Chess tab.
    HandleLockMessage(Payload) {
        // Updates ExternalLockUntil when another tab reports an active Multiplayer/Tournament game.
        if (!Payload || Payload.TabId === this.TabId) {
            return;
        }
        if (Payload.Active) {
            this.ExternalLockTabId = Payload.TabId;
            this.ExternalLockUntil = Date.now() + FairPlayLockTtlMs;
        } else if (Payload.TabId === this.ExternalLockTabId) {
            this.ExternalLockUntil = Zero;
            this.ExternalLockTabId = '';
        }
    }

    // Checks whether another browser tab currently holds an active Multiplayer/Tournament lock.
    IsLockedByOtherTab() {
        // Verifies both BroadcastChannel state and localStorage fallback TTL.
        const Now = Date.now();
        if (this.ExternalLockUntil > Now) {
            return true;
        }
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return false;
        }
        try {
            const Raw = localStorage.getItem(FairPlayLockStorageKey);
            if (!Raw) {
                return false;
            }
            const Parsed = JSON.parse(Raw);
            return Boolean(Parsed && Parsed.Active && Parsed.TabId !== this.TabId && (Now - (Parsed.Ts || Zero)) < FairPlayLockTtlMs);
        } catch (Error) {
            return false;
        }
    }

    // Broadcasts this tab's active match lock state to all other Valex Chess tabs.
    BroadcastMatchLock(IsActive) {
        // Sends ActiveMatchLock via BroadcastChannel and localStorage fallback.
        const Payload = { Type: 'ActiveMatchLock', TabId: this.TabId, Active: Boolean(IsActive), Ts: Date.now() };
        if (this.Channel) {
            try {
                this.Channel.postMessage(Payload);
            } catch (Error) {
                // Ignores closed channel errors cleanly.
            }
        }
        if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
            try {
                localStorage.setItem(FairPlayLockStorageKey, JSON.stringify(Payload));
            } catch (Error) {
                // Ignores storage quota errors cleanly.
            }
        }
    }

    // Starts Fair Play monitoring for a live Multiplayer or Tournament match.
    StartMatch(Options) {
        // Resets telemetry counters and activates multi-tab lock heartbeats.
        this.StopMatch();
        const Config = Options || {};
        this.Active = Boolean(Config.IsMultiplayer || Config.IsTournament);
        this.IsMultiplayer = Boolean(Config.IsMultiplayer);
        this.IsTournament = Boolean(Config.IsTournament);
        this.LocalColor = Config.LocalColor === 'b' ? 'b' : 'w';
        this.IsLocalTurn = this.LocalColor === 'w';
        this.LocalTurnStartedAt = Date.now();
        this.OppTurnStartedAt = Date.now();
        this.LocalBlurStartedAt = Zero;
        this.LocalBlurCount = Zero;
        this.LocalFocusLossMs = Zero;
        this.LocalPasteCount = Zero;
        this.LocalReminderShown = false;
        this.OppThinkTimesMs = [];
        this.OppReportedBlurs = Zero;
        this.OppReportedFocusLossMs = Zero;
        this.OppReportedPastes = Zero;
        this.OppEngineSamples = Zero;
        this.OppEngineTopMatches = Zero;
        this.OppEngineCpLossSum = Zero;
        this.OppNonBookPlies = Zero;
        this.LastEvaluation = this.BuildDefaultSummary();
        if (this.Active) {
            this.BroadcastMatchLock(true);
            this.HeartbeatTimerId = setInterval(() => {
                if (this.Active) {
                    this.BroadcastMatchLock(true);
                }
            }, FairPlayLockHeartbeatMs);
        }
    }

    // Stops Fair Play monitoring and releases the multi-tab Analysis lock.
    StopMatch() {
        // Clears heartbeat timers and broadcasts lock release to other tabs.
        if (this.HeartbeatTimerId) {
            clearInterval(this.HeartbeatTimerId);
            this.HeartbeatTimerId = null;
        }
        if (this.Active) {
            this.BroadcastMatchLock(false);
        }
        this.Active = false;
        this.LocalBlurStartedAt = Zero;
    }

    // Records the start of a focus loss event during the local player's active turn.
    HandleLocalFocusLost() {
        // Only tracks tab switches while the local player is on the clock in PvP/Tournament play.
        if (!this.Active || !this.IsLocalTurn || this.LocalBlurStartedAt > Zero) {
            return;
        }
        this.LocalBlurStartedAt = Date.now();
    }

    // Finalizes a focus loss duration and triggers a soft reminder if repeated blurs occur.
    HandleLocalFocusRegained() {
        // Ignores brief accidental blurs shorter than FairPlayMinBlurMs.
        if (!this.Active || this.LocalBlurStartedAt <= Zero) {
            return;
        }
        const Elapsed = Date.now() - this.LocalBlurStartedAt;
        this.LocalBlurStartedAt = Zero;
        if (Elapsed >= FairPlayMinBlurMs) {
            this.LocalBlurCount += One;
            this.LocalFocusLossMs += Elapsed;
            this.EmitLocalPulse();
            if (!this.LocalReminderShown && this.LocalBlurCount >= FairPlayLocalReminderBlurs) {
                this.LocalReminderShown = true;
                if (typeof this.OnLocalReminder === 'function') {
                    this.OnLocalReminder('Fair Play reminder: please keep this tab focused during live matches.');
                }
            }
        }
    }

    // Emits a compact FairPlayPulse packet to the opponent / tournament relay.
    EmitLocalPulse() {
        // Invokes OnPulseReady callback with current local behavioral counters.
        if (!this.Active || typeof this.OnPulseReady !== 'function') {
            return;
        }
        this.OnPulseReady({
            Type: 'FairPlayPulse',
            Blurs: this.LocalBlurCount,
            FocusLossMs: this.LocalFocusLossMs,
            Pastes: this.LocalPasteCount
        });
    }

    // Ingests an incoming FairPlayPulse telemetry packet from the opponent.
    ReceiveOpponentPulse(Packet) {
        // Updates opponent behavioral counters and refreshes the live Fair Play evaluation.
        if (!Packet) {
            return;
        }
        this.OppReportedBlurs = Math.max(this.OppReportedBlurs, Number(Packet.Blurs) || Zero);
        this.OppReportedFocusLossMs = Math.max(this.OppReportedFocusLossMs, Number(Packet.FocusLossMs) || Zero);
        this.OppReportedPastes = Math.max(this.OppReportedPastes, Number(Packet.Pastes) || Zero);
        this.RecomputeEvaluation();
    }

    // Updates turn timers when the local player finishes a move.
    RecordLocalMovePlayed() {
        // Starts the opponent's independent wall-clock think timer.
        if (!this.Active) {
            return;
        }
        this.IsLocalTurn = false;
        this.LocalBlurStartedAt = Zero;
        this.OppTurnStartedAt = Date.now();
        this.EmitLocalPulse();
    }

    // Independently records an opponent move's think duration and optionally samples engine correlation.
    RecordOpponentMovePlayed(BeforeFen, MoveUci, IsBookMove, BotEngine) {
        // Measures wall-clock think time locally and samples top-1 engine agreement every 5 non-book plies.
        if (!this.Active) {
            return;
        }
        const Now = Date.now();
        const ThinkMs = this.OppTurnStartedAt > Zero ? Math.max(Zero, Now - this.OppTurnStartedAt) : Zero;
        this.IsLocalTurn = true;
        this.LocalTurnStartedAt = Now;
        if (!IsBookMove) {
            this.OppNonBookPlies += One;
            if (ThinkMs > Zero) {
                this.OppThinkTimesMs.push(ThinkMs);
            }
            if (BotEngine && BeforeFen && MoveUci && (this.OppNonBookPlies % FairPlayEngineSampleEvery === Zero)) {
                BotEngine.AnalyzePositionAsync(BeforeFen, (Analysis) => {
                    if (!Analysis || !Analysis.BestMove) {
                        return;
                    }
                    this.OppEngineSamples += One;
                    if (Analysis.BestMove === MoveUci) {
                        this.OppEngineTopMatches += One;
                    }
                    this.RecomputeEvaluation();
                });
            }
        }
        this.RecomputeEvaluation();
    }

    // Incorporates a completed post-game Review Report into the Fair Play evaluation.
    IngestReviewReport(Report, OpponentIsWhite) {
        // Extracts opponent top-1 match counts and accuracy from the full Game Review pass.
        if (!Report || !Array.isArray(Report.MoveReviews)) {
            return this.LastEvaluation;
        }
        let NonBook = Zero;
        let TopHits = Zero;
        for (let Index = Zero; Index < Report.MoveReviews.length; Index += One) {
            const Item = Report.MoveReviews[Index];
            if (!Item || Item.MoverIsWhite !== OpponentIsWhite || !Item.Classification) {
                continue;
            }
            if (Item.Classification.Key === 'book') {
                continue;
            }
            NonBook += One;
            if (Item.Classification.Key === 'best' || Item.Classification.Key === 'brilliant' || Item.Classification.Key === 'great') {
                TopHits += One;
            }
        }
        if (NonBook > Zero) {
            this.OppNonBookPlies = Math.max(this.OppNonBookPlies, NonBook);
            this.OppEngineSamples = NonBook;
            this.OppEngineTopMatches = TopHits;
        }
        return this.RecomputeEvaluation();
    }

    // Computes coefficient of variation (sigma / mean) for opponent think times.
    ComputeTimingStats(TimesMs) {
        // Returns sample count, mean think ms, and coefficient of variation.
        const List = Array.isArray(TimesMs) ? TimesMs : [];
        if (List.length === Zero) {
            return { Count: Zero, MeanMs: Zero, Cv: One };
        }
        let Sum = Zero;
        for (let Index = Zero; Index < List.length; Index += One) {
            Sum += List[Index];
        }
        const Mean = Sum / List.length;
        if (Mean <= Zero) {
            return { Count: List.length, MeanMs: Zero, Cv: One };
        }
        let VarSum = Zero;
        for (let Index = Zero; Index < List.length; Index += One) {
            const Diff = List[Index] - Mean;
            VarSum += Diff * Diff;
        }
        const StdDev = Math.sqrt(VarSum / List.length);
        return {
            Count: List.length,
            MeanMs: Math.round(Mean),
            Cv: Math.round((StdDev / Mean) * FairPlayPercentFull) / FairPlayPercentFull
        };
    }

    // Evaluates all independent signals with multi-signal false-positive protection.
    RecomputeEvaluation() {
        // Requires converging signals over FairPlayMinRatedPlies before flagging a match.
        const Timing = this.ComputeTimingStats(this.OppThinkTimesMs);
        const EngineMatchPct = this.OppEngineSamples > Zero
            ? Math.round((this.OppEngineTopMatches / this.OppEngineSamples) * FairPlayPercentFull)
            : Zero;
        let Score = Zero;
        let SignalsTriggered = Zero;
        const Reasons = [];

        // Evaluates engine correlation signal (only meaningful after sufficient samples).
        if (this.OppEngineSamples >= FairPlayMinTimingSamples) {
            if (EngineMatchPct >= FairPlayExtremeMatchPct) {
                Score += FairPlayWeightEngineExtreme;
                SignalsTriggered += One;
                Reasons.push(`Very high top-engine agreement (${EngineMatchPct}%)`);
            } else if (EngineMatchPct >= FairPlayHighMatchPct) {
                Score += FairPlayWeightEngineHigh;
                SignalsTriggered += One;
                Reasons.push(`High top-engine agreement (${EngineMatchPct}%)`);
            }
        }

        // Evaluates robotic move-timing uniformity (tight clustering in 1.5s-9.5s window).
        if (Timing.Count >= FairPlayMinTimingSamples && Timing.MeanMs >= FairPlayMinAvgThinkMs && Timing.MeanMs <= FairPlayMaxAvgThinkMs) {
            if (Timing.Cv <= FairPlayLowVarianceCv) {
                Score += FairPlayWeightTimingLow;
                SignalsTriggered += One;
                Reasons.push(`Robotic move-time uniformity (CV ${Timing.Cv})`);
            } else if (Timing.Cv <= FairPlayMedVarianceCv) {
                Score += FairPlayWeightTimingMed;
                SignalsTriggered += One;
                Reasons.push(`Low move-time variance (CV ${Timing.Cv})`);
            }
        }

        // Evaluates pre-move focus-loss / tab-switch and paste signals.
        if (this.OppReportedBlurs >= FairPlayBlurHighCount) {
            Score += FairPlayWeightBlurHigh;
            SignalsTriggered += One;
            Reasons.push(`Frequent tab switches (${this.OppReportedBlurs})`);
        } else if (this.OppReportedBlurs >= FairPlayBlurCautionCount) {
            Score += FairPlayWeightBlurMed;
            SignalsTriggered += One;
            Reasons.push(`Repeated tab switches (${this.OppReportedBlurs})`);
        }
        if (this.OppReportedPastes > Zero) {
            Score += FairPlayWeightPaste;
            SignalsTriggered += One;
            Reasons.push(`Clipboard paste during turn (${this.OppReportedPastes})`);
        }

        // Enforces false-positive guard: single signal or short game cannot reach Flagged.
        if (SignalsTriggered < Two || this.OppNonBookPlies < FairPlayMinRatedPlies) {
            Score = Math.min(Score, FairPlaySingleSignalCap);
        }
        Score = Math.min(FairPlayMaxScore, Math.max(Zero, Score));
        let Tier = 'verified';
        if (Score >= FairPlayFlaggedScore) {
            Tier = 'flagged';
        } else if (Score >= FairPlayCautionScore) {
            Tier = 'caution';
        }
        this.LastEvaluation = {
            Score: Score,
            Tier: Tier,
            Label: Tier === 'flagged' ? 'Flagged' : (Tier === 'caution' ? 'Caution' : 'Verified'),
            EngineMatchPct: EngineMatchPct,
            EngineSamples: this.OppEngineSamples,
            TimingCv: Timing.Cv,
            MeanThinkMs: Timing.MeanMs,
            TimingSamples: Timing.Count,
            TabSwitches: this.OppReportedBlurs,
            NonBookPlies: this.OppNonBookPlies,
            Reasons: Reasons,
            RatingVoided: Tier === 'flagged'
        };
        if (typeof this.OnStatusUpdated === 'function') {
            this.OnStatusUpdated(this.LastEvaluation);
        }
        return this.LastEvaluation;
    }

    // Returns a clean default Verified Fair Play summary object.
    BuildDefaultSummary() {
        // Initializes all summary fields to neutral baseline values.
        return {
            Score: Zero,
            Tier: 'verified',
            Label: 'Verified',
            EngineMatchPct: Zero,
            EngineSamples: Zero,
            TimingCv: One,
            MeanThinkMs: Zero,
            TimingSamples: Zero,
            TabSwitches: Zero,
            NonBookPlies: Zero,
            Reasons: [],
            RatingVoided: false
        };
    }

    // Computes a deterministic FNV-1a integrity seal over critical game record fields.
    static ComputeRecordSeal(Record) {
        // Hashes immutable game identity, opponent, variant, result, and move list with salt.
        if (!Record || typeof Record !== 'object') {
            return '';
        }
        const Canonical = [
            FairPlayHashSalt,
            String(Record.Id || ''),
            String(Record.CreatedAt || Zero),
            String(Record.Mode || ''),
            String(Record.PlayerColor || 'w'),
            String(Record.BotElo || Zero),
            String(Record.Variant || 'standard'),
            String(Record.OddsPieces || ''),
            String(Record.OddsTimes || One),
            String(Record.Result || ''),
            Boolean(Record.GameOver) ? '1' : '0',
            Boolean(Record.FairPlayFlagged) ? '1' : '0',
            Array.isArray(Record.History) ? Record.History.join(',') : ''
        ].join('|');
        let Hash = FairPlayHashInit;
        for (let Index = Zero; Index < Canonical.length; Index += One) {
            Hash ^= Canonical.charCodeAt(Index);
            Hash = Math.imul(Hash, FairPlayHashPrime) >>> Zero;
        }
        return `vf1_${Hash.toString(FairPlaySealRadix)}`;
    }

    // Verifies whether a sealed game record matches its stored IntegritySeal.
    static VerifyRecordSeal(Record) {
        // Grandfathers legacy records without IntegritySeal; validates all sealed records strictly.
        if (!Record || typeof Record !== 'object') {
            return false;
        }
        if (!Record.IntegritySeal) {
            return true;
        }
        return Record.IntegritySeal === FairPlayMonitor.ComputeRecordSeal(Record);
    }

    // Checks whether a saved game record shows localStorage tampering.
    static IsRecordTampered(Record) {
        // Returns true when an IntegritySeal is present and does not match the computed digest.
        return !FairPlayMonitor.VerifyRecordSeal(Record);
    }
}
