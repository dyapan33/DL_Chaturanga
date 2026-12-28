// Defines cache name and minimal shell assets for fast offline PWA support without saturating initial page load.
const ValexCacheName = 'ValexChessPwa_v387';
const ValexCoreAssets = [
    '/',
    '/Index.html',
    '/Play.html',
    '/Navbar.html',
    '/Footer.html',
    '/CSS/Style.css',
    '/CSS/Play.css',
    '/CSS/Index.css',
    '/CSS/Site.css',
    '/Manifest.json'
];

// Precaches only the lightweight app shell when the service worker installs.
self.addEventListener('install', (Event) => {
    // Stores shell assets in the versioned cache and activates immediately without blocking other requests.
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

// Serves static assets stale-while-revalidate for instant loads and HTML network-first, never caching AI or user-input requests.
self.addEventListener('fetch', (Event) => {
    // Skips non-GET requests (such as POST /api/Coach) and cross-origin traffic.
    if (!Event.request || Event.request.method !== 'GET') {
        return;
    }
    const RequestUrl = new URL(Event.request.url);
    if (RequestUrl.origin !== self.location.origin) {
        return;
    }
    // Never caches API endpoints (/api/Coach, /api/puzzles, /api/Tts) or URLs with query strings carrying user input.
    if (RequestUrl.pathname.startsWith('/api/') || RequestUrl.search.length > 0) {
        return;
    }
    const IsAppCode = RequestUrl.pathname === '/'
        || RequestUrl.pathname.endsWith('.html')
        || RequestUrl.pathname.endsWith('.css')
        || RequestUrl.pathname.endsWith('.js')
        || !RequestUrl.pathname.includes('.');
    if (IsAppCode) {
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
        return;
    }
    Event.respondWith(
        caches.match(Event.request).then((Cached) => {
            const NetworkFetch = fetch(Event.request)
                .then((NetworkResponse) => {
                    const CacheHeader = NetworkResponse ? String(NetworkResponse.headers.get('Cache-Control') || '') : '';
                    if (NetworkResponse && NetworkResponse.ok && !CacheHeader.includes('no-store')) {
                        const Copy = NetworkResponse.clone();
                        caches.open(ValexCacheName).then((Cache) => Cache.put(Event.request, Copy));
                    }
                    return NetworkResponse;
                })
                .catch(() => Cached);
            return Cached || NetworkFetch;
        })
    );
});
