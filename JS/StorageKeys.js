// Centralises every browser storage key, IndexedDB identifier, and privacy/consent helper across Valex Chess.
const ValexStorageKeys = Object.freeze({
    Games: 'ValexChessGames_v1',
    Settings: 'ValexChessSettings_v1',
    CustomPieces: 'ValexChessCustomPieces_v1',
    Gamify: 'ValexChessGamify_v1',
    Insights: 'ValexChessInsights_v1',
    EloReset: 'ValexChessEloReset_v1',
    DailyStreak: 'ValexChessDailyStreak_v1',
    Lessons: 'ValexChessLessons_v1',
    Academy: 'ValexChessAcademy_v1',
    AiLessons: 'ValexChessAiLessons_v1',
    PuzzleStats: 'ValexChessPuzzleStats_v1',
    TailoredPuzzles: 'ValexChessTailoredPuzzles_v1',
    FairPlayMatchLock: 'ValexFairPlayMatchLock_v1',
    FairPlayLock: 'ValexFairPlayLock_v1',
    FairPlaySeal: 'ValexFairPlaySeal_v1',
    StorageConsent: 'ValexChessStorageConsent_v1',
    ConsentRecord: 'ValexChessConsentRecord_v1',
    TermsAccepted: 'ValexChessTermsAccepted_v1',
    LegalAcceptedDates: 'ValexChessLegalDates_v1',
    JustInTimeSeen: 'ValexChessJitNotices_v1',
    AiCoachOptIn: 'ValexChessAiOptIn_v1',
    PlayerReports: 'ValexChessPlayerReports_v1',
    BlockedPlayers: 'ValexChessBlockedPlayers_v1',
    SyncPair: 'ValexChessSyncPair_v1',
    Profile: 'ValexChessProfile_v1',
    PublicLobby: 'ValexChessPublicLobby_v1',
    PublicLobbyMsg: 'ValexChessPublicLobbyMsg_v1',
    RoomPrefix: 'ValexChessRoom_',
    TournPrefix: 'ValexChessTourn_',
    TournChanPrefix: 'ValexChessTournChan_',
    TournStorePrefix: 'ValexChessTournStore_',
    MediaDbName: 'ValexChessMediaDb_v1',
    MediaStoreName: 'BackgroundMedia',
    MediaActiveKey: 'ActiveBackground'
});

const ValexConsentPolicyVersion = '1.0';
const ValexMaxConsentHistory = 15;
const ValexEssentialExactKeys = Object.freeze([
    ValexStorageKeys.StorageConsent,
    ValexStorageKeys.ConsentRecord,
    ValexStorageKeys.TermsAccepted,
    ValexStorageKeys.LegalAcceptedDates,
    ValexStorageKeys.JustInTimeSeen,
    ValexStorageKeys.BlockedPlayers,
    ValexStorageKeys.SyncPair,
    ValexStorageKeys.Games,
    ValexStorageKeys.Settings,
    ValexStorageKeys.CustomPieces,
    ValexStorageKeys.FairPlayLock,
    ValexStorageKeys.FairPlayMatchLock,
    ValexStorageKeys.FairPlaySeal
]);
const ValexEssentialPrefixes = Object.freeze([
    ValexStorageKeys.RoomPrefix,
    ValexStorageKeys.PublicLobby,
    ValexStorageKeys.TournPrefix,
    ValexStorageKeys.TournChanPrefix,
    ValexStorageKeys.TournStorePrefix
]);
let ValexSessionStorageRejected = false;
let ValexSessionConsentRecord = null;
let ValexSessionTermsAccepted = false;
let ValexSessionLegalDates = { CookiePolicy: '', PrivacyPolicy: '', TermsAndConditions: '' };
const ValexNativeSetItem = (typeof Storage !== 'undefined' && Storage.prototype && typeof Storage.prototype.setItem === 'function')
    ? Storage.prototype.setItem
    : null;

// Checks whether KeyName belongs to the strict consent-free allowlist (session integrity, theme, saved games, consent).
function ValexIsEssentialStorageKey(KeyName) {
    // Allows only exact essential keys or ephemeral multiplayer/tournament session keys.
    const StrKey = String(KeyName || '');
    if (ValexEssentialExactKeys.includes(StrKey)) {
        return true;
    }
    return ValexEssentialPrefixes.some((Prefix) => StrKey.startsWith(Prefix));
}

// Enforces the active storage policy on Storage.prototype.setItem based on Choice ('accepted', 'essential', 'rejected', or '').
function ValexEnforceStoragePolicy(Choice) {
    // Blocks all writes on 'rejected', restricts to essential keys on 'essential'/unset, and allows all on 'accepted'.
    if (!ValexNativeSetItem || typeof Storage === 'undefined' || !Storage.prototype) {
        return;
    }
    if (Choice === 'accepted') {
        Storage.prototype.setItem = ValexNativeSetItem;
        return;
    }
    if (Choice === 'rejected') {
        Storage.prototype.setItem = function BlockedSetItem() {};
        return;
    }
    Storage.prototype.setItem = function EssentialOnlySetItem(Key, Value) {
        if (ValexIsEssentialStorageKey(Key)) {
            return ValexNativeSetItem.call(this, Key, Value);
        }
        return undefined;
    };
}

// Reads the structured on-device consent record (with policy version, timestamp, and history).
function ValexGetConsentRecord() {
    // Returns the in-memory session record when rejected, otherwise parses ValexStorageKeys.ConsentRecord.
    if (ValexSessionStorageRejected && ValexSessionConsentRecord) {
        return ValexSessionConsentRecord;
    }
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return ValexSessionConsentRecord;
    }
    try {
        const Raw = localStorage.getItem(ValexStorageKeys.ConsentRecord);
        if (!Raw) {
            return ValexSessionConsentRecord;
        }
        const Parsed = JSON.parse(Raw);
        return (Parsed && typeof Parsed === 'object') ? Parsed : ValexSessionConsentRecord;
    } catch (Error) {
        return ValexSessionConsentRecord;
    }
}

// Appends a timestamped, anonymous consent decision ({ Version, Scope, Choice, Timestamp }) into the on-device consent record.
function ValexRecordConsentEvent(Scope, Choice) {
    // Builds and persists a pseudonymous-free consent record locally without any user or device identifiers.
    const NowIso = new Date().toISOString();
    const Existing = ValexGetConsentRecord();
    const PrevHistory = (Existing && Array.isArray(Existing.History)) ? Existing.History.slice(0, ValexMaxConsentHistory - 1) : [];
    const Entry = {
        Timestamp: NowIso,
        Version: ValexConsentPolicyVersion,
        Scope: String(Scope),
        Choice: String(Choice)
    };
    const NextHistory = [Entry].concat(PrevHistory);
    const Record = {
        Version: ValexConsentPolicyVersion,
        PolicyVersion: ValexConsentPolicyVersion,
        Scope: Entry.Scope,
        Choice: Entry.Choice,
        Timestamp: NowIso,
        UpdatedAt: NowIso,
        StorageConsent: Scope === 'local_storage' ? String(Choice) : (Existing ? Existing.StorageConsent : (ValexGetStorageConsent() || 'unset')),
        AiCoachOptIn: Scope === 'ai_coach' ? (Choice === 'opted_in') : (Existing ? Boolean(Existing.AiCoachOptIn) : ValexIsAiCoachOptedIn()),
        History: NextHistory
    };
    ValexSessionConsentRecord = Record;
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.ConsentRecord, JSON.stringify(Record));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    return Record;
}

// Returns the user's storage consent choice ('accepted', 'essential', 'rejected', or '').
function ValexGetStorageConsent() {
    // Returns 'rejected' for the current session when rejected, otherwise reads persisted consent.
    if (ValexSessionStorageRejected) {
        return 'rejected';
    }
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return '';
    }
    try {
        return String(localStorage.getItem(ValexStorageKeys.StorageConsent) || '');
    } catch (Error) {
        return '';
    }
}

// Applies and persists the user's storage consent choice ('accepted', 'essential', or 'rejected').
function ValexSetStorageConsent(Choice) {
    // Enforces storage allowlist/blocking and records the timestamped consent decision.
    if (Choice === 'rejected') {
        ValexSessionStorageRejected = true;
        ValexRecordConsentEvent('local_storage', 'rejected');
        ValexEnforceStoragePolicy('rejected');
        return;
    }
    const Normalized = Choice === 'essential' ? 'essential' : 'accepted';
    ValexSessionStorageRejected = false;
    ValexEnforceStoragePolicy(Normalized);
    if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.StorageConsent, Normalized);
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    ValexRecordConsentEvent('local_storage', Normalized);
}

// Enforces consent-free essential-only restriction immediately on page load until full consent is granted.
ValexEnforceStoragePolicy(ValexGetStorageConsent());

// Tracks whether a first-use just-in-time privacy notice ('ai_coach', 'multiplayer', 'telemetry') has been acknowledged.
const ValexSessionJitSeen = {};
function ValexHasSeenJitNotice(Scope) {
    // Checks in-memory session state and localStorage for prior acknowledgement.
    if (ValexSessionJitSeen[Scope]) {
        return true;
    }
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return false;
    }
    try {
        const Raw = localStorage.getItem(ValexStorageKeys.JustInTimeSeen);
        const Parsed = Raw ? JSON.parse(Raw) : {};
        return Boolean(Parsed && Parsed[Scope]);
    } catch (Error) {
        return false;
    }
}

// Marks a first-use just-in-time privacy notice as acknowledged.
function ValexMarkJitNoticeSeen(Scope) {
    // Records acknowledgement in session memory and persists if storage is not rejected.
    ValexSessionJitSeen[Scope] = true;
    if (ValexSessionStorageRejected || typeof localStorage === 'undefined' || typeof localStorage.setItem !== 'function') {
        return;
    }
    try {
        const Raw = localStorage.getItem(ValexStorageKeys.JustInTimeSeen);
        const Parsed = Raw ? JSON.parse(Raw) : {};
        const Next = (Parsed && typeof Parsed === 'object') ? Parsed : {};
        Next[Scope] = true;
        localStorage.setItem(ValexStorageKeys.JustInTimeSeen, JSON.stringify(Next));
    } catch (Error) {
        // Ignores storage quota errors cleanly.
    }
}

// Manages the local on-device Blocked Players list (essential safety control).
let ValexSessionBlockedPlayers = [];
function ValexNormalizePlayerKey(PlayerName) {
    // Normalises a display name to a lowercase trimmed key for case-insensitive matching.
    return String(PlayerName || '').trim().toLowerCase();
}

function ValexGetBlockedPlayers() {
    // Reads blocked player records from localStorage (or session memory if storage is rejected).
    if (ValexSessionStorageRejected) {
        return ValexSessionBlockedPlayers.slice();
    }
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return ValexSessionBlockedPlayers.slice();
    }
    try {
        const Raw = localStorage.getItem(ValexStorageKeys.BlockedPlayers);
        const Parsed = Raw ? JSON.parse(Raw) : [];
        return Array.isArray(Parsed) ? Parsed : [];
    } catch (Error) {
        return [];
    }
}

function ValexIsPlayerBlocked(PlayerName) {
    // Returns true if PlayerName matches any entry in the local blocklist.
    const Key = ValexNormalizePlayerKey(PlayerName);
    if (!Key || Key === 'opponent' || Key === 'player') {
        return false;
    }
    return ValexGetBlockedPlayers().some((Item) => Item && Item.Key === Key);
}

function ValexBlockPlayer(PlayerName, Reason) {
    // Adds a player to the local blocklist (deduplicated) and persists cleanly.
    const CleanName = String(PlayerName || '').trim();
    const Key = ValexNormalizePlayerKey(CleanName);
    if (!Key) {
        return false;
    }
    const List = ValexGetBlockedPlayers().filter((Item) => Item && Item.Key !== Key);
    List.unshift({
        Key: Key,
        Name: CleanName,
        Reason: String(Reason || 'Reported'),
        BlockedAt: new Date().toISOString()
    });
    const Trimmed = List.slice(0, 100);
    ValexSessionBlockedPlayers = Trimmed;
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.BlockedPlayers, JSON.stringify(Trimmed));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    return true;
}

function ValexUnblockPlayer(Key) {
    // Removes a player key from the local blocklist and persists cleanly.
    const Target = ValexNormalizePlayerKey(Key);
    const Next = ValexGetBlockedPlayers().filter((Item) => Item && Item.Key !== Target);
    ValexSessionBlockedPlayers = Next;
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.BlockedPlayers, JSON.stringify(Next));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    return true;
}

// Returns whether the user has explicitly opted into the external AI Coach (default false).
function ValexIsAiCoachOptedIn() {
    // Requires explicit 'true' opt-in before any AI Coach requests are sent.
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return false;
    }
    try {
        return localStorage.getItem(ValexStorageKeys.AiCoachOptIn) === 'true';
    } catch (Error) {
        return false;
    }
}

// Updates the user's explicit AI Coach opt-in state and logs it to the on-device consent record.
function ValexSetAiCoachOptIn(Enabled) {
    // Persists 'true' or 'false' into ValexStorageKeys.AiCoachOptIn and appends a timestamped consent record.
    const Flag = Boolean(Enabled);
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.AiCoachOptIn, Flag ? 'true' : 'false');
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    ValexRecordConsentEvent('ai_coach', Flag ? 'opted_in' : 'opted_out');
}

// Returns whether the user has accepted the Terms & Conditions / Fair Play Rules.
function ValexIsTermsAccepted() {
    // Checks in-memory acceptance first, then persisted essential localStorage key.
    if (ValexSessionTermsAccepted) {
        return true;
    }
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return false;
    }
    try {
        return localStorage.getItem(ValexStorageKeys.TermsAccepted) === 'true';
    } catch (Error) {
        return false;
    }
}

// Records acceptance of the Terms & Conditions / Fair Play Rules locally.
function ValexSetTermsAccepted(Accepted) {
    // Persists acceptance under the essential allowlist and records a consent event.
    const Flag = Boolean(Accepted);
    ValexSessionTermsAccepted = Flag;
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.TermsAccepted, Flag ? 'true' : 'false');
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    if (Flag) {
        ValexRecordConsentEvent('terms_eula', 'accepted');
    }
}

// Returns the last accepted change dates for Cookie Policy, Privacy Policy, and Terms & Conditions.
function ValexGetAcceptedLegalDates() {
    // Merges in-memory session dates with persisted essential localStorage dates.
    const Empty = {
        CookiePolicy: ValexSessionLegalDates.CookiePolicy || '',
        PrivacyPolicy: ValexSessionLegalDates.PrivacyPolicy || '',
        TermsAndConditions: ValexSessionLegalDates.TermsAndConditions || ''
    };
    if (typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return Empty;
    }
    try {
        const Raw = localStorage.getItem(ValexStorageKeys.LegalAcceptedDates);
        if (!Raw) {
            return Empty;
        }
        const Parsed = JSON.parse(Raw);
        return {
            CookiePolicy: String((Parsed && Parsed.CookiePolicy) || Empty.CookiePolicy || ''),
            PrivacyPolicy: String((Parsed && Parsed.PrivacyPolicy) || Empty.PrivacyPolicy || ''),
            TermsAndConditions: String((Parsed && Parsed.TermsAndConditions) || Empty.TermsAndConditions || '')
        };
    } catch (Error) {
        return Empty;
    }
}

// Updates and persists the user's accepted policy change dates locally.
function ValexSetAcceptedLegalDates(Patch) {
    // Merges new accepted dates into session memory and persists unless storage is rejected.
    const Current = ValexGetAcceptedLegalDates();
    const Next = {
        CookiePolicy: Patch && Patch.CookiePolicy !== undefined ? String(Patch.CookiePolicy) : Current.CookiePolicy,
        PrivacyPolicy: Patch && Patch.PrivacyPolicy !== undefined ? String(Patch.PrivacyPolicy) : Current.PrivacyPolicy,
        TermsAndConditions: Patch && Patch.TermsAndConditions !== undefined ? String(Patch.TermsAndConditions) : Current.TermsAndConditions
    };
    ValexSessionLegalDates = Next;
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.LegalAcceptedDates, JSON.stringify(Next));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }
    return Next;
}

// Manages the local-only player profile (bio, profile picture, and banner) stored strictly on-device.
const ValexProfileZero = 0;
const ValexProfileBioMaxChars = 160;
let ValexSessionProfile = { Bio: '', AvatarDataUrl: '', BannerDataUrl: '' };

function ValexLoadLocalProfile() {
    // Reads the local profile from localStorage or returns session memory when storage is unavailable/rejected.
    if (ValexSessionStorageRejected || typeof localStorage === 'undefined' || typeof localStorage.getItem !== 'function') {
        return {
            Bio: ValexSessionProfile.Bio || '',
            AvatarDataUrl: ValexSessionProfile.AvatarDataUrl || '',
            BannerDataUrl: ValexSessionProfile.BannerDataUrl || ''
        };
    }

    try {
        const Raw = localStorage.getItem(ValexStorageKeys.Profile);
        if (!Raw) {
            return { Bio: '', AvatarDataUrl: '', BannerDataUrl: '' };
        }

        const Parsed = JSON.parse(Raw);
        return {
            Bio: String((Parsed && Parsed.Bio) || '').slice(ValexProfileZero, ValexProfileBioMaxChars),
            AvatarDataUrl: String((Parsed && Parsed.AvatarDataUrl) || ''),
            BannerDataUrl: String((Parsed && Parsed.BannerDataUrl) || '')
        };
    } catch (Error) {
        return { Bio: '', AvatarDataUrl: '', BannerDataUrl: '' };
    }
}

function ValexSaveLocalProfile(Patch) {
    // Merges and persists local-only profile fields into ValexStorageKeys.Profile (never uploaded to any server).
    const Current = ValexLoadLocalProfile();
    const Next = {
        Bio: Patch && Patch.Bio !== undefined ? String(Patch.Bio).trim().slice(ValexProfileZero, ValexProfileBioMaxChars) : Current.Bio,
        AvatarDataUrl: Patch && Patch.AvatarDataUrl !== undefined ? String(Patch.AvatarDataUrl) : Current.AvatarDataUrl,
        BannerDataUrl: Patch && Patch.BannerDataUrl !== undefined ? String(Patch.BannerDataUrl) : Current.BannerDataUrl
    };

    ValexSessionProfile = Next;
    if (!ValexSessionStorageRejected && typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
        try {
            localStorage.setItem(ValexStorageKeys.Profile, JSON.stringify(Next));
        } catch (Error) {
            // Ignores storage quota errors cleanly.
        }
    }

    return Next;
}

// Resets the local-only player profile (bio, profile picture, and banner) back to empty defaults.
function ValexResetLocalProfile() {
    // Clears in-memory session profile and removes ValexStorageKeys.Profile from localStorage.
    ValexSessionProfile = { Bio: '', AvatarDataUrl: '', BannerDataUrl: '' };

    if (typeof localStorage !== 'undefined' && typeof localStorage.removeItem === 'function') {
        try {
            localStorage.removeItem(ValexStorageKeys.Profile);
        } catch (Error) {
            // Ignores storage errors cleanly.
        }
    }

    return { Bio: '', AvatarDataUrl: '', BannerDataUrl: '' };
}
