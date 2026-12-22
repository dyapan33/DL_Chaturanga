// Defines transport prefixes and knockout validation rules for Valex Chess Tournaments.
const TournamentRelayHttpPrefix = 'https://ntfy.sh/ValexChessTourn_';
const TournamentRelayWsPrefix = 'wss://ntfy.sh/ValexChessTourn_';
const TournamentChannelPrefix = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.TournChanPrefix : 'ValexChessTournChan_';
const TournamentStoragePrefix = typeof ValexStorageKeys !== 'undefined' ? ValexStorageKeys.TournStorePrefix : 'ValexChessTournStore_';
const TournamentCodeLength = Five;
const TournamentIdLength = Nine;
const TournamentMinPlayers = Four;
const TournamentSyncIntervalMs = 3500;
const TournamentMaxSeenIds = 250;

// Coordinates host-managed knockout chess tournaments with live spectating over CORS-safe relays.
class TournamentManager {
    Initialize(OnStateChange) {
        // Initializes tournament state, local peer identity, and transport handles.
        this.OnStateChange = OnStateChange || null;
        this.PeerId = this.GenerateToken(TournamentIdLength);
        this.LocalName = '';
        this.Code = '';
        this.IsHost = false;
        this.HostParticipates = true;
        this.State = null;
        this.Broadcast = null;
        this.StorageListener = null;
        this.RelaySocket = null;
        this.SyncTimerId = null;
        this.SeenIds = [];
        this.LiveBoards = {};
        this.SpectatingMatchId = '';
    }

    // Generates a random alphanumeric token using RoomAlphabet.
    GenerateToken(Length) {
        // Builds a random uppercase code of the requested length.
        let Output = '';
        for (let Index = Zero; Index < Length; Index += One) {
            const Pick = Math.floor(Math.random() * RoomAlphabet.length);
            Output += RoomAlphabet[Pick];
        }
        return Output;
    }

    // Validates that a player count is at least 4 and in the 2-times table (4, 6, 8, 10, ...).
    IsValidPlayerCount(PlayerCount) {
        // Enforces minimum 4 players and strictly even player counts.
        return PlayerCount >= TournamentMinPlayers && (PlayerCount % Two === Zero);
    }

    // Builds a shareable URL containing the ?Tournament=CODE query parameter.
    BuildShareLink(Code) {
        // Returns the current page origin and path with the Tournament parameter appended.
        if (typeof window === 'undefined' || !window.location) {
            return Code;
        }
        const Base = `${window.location.origin}${window.location.pathname}`;
        return `${Base}?Tournament=${encodeURIComponent(Code)}`;
    }

    // Extracts a clean tournament code from either a raw code or a full invite URL.
    ExtractCode(RawInput) {
        // Parses ?Tournament= query values or strips non-alphanumeric characters.
        const Trimmed = String(RawInput || '').trim();
        if (!Trimmed) {
            return '';
        }
        const Match = Trimmed.match(/Tournament=([A-Za-z0-9]+)/i);
        const RawCode = Match ? Match[One] : Trimmed;
        return RawCode.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(Zero, TournamentIdLength);
    }

    // Creates and hosts a new knockout tournament lobby where Host can participate or spectate.
    HostTournament(HostName, HostParticipates, TimeSeconds, IncrementSeconds, VariantName) {
        // Tears down any prior tournament and initializes the host-owned tournament state.
        this.LeaveTournament();
        const CleanName = String(HostName || '').trim() || 'Host';
        this.Code = this.GenerateToken(TournamentCodeLength);
        this.IsHost = true;
        this.LocalName = CleanName;
        this.HostParticipates = Boolean(HostParticipates);
        const InitialPlayers = this.HostParticipates
            ? [{ Id: this.PeerId, Name: CleanName, Eliminated: false }]
            : [];
        this.State = {
            Code: this.Code,
            HostId: this.PeerId,
            HostName: CleanName,
            HostParticipates: this.HostParticipates,
            TimeSeconds: Number(TimeSeconds) || Zero,
            IncrementSeconds: Number(IncrementSeconds) || Zero,
            Variant: VariantName || 'standard',
            Status: 'lobby',
            RoundNumber: Zero,
            Players: InitialPlayers,
            Rounds: [],
            ChampionName: ''
        };
        this.OpenTransports(this.Code);
        this.StartHostSyncLoop();
        this.BroadcastState();
        this.NotifyUi();
        return { Code: this.Code, ShareLink: this.BuildShareLink(this.Code) };
    }

    // Joins an existing tournament lobby as a player using a code or shareable link.
    JoinTournament(CodeOrLink, PlayerName) {
        // Validates the code, opens relays, and sends a JoinRequest to the host.
        const Extracted = this.ExtractCode(CodeOrLink);
        if (!Extracted) {
            return false;
        }
        this.LeaveTournament();
        this.Code = Extracted;
        this.IsHost = false;
        this.LocalName = String(PlayerName || '').trim() || 'Player';
        this.State = {
            Code: this.Code,
            HostId: '',
            HostName: '',
            HostParticipates: true,
            TimeSeconds: Zero,
            IncrementSeconds: Zero,
            Variant: 'standard',
            Status: 'connecting',
            RoundNumber: Zero,
            Players: [],
            Rounds: [],
            ChampionName: ''
        };
        this.OpenTransports(this.Code);
        this.PublishPacket({
            Kind: 'JoinRequest',
            SenderId: this.PeerId,
            PlayerName: this.LocalName
        });
        this.NotifyUi();
        return true;
    }

    // Starts the tournament from the lobby once a valid even player count (>= 4) has joined.
    StartTournament() {
        // Validates host authority and player count before generating Round 1 pairings.
        if (!this.IsHost || !this.State || this.State.Status !== 'lobby') {
            return { Ok: false, Reason: 'Only the host can start from the lobby.' };
        }
        const Count = this.State.Players.length;
        if (!this.IsValidPlayerCount(Count)) {
            return {
                Ok: false,
                Reason: `Need at least 4 players and an even count (4, 6, 8, 10...). Currently ${Count}.`
            };
        }
        this.State.Status = 'active';
        this.CreateNextRound(this.State.Players.slice());
        this.BroadcastState();
        this.NotifyUi();
        return { Ok: true, Reason: '' };
    }

    // Generates paired matches for the next knockout round, granting a bye if winners are odd.
    CreateNextRound(ActivePlayers) {
        // Shuffles active players for Round 1 and pairs adjacent entries into match rooms.
        const Pool = ActivePlayers.slice();
        if (this.State.RoundNumber === Zero) {
            for (let Index = Pool.length - One; Index > Zero; Index -= One) {
                const SwapIdx = Math.floor(Math.random() * (Index + One));
                const Temp = Pool[Index];
                Pool[Index] = Pool[SwapIdx];
                Pool[SwapIdx] = Temp;
            }
        }
        this.State.RoundNumber += One;
        const RoundNum = this.State.RoundNumber;
        const Matches = [];
        let MatchCounter = Zero;
        for (let Index = Zero; Index < Pool.length; Index += Two) {
            MatchCounter += One;
            const First = Pool[Index];
            const Second = Pool[Index + One] || null;
            const MatchId = `R${RoundNum}M${MatchCounter}`;
            const RoomCode = `${this.Code}R${RoundNum}M${MatchCounter}`;
            if (!Second) {
                Matches.push({
                    Id: MatchId,
                    RoomCode: RoomCode,
                    WhiteId: First.Id,
                    WhiteName: First.Name,
                    BlackId: '',
                    BlackName: 'BYE',
                    Status: 'finished',
                    WinnerId: First.Id,
                    WinnerName: First.Name,
                    ResultText: `${First.Name} advances (Bye)`
                });
            } else {
                Matches.push({
                    Id: MatchId,
                    RoomCode: RoomCode,
                    WhiteId: First.Id,
                    WhiteName: First.Name,
                    BlackId: Second.Id,
                    BlackName: Second.Name,
                    Status: 'playing',
                    WinnerId: '',
                    WinnerName: '',
                    ResultText: 'In progress'
                });
            }
        }
        this.State.Rounds.push({
            Number: RoundNum,
            Matches: Matches
        });
    }

    // Broadcasts a live Fair Play status update for a tournament match so the Host can monitor it.
    PublishFairPlayStatus(MatchId, SubjectPlayerId, Tier, Score) {
        // Publishes a FairPlayReport packet and applies it locally if this peer is the Host.
        if (!MatchId || !SubjectPlayerId) {
            return;
        }
        const Packet = {
            Kind: 'FairPlayReport',
            SenderId: this.PeerId,
            MatchId: MatchId,
            SubjectPlayerId: SubjectPlayerId,
            Tier: String(Tier || 'verified'),
            Score: Number(Score) || Zero
        };
        this.PublishPacket(Packet);
        if (this.IsHost) {
            this.ApplyFairPlayReportAsHost(Packet);
        }
    }

    // Updates a match's live Fair Play status on the authoritative Tournament Host.
    ApplyFairPlayReportAsHost(Packet) {
        // Stores the reported tier and score against the White or Black slot of the active match.
        if (!this.IsHost || !this.State || !this.State.Rounds || this.State.Rounds.length === Zero) {
            return;
        }
        const LatestRound = this.State.Rounds[this.State.Rounds.length - One];
        const Match = LatestRound.Matches.find((Item) => Item.Id === Packet.MatchId);
        if (!Match) {
            return;
        }
        if (!Match.FairPlay) {
            Match.FairPlay = { WhiteTier: 'verified', BlackTier: 'verified', WhiteScore: Zero, BlackScore: Zero };
        }
        if (Packet.SubjectPlayerId === Match.WhiteId) {
            Match.FairPlay.WhiteTier = Packet.Tier;
            Match.FairPlay.WhiteScore = Packet.Score;
        } else if (Packet.SubjectPlayerId === Match.BlackId) {
            Match.FairPlay.BlackTier = Packet.Tier;
            Match.FairPlay.BlackScore = Packet.Score;
        }
        this.BroadcastState();
        this.NotifyUi();
    }

    // Sends a live PlayerReport alert for a tournament match to the Tournament Host.
    ReportPlayerToHost(MatchId, ReportedName, Reason) {
        // Publishes a PlayerReport packet and applies it locally if this peer is the Host.
        if (!MatchId) {
            return;
        }
        const Packet = {
            Kind: 'PlayerReport',
            SenderId: this.PeerId,
            MatchId: MatchId,
            ReportedName: String(ReportedName || 'Opponent'),
            Reason: String(Reason || 'Reported')
        };
        this.PublishPacket(Packet);
        if (this.IsHost) {
            this.ApplyPlayerReportAsHost(Packet);
        }
    }

    // Records a player report alert on the authoritative Tournament Host so they can review or disqualify.
    ApplyPlayerReportAsHost(Packet) {
        // Attaches PlayerReport metadata onto the active match and broadcasts state to the Host UI.
        if (!this.IsHost || !this.State || !this.State.Rounds || this.State.Rounds.length === Zero) {
            return;
        }
        const LatestRound = this.State.Rounds[this.State.Rounds.length - One];
        const Match = LatestRound.Matches.find((Item) => Item.Id === Packet.MatchId);
        if (!Match) {
            return;
        }
        Match.PlayerReport = {
            ReportedName: String(Packet.ReportedName || 'Opponent'),
            Reason: String(Packet.Reason || 'Reported'),
            At: Date.now()
        };
        this.BroadcastState();
        this.NotifyUi();
    }

    // Allows the Tournament Host to disqualify a flagged player and award the match to their opponent.
    HostDisqualifyPlayer(MatchId, DisqualifiedPlayerId) {
        // Resolves the opponent as winner with a Fair Play disqualification result and advances the bracket.
        if (!this.IsHost || !this.State || !this.State.Rounds || this.State.Rounds.length === Zero) {
            return false;
        }
        const LatestRound = this.State.Rounds[this.State.Rounds.length - One];
        const Match = LatestRound.Matches.find((Item) => Item.Id === MatchId);
        if (!Match || Match.Status === 'done') {
            return false;
        }
        const IsWhiteDq = DisqualifiedPlayerId === Match.WhiteId;
        const WinnerId = IsWhiteDq ? Match.BlackId : Match.WhiteId;
        const WinnerName = IsWhiteDq ? Match.BlackName : Match.WhiteName;
        const LoserId = IsWhiteDq ? Match.WhiteId : Match.BlackId;
        if (!WinnerId || !LoserId) {
            return false;
        }
        this.ReportMatchResult(MatchId, WinnerId, WinnerName, LoserId, `${WinnerName} wins (Opponent Disqualified — Fair Play)`);
        return true;
    }

    // Reports a finished tournament match result so the host can advance winners and eliminate losers.
    ReportMatchResult(MatchId, WinnerId, WinnerName, LoserId, ResultText) {
        // Broadcasts the MatchResult packet and applies it immediately if local peer is host.
        const Packet = {
            Kind: 'MatchResult',
            SenderId: this.PeerId,
            MatchId: MatchId,
            WinnerId: WinnerId,
            WinnerName: WinnerName,
            LoserId: LoserId,
            ResultText: ResultText
        };
        this.PublishPacket(Packet);
        if (this.IsHost) {
            this.ApplyMatchResultAsHost(Packet);
        }
    }

    // Broadcasts a live FEN board snapshot so spectators and the host can watch the match in real time.
    PublishLiveBoardSnapshot(MatchId, Fen, LastMove, WhiteName, BlackName, StatusText) {
        // Stores the snapshot locally and publishes it over the tournament relay.
        const Snapshot = {
            MatchId: MatchId,
            Fen: Fen,
            LastMove: LastMove || null,
            WhiteName: WhiteName || 'White',
            BlackName: BlackName || 'Black',
            StatusText: StatusText || ''
        };
        this.LiveBoards[MatchId] = Snapshot;
        this.PublishPacket({
            Kind: 'LiveBoard',
            SenderId: this.PeerId,
            Snapshot: Snapshot
        });
    }

    // Returns the active playing match assigned to this local peer, if any.
    GetMyActiveMatch() {
        // Searches the latest round for an in-progress match containing PeerId.
        if (!this.State || !this.State.Rounds || this.State.Rounds.length === Zero) {
            return null;
        }
        const LatestRound = this.State.Rounds[this.State.Rounds.length - One];
        for (let Index = Zero; Index < LatestRound.Matches.length; Index += One) {
            const Match = LatestRound.Matches[Index];
            if (Match.Status === 'playing' && (Match.WhiteId === this.PeerId || Match.BlackId === this.PeerId)) {
                return Match;
            }
        }
        return null;
    }

    // Returns whether the local peer is currently spectating (host spectating or eliminated).
    IsLocalSpectator() {
        // Checks host spectate toggle or player elimination flag.
        if (!this.State) {
            return false;
        }
        if (this.IsHost && !this.State.HostParticipates) {
            return true;
        }
        const Player = this.State.Players.find((Item) => Item.Id === this.PeerId);
        return Boolean(Player && Player.Eliminated);
    }

    // Applies a MatchResult packet on the host and advances to the next round when all matches finish.
    ApplyMatchResultAsHost(Packet) {
        // Finds the matching in-progress bracket slot, records winner/loser, and checks round completion.
        if (!this.IsHost || !this.State || this.State.Status !== 'active') {
            return;
        }
        const LatestRound = this.State.Rounds[this.State.Rounds.length - One];
        if (!LatestRound) {
            return;
        }
        const Match = LatestRound.Matches.find((Item) => Item.Id === Packet.MatchId);
        if (!Match || Match.Status === 'finished') {
            return;
        }
        Match.Status = 'finished';
        Match.WinnerId = Packet.WinnerId;
        Match.WinnerName = Packet.WinnerName;
        Match.ResultText = Packet.ResultText || `${Packet.WinnerName} wins`;
        const Loser = this.State.Players.find((Item) => Item.Id === Packet.LoserId);
        if (Loser) {
            Loser.Eliminated = true;
        }

        // Checks whether every match in the current round is complete.
        const AllFinished = LatestRound.Matches.every((Item) => Item.Status === 'finished');
        if (AllFinished) {
            const Winners = LatestRound.Matches
                .map((Item) => this.State.Players.find((P) => P.Id === Item.WinnerId))
                .filter(Boolean);
            if (Winners.length <= One) {
                this.State.Status = 'finished';
                this.State.ChampionName = Winners.length === One ? Winners[Zero].Name : Match.WinnerName;
            } else {
                this.CreateNextRound(Winners);
            }
        }
        this.BroadcastState();
        this.NotifyUi();
    }

    // Starts periodic state rebroadcasts from the host so late joiners stay synchronized.
    StartHostSyncLoop() {
        // Schedules BroadcastState every TournamentSyncIntervalMs while hosting.
        this.StopHostSyncLoop();
        if (typeof setInterval !== 'function') {
            return;
        }
        this.SyncTimerId = setInterval(() => {
            if (this.IsHost && this.State) {
                this.BroadcastState();
            }
        }, TournamentSyncIntervalMs);
    }

    // Stops the host synchronization interval timer.
    StopHostSyncLoop() {
        // Clears SyncTimerId if active.
        if (this.SyncTimerId !== null) {
            if (typeof clearInterval === 'function') {
                clearInterval(this.SyncTimerId);
            }
            this.SyncTimerId = null;
        }
    }

    // Broadcasts the authoritative tournament state snapshot from the host.
    BroadcastState() {
        // Publishes the full StateSync packet across all relays.
        if (!this.IsHost || !this.State) {
            return;
        }
        this.PublishPacket({
            Kind: 'StateSync',
            SenderId: this.PeerId,
            State: this.State
        });
    }

    // Opens BroadcastChannel, localStorage, and CORS-safe WebSocket relays for Code.
    OpenTransports(Code) {
        // Attaches local BroadcastChannel and storage listeners for same-browser tabs.
        if (typeof BroadcastChannel !== 'undefined') {
            this.Broadcast = new BroadcastChannel(TournamentChannelPrefix + Code);
            this.Broadcast.onmessage = (Event) => {
                if (Event && Event.data) {
                    this.HandlePacket(Event.data);
                }
            };
        }
        if (typeof window !== 'undefined' && window.addEventListener) {
            this.StorageListener = (Event) => {
                if (Event && Event.key === TournamentStoragePrefix + Code && Event.newValue) {
                    try {
                        this.HandlePacket(JSON.parse(Event.newValue));
                    } catch (Error) {
                        // Ignores malformed storage entries.
                    }
                }
            };
            window.addEventListener('storage', this.StorageListener);
        }

        // Attaches a CORS-free WebSocket relay on ntfy.sh for cross-device tournaments.
        if (typeof WebSocket === 'function') {
            try {
                const Socket = new WebSocket(`${TournamentRelayWsPrefix}${Code}/ws`);
                this.RelaySocket = Socket;
                Socket.onmessage = (Event) => {
                    if (!Event || typeof Event.data !== 'string') {
                        return;
                    }
                    try {
                        const Outer = JSON.parse(Event.data);
                        if (Outer && Outer.event === 'message' && typeof Outer.message === 'string') {
                            this.HandlePacket(JSON.parse(Outer.message));
                        }
                    } catch (Error) {
                        // Ignores non-JSON keepalive frames.
                    }
                };
            } catch (Error) {
                this.RelaySocket = null;
            }
        }
    }

    // Publishes a tournament packet across BroadcastChannel, localStorage, and no-cors HTTPS POST.
    PublishPacket(Payload) {
        // Tags the packet with a unique PacketId to deduplicate across parallel relays.
        if (!this.Code) {
            return;
        }
        const Packet = Object.assign({ PacketId: this.GenerateToken(TournamentIdLength) }, Payload);
        this.RememberPacketId(Packet.PacketId);
        if (this.Broadcast) {
            try {
                this.Broadcast.postMessage(Packet);
            } catch (Error) {
                // Ignores closed channel errors.
            }
        }
        if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
            try {
                localStorage.setItem(TournamentStoragePrefix + this.Code, JSON.stringify(Packet));
            } catch (Error) {
                // Ignores storage quota errors.
            }
        }
        if (typeof fetch === 'function') {
            try {
                fetch(`${TournamentRelayHttpPrefix}${this.Code}`, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain' },
                    body: JSON.stringify(Packet)
                }).catch(() => {});
            } catch (Error) {
                // Ignores offline fetch errors.
            }
        }
    }

    // Deduplicates and dispatches incoming tournament protocol packets.
    HandlePacket(Packet) {
        // Ignores malformed or previously processed packets.
        if (!Packet || typeof Packet.Kind !== 'string' || !this.State) {
            return;
        }
        if (Packet.PacketId && this.SeenIds.includes(Packet.PacketId)) {
            return;
        }
        if (Packet.PacketId) {
            this.RememberPacketId(Packet.PacketId);
        }

        // Handles player joins and match results on the authoritative host.
        if (Packet.Kind === 'JoinRequest' && this.IsHost && this.State.Status === 'lobby') {
            const Exists = this.State.Players.some((Item) => Item.Id === Packet.SenderId);
            if (!Exists) {
                this.State.Players.push({
                    Id: Packet.SenderId,
                    Name: String(Packet.PlayerName || 'Player').trim() || 'Player',
                    Eliminated: false
                });
                this.BroadcastState();
                this.NotifyUi();
            }
            return;
        }
        if (Packet.Kind === 'MatchResult' && this.IsHost) {
            this.ApplyMatchResultAsHost(Packet);
            return;
        }
        if (Packet.Kind === 'FairPlayReport' && this.IsHost) {
            this.ApplyFairPlayReportAsHost(Packet);
            return;
        }
        if (Packet.Kind === 'PlayerReport' && this.IsHost) {
            this.ApplyPlayerReportAsHost(Packet);
            return;
        }

        // Handles authoritative state syncs on guests and live board snapshots for spectators.
        if (Packet.Kind === 'StateSync' && !this.IsHost && Packet.State) {
            this.State = Packet.State;
            this.NotifyUi();
            return;
        }
        if (Packet.Kind === 'LiveBoard' && Packet.Snapshot && Packet.Snapshot.MatchId) {
            this.LiveBoards[Packet.Snapshot.MatchId] = Packet.Snapshot;
            this.NotifyUi();
        }
    }

    // Records a packet ID in the bounded deduplication cache.
    RememberPacketId(PacketId) {
        // Appends PacketId and trims the oldest entries once TournamentMaxSeenIds is exceeded.
        this.SeenIds.push(PacketId);
        if (this.SeenIds.length > TournamentMaxSeenIds) {
            this.SeenIds.shift();
        }
    }

    // Tears down all tournament timers, relays, and active state cleanly.
    LeaveTournament() {
        // Closes BroadcastChannel, storage listener, WebSocket, and resets state.
        this.StopHostSyncLoop();
        if (this.Broadcast) {
            try {
                this.Broadcast.close();
            } catch (Error) {
                // Ignores close errors.
            }
            this.Broadcast = null;
        }
        if (this.StorageListener && typeof window !== 'undefined' && window.removeEventListener) {
            window.removeEventListener('storage', this.StorageListener);
            this.StorageListener = null;
        }
        if (this.RelaySocket) {
            try {
                this.RelaySocket.close();
            } catch (Error) {
                // Ignores close errors.
            }
            this.RelaySocket = null;
        }
        this.Code = '';
        this.IsHost = false;
        this.State = null;
        this.LiveBoards = {};
        this.SpectatingMatchId = '';
        this.SeenIds = [];
    }

    // Invokes the UI change callback whenever tournament state or live boards update.
    NotifyUi() {
        // Emits the current state and live board map to the controller.
        if (typeof this.OnStateChange === 'function') {
            this.OnStateChange(this.State, this.LiveBoards);
        }
    }
}
