const CACHE_NAME = 'barcode-printer-v9';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './icon.svg',
    './styles.css',
    './main.js',
    './label-sizes.js',
    './manifest.json'
];
const OPTIONAL_ASSETS = [
    'https://cdn.jsdelivr.net/npm/interactjs/dist/interact.min.js',
    'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
    'https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js',
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(async cache => {
                await cache.addAll(ASSETS_TO_CACHE);
                await Promise.allSettled(OPTIONAL_ASSETS.map(url => cache.add(url)));
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return cached version or fetch from network
                return response || fetch(event.request);
            })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );
});
