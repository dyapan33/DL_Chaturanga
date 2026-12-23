// Defines cache name and core static assets for offline PWA support.
const ValexCacheName = 'ValexChessPwa_v261';
const ValexCoreAssets = [
    '/',
    '/Index.html',
    '/Play.html',
    '/Navbar.html',
    '/Footer.html',
    '/Privacy.html',
    '/Legal/PrivacyPolicy.md',
    '/Legal/TermsAndConditions.md',
    '/Legal/ThirdPartyNotices.md',
    '/Terms.html',
    '/Legal.html',
    '/Manifest.json',
    '/Assets/Logo/ValexLogo.svg',
    '/Assets/Kingdoms/FlagVerdant.svg',
    '/Assets/Kingdoms/FlagAzure.svg',
    '/Assets/Kingdoms/FlagSunspire.svg',
    '/Assets/Kingdoms/FlagCrimson.svg',
    '/Assets/Trophies/ScytheGreen.svg',
    '/Assets/Trophies/ScytheBlue.svg',
    '/Assets/Trophies/ScytheGold.svg',
    '/Assets/Trophies/ScytheRed.svg',
    '/CSS/Style.css',
    '/CSS/Index.css',
    '/CSS/Site.css',
    '/JS/StorageKeys.js',
    '/JS/SiteChrome.js',
    '/JS/LegalBanners.js',
    '/JS/HomeBoardAnim.js',
    '/JS/HomeInteractions.js',
    '/JS/ChessGame.js',
    '/JS/ChessBot.js',
    '/JS/Multiplayer.js',
    '/JS/PublicLobby.js',
    '/JS/Tournament.js',
    '/JS/Physics.js',
    '/JS/Feedback.js',
    '/JS/BotAvatarAnimator.js',
    '/JS/Puzzles.js',
    '/JS/Openings.js',
    '/JS/FairPlay.js',
    '/JS/GameStore.js',
    '/JS/BotPersonality.js',
    '/JS/StatsDashboard.js',
    '/JS/DrillsAndExplorer.js',
    '/JS/LessonCatalog.js',
    '/JS/Lessons.js',
    '/JS/AiCoach.js',
    '/JS/GameReview.js',
    '/JS/Settings.js',
    '/JS/DeviceSync.js',
    '/JS/Gamification.js',
    '/JS/Board.js',
    '/JS/BotSelector.js',
    '/JS/MoveList.js',
    '/JS/Status.js',
    '/JS/Main.js',
    '/Assets/ChessFigures/ChessKingWhite.svg',
    '/Assets/ChessFigures/ChessKingBlack.svg',
    '/Assets/ChessFigures/ChessQueenWhite.svg',
    '/Assets/ChessFigures/ChessQueenBlack.svg',
    '/Assets/ChessFigures/ChessRookWhite.svg',
    '/Assets/ChessFigures/ChessRookBlack.svg',
    '/Assets/ChessFigures/ChessBishopWhite.svg',
    '/Assets/ChessFigures/ChessBishopBlack.svg',
    '/Assets/ChessFigures/ChessKnightWhite.svg',
    '/Assets/ChessFigures/ChessKnightBlack.svg',
    '/Assets/ChessFigures/ChessPawnWhite.svg',
    '/Assets/ChessFigures/ChessPawnBlack.svg',
    '/Assets/StatArt/ChessKingWhite.svg',
    '/Assets/StatArt/ChessKingBlack.svg',
    '/Assets/StatArt/PlayStreak.svg',
    '/Assets/StatArt/PuzzlesSolved.svg',
    '/Assets/StatArt/BestRush.svg',
    '/Assets/Icons/Streak.svg',
    '/Assets/Icons/StreakNone.svg',
    '/Assets/Icons/StreakFrozen.svg',
    '/Assets/Icons/XpFlask.svg',
    '/Assets/Icons/XpChestClosed.svg',
    '/Assets/Icons/XpChestOpen.svg',
    '/Assets/Trophies/ChampionTrophy.svg',
    '/Assets/Trophies/TrophyCommon.svg',
    '/Assets/Trophies/TrophyRare.svg',
    '/Assets/Trophies/TrophyEpic.svg',
    '/Assets/Trophies/TrophyLegendary.svg',
    '/Assets/AcademyRankEmblems/Novice.svg',
    '/Assets/AcademyRankEmblems/Apprentice.svg',
    '/Assets/AcademyRankEmblems/ClubPlayer.svg',
    '/Assets/AcademyRankEmblems/Tactician.svg',
    '/Assets/AcademyRankEmblems/Strategist.svg',
    '/Assets/AcademyRankEmblems/CandidateMaster.svg',
    '/Assets/AcademyRankEmblems/Master.svg',
    '/Assets/AcademyRankEmblems/Grandmaster.svg',
    '/Assets/AcademyRankEmblems/ValexLegend.svg',
    '/Assets/EloArt/Band1.svg',
    '/Assets/EloArt/Band2.svg',
    '/Assets/EloArt/Band3.svg',
    '/Assets/EloArt/Band4.svg'
];

// Precaches core application files when the service worker installs.
self.addEventListener('install', (Event) => {
    // Stores all local assets in the versioned cache and activates immediately.
    Event.waitUntil(
        caches.open(ValexCacheName)
            .then((Cache) => Cache.addAll(ValexCoreAssets))
            .then(() => self.skipWaiting())
    );
});

// Cleans up outdated caches when a new service worker version activates.
self.addEventListener('activate', (Event) => {
    // Deletes old cache buckets and claims open client windows.
    Event.waitUntil(
        caches.keys()
            .then((Keys) => Promise.all(
                Keys.filter((Key) => Key !== ValexCacheName).map((Key) => caches.delete(Key))
            ))
            .then(() => self.clients.claim())
    );
});

// Serves same-origin static assets network-first with offline fallback, never caching AI or user-input requests.
self.addEventListener('fetch', (Event) => {
    // Skips non-GET requests (such as POST /api/Coach) and cross-origin traffic.
    if (!Event.request || Event.request.method !== 'GET') {
        return;
    }
    const RequestUrl = new URL(Event.request.url);
    if (RequestUrl.origin !== self.location.origin) {
        return;
    }
    // Never caches API endpoints (/api/Coach, /api/puzzles) or URLs with query strings carrying user input.
    if (RequestUrl.pathname.startsWith('/api/') || RequestUrl.search.length > 0) {
        return;
    }
    Event.respondWith(
        fetch(Event.request)
            .then((NetworkResponse) => {
                const CacheHeader = NetworkResponse ? String(NetworkResponse.headers.get('Cache-Control') || '') : '';
                if (NetworkResponse && NetworkResponse.ok && !CacheHeader.includes('no-store')) {
                    const Copy = NetworkResponse.clone();
                    caches.open(ValexCacheName).then((Cache) => Cache.put(Event.request, Copy));
                }
                return NetworkResponse;
            })
            .catch(() => caches.match(Event.request))
    );
});
