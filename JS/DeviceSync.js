// Provides zero-account permanent two-way WebRTC device sync via PeerJS with smart conflict resolution.
const SyncPeerPrefix = 'valex-sync-';
const SyncPairPrefix = 'valex-pair-';
const SyncCodeAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const SyncCodeLength = 5 + 1;
const SyncZero = 0;
const SyncOne = 1;
const SyncThree = 3;
const SyncNine = 9;
const SyncRadixBase = 35 + SyncOne;
const SyncIdSliceStart = SyncOne + SyncOne;
const SyncConnectTimeoutMs = 25000;
const AutoSyncCooldownMs = 15000;

class DeviceSyncManager {
    // Initialises PeerJS host/receiver and permanent pairing state.
    constructor() {
        this.ActivePeer = null;
        this.ActiveConn = null;
        this.ActiveCode = '';
        this.TimeoutId = null;
        this.AutoPeer = null;
        this.LastAutoSyncMs = SyncZero;
    }

    // Generates a random 6-character human-friendly sync code.
    GenerateSyncCode() {
        let Code = '';
        for (let Idx = SyncZero; Idx < SyncCodeLength; Idx += SyncOne) {
            const Pick = Math.floor(Math.random() * SyncCodeAlphabet.length);
            Code += SyncCodeAlphabet[Pick];
        }
        return Code;
    }

    // Reads the saved permanent device pairing record from localStorage.
    GetSavedPair() {
        const Key = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.SyncPair : 'ValexChessSyncPair_v1';
        if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
            return null;
        }
        try {
            const Raw = localStorage.getItem(Key);
            if (!Raw) {
                return null;
            }
            const Parsed = JSON.parse(Raw);
            if (Parsed && Parsed.PairId && (Parsed.Role === 'host' || Parsed.Role === 'guest')) {
                return Parsed;
            }
        } catch (Error) {
            // Ignores malformed pairing records cleanly.
        }
        return null;
    }

    // Persists a permanent device pairing record locally.
    SavePair(PairId, Role) {
        const Key = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.SyncPair : 'ValexChessSyncPair_v1';
        const Record = { PairId: String(PairId), Role: Role === 'host' ? 'host' : 'guest', PairedAt: new Date().toISOString() };
        if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
            try {
                localStorage.setItem(Key, JSON.stringify(Record));
            } catch (Error) {
                // Ignores storage quota errors cleanly.
            }
        }
        return Record;
    }

    // Removes permanent device pairing and tears down background sync listeners.
    Unpair() {
        const Key = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.SyncPair : 'ValexChessSyncPair_v1';
        if (typeof localStorage !== 'undefined' && typeof localStorage.removeItem === 'function') {
            try {
                localStorage.removeItem(Key);
            } catch (Error) {
                // Ignores storage errors cleanly.
            }
        }
        this.StopAutoSync();
        this.Stop();
    }

    // Parses JSON safely from a storage snapshot key.
    SafeParseJson(Raw, Fallback) {
        if (!Raw || typeof Raw !== 'string') {
            return Fallback;
        }
        try {
            const Parsed = JSON.parse(Raw);
            return Parsed !== null && Parsed !== undefined ? Parsed : Fallback;
        } catch (Error) {
            return Fallback;
        }
    }

    // Counts completed lessons in a Lessons or Academy progress object.
    CountLessonProgress(Obj) {
        if (!Obj || typeof Obj !== 'object') {
            return SyncZero;
        }
        let Total = SyncZero;
        if (Array.isArray(Obj.CompletedIds)) {
            Total += Obj.CompletedIds.length;
        }
        if (Array.isArray(Obj.MasteredIds)) {
            Total += Obj.MasteredIds.length;
        }
        if (Obj.ProgressById && typeof Obj.ProgressById === 'object') {
            Total += Object.keys(Obj.ProgressById).length;
        }
        return Total;
    }

    // Strips local-only profile fields (bio, profile picture, banner) from a backup bundle before WebRTC transfer.
    StripProfileForSync(Bundle) {
        if (!Bundle || typeof Bundle !== 'object' || !Bundle.Storage || typeof Bundle.Storage !== 'object') {
            return Bundle;
        }
        const ProfileKey = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.Profile : 'ValexChessProfile_v1';
        const CleanStorage = Object.assign({}, Bundle.Storage);
        delete CleanStorage[ProfileKey];
        return Object.assign({}, Bundle, { Storage: CleanStorage });
    }

    // Combines two ValexChessBackup bundles using deterministic rules: combined dated games, higher lessons, higher streak, higher XP, and reset local profile.
    MergeTwoWayBundles(LocalBundle, RemoteBundle) {
        const BaseLocal = (LocalBundle && LocalBundle.Storage) ? LocalBundle : { Format: 'ValexChessBackup', Version: SyncOne, Storage: {} };
        const BaseRemote = (RemoteBundle && RemoteBundle.Storage) ? RemoteBundle : { Format: 'ValexChessBackup', Version: SyncOne, Storage: {} };
        const LocalStore = Object.assign({}, BaseLocal.Storage);
        const RemoteStore = Object.assign({}, BaseRemote.Storage);
        const MergedStore = Object.assign({}, LocalStore);

        const Keys = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys : {
            Games: 'ValexChessGames_v1',
            Lessons: 'ValexChessLessons_v1',
            Academy: 'ValexChessAcademy_v1',
            DailyStreak: 'ValexChessDailyStreak_v1',
            Gamify: 'ValexChessGamify_v1',
            PuzzleStats: 'ValexChessPuzzleStats_v1',
            SyncPair: 'ValexChessSyncPair_v1',
            Profile: 'ValexChessProfile_v1'
        };

        // Copies any missing keys from RemoteStore (never overwriting local pairing role or local-only profile).
        const RemoteKeys = Object.keys(RemoteStore);
        for (let Idx = SyncZero; Idx < RemoteKeys.length; Idx += SyncOne) {
            const Key = RemoteKeys[Idx];
            if (Key === Keys.SyncPair || Key === Keys.Profile) {
                continue;
            }
            if (MergedStore[Key] === undefined) {
                MergedStore[Key] = RemoteStore[Key];
            }
        }

        // 1. Combines games from both devices by Record.Id, stamps missing ISO dates, and sorts newest-first.
        const LocalGames = this.SafeParseJson(LocalStore[Keys.Games], []);
        const RemoteGames = this.SafeParseJson(RemoteStore[Keys.Games], []);
        const NowIso = new Date().toISOString();
        const GamesById = new Map();
        const AddGame = (Item) => {
            if (!Item || typeof Item !== 'object') {
                return;
            }
            const Copy = Object.assign({}, Item);
            if (!Copy.Id) {
                Copy.Id = `game_${Date.now()}_${Math.random().toString(SyncRadixBase).slice(SyncIdSliceStart, SyncNine)}`;
            }
            const RawDate = Copy.UpdatedAt || Copy.CreatedAt || Copy.Date || NowIso;
            const ParsedMs = Date.parse(RawDate);
            const IsoDate = Number.isNaN(ParsedMs) ? NowIso : new Date(ParsedMs).toISOString();
            Copy.CreatedAt = Copy.CreatedAt || IsoDate;
            Copy.UpdatedAt = IsoDate;
            const Prev = GamesById.get(Copy.Id);
            if (!Prev) {
                GamesById.set(Copy.Id, Copy);
                return;
            }
            const PrevMoves = Array.isArray(Prev.Moves) ? Prev.Moves.length : SyncZero;
            const NextMoves = Array.isArray(Copy.Moves) ? Copy.Moves.length : SyncZero;
            const PrevMs = Date.parse(Prev.UpdatedAt) || SyncZero;
            const NextMs = Date.parse(Copy.UpdatedAt) || SyncZero;
            if (NextMoves > PrevMoves || (NextMoves === PrevMoves && NextMs >= PrevMs)) {
                GamesById.set(Copy.Id, Copy);
            }
        };
        if (Array.isArray(LocalGames)) {
            for (let Idx = SyncZero; Idx < LocalGames.length; Idx += SyncOne) {
                AddGame(LocalGames[Idx]);
            }
        }
        if (Array.isArray(RemoteGames)) {
            for (let Idx = SyncZero; Idx < RemoteGames.length; Idx += SyncOne) {
                AddGame(RemoteGames[Idx]);
            }
        }
        const CombinedGames = Array.from(GamesById.values()).sort((A, B) => {
            return (Date.parse(B.UpdatedAt) || SyncZero) - (Date.parse(A.UpdatedAt) || SyncZero);
        });
        MergedStore[Keys.Games] = JSON.stringify(CombinedGames);

        // 2. Higher lesson progress wins for both Lessons and Academy keys.
        const LessonKeyList = [Keys.Lessons, Keys.Academy];
        for (let Idx = SyncZero; Idx < LessonKeyList.length; Idx += SyncOne) {
            const LKey = LessonKeyList[Idx];
            const LocalObj = this.SafeParseJson(LocalStore[LKey], null);
            const RemoteObj = this.SafeParseJson(RemoteStore[LKey], null);
            if (LocalObj && RemoteObj) {
                const LocalScore = this.CountLessonProgress(LocalObj);
                const RemoteScore = this.CountLessonProgress(RemoteObj);
                MergedStore[LKey] = JSON.stringify(RemoteScore > LocalScore ? RemoteObj : LocalObj);
            } else if (RemoteObj) {
                MergedStore[LKey] = JSON.stringify(RemoteObj);
            }
        }

        // 3. Higher Daily Streak wins (tie-breaker: most recent active day).
        const LocalStreak = this.SafeParseJson(LocalStore[Keys.DailyStreak], { Days: SyncZero, LastDay: SyncZero });
        const RemoteStreak = this.SafeParseJson(RemoteStore[Keys.DailyStreak], { Days: SyncZero, LastDay: SyncZero });
        const LocalDays = Number(LocalStreak && LocalStreak.Days) || SyncZero;
        const RemoteDays = Number(RemoteStreak && RemoteStreak.Days) || SyncZero;
        const LocalLastDay = Number(LocalStreak && LocalStreak.LastDay) || SyncZero;
        const RemoteLastDay = Number(RemoteStreak && RemoteStreak.LastDay) || SyncZero;
        if (RemoteDays > LocalDays || (RemoteDays === LocalDays && RemoteLastDay > LocalLastDay)) {
            MergedStore[Keys.DailyStreak] = JSON.stringify({ Days: RemoteDays, LastDay: RemoteLastDay });
        } else {
            MergedStore[Keys.DailyStreak] = JSON.stringify({ Days: LocalDays, LastDay: LocalLastDay });
        }

        // 4. Higher XP wins (plus higher streaks/counters and union of unlocked badges/achievements).
        const LocalGamify = this.SafeParseJson(LocalStore[Keys.Gamify], null);
        const RemoteGamify = this.SafeParseJson(RemoteStore[Keys.Gamify], null);
        if (LocalGamify && RemoteGamify) {
            const LocalXp = Number(LocalGamify.Xp) || SyncZero;
            const RemoteXp = Number(RemoteGamify.Xp) || SyncZero;
            const Winner = RemoteXp > LocalXp ? Object.assign({}, RemoteGamify) : Object.assign({}, LocalGamify);
            const Other = RemoteXp > LocalXp ? LocalGamify : RemoteGamify;
            Winner.Xp = Math.max(LocalXp, RemoteXp);
            Winner.BestDailyStreak = Math.max(Number(Winner.BestDailyStreak) || SyncZero, Number(Other.BestDailyStreak) || SyncZero);
            Winner.BestGameStreak = Math.max(Number(Winner.BestGameStreak) || SyncZero, Number(Other.BestGameStreak) || SyncZero);
            Winner.Checkmates = Math.max(Number(Winner.Checkmates) || SyncZero, Number(Other.Checkmates) || SyncZero);
            Winner.GiantSlayers = Math.max(Number(Winner.GiantSlayers) || SyncZero, Number(Other.GiantSlayers) || SyncZero);
            Winner.BattleWins = Math.max(Number(Winner.BattleWins) || SyncZero, Number(Other.BattleWins) || SyncZero);
            Winner.BestReviewAcc = Math.max(Number(Winner.BestReviewAcc) || SyncZero, Number(Other.BestReviewAcc) || SyncZero);
            Winner.TournamentWins = Math.max(Number(Winner.TournamentWins) || SyncZero, Number(Other.TournamentWins) || SyncZero);
            Winner.CustomisedCount = Math.max(Number(Winner.CustomisedCount) || SyncZero, Number(Other.CustomisedCount) || SyncZero);
            const UnionArr = (A, B) => Array.from(new Set([...(Array.isArray(A) ? A : []), ...(Array.isArray(B) ? B : [])]));
            Winner.UnlockedIds = UnionArr(Winner.UnlockedIds, Other.UnlockedIds);
            Winner.PinnedBadges = UnionArr(Winner.PinnedBadges, Other.PinnedBadges).slice(SyncZero, SyncThree);
            Winner.RewardedGameIds = UnionArr(Winner.RewardedGameIds, Other.RewardedGameIds);
            Winner.RewardedReviewIds = UnionArr(Winner.RewardedReviewIds, Other.RewardedReviewIds);
            MergedStore[Keys.Gamify] = JSON.stringify(Winner);
        } else if (RemoteGamify) {
            MergedStore[Keys.Gamify] = JSON.stringify(RemoteGamify);
        }

        // 5. Combines Puzzle Stats (higher solved count, higher Best Rush, and union of solved puzzle IDs) for trophy accuracy.
        const LocalPuzzles = this.SafeParseJson(LocalStore[Keys.PuzzleStats], null);
        const RemotePuzzles = this.SafeParseJson(RemoteStore[Keys.PuzzleStats], null);
        if (LocalPuzzles && RemotePuzzles) {
            const MergedPuzzles = Object.assign({}, LocalPuzzles);
            MergedPuzzles.SolvedCount = Math.max(Number(LocalPuzzles.SolvedCount) || SyncZero, Number(RemotePuzzles.SolvedCount) || SyncZero);
            MergedPuzzles.BestRushScore = Math.max(Number(LocalPuzzles.BestRushScore) || SyncZero, Number(RemotePuzzles.BestRushScore) || SyncZero);
            MergedPuzzles.CurrentStreak = Math.max(Number(LocalPuzzles.CurrentStreak) || SyncZero, Number(RemotePuzzles.CurrentStreak) || SyncZero);
            MergedPuzzles.BestStreak = Math.max(Number(LocalPuzzles.BestStreak) || SyncZero, Number(RemotePuzzles.BestStreak) || SyncZero);
            if (Array.isArray(LocalPuzzles.SolvedIds) || Array.isArray(RemotePuzzles.SolvedIds)) {
                MergedPuzzles.SolvedIds = Array.from(new Set([
                    ...(Array.isArray(LocalPuzzles.SolvedIds) ? LocalPuzzles.SolvedIds : []),
                    ...(Array.isArray(RemotePuzzles.SolvedIds) ? RemotePuzzles.SolvedIds : [])
                ]));
            }
            MergedStore[Keys.PuzzleStats] = JSON.stringify(MergedPuzzles);
        } else if (RemotePuzzles) {
            MergedStore[Keys.PuzzleStats] = JSON.stringify(RemotePuzzles);
        }

        // Resets local-only profile (bio, profile picture, and banner) to default on both synced devices.
        MergedStore[Keys.Profile] = JSON.stringify({ Bio: '', AvatarDataUrl: '', BannerDataUrl: '' });

        // Ensures SyncPair stays device-local and is never overwritten by the remote device's role.
        delete MergedStore[Keys.SyncPair];

        return {
            Format: 'ValexChessBackup',
            Version: SyncOne,
            ExportedAt: NowIso,
            Storage: MergedStore,
            BackgroundMedia: BaseLocal.BackgroundMedia || BaseRemote.BackgroundMedia || null
        };
    }

    // Closes any active one-time sync PeerJS session and clears pending timers.
    Stop() {
        if (this.TimeoutId !== null) {
            clearTimeout(this.TimeoutId);
            this.TimeoutId = null;
        }
        if (this.ActiveConn) {
            try {
                this.ActiveConn.close();
            } catch (Error) {
                // Ignores connection close errors.
            }
            this.ActiveConn = null;
        }
        if (this.ActivePeer) {
            try {
                this.ActivePeer.destroy();
            } catch (Error) {
                // Ignores peer destroy errors.
            }
            this.ActivePeer = null;
        }
        this.ActiveCode = '';
    }

    // Tears down the background permanent pairing listener.
    StopAutoSync() {
        if (this.AutoPeer) {
            try {
                this.AutoPeer.destroy();
            } catch (Error) {
                // Ignores peer destroy errors.
            }
            this.AutoPeer = null;
        }
    }

    // Hosts a two-way pairing session: sends local bundle, receives merged bundle back, and saves permanent pair.
    StartHosting(GetBundleFn, ApplyBundleFn, OnStatus) {
        this.Stop();
        if (typeof Peer !== 'function') {
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'error', Message: 'PeerJS is unavailable offline. Connect to the internet to sync devices.' });
            }
            return '';
        }
        const Code = this.GenerateSyncCode();
        this.ActiveCode = Code;
        const PeerId = `${SyncPeerPrefix}${Code.toLowerCase()}`;
        if (typeof OnStatus === 'function') {
            OnStatus({ State: 'waiting', Code: Code, Message: `Pairing ready! Enter code ${Code} on your other device for permanent two-way sync.` });
        }

        const HostPeer = new Peer(PeerId);
        this.ActivePeer = HostPeer;

        HostPeer.on('connection', (Conn) => {
            this.ActiveConn = Conn;
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'transferring', Code: Code, Message: 'Device connected! Combining games, lessons, streaks, and XP...' });
            }
            Conn.on('open', async () => {
                try {
                    const LocalBundle = this.StripProfileForSync(await GetBundleFn());
                    Conn.send({ Type: 'ValexSyncOffer', PairId: Code, Bundle: LocalBundle });
                } catch (Error) {
                    if (typeof OnStatus === 'function') {
                        OnStatus({ State: 'error', Message: 'Could not prepare backup data for sync.' });
                    }
                    this.Stop();
                }
            });
            Conn.on('data', async (Packet) => {
                if (Packet && Packet.Type === 'ValexSyncMerged' && Packet.Bundle) {
                    try {
                        this.SavePair(Code, 'host');
                        await ApplyBundleFn(Packet.Bundle);
                        if (typeof OnStatus === 'function') {
                            OnStatus({ State: 'done', Code: Code, Message: 'Devices permanently paired & synced! Games combined, higher lessons/streak/XP kept, Elo recalculated, and local profile reset to default.' });
                        }
                    } finally {
                        this.Stop();
                    }
                }
            });
            Conn.on('error', () => {
                if (typeof OnStatus === 'function') {
                    OnStatus({ State: 'error', Message: 'Sync connection interrupted. Please try again.' });
                }
                this.Stop();
            });
        });

        HostPeer.on('error', () => {
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'error', Message: 'Could not open sync relay. Check your internet connection.' });
            }
            this.Stop();
        });

        return Code;
    }

    // Connects to a hosting device, merges both bundles bidirectionally, sends merged result back, and saves permanent pair.
    ReceiveFromCode(RawCode, GetBundleFn, ApplyBundleFn, OnStatus) {
        this.Stop();
        const CleanCode = String(RawCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '').trim();
        if (CleanCode.length < SyncCodeLength) {
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'error', Message: 'Please enter a valid 6-character sync code.' });
            }
            return;
        }
        if (typeof Peer !== 'function') {
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'error', Message: 'PeerJS is unavailable offline.' });
            }
            return;
        }
        if (typeof OnStatus === 'function') {
            OnStatus({ State: 'connecting', Message: `Connecting to sync code ${CleanCode}...` });
        }

        const GuestPeer = new Peer();
        this.ActivePeer = GuestPeer;
        this.TimeoutId = setTimeout(() => {
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'error', Message: 'Sync timed out. Make sure the sending device is still open on Settings.' });
            }
            this.Stop();
        }, SyncConnectTimeoutMs);

        GuestPeer.on('open', () => {
            const TargetId = `${SyncPeerPrefix}${CleanCode.toLowerCase()}`;
            const Conn = GuestPeer.connect(TargetId, { reliable: true });
            this.ActiveConn = Conn;

            Conn.on('data', async (Packet) => {
                if (!Packet || Packet.Type !== 'ValexSyncOffer' || !Packet.Bundle) {
                    return;
                }
                try {
                    const LocalBundle = await GetBundleFn();
                    const Merged = this.MergeTwoWayBundles(LocalBundle, Packet.Bundle);
                    this.SavePair(CleanCode, 'guest');
                    const Ok = await ApplyBundleFn(Merged);
                    Conn.send({ Type: 'ValexSyncMerged', Bundle: Merged });
                    if (typeof OnStatus === 'function') {
                        OnStatus({
                            State: Ok ? 'done' : 'error',
                            Message: Ok
                                ? 'Devices permanently paired & synced! Games combined, higher lessons/streak/XP kept, Elo recalculated, and local profile reset to default.'
                                : 'Received sync data could not be imported.'
                        });
                    }
                } catch (Error) {
                    if (typeof OnStatus === 'function') {
                        OnStatus({ State: 'error', Message: 'Failed to merge and apply synced data.' });
                    }
                } finally {
                    this.Stop();
                }
            });

            Conn.on('error', () => {
                if (typeof OnStatus === 'function') {
                    OnStatus({ State: 'error', Message: 'Could not connect to that sync code.' });
                }
                this.Stop();
            });
        });

        GuestPeer.on('error', () => {
            if (typeof OnStatus === 'function') {
                OnStatus({ State: 'error', Message: 'Could not reach sync relay. Check the code and try again.' });
            }
            this.Stop();
        });
    }

    // Starts a silent background PeerJS listener for a permanently paired device and dials the partner when online.
    StartPairedAutoSync(GetBundleFn, ApplyBundleFn, OnSynced) {
        const Pair = this.GetSavedPair();
        if (!Pair || typeof Peer !== 'function') {
            return;
        }
        this.StopAutoSync();
        const MyId = `${SyncPairPrefix}${Pair.PairId.toLowerCase()}-${Pair.Role}`;
        const PartnerRole = Pair.Role === 'host' ? 'guest' : 'host';
        const PartnerId = `${SyncPairPrefix}${Pair.PairId.toLowerCase()}-${PartnerRole}`;

        const BgPeer = new Peer(MyId);
        this.AutoPeer = BgPeer;

        BgPeer.on('connection', (Conn) => {
            Conn.on('data', async (Packet) => {
                if (!Packet) {
                    return;
                }
                if (Packet.Type === 'ValexAutoOffer' && Packet.Bundle) {
                    const LocalBundle = await GetBundleFn();
                    const Merged = this.MergeTwoWayBundles(LocalBundle, Packet.Bundle);
                    await ApplyBundleFn(Merged);
                    Conn.send({ Type: 'ValexAutoMerged', Bundle: Merged });
                    if (typeof OnSynced === 'function') {
                        OnSynced('Auto-synced with your paired device!');
                    }
                } else if (Packet.Type === 'ValexAutoMerged' && Packet.Bundle) {
                    await ApplyBundleFn(Packet.Bundle);
                    if (typeof OnSynced === 'function') {
                        OnSynced('Auto-synced with your paired device!');
                    }
                }
            });
        });

        BgPeer.on('open', () => {
            this.DialPairedPartner(PartnerId, GetBundleFn, ApplyBundleFn, OnSynced);
        });

        BgPeer.on('error', () => {
            // Silently ignores offline or partner-not-online errors during background auto-sync.
        });
    }

    // Attempts a silent two-way sync with the paired partner peer if currently online.
    DialPairedPartner(PartnerId, GetBundleFn, ApplyBundleFn, OnSynced) {
        if (!this.AutoPeer || this.AutoPeer.destroyed) {
            return;
        }
        const Now = Date.now();
        if ((Now - this.LastAutoSyncMs) < AutoSyncCooldownMs) {
            return;
        }
        this.LastAutoSyncMs = Now;
        try {
            const Conn = this.AutoPeer.connect(PartnerId, { reliable: true });
            Conn.on('open', async () => {
                const LocalBundle = this.StripProfileForSync(await GetBundleFn());
                Conn.send({ Type: 'ValexAutoOffer', Bundle: LocalBundle });
            });
            Conn.on('data', async (Packet) => {
                if (Packet && Packet.Type === 'ValexAutoMerged' && Packet.Bundle) {
                    await ApplyBundleFn(Packet.Bundle);
                    if (typeof OnSynced === 'function') {
                        OnSynced('Auto-synced with your paired device!');
                    }
                    try {
                        Conn.close();
                    } catch (Error) {
                        // Ignores close errors.
                    }
                }
            });
        } catch (Error) {
            // Silently ignores when the partner device is offline.
        }
    }
}
