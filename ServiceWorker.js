// Defines cache name and core static assets for offline PWA support.
const ValexCacheName = 'ValexChessPwa_v81';
const ValexCoreAssets = [
    '/',
    '/Index.html',
    '/Manifest.json',
    '/Assets/ValexLogo.png',
    '/Assets/ValexLogo.svg',
    '/CSS/Style.css',
    '/CSS/Index.css',
    '/JS/ChessGame.js',
    '/JS/ChessBot.js',
    '/JS/Multiplayer.js',
    '/JS/PublicLobby.js',
    '/JS/Tournament.js',
    '/JS/Physics.js',
    '/JS/Feedback.js',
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
    '/JS/Board.js',
    '/JS/BotSelector.js',
    '/JS/MoveList.js',
    '/JS/Status.js',
    '/JS/Main.js',
    '/Assets/ChessKingWhite.svg',
    '/Assets/ChessKingBlack.svg',
    '/Assets/ChessQueenWhite.svg',
    '/Assets/ChessQueenBlack.svg',
    '/Assets/ChessRookWhite.svg',
    '/Assets/ChessRookBlack.svg',
    '/Assets/ChessBishopWhite.svg',
    '/Assets/ChessBishopBlack.svg',
    '/Assets/ChessKnightWhite.svg',
    '/Assets/ChessKnightBlack.svg',
    '/Assets/ChessPawnWhite.svg',
    '/Assets/ChessPawnBlack.svg'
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

// Serves same-origin requests network-first with offline cache fallback.
self.addEventListener('fetch', (Event) => {
    // Skips non-GET or cross-origin requests such as PeerJS and relay traffic.
    if (!Event.request || Event.request.method !== 'GET') {
        return;
    }
    const RequestUrl = new URL(Event.request.url);
    if (RequestUrl.origin !== self.location.origin) {
        return;
    }
    Event.respondWith(
        fetch(Event.request)
            .then((NetworkResponse) => {
                if (NetworkResponse && NetworkResponse.ok) {
                    const Copy = NetworkResponse.clone();
                    caches.open(ValexCacheName).then((Cache) => Cache.put(Event.request, Copy));
                }
                return NetworkResponse;
            })
            .catch(() => caches.match(Event.request))
    );
});
